import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const signatureItems = [
    { id: 1, name: 'Cup cake', image: 'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=600' },
    { id: 2, name: 'Pudding', image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600' },
    { id: 3, name: 'Donut', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600' },
    { id: 4, name: 'Pastry', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600' },
    { id: 5, name: 'Croissant', image: 'https://images.unsplash.com/photo-1555507036-ab1f40ce88cb?auto=format&fit=crop&q=80&w=600' }
  ];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/products`);
        setProducts(data);
      } catch (error) {
        console.log('Using fallback dummy data');
        setProducts([
          { _id: '1', name: 'Artisan Sourdough', price: 8.50, category: 'Breads', imageUrl: 'https://images.unsplash.com/photo-1585478259715-876a6a81fa08?auto=format&fit=crop&q=80&w=800' },
          { _id: '2', name: 'Chocolate Croissant', price: 4.50, category: 'Pastries', imageUrl: 'https://images.unsplash.com/photo-1549903072-7e6e0bedb7fb?auto=format&fit=crop&q=80&w=800' },
          { _id: '3', name: 'Strawberry Tart', price: 6.00, category: 'Desserts', imageUrl: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&q=80&w=800' },
          { _id: '4', name: 'Classic Baguette', price: 3.50, category: 'Breads', imageUrl: 'https://images.unsplash.com/photo-1597079910443-60c43fc4f729?auto=format&fit=crop&q=80&w=800' },
        ]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) return <div className="text-center py-20 text-xl font-medium">Baking fresh data...</div>;

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="relative pt-40 pb-20 lg:pt-48 lg:pb-32 overflow-hidden w-full">
        {/* Soft Pink Curvy Background Shape */}
        <div className="absolute top-0 left-0 w-[120%] h-[120%] lg:w-[65%] lg:h-[135%] bg-bakery-pink lg:rounded-br-[150px] -z-10 -translate-y-10 lg:-translate-y-20 transform -rotate-2"></div>
        
        <div className="max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Left Content */}
          <div className="max-w-lg pt-10">
            <h1 className="text-5xl lg:text-7xl font-extrabold text-bakery-text leading-[1.1] mb-6 tracking-tight">
              Where Every Bite<br/>Feels Like Home
            </h1>
            <p className="text-gray-800 text-lg mb-10 leading-relaxed pr-8 font-medium">
              Welcome to our bakery, where every loaf, cake, and pastry is made fresh with love and the finest ingredients.
            </p>
            <button className="bg-bakery-primary text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-opacity-90 transition shadow-xl">
              Shop Now
            </button>
          </div>
          
          {/* Right Content - Image */}
          <div className="relative flex justify-center lg:justify-end mt-12 lg:mt-0">
            {/* Background shapes behind bread */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22rem] h-[22rem] lg:w-[35rem] lg:h-[35rem] bg-[#fdf3e7] rounded-full mix-blend-multiply opacity-80 -z-10"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-[60%] -translate-y-[30%] w-[15rem] h-[15rem] lg:w-[25rem] lg:h-[25rem] bg-[#eef0f6] rounded-full mix-blend-multiply opacity-80 -z-10"></div>
            
            <img 
              src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1000" 
              alt="Bakery Basket" 
              className="w-full max-w-[550px] object-contain drop-shadow-2xl relative z-10 hover:scale-105 transition-transform duration-500 rounded-3xl"
            />
            {/* Sparkles */}
            <svg className="absolute top-10 right-10 w-6 h-6 text-yellow-500 opacity-60 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
            <svg className="absolute bottom-10 left-10 w-8 h-8 text-yellow-500 opacity-50 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
          </div>
        </div>
      </div>

      {/* Signature Items Section */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="flex items-center gap-3 mb-12">
          <h2 className="text-[2rem] font-extrabold text-bakery-text tracking-tight">Our Signature Items</h2>
          <svg className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
        </div>
        
        {/* Pills Carousel/Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {signatureItems.map((item, index) => {
            // Assigning slightly different background colors to the pills to match design variance
            const bgColors = ['bg-[#f3e8e6]', 'bg-[#f6ebd8]', 'bg-[#fae5eb]', 'bg-[#ece9f2]', 'bg-[#e8f1f2]'];
            return (
              <div key={item.id} className="flex flex-col items-center group cursor-pointer">
                <div className={`w-full aspect-[3/4] rounded-[5rem] overflow-hidden mb-5 ${bgColors[index % bgColors.length]} shadow-sm group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-2 p-3 relative`}>
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover rounded-[4rem] relative z-10" />
                </div>
                <h3 className="text-xl font-bold text-bakery-text group-hover:text-bakery-primary transition-colors">{item.name}</h3>
              </div>
            )
          })}
        </div>
      </div>

      {/* All Products Section */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <h2 className="text-[2rem] font-extrabold text-bakery-text mb-10 tracking-tight">All Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map(product => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
