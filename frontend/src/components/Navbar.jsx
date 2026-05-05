import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import useCartStore from '../store/useCartStore';

const Navbar = () => {
  const items = useCartStore(state => state.items);
  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Stores', path: '/stores' },
    { name: 'Menu', path: '/menu' },
    { name: 'Projects', path: '/projects' },
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <nav className="absolute top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-transparent">
      <Link to="/" className="text-2xl font-bold text-bakery-text flex items-center gap-2">
        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2C8.686 2 6 4.686 6 8C6 8.528 6.068 9.043 6.196 9.535C4.331 10.323 3 12.164 3 14.333C3 17.279 5.388 19.667 8.333 19.667H15.667C18.612 19.667 21 17.279 21 14.333C21 12.164 19.669 10.323 17.804 9.535C17.932 9.043 18 8.528 18 8C18 4.686 15.314 2 12 2Z" fill="#fae5eb" />
          <path d="M12 22V19" stroke="#5c1e06"/><path d="M8 22V19" stroke="#5c1e06"/><path d="M16 22V19" stroke="#5c1e06"/>
        </svg>
        Bakes
      </Link>
      
      <div className="hidden md:flex gap-8 items-center text-sm font-semibold text-bakery-text">
        {navLinks.map((link) => (
          <Link 
            key={link.name} 
            to={link.path} 
            className={`transition ${location.pathname === link.path ? 'border-b-[3px] border-bakery-primary text-bakery-primary pb-1' : 'hover:text-bakery-primary border-b-[3px] border-transparent pb-1'}`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex gap-6 items-center">
        <Link to="/menu" className="relative text-bakery-text hover:text-bakery-primary transition">
          <ShoppingCart size={24} />
          {itemCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              {itemCount}
            </span>
          )}
        </Link>
        <Link to="/menu" className="bg-bakery-primary text-white px-8 py-3 rounded-full font-bold text-sm hover:opacity-90 transition shadow-md">
          Shop Now
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
