
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { PRODUCTS } from '../constants.ts';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsOpen(false);
    setDropdownOpen(false);
  }, [location]);

  const navbarClasses = "fixed top-0 w-full z-50 bg-white shadow-md py-1 transition-all duration-300";
  const linkClasses = (path: string) => 
    `font-semibold tracking-wide transition-colors hover:text-[#5a9ba6] ${location.pathname === path ? 'text-blue-700' : 'text-gray-900'}`;

  return (
    <nav className={navbarClasses}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo shifted to the extreme left */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center transition-opacity hover:opacity-90">
              <img 
                src="https://ik.imagekit.io/NishantSuman/a05e940f-3fad-4f05-a6e6-7b0582dbe8ed.png" 
                alt="NituMed Diagnostics" 
                className="h-14 w-auto"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-10">
            <Link to="/" className={linkClasses('/')}>Home</Link>
            
            <div className="relative group">
              <button 
                className="flex items-center font-semibold tracking-wide transition-colors hover:text-[#5a9ba6] text-gray-900"
                onMouseEnter={() => setDropdownOpen(true)}
              >
                Products <ChevronDown className="ml-1 w-4 h-4" />
              </button>
              
              <div 
                className={`absolute left-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 transition-all duration-300 transform origin-top-left ${dropdownOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}`}
                onMouseLeave={() => setDropdownOpen(false)}
              >
                <div className="py-3 px-2">
                  {PRODUCTS.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.slug}`}
                      className="block px-4 py-3 text-sm font-medium text-gray-700 rounded-xl hover:bg-blue-50 hover:text-[#003153] transition-colors mb-1 last:mb-0"
                    >
                      {product.title}
                    </Link>
                  ))}
                  <div className="mt-2 pt-2 border-t border-gray-50">
                    <Link
                      to="/products"
                      className="block px-4 py-3 text-sm font-bold text-[#5a9ba6] hover:bg-gray-50 rounded-xl transition-colors"
                    >
                      View All Products
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link to="/services" className={linkClasses('/services')}>Services</Link>
            <Link to="/contact" className={linkClasses('/contact')}>Contact</Link>
            
            <Link to="/products" className="px-8 py-3 rounded-full font-bold transition-all shadow-lg hover:shadow-blue-300/40 bg-[#003153] text-white hover:bg-[#004163]">
              Explore
            </Link>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-900 p-2 hover:bg-black/5 rounded-lg transition-colors">
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden bg-white fixed inset-x-0 top-0 h-screen transition-transform duration-500 transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b border-gray-50">
          <img 
            src="https://ik.imagekit.io/NishantSuman/a05e940f-3fad-4f05-a6e6-7b0582dbe8ed.png" 
            alt="NituMed Diagnostics" 
            className="h-12 w-auto"
          />
          <button onClick={() => setIsOpen(false)} className="text-gray-800 p-2 hover:bg-gray-100 rounded-lg">
            <X className="w-8 h-8" />
          </button>
        </div>
        <div className="px-8 py-10 space-y-8 overflow-y-auto h-[calc(100vh-80px)]">
          <Link to="/" className="block text-2xl font-bold text-gray-900 border-l-4 border-blue-600 pl-4">Home</Link>
          <div className="space-y-6">
            <p className="text-xs font-bold text-[#5a9ba6] uppercase tracking-[0.2em] mb-4">Product Categories</p>
            {PRODUCTS.map((p) => (
              <Link key={p.id} to={`/product/${p.slug}`} className="block text-xl font-medium text-gray-700 pl-4 hover:text-blue-600 transition-colors">{p.title}</Link>
            ))}
          </div>
          <Link to="/services" className="block text-2xl font-bold text-gray-900 border-l-4 border-transparent pl-4 hover:border-blue-600 transition-all">Services</Link>
          <Link to="/contact" className="block text-2xl font-bold text-gray-900 border-l-4 border-transparent pl-4 hover:border-blue-600 transition-all">Contact</Link>
          <div className="pt-8">
             <Link to="/products" className="block w-full py-5 bg-[#003153] text-white text-center rounded-2xl font-bold text-xl shadow-xl shadow-blue-900/20">
              Get Started
             </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
