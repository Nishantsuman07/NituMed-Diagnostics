
import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Download, 
  CheckCircle,
  ArrowLeft
} from 'lucide-react';
import { PRODUCTS } from '../constants.ts';

const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <Link to="/products" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold">Back to Products</Link>
        </div>
      </div>
    );
  }

  const relatedProducts = PRODUCTS.filter(p => p.id !== product.id && p.slug !== 'instapreserve').slice(0, 3);

  return (
    <div className="pt-16 bg-white min-h-screen">
      {/* 1. Hero Banner */}
      <section className="relative h-[400px] overflow-hidden flex items-center bg-[#0d1b2a]">
        <div className="absolute inset-0">
          <img 
            src="https://ik.imagekit.io/NishantSuman/picture1-Awv85BKx5zfkMpXO.avif" 
            alt="Scientific Header" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in">
            {product.title}
          </h1>
        </div>
      </section>

      {/* 2. Main Overview Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          {/* Content Left */}
          <div className="lg:w-3/5">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">{product.title}</h2>
            <p className="text-[#5a9ba6] font-bold text-lg mb-8 tracking-wide uppercase tracking-[0.1em]">{product.category}</p>
            
            <p className="text-gray-600 leading-relaxed text-lg mb-10">
              {product.longDesc}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-8">
              {product.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-1 shrink-0" />
                  <span className="text-gray-800 font-medium">{feature.replace(/\*\*/g, '').split(' --- ')[0]}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image Right */}
          <div className="lg:w-2/5 flex flex-col items-center">
            <div className="relative w-full max-w-md bg-white rounded-3xl p-4 shadow-2xl overflow-hidden border border-gray-100 mb-8">
               <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-auto object-contain rounded-2xl"
              />
            </div>

            <div className="w-full p-8 bg-gray-50 rounded-3xl border border-gray-100">
               <h3 className="text-xl font-bold mb-6 text-gray-900">Technical Data</h3>
               <div className="space-y-4">
                 {product.specs.map((s, i) => (
                   <div key={i} className="flex justify-between border-b border-gray-200 pb-3 last:border-0">
                     <span className="text-gray-500 font-medium">{s.split(': ')[0]}</span>
                     <span className="font-bold text-gray-900 text-right ml-4">{s.split(': ')[1]}</span>
                   </div>
                 ))}
               </div>
               <button className="w-full mt-10 bg-[#003153] text-white py-4 rounded-full font-bold shadow-lg hover:bg-blue-900 transition-all flex items-center justify-center gap-3 group">
                 <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" /> Download PDF Data Sheet
               </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Solutions */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-gray-900 mb-12">Related Solutions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {relatedProducts.map((p) => (
              <Link 
                key={p.id} 
                to={`/product/${p.slug}`}
                className="group bg-white rounded-3xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all"
              >
                <div className="h-48 overflow-hidden">
                  <img src={p.image} alt={p.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{p.title}</h4>
                  <p className="text-sm text-gray-600 line-clamp-2">{p.shortDesc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
