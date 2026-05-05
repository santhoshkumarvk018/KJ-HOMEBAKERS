import React from 'react';
import useCartStore from '../store/useCartStore';

const ProductCard = ({ product }) => {
  const addItem = useCartStore(state => state.addItem);

  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden group">
      <div className="h-48 overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-bakery-dark mb-1">{product.name}</h3>
        <p className="text-sm text-gray-500 mb-3">{product.category}</p>
        <div className="flex justify-between items-center">
          <span className="text-xl font-bold text-bakery-primary">${product.price.toFixed(2)}</span>
          <button 
            onClick={() => addItem(product)}
            className="bg-bakery-dark hover:bg-bakery-primary text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
