
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartPulse } from 'lucide-react';
import { PRODUCTS } from '../constants.ts';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* 1. Main Hero Section (Updated with a slightly reduced headline size and larger subheadline) */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            className="w-full h-full object-cover filter brightness-[0.35]" 
            src="https://ik.imagekit.io/NishantSuman/nitu%20med%20video.mp4?updatedAt=1767953054315"
            autoPlay
            loop
            muted
            playsInline 
          />
        </div>
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 text-white text-center">
          <div className="max-w-[1500px] mx-auto flex flex-col items-center">
            {/* Headline: One line, middle aligned, font size reduced slightly from previous version */}
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-none mb-4 animate-fade-in whitespace-nowrap tracking-tighter">
              Precision In Every Procedure
            </h1>
            
            {/* Subheadline: Increased size but remains smaller than the main headline */}
            <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-[#5a9ba6] mb-8 animate-fade-in" style={{ animationDelay: '0.2s' }}>
              Empowering Healthcare.
            </h2>
            
            {/* Description: Smaller font, with border, middle aligned */}
            <div className="max-w-xl mb-12 animate-fade-in px-8 py-5 border border-white/30 rounded-2xl bg-black/20 backdrop-blur-sm" style={{ animationDelay: '0.4s' }}>
              <p className="text-sm md:text-base text-gray-200 leading-relaxed font-medium">
                Advancing medical diagnostics and life-critical infrastructure with innovative technology and unwavering reliability for facilities worldwide.
              </p>
            </div>
            
            {/* Buttons: Middle aligned */}
            <div className="flex flex-col sm:flex-row gap-6 animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <Link to="/products" className="bg-[#003153] hover:bg-[#004163] text-white px-10 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all shadow-2xl shadow-blue-900/50 transform hover:-translate-y-1">
                Explore Products <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link to="/services" className="bg-white/10 hover:bg-white/20 backdrop-blur-lg text-white border border-white/40 px-10 py-4 rounded-full font-bold text-lg flex items-center justify-center transition-all transform hover:-translate-y-1">
                Our Services
              </Link>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* 2. Integrated Nucleic Acid Testing System Section */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-[#003153]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 text-white text-left">
              <h2 className="text-5xl md:text-8xl font-serif mb-8 leading-tight drop-shadow-lg">
                Integrated Nucleic Acid Testing System
              </h2>
              <p className="text-lg md:text-xl text-gray-100 mb-10 leading-relaxed font-medium max-w-xl opacity-90">
                iNATS is the fully integrated system for Molecular Diagnostics, which combined nucleic acid extraction and PCR amplification, by using the microfluidic cartridge, preassembled to realise the fully integrated gene data analysis for the sample.
              </p>
              <Link 
                to="/product/fluoroamp-inats" 
                className="inline-block bg-white text-black px-12 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
              >
                Learn More..
              </Link>
            </div>
            <div className="lg:w-1/2 relative flex justify-center">
              <img 
                src="https://ik.imagekit.io/NishantSuman/picture1-Awv85BKx5zfkMpXO.avif" 
                alt="iNATS Device" 
                className="w-full h-auto max-w-md md:max-w-lg object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.5)] transform scale-110"
              />
              <div className="absolute top-0 right-0 w-24 h-40 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 hidden md:flex items-center justify-center overflow-hidden">
                <img 
                  src="https://ik.imagekit.io/NishantSuman/cartidge%20slot.avif" 
                  alt="Cartridge Slot" 
                  className="w-full h-full object-cover opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Synopsys Grid Section */}
      <section className="py-32 bg-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-6xl md:text-8xl font-serif text-gray-900 mb-24 tracking-tight">
            Product Synopsys
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {PRODUCTS.filter(p => p.slug !== 'fluoroamp-inats').map((product) => (
              <Link 
                key={product.id}
                to={`/product/${product.slug}`}
                className="group flex flex-col bg-[#010b1a] text-white rounded-sm overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 border border-gray-800"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-75 group-hover:brightness-100"
                  />
                </div>
                <div className="p-6 text-center flex-grow flex flex-col">
                  <h3 className="text-xl font-bold mb-4 tracking-wide group-hover:text-blue-400 transition-colors">
                    {product.title}
                  </h3>
                  <div className="text-xs text-gray-400 leading-relaxed space-y-4">
                    <p className="line-clamp-[10]">
                      {product.longDesc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[4rem] p-12 md:p-24 shadow-2xl border border-gray-100 flex flex-col md:flex-row items-center gap-20">
            <div className="md:w-1/3 text-center md:text-left">
              <div className="w-32 h-32 bg-[#003153] rounded-3xl flex items-center justify-center mb-10 mx-auto md:mx-0 rotate-6 shadow-2xl">
                <HeartPulse className="w-16 h-16 text-white" />
              </div>
              <h3 className="text-5xl font-black text-[#003153] mb-6">Our Mission</h3>
            </div>
            <div className="md:w-2/3">
              <p className="text-3xl md:text-4xl text-gray-700 leading-tight font-light italic">
                "To provide innovative medical solutions that empower healthcare professionals and improve patient outcomes globally through precision, reliability, and accessible technology."
              </p>
              <div className="mt-12 h-2 w-48 bg-[#5a9ba6] rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 gradient-blue opacity-95"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-10 tracking-tight">Ready to revolutionize your facility?</h2>
          <p className="text-2xl text-blue-100 mb-16 max-w-3xl mx-auto leading-relaxed">
            Contact our expert technical team today to discuss integrated solutions tailored to your specific diagnostic and intensive care needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-8">
            <Link to="/contact" className="bg-white text-[#003153] hover:bg-gray-100 px-14 py-5 rounded-full font-bold text-xl transition-all shadow-2xl transform hover:-translate-y-1">
              Get In Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
