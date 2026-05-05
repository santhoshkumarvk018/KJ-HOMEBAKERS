import express from 'express';
import Stripe from 'stripe';
import Order from '../models/Order.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock');

// Create checkout session
router.post('/create-checkout-session', protect, async (req, res) => {
  try {
    const { items } = req.body; // Array of { product: id, name: string, price: number, quantity: number, image: string }
    
    // Create an initial order as pending
    const totalAmount = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const order = new Order({
      user: req.user._id,
      items: items.map(item => ({
        product: item.product,
        quantity: item.quantity,
        price: item.price
      })),
      totalAmount
    });
    const savedOrder = await order.save();

    // Create Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items.map(item => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name,
            images: [item.image].filter(Boolean),
          },
          unit_amount: Math.round(item.price * 100), // Stripe uses cents
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL || 'http://localhost:5173'}/cart`,
      client_reference_id: savedOrder._id.toString(),
      metadata: {
        orderId: savedOrder._id.toString()
      }
    });

    // Update order with session ID
    savedOrder.stripeSessionId = session.id;
    await savedOrder.save();

    res.json({ url: session.url });
  } catch (error) {
    console.error('Stripe error:', error);
    res.status(500).json({ message: error.message });
  }
});

// Stripe webhook for async payment verification
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET || 'whsec_mock'
    );
  } catch (err) {
    console.error(`Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the checkout.session.completed event
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const orderId = session.metadata.orderId;

    try {
      const order = await Order.findById(orderId);
      if (order) {
        order.paymentStatus = 'paid';
        await order.save();
        console.log(`Order ${orderId} marked as paid.`);
      }
    } catch (err) {
      console.error('Error updating order:', err);
    }
  }

  res.json({ received: true });
});

export default router;
