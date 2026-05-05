import React, { useEffect, useState } from 'react';
import axios from 'axios';
import useCartStore from '../store/useCartStore';

const Menu = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { items, addItem, decrementItem, removeItem, clearCart } = useCartStore();
  
  const cartTotalQuantity = items.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotalPrice = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/products`);
        // If API is empty, fallback
        if (data.length === 0) throw new Error('Empty');
        setProducts(data);
      } catch (error) {
        setProducts([
          { _id: '1', name: 'Waffle with Berries', price: 6.50, category: 'Waffle', imageUrl: 'https://images.unsplash.com/photo-1562376552-0d160a2f14b5?auto=format&fit=crop&q=80&w=600' },
          { _id: '2', name: 'Vanilla Bean Crème Brûlée', price: 7.00, category: 'Crème Brûlée', imageUrl: 'https://images.unsplash.com/photo-1473691955023-da1c49c95c78?auto=format&fit=crop&q=80&w=600' },
          { _id: '3', name: 'Macaron Mix of Five', price: 8.00, category: 'Macaron', imageUrl: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&q=80&w=600' },
          { _id: '4', name: 'Classic Tiramisu', price: 5.50, category: 'Tiramisu', imageUrl: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&q=80&w=600' },
          { _id: '5', name: 'Pistachio Baklava', price: 4.00, category: 'Baklava', imageUrl: 'https://images.unsplash.com/photo-1599321955726-e04842650d80?auto=format&fit=crop&q=80&w=600' },
          { _id: '6', name: 'Lemon Meringue Pie', price: 5.00, category: 'Pie', imageUrl: 'https://images.unsplash.com/photo-1514056052883-d017fddd0426?auto=format&fit=crop&q=80&w=600' },
          { _id: '7', name: 'Red Velvet Cake', price: 4.50, category: 'Cake', imageUrl: 'https://images.unsplash.com/photo-1586788224331-947f68671caf?auto=format&fit=crop&q=80&w=600' },
          { _id: '8', name: 'Salted Caramel Brownie', price: 3.00, category: 'Brownie', imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600' },
          { _id: '9', name: 'Vanilla Panna Cotta', price: 12.00, category: 'Panna Cotta', imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleConfirmOrder = () => {
    setIsModalOpen(true);
  };

  const startNewOrder = () => {
    clearCart();
    setIsModalOpen(false);
  };

  if (loading) return <div className="min-h-screen pt-32 text-center text-xl">Loading menu...</div>;

  return (
    <div className="bg-[#fcf8f5] min-h-screen pt-32 pb-24 font-sans text-[#260f08]">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-8">
        
        {/* Left Side - Products Grid */}
        <div>
          <h1 className="text-4xl font-extrabold mb-8 text-[#260f08]">Desserts</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 gap-y-10">
            {products.map(product => {
              const cartItem = items.find(i => i.product === product._id);
              const quantity = cartItem ? cartItem.quantity : 0;
              const isSelected = quantity > 0;

              return (
                <div key={product._id} className="flex flex-col">
                  {/* Image Container */}
                  <div className={`relative rounded-xl overflow-visible mb-8 aspect-square ${isSelected ? 'ring-2 ring-[#c73a0f]' : ''}`}>
                    <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover rounded-xl" />
                    
                    {/* Add to Cart / Quantity Button */}
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-40 z-10">
                      {!isSelected ? (
                        <button 
                          onClick={() => addItem(product)}
                          className="w-full bg-white border border-[#ad8985] text-[#260f08] font-bold py-2.5 rounded-full flex items-center justify-center gap-2 hover:border-[#c73a0f] hover:text-[#c73a0f] transition-colors shadow-sm"
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 21 20" fill="none">
                            <path d="M6.58336 4.58333V2.91667C6.58336 2.03333 7.2167 1.25 8.08336 1.08333C9.3667 0.833333 10.5834 1.81667 10.5834 3.08333V4.58333H14.1667C14.8667 4.58333 15.3334 5.23333 15.1667 5.9L13.7834 12.8333C13.6001 13.75 12.8001 14.4167 11.8667 14.4167H4.2167C3.28336 14.4167 2.48336 13.75 2.30003 12.8333L0.916698 5.9C0.750031 5.23333 1.2167 4.58333 1.9167 4.58333H6.58336ZM4.9167 4.58333H6.58336V3.08333C6.58336 2.61667 6.2167 2.25 5.75003 2.25C5.28336 2.25 4.9167 2.61667 4.9167 3.08333V4.58333ZM12.0834 6.66667H10.4167V8.33333H12.0834V6.66667ZM6.58336 6.66667H4.9167V8.33333H6.58336V6.66667ZM11.4167 4.58333H10.5834V3.08333C10.5834 2.61667 10.2167 2.25 9.75003 2.25C9.28336 2.25 8.9167 2.61667 8.9167 3.08333V4.58333H11.4167Z" fill="#C73B0F"/>
                          </svg>
                          Add to Cart
                        </button>
                      ) : (
                        <div className="w-full bg-[#c73a0f] text-white font-bold py-2.5 rounded-full flex items-center justify-between px-4 shadow-sm">
                          <button onClick={() => decrementItem(product._id)} className="w-5 h-5 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#c73a0f] transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="2" viewBox="0 0 10 2" fill="currentColor"><path d="M0 .375h10v1.25H0V.375Z"/></svg>
                          </button>
                          <span>{quantity}</span>
                          <button onClick={() => addItem(product)} className="w-5 h-5 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#c73a0f] transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M10 4.375H5.625V0h-1.25v4.375H0v1.25h4.375V10h1.25V5.625H10v-1.25Z"/></svg>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Text Details */}
                  <div className="mt-6">
                    <p className="text-[#ad8985] text-sm mb-1 font-medium">{product.category}</p>
                    <h3 className="text-[#260f08] font-bold text-lg mb-1">{product.name}</h3>
                    <p className="text-[#c73a0f] font-bold">${product.price.toFixed(2)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side - Cart */}
        <div>
          <div className="bg-white rounded-xl p-6 shadow-sm sticky top-32">
            <h2 className="text-[#c73a0f] font-extrabold text-2xl mb-6">Your Cart ({cartTotalQuantity})</h2>
            
            {items.length === 0 ? (
              <div className="text-center py-10 text-[#ad8985] font-medium flex flex-col items-center">
                <svg className="w-32 h-32 mb-4 opacity-50" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="24" y="40" width="80" height="60" rx="4" stroke="#ad8985" strokeWidth="4" fill="#fcf8f5"/>
                  <path d="M40 40V30C40 18.9543 48.9543 10 60 10V10C71.0457 10 80 18.9543 80 30V40" stroke="#ad8985" strokeWidth="4" strokeLinecap="round"/>
                </svg>
                <p>Your added items will appear here</p>
              </div>
            ) : (
              <div>
                <div className="flex flex-col gap-4">
                  {items.map(item => (
                    <div key={item.product} className="flex justify-between items-center border-b border-[#f4edeb] pb-4">
                      <div>
                        <h4 className="font-bold text-[#260f08] mb-1">{item.name}</h4>
                        <div className="flex gap-4 text-sm font-medium">
                          <span className="text-[#c73a0f]">{item.quantity}x</span>
                          <span className="text-[#ad8985]">@ ${item.price.toFixed(2)}</span>
                          <span className="text-[#87635a] font-bold">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                      <button onClick={() => removeItem(item.product)} className="w-5 h-5 rounded-full border-2 border-[#ad8985] text-[#ad8985] flex items-center justify-center hover:border-[#260f08] hover:text-[#260f08] transition-colors shrink-0">
                         <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="currentColor"><path d="M8.375 9.375 5 6 1.625 9.375l-1-1L4 5 .625 1.625l1-1L5 4 8.375.625l1 1L6 5l3.375 3.375-1 1Z"/></svg>
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-center py-6">
                  <span className="text-[#260f08] text-sm font-medium">Order Total</span>
                  <span className="font-extrabold text-3xl text-[#260f08]">${cartTotalPrice.toFixed(2)}</span>
                </div>

                <div className="bg-[#fcf8f5] rounded-lg p-4 flex items-center justify-center gap-2 mb-6 text-sm text-[#260f08]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="21" height="20" fill="none" viewBox="0 0 21 20"><path fill="#1EA575" d="M8 18.75H6.125V17.5H8V18.75ZM15.125 18.75H11.375V17.5H15.125V18.75ZM15.833 11.25V15H17.083V11.25H15.833ZM18.333 11.25H19.583V15H18.333V11.25ZM11.167 1.25H8.667v2.5h2.5V1.25ZM14.917 2.083l-1.768 1.768 1.768 1.768 1.768-1.768-1.768-1.768ZM5.583 3.851 3.815 2.083 2.047 3.851 3.815 5.62l1.768-1.769ZM18.958 8.125l-2.083-2.083-1.768 1.768 2.083 2.083 1.768-1.768ZM3.5 9.893 1.732 8.125.671 9.186l1.768 1.768 1.061-1.061ZM12.792 10.667l-4.5 4.5-2.084-2.084-1.768 1.768 3.852 3.852 6.268-6.268-1.768-1.768Z"/></svg>
                  This is a <span className="font-bold">carbon-neutral</span> delivery
                </div>

                <button onClick={handleConfirmOrder} className="w-full bg-[#c73a0f] hover:bg-[#a62f0a] text-white font-bold py-4 rounded-full transition-colors">
                  Confirm Order
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal Overlay */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-10 max-w-lg w-full transform transition-all shadow-2xl">
            <svg className="w-12 h-12 text-[#1EA575] mb-6" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="23" stroke="#1EA575" strokeWidth="2"/>
              <path d="M14 24L21 31L34 17" stroke="#1EA575" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <h2 className="text-4xl font-extrabold text-[#260f08] mb-2 leading-tight">Order<br/>Confirmed</h2>
            <p className="text-[#ad8985] mb-8 font-medium">We hope you enjoy your food!</p>
            
            <div className="bg-[#fcf8f5] rounded-xl p-6 mb-8">
              <div className="max-h-60 overflow-y-auto pr-2 flex flex-col gap-4 mb-4">
                {items.map(item => (
                  <div key={item.product} className="flex items-center gap-4 border-b border-[#f4edeb] pb-4">
                    <img src={item.image} alt={item.name} className="w-14 h-14 rounded-md object-cover" />
                    <div className="flex-1">
                      <h4 className="font-bold text-[#260f08] text-sm mb-1 truncate max-w-[200px]">{item.name}</h4>
                      <div className="flex gap-4 text-sm font-medium">
                        <span className="text-[#c73a0f]">{item.quantity}x</span>
                        <span className="text-[#ad8985]">@ ${item.price.toFixed(2)}</span>
                      </div>
                    </div>
                    <span className="font-bold text-[#260f08]">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-between items-center pt-2">
                <span className="text-[#260f08] text-sm font-medium">Order Total</span>
                <span className="font-extrabold text-3xl text-[#260f08]">${cartTotalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button onClick={startNewOrder} className="w-full bg-[#c73a0f] hover:bg-[#a62f0a] text-white font-bold py-4 rounded-full transition-colors">
              Start New Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Menu;
