
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BioTechnologyDetail: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16 bg-white min-h-screen font-sans">
      {/* 1. Hero Section */}
     <section className="relative h-[450px] overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0">
          <img 
            src="https://ik.imagekit.io/NishantSuman/Biotechnology-Desktop-HD-Wallpaper-41607.jpg" 
            alt="Critical Care Hero" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 uppercase tracking-tight animate-fade-in">
            BioTechnology
          </h1>
          <p className="text-lg md:text-xl text-white font-medium max-w-2xl mx-auto leading-relaxed opacity-90">
            cutting-edge technology in life science and molecular diagnostics solutions tailored to your research and diagnostics needs.
          </p>
        </div>
      </section>

      {/* 2. Products Section Title */}
      <section className="py-20 text-center bg-white">
        <h2 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tight uppercase border-b-4 border-gray-100 pb-10 inline-block px-12">
          BIOTECHNOLOGY PRODUCTS
        </h2>
      </section>

      {/* 3. Synopsys Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2 flex justify-center order-2 lg:order-1">
            <div className="relative p-4 border-[12px] border-blue-100 rounded-3xl">
              <img 
                src="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&q=80&w=800" 
                alt="Plant Biotechnology" 
                className="rounded-2xl shadow-xl w-full h-auto object-cover max-w-md"
              />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-600/10 -z-10 rounded-full"></div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-900/10 -z-10 rounded-full"></div>
            </div>
          </div>
          <div className="lg:w-1/2 order-1 lg:order-2">
            <h3 className="text-4xl md:text-5xl font-bold text-[#1a365d] mb-4">Biotechnology Synopsys</h3>
            <h4 className="text-2xl font-bold text-green-700 mb-8 border-l-4 border-green-700 pl-4">What is Biotechnology?</h4>
            <p className="text-gray-700 leading-relaxed text-lg mb-6">
              Biotechnology is a field of science that uses biological processes, organisms, or systems to develop products and technologies that benefit various industries, including medicine, agriculture, and environmental management. It combines principles from biology, chemistry, genetics, and engineering to solve problems and improve products.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Examples of biotechnology applications include developing medicines (like vaccines), genetically modified crops, and biofuels. Essentially, biotechnology harnesses the power of living organisms to innovate and address global challenges.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Real Time PCR System */}
      <section className="py-24 bg-gray-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-20 tracking-tight uppercase">
            REAL TIME PCR SYSTEM
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* CFX Touch */}
            <div className="relative flex flex-col items-center">
              <div 
                className="w-full bg-[#1a365d] text-white p-8 pb-12 rounded-b-[2.5rem] shadow-2xl transition-all hover:-translate-y-2"
                style={{ clipPath: 'polygon(50% 0%, 100% 15%, 100% 100%, 0% 100%, 0% 15%)' }}
              >
                <div className="mb-8 pt-10 flex justify-center">
                  <img src="https://ik.imagekit.io/NishantSuman/0.1" alt="CFX Touch" className="h-40 object-contain rounded-xl bg-white p-4" />
                </div>
                <h3 className="text-2xl font-bold mb-4 px-4 leading-tight">CFX Touch Real-Time PCR System</h3>
                <p className="text-sm text-blue-100/80 mb-6">This six-channel system combines advanced optical technology with precise thermal control.</p>
              </div>
            </div>
            {/* CFX Opus */}
            <div className="relative flex flex-col items-center">
              <div 
                className="w-full bg-[#2b6cb0] text-white p-8 pb-12 rounded-b-[2.5rem] shadow-2xl transition-all hover:-translate-y-2"
                style={{ clipPath: 'polygon(50% 0%, 100% 15%, 100% 100%, 0% 100%, 0% 15%)' }}
              >
                <div className="mb-8 pt-10 flex justify-center">
                  <img src="https://ik.imagekit.io/NishantSuman/0.2" alt="CFX Opus" className="h-40 object-contain rounded-xl bg-white p-4" />
                </div>
                <h3 className="text-2xl font-bold mb-4 px-4 leading-tight">CFX Opus Real-Time PCR System</h3>
                <p className="text-sm text-blue-100/80 mb-6">The CFX Opus System is the next evolution in qPCR from Bio-Rad. With improved thermal performance and our proprietary optical shuttle system.</p>
              </div>
            </div>
            {/* Quant Studio 5 */}
            <div className="relative flex flex-col items-center">
              <div 
                className="w-full bg-[#00b5d8] text-white p-8 pb-12 rounded-b-[2.5rem] shadow-2xl transition-all hover:-translate-y-2"
                style={{ clipPath: 'polygon(50% 0%, 100% 15%, 100% 100%, 0% 100%, 0% 15%)' }}
              >
                <div className="mb-8 pt-10 flex justify-center">
                  <img src="https://ik.imagekit.io/NishantSuman/0.3" alt="Quant Studio 5" className="h-40 object-contain rounded-xl bg-white p-4" />
                </div>
                <h3 className="text-2xl font-bold mb-4 px-4 leading-tight">Quant Studio™ 5 Real-Time PCR System</h3>
                <p className="text-sm text-blue-100/80 mb-6">The Applied Biosystems Quant Studio 5 Real-Time PCR System is designed for users who need superior performance, maximum dye versatility.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Thermal Cycles */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-20 tracking-tight uppercase">
            THERMAL CYCLES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* T100 */}
            <div className="relative flex flex-col items-center">
              <div 
                className="w-full bg-[#1e1b4b] text-white p-8 pb-12 shadow-2xl transition-all hover:-translate-y-2 rounded-b-3xl"
                style={{ clipPath: 'ellipse(100% 100% at 50% 100%)' }}
              >
                {/* Custom top-arch wrapper for specific visual effect */}
              </div>
              <div className="w-full bg-[#1e1b4b] text-white p-8 pb-12 rounded-[3rem] mt-[-50px] shadow-2xl">
                <div className="mb-8 flex justify-center">
                  <img src="https://ik.imagekit.io/NishantSuman/0.1" alt="T100" className="h-32 object-contain rounded-xl bg-white p-2" />
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">T100 Thermal Cycler</h3>
                <p className="text-sm text-gray-300 leading-relaxed">The 96-well T100 PCR thermal cycler offers an intuitive touch screen and reliable performance in a compact footprint.</p>
              </div>
            </div>
            {/* C1000 */}
            <div className="relative flex flex-col items-center">
              <div className="w-full bg-[#1e3a8a] text-white p-8 pb-12 rounded-[3rem] shadow-2xl">
                <div className="mb-8 flex justify-center">
                  <img src="https://ik.imagekit.io/NishantSuman/0.2" alt="C1000" className="h-32 object-contain rounded-xl bg-white p-2" />
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">C1000 Touch Thermal Cycler</h3>
                <p className="text-sm text-gray-300 leading-relaxed">The C1000 Touch PCR thermal cycler offers superior performance and a color touch screen for easy programming. It can accommodate different throughput needs.</p>
              </div>
            </div>
            {/* PTC Tempo */}
            <div className="relative flex flex-col items-center">
              <div className="w-full bg-[#312e81] text-white p-8 pb-12 rounded-[3rem] shadow-2xl">
                <div className="mb-8 flex justify-center">
                  <img src="https://ik.imagekit.io/NishantSuman/0.3" alt="PTC Tempo" className="h-32 object-contain rounded-xl bg-white p-2" />
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">PTC Tempo Thermal Cycler</h3>
                <p className="text-sm text-gray-300 leading-relaxed">PTC Tempo Thermal Cycler, which offers the thermal accuracy and uniformity you can trust to get the consistent performance you need in PCR.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Electrophoresis System */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-20 tracking-tight uppercase">
            ELECTROPHORESIS SYSTEM
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Chambers */}
            <div 
              className="bg-[#2a2a2a] text-white p-10 shadow-xl transition-all hover:scale-[1.02]"
              style={{ clipPath: 'polygon(50% 0%, 100% 10%, 100% 100%, 0% 100%, 0% 10%)' }}
            >
              <div className="mb-8 mt-4 bg-white p-4 rounded-xl flex justify-center">
                <img src="https://ik.imagekit.io/NishantSuman/1.1" alt="Chambers" className="h-32 object-contain" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Electrophoresis Chambers</h3>
              <p className="text-sm text-gray-400">We offer a range of electrophoresis chambers for running mini, midi, and large format vertical gels. Our electrophoresis chambers enable rapid, high-resolution protein separation.</p>
            </div>
            {/* Power Supplies */}
            <div 
              className="bg-[#000080] text-white p-10 shadow-xl transition-all hover:scale-[1.02]"
              style={{ clipPath: 'polygon(50% 0%, 100% 10%, 100% 100%, 0% 100%, 0% 10%)' }}
            >
              <div className="mb-8 mt-4 bg-white p-4 rounded-xl flex justify-center">
                <img src="https://ik.imagekit.io/NishantSuman/1.2" alt="Power Supplies" className="h-32 object-contain" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Power Supplies</h3>
              <p className="text-sm text-gray-300">Bio-Rad offers a complete line of high-quality electrophoresis power supplies for the most demanding electrophoretic techniques. From basic to high-voltage capacity.</p>
            </div>
            {/* Gels */}
            <div 
              className="bg-[#1a1a1a] text-white p-10 shadow-xl transition-all hover:scale-[1.02]"
              style={{ clipPath: 'polygon(50% 0%, 100% 10%, 100% 100%, 0% 100%, 0% 10%)' }}
            >
              <div className="mb-8 mt-4 bg-white p-4 rounded-xl flex justify-center">
                <img src="https://ik.imagekit.io/NishantSuman/1.3" alt="Protein Gels" className="h-32 object-contain" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Protein Gels</h3>
              <p className="text-sm text-gray-400">Choose SDS-PAGE and native-PAGE gels, convert to TGX Precast Gels, or choose specialized gel chemistries including stain-free.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Life Science Reagents */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-20 tracking-tight uppercase">
            LIFE SCIENCE REAGENTS & CONSUMABLES
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Antibody/Protein */}
            <div className="relative rounded-[3rem] overflow-hidden group h-[550px] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1200" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.4] group-hover:scale-110 transition-transform duration-1000" 
                alt="Antibody/Protein"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col items-center justify-end p-12 text-center">
                <div className="mb-10 w-48 h-48 bg-white/10 backdrop-blur-md rounded-full p-4 border border-white/20 flex items-center justify-center">
                  <img src="https://ik.imagekit.io/NishantSuman/Antibody_IgG1_surface.png" className="w-full h-full object-contain rounded-full" alt="Icon" />
                </div>
                <h3 className="text-4xl font-bold text-white mb-6 uppercase tracking-wider">Antibody/Protein</h3>
                <p className="text-lg text-gray-300 max-w-md mx-auto leading-relaxed">
                  We offer a range of electrophoresis chambers for running mini, midi, and large format vertical gels. Our electrophoresis chambers enable rapid, high-resolution protein separation on precast or handcast gels.
                </p>
              </div>
            </div>
            {/* Laboratory Consumables */}
            <div className="relative rounded-[3rem] overflow-hidden group h-[550px] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1200" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.4] group-hover:scale-110 transition-transform duration-1000" 
                alt="Laboratory Consumables"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent flex flex-col items-center justify-end p-12 text-center">
                <div className="mb-10 w-48 h-48 bg-white/10 backdrop-blur-md rounded-full p-4 border border-white/20 flex items-center justify-center">
                  <img src="https://ik.imagekit.io/NishantSuman/medical-medical-laboratory-1024x666.jpg" className="w-full h-full object-contain rounded-full" alt="Icon" />
                </div>
                <h3 className="text-4xl font-bold text-white mb-6 uppercase tracking-wider">Laboratory Consumables</h3>
                <p className="text-lg text-gray-300 max-w-md mx-auto leading-relaxed">
                  Heigh quality Molecular Laboratory consumables for Market leaders like Bio-Rad, ABclonal and others.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Products */}
      <div className="py-20 text-center bg-gray-50 border-t border-gray-100">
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

export default BioTechnologyDetail;
