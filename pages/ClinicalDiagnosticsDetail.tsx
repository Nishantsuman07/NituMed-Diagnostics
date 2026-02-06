
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const ClinicalDiagnosticsDetail: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16 bg-white min-h-screen font-sans">
      {/* 1. Hero Section */}
      <section className="relative h-[400px] overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0">
          <img 
            src="https://ik.imagekit.io/NishantSuman/physician-pointing-to-organs-web-600x300.jpg" 
            alt="Clinical Diagnostics Hero" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4">
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight animate-fade-in uppercase">
            Clinical Diagnostics
          </h1>
          <p className="text-lg md:text-xl text-white font-medium max-w-3xl mx-auto leading-relaxed opacity-90">
            essential products for clinical diagnostics and point of care testing for correct and reliable diagnosis.
          </p>
        </div>
      </section>

      {/* 2. Main Title Section */}
      <section className="py-24 text-center bg-white">
        <h2 className="text-4xl md:text-6xl font-black text-[#1a1a1a] tracking-tight uppercase">
          CLINICAL DIAGNOSTIC PRODUCTS
        </h2>
      </section>

      {/* 3. About Section with Arched Image */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-lg aspect-square">
              {/* Arched image clipping using clip-path */}
              <div 
                className="w-full h-full overflow-hidden shadow-2xl transition-transform duration-700 hover:scale-[1.02]" 
                style={{ clipPath: 'path("M0,200 C0,100 100,0 250,0 C400,0 500,100 500,200 L500,500 L0,500 Z")' }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1200" 
                  alt="Diagnostic Software" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Accent Border / Frame */}
              <div 
                className="absolute inset-[-12px] -z-10 border-4 border-blue-50"
                style={{ clipPath: 'path("M0,200 C0,100 100,0 250,0 C400,0 500,100 500,200 L500,500 L0,500 Z")' }}
              ></div>
            </div>
          </div>
          <div className="lg:w-1/2 text-right">
            <h3 className="text-4xl md:text-5xl font-bold text-[#003153] mb-4">Clinical Diagnostics</h3>
            <h4 className="text-2xl font-bold text-green-700 mb-8 border-r-4 border-green-700 pr-4">What is Clinical Diagnostics?</h4>
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg text-right">
              <p>
                Clinical diagnostics is the process of identifying diseases or medical conditions through a combination of tests, procedures, and evaluations. It involves analyzing a patient's symptoms, medical history, and conducting laboratory tests, imaging studies, or physical examinations.
              </p>
              <p>
                The goal is to accurately diagnose the condition, understand its nature, and assess its severity. This information is crucial for guiding treatment decisions and monitoring the disease's progression. Early and accurate clinical diagnostics help in providing effective care, improving health outcomes, and preventing complications.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Product Synopsys */}
      <section className="py-32 bg-gray-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-7xl font-black text-gray-900 mb-24 tracking-tight uppercase">
            PRODUCT SYNOPSYS
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Bio-Chemistry */}
            <div className="relative rounded-[2rem] overflow-hidden group h-[500px] shadow-xl border border-white">
              <img 
                src="https://ik.imagekit.io/NishantSuman/Biochemistry-in-the-Modern-Era.jpg" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.6] group-hover:scale-110 transition-transform duration-1000" 
                alt="Bio-Chemistry"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <h3 className="text-3xl font-bold text-white mb-4 border-b-2 border-white pb-2">Bio-Chemistry</h3>
                <Link to="/contact" className="text-white text-sm font-bold underline hover:text-blue-200 transition-colors uppercase tracking-widest">Know More</Link>
              </div>
            </div>
            {/* Immunology */}
            <div className="relative rounded-[2rem] overflow-hidden group h-[500px] shadow-xl border border-white">
              <img 
                src="https://ik.imagekit.io/NishantSuman/AdobeStock_336670696.png" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.6] group-hover:scale-110 transition-transform duration-1000" 
                alt="Immunology"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <h3 className="text-3xl font-bold text-white mb-4 border-b-2 border-white pb-2">Immunology</h3>
                <Link to="/contact" className="text-white text-sm font-bold underline hover:text-blue-200 transition-colors uppercase tracking-widest">Know More</Link>
              </div>
            </div>
            {/* Hematology */}
            <div className="relative rounded-[2rem] overflow-hidden group h-[500px] shadow-xl border border-white">
              <img 
                src="https://ik.imagekit.io/NishantSuman/GettyImages-1183390789_hero-1024x575.webp" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.6] group-hover:scale-110 transition-transform duration-1000" 
                alt="Hematology"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <h3 className="text-3xl font-bold text-white mb-4 border-b-2 border-white pb-2">Hematology</h3>
                <Link to="/contact" className="text-white text-sm font-bold underline hover:text-blue-200 transition-colors uppercase tracking-widest">Know More</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Gallery Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-7xl font-black text-gray-900 mb-4 tracking-tight uppercase">
            GALLERY
          </h2>
          <p className="text-gray-500 font-medium text-lg mb-20">Explore our essential and high quality clinical Diagnostic products.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {/* Left Column Stack */}
            <div className="space-y-6">
              <img src="https://ik.imagekit.io/NishantSuman/GettyImages-1183390789_hero-1024x575.webp" alt="Gallery 1" className="w-full h-[280px] object-cover rounded-[2rem] shadow-lg" />
              <img src="https://ik.imagekit.io/NishantSuman/chemist-researcher-injecting-strawberry-with-organic-dna-liquid-while-working-pharmaceutical-farming-laboratory_482257-2126.avif" alt="Gallery 2" className="w-full h-[280px] object-cover rounded-[2rem] shadow-lg" />
            </div>
            
            {/* Center Tall Image */}
            <div className="h-full">
              <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=800" alt="Gallery Center" className="w-full h-full object-cover rounded-[3rem] shadow-2xl transition-transform hover:scale-[1.01]" />
            </div>

            {/* Right Column Stack */}
            <div className="space-y-6">
              <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=600" alt="Gallery 3" className="w-full h-[280px] object-cover rounded-[2rem] shadow-lg" />
              <img src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?auto=format&fit=crop&q=80&w=600" alt="Gallery 4" className="w-full h-[280px] object-cover rounded-[2rem] shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Back Button */}
      <div className="py-20 text-center bg-gray-50 border-t border-gray-100">
        <Link 
          to="/products" 
          className="inline-flex items-center gap-4 text-gray-900 font-black text-xl hover:text-blue-600 transition-all hover:gap-6 group"
        >
          <ArrowLeft className="w-6 h-6 group-hover:scale-125 transition-transform" /> Back to All Products
        </Link>
      </div>
    </div>
  );
};

export default ClinicalDiagnosticsDetail;
