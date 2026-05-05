import React, { useState } from 'react';
import useCartStore from '../store/useCartStore';
import { Trash2 } from 'lucide-react';
import axios from 'axios';

const Cart = () => {
  const { items, removeItem } = useCartStore();
  const [loading, setLoading] = useState(false);

  const total = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    setLoading(true);
    try {
      const { data } = await axios.post(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/payment/create-checkout-session`, {
        items
      }, {
        headers: {
          Authorization: `Bearer mock_token_for_demo`
        }
      });
      window.location.href = data.url;
    } catch (error) {
      console.error("Checkout error:", error);
      alert('Checkout failed. Make sure backend is running and Stripe is configured.');
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-48 bg-white min-h-screen">
        <h2 className="text-3xl font-bold mb-4 text-bakery-text">Your cart is empty</h2>
        <a href="/" className="text-bakery-primary hover:underline font-bold text-lg">Continue Shopping</a>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl font-extrabold mb-10 text-bakery-text">Your Cart</h1>
        <div className="bg-gray-50 rounded-3xl shadow-sm p-8 mb-8 border border-gray-100">
          {items.map(item => (
            <div key={item.product} className="flex items-center justify-between py-6 border-b border-gray-200 last:border-0">
              <div className="flex items-center gap-6">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl shadow-sm" />
                <div>
                  <h3 className="font-bold text-xl text-bakery-text">{item.name}</h3>
                  <p className="text-gray-500 mt-1 font-medium">Qty: {item.quantity} x ${item.price.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <span className="font-bold text-2xl text-bakery-text">${(item.price * item.quantity).toFixed(2)}</span>
                <button onClick={() => removeItem(item.product)} className="text-red-500 hover:text-red-700 hover:scale-110 transition-all p-2 bg-red-50 rounded-full">
                  <Trash2 size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 bg-bakery-pink/20 p-8 rounded-3xl">
          <div className="text-3xl font-extrabold text-bakery-text">Total: <span className="text-bakery-primary">${total.toFixed(2)}</span></div>
          <button 
            onClick={handleCheckout}
            disabled={loading}
            className="bg-bakery-primary hover:bg-opacity-90 text-white px-10 py-4 rounded-full font-bold text-xl transition-all shadow-lg w-full md:w-auto flex justify-center items-center"
          >
            {loading ? 'Processing...' : 'Checkout securely with Stripe'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
