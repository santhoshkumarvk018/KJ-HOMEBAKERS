import React, { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import useCartStore from '../store/useCartStore';

const Success = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const clearCart = useCartStore(state => state.clearCart);

  useEffect(() => {
    if (sessionId) {
      clearCart();
    }
  }, [sessionId, clearCart]);

  return (
    <div className="bg-white min-h-screen pt-48 pb-24">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-5xl font-extrabold text-bakery-text mb-6">Payment Successful!</h1>
        <p className="text-xl text-gray-600 mb-10 font-medium">Thank you for your order. We are preparing your delicious baked goods.</p>
        {sessionId && (
          <p className="text-sm text-gray-400 mb-10 break-all bg-gray-50 p-4 rounded-xl border border-gray-100">Order reference: {sessionId}</p>
        )}
        <Link to="/" className="bg-bakery-primary hover:bg-opacity-90 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-lg">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Success;
