
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const CriticalCareDetail: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16 bg-white min-h-screen font-sans">
      {/* 1. Hero Section */}
      <section className="relative h-[450px] overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1920" 
            alt="Critical Care Hero" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 uppercase tracking-tight animate-fade-in">
            Critical Care
          </h1>
          <p className="text-lg md:text-xl text-white font-medium max-w-2xl mx-auto leading-relaxed opacity-90">
            Provide advanced critical care solutions that ensure the best outcomes in life-threatening situations. Trust our technology to deliver precision and reliability when every second counts.
          </p>
        </div>
      </section>

      {/* 2. Products Header */}
      <section className="py-20 text-center bg-white">
        <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight uppercase border-b-4 border-gray-100 pb-10 inline-block px-12">
          CRITICAL CARE PRODUCTS
        </h2>
      </section>

      {/* 3. About Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h3 className="text-4xl md:text-5xl font-bold text-[#003153] mb-4">About Critical Care</h3>
            <h4 className="text-2xl font-bold text-[#00667e] mb-10 border-l-4 border-[#00667e] pl-4">What is Critical care Diagnostics?</h4>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              Critical care diagnostics refers to the medical testing and monitoring used to assess and manage patients in critical or life-threatening conditions. It involves the use of advanced technologies and tests to quickly identify the underlying causes of severe illnesses or injuries.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              This includes monitoring vital signs (heart rate, blood pressure, oxygen levels), laboratory tests (blood, urine, and other samples), imaging (X-rays, CT scans), and specialized tools like electrocardiograms (ECGs) or echocardiograms. The goal is to provide timely information for clinicians to make rapid, informed decisions and deliver appropriate care to improve patient outcomes.
            </p>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-lg aspect-square group">
              {/* Jagged / Starburst clipping using clip-path */}
              <div 
                className="w-full h-full overflow-hidden transition-transform duration-700 group-hover:scale-105" 
                style={{
                  clipPath: 'polygon(50% 0%, 61% 10%, 75% 10%, 75% 25%, 90% 25%, 90% 39%, 100% 50%, 90% 61%, 90% 75%, 75% 75%, 75% 90%, 61% 90%, 50% 100%, 39% 90%, 25% 90%, 25% 75%, 10% 75%, 10% 61%, 0% 50%, 10% 39%, 10% 25%, 25% 25%, 25% 10%, 39% 10%)'
                }}
              >
                <img 
                  src="https://ik.imagekit.io/NishantSuman/d0873975-b85a-44a9-9658-83e068741889_large-AR0Mo7lZqVcNz796.avif" 
                  alt="Laboratory Professional" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative accent behind */}
              <div 
                className="absolute inset-0 -z-10 bg-[#003153]/10 scale-110" 
                style={{
                  clipPath: 'polygon(50% 0%, 61% 10%, 75% 10%, 75% 25%, 90% 25%, 90% 39%, 100% 50%, 90% 61%, 90% 75%, 75% 75%, 75% 90%, 61% 90%, 50% 100%, 39% 90%, 25% 90%, 25% 75%, 10% 75%, 10% 61%, 0% 50%, 10% 39%, 10% 25%, 25% 25%, 25% 10%, 39% 10%)'
                }}
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product Synopsys */}
      <section className="py-32 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-7xl font-black text-gray-900 mb-24 tracking-tight uppercase">
            PRODUCT SYNOPSYS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Ventilators Card */}
            <div className="relative rounded-[3rem] overflow-hidden group h-[500px] shadow-2xl border border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=1200" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.7] group-hover:scale-110 transition-transform duration-1000" 
                alt="Ventilators"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex flex-col items-center justify-center p-8">
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 border-b-4 border-white pb-3 uppercase tracking-widest text-shadow-lg">
                  VENTILATORS
                </h3>
                <Link 
                  to="/contact" 
                  className="text-white font-black text-xl hover:text-blue-300 transition-colors bg-white/10 backdrop-blur-md px-10 py-3 rounded-full border border-white/20"
                >
                  Know More
                </Link>
              </div>
            </div>
            {/* ABG Analysers Card */}
            <div className="relative rounded-[3rem] overflow-hidden group h-[500px] shadow-2xl border border-white/20">
              <img 
                src="https://ik.imagekit.io/NishantSuman/RAPIDLab348EX_wBarcode_Screen_02_1800000000173667.webp" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.7] group-hover:scale-110 transition-transform duration-1000" 
                alt="ABG Analysers"
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex flex-col items-center justify-center p-8">
                <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 border-b-4 border-white pb-3 uppercase tracking-widest text-shadow-lg">
                  ABG ANALYSERS
                </h3>
                <Link 
                  to="/contact" 
                  className="text-white font-black text-xl hover:text-blue-300 transition-colors bg-white/10 backdrop-blur-md px-10 py-3 rounded-full border border-white/20"
                >
                  Know More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Contact Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold text-[#00667e] uppercase mb-4 tracking-tight">CONTACT US</h2>
            <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">
              For inquiries related to ventilator and ABG analyser please reach out to our team
            </p>
           </div>
           
           <div className="flex flex-col lg:flex-row gap-16 items-stretch">
             <div className="lg:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200" 
                  alt="Medical Team" 
                  className="w-full h-full min-h-[500px] object-cover rounded-[4rem] shadow-2xl transition-transform hover:scale-[1.01] duration-500"
                />
             </div>
             <div className="lg:w-1/2 bg-gray-50 rounded-[4rem] p-10 md:p-16 border border-gray-100 flex flex-col justify-center shadow-lg">
                <form className="space-y-8">
                  <div>
                    <label className="block text-sm font-black text-gray-800 mb-3 uppercase tracking-widest">Name*</label>
                    <input 
                      type="text" 
                      placeholder="Your full name here" 
                      className="w-full px-8 py-5 rounded-2xl border border-gray-200 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white text-lg" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-black text-gray-800 mb-3 uppercase tracking-widest">Email*</label>
                    <input 
                      type="email" 
                      placeholder="Your email address here" 
                      className="w-full px-8 py-5 rounded-2xl border border-gray-200 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white text-lg" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-black text-gray-800 mb-3 uppercase tracking-widest">Message / Inquiry*</label>
                    <textarea 
                      rows={5} 
                      placeholder="Type your message here" 
                      className="w-full px-8 py-5 rounded-2xl border border-gray-200 outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all bg-white resize-none text-lg"
                    ></textarea>
                  </div>
                  <button className="bg-[#1e67d2] text-white px-16 py-5 rounded-full font-black text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 hover:-translate-y-1 transform w-full lg:w-fit self-center lg:self-start">
                    Submit
                  </button>
                </form>
             </div>
           </div>
        </div>
      </section>

      {/* Footer Navigation */}
      <div className="py-16 text-center bg-gray-50 border-t border-gray-100">
        <Link 
          to="/products" 
          className="inline-flex items-center gap-4 text-gray-900 font-black text-xl hover:text-blue-600 transition-all hover:gap-6 group"
        >
          <ArrowLeft className="w-6 h-6 group-hover:scale-125 transition-transform" /> Back to All Products
        </Link>
      </div>

      <style>{`
        .text-shadow-lg {
          text-shadow: 0 4px 12px rgba(0,0,0,0.5);
        }
      `}</style>
    </div>
  );
};

export default CriticalCareDetail;
