
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Filter } from 'lucide-react';
import { PRODUCTS } from '../constants.ts';

const Products: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-900 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Product Catalog</h1>
          <p className="text-xl text-blue-100 max-w-2xl">
            Explore our comprehensive range of clinical diagnostics, life support systems, and laboratory reagents.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-24">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-10 mb-12">
          {/* Controls */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search products..." 
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
              />
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button className="flex items-center justify-center gap-2 bg-gray-50 hover:bg-gray-100 px-6 py-3 rounded-2xl text-gray-700 font-semibold flex-1 md:flex-none">
                <Filter className="w-5 h-5" /> Filter
              </button>
              <select className="bg-gray-50 hover:bg-gray-100 px-6 py-3 rounded-2xl text-gray-700 font-semibold border-0 outline-none flex-1 md:flex-none">
                <option>All Categories</option>
                <option>Diagnostics</option>
                <option>Biotechnology</option>
                <option>Pathology</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PRODUCTS.map((product) => (
              <Link 
                key={product.id} 
                to={`/product/${product.slug}`}
                className="group flex flex-col h-full bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:border-blue-100 transition-all duration-300"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-lg bg-white/90 backdrop-blur-sm text-blue-600 text-xs font-bold uppercase tracking-wider shadow-sm">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 mb-8 flex-grow leading-relaxed">
                    {product.shortDesc}
                  </p>
                  <div className="flex items-center text-blue-600 font-bold">
                    View Specifications <ArrowRight className="ml-2 w-5 h-5 transform transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
