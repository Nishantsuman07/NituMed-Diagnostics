
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const FluoroAmpInatsDetail: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const specs = [
    { label: 'Model', value: 'Smart-Life S' },
    { label: 'Sample capacity', value: '1 samples' },
    { label: 'Block temperature range', value: '40°C-99.9°C' },
    { label: 'Block temperature fluctuation', value: '≤±0.5°C' },
    { label: 'Block temperature accuracy', value: '≤0.5°C' },
    { label: 'Temperature display accuracy', value: '0.1°C' },
    { label: 'Fluorescence intensity detection repeatability', value: 'CV value≤3%' },
    { label: 'Fluorescence intensity detection precision', value: 'CV value≤5%' },
    { label: 'Dyes', value: 'F1:FAM、SYBER Green I; F2:HEX、VIC; F3:TEX RED、ROX; F4:Cy5' },
    { label: 'Input power', value: 'AC100-240V, 50-60Hz, 120W' },
    { label: 'Data connector', value: 'USB, WiFi, Network cable' },
    { label: 'Size', value: '190 mm (L) × 278mm (W) × 343 mm (H)' },
    { label: 'Weight', value: '6 Kg' },
  ];

  return (
    <div className="pt-16 bg-white min-h-screen font-sans">
      {/* 1. Hero Section */}
      <section className="relative h-[280px] overflow-hidden flex items-center bg-[#0d1b2a]">
        <div className="absolute inset-0">
          <img 
            src="https://ik.imagekit.io/NishantSuman/chemist-researcher-injecting-strawberry-with-organic-dna-liquid-while-working-pharmaceutical-farming-laboratory_482257-2126.avif" 
            alt="Laboratory Header" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 animate-fade-in tracking-tight">
            FluoroAMP iNATS
          </h1>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <Link to="/products" className="inline-flex items-center text-blue-600 font-bold mb-12 hover:text-blue-800 transition-colors">
          <ArrowLeft className="mr-2 w-5 h-5" /> Back to Products
        </Link>

        {/* 2. Main Intro Section */}
        <section className="flex flex-col lg:flex-row gap-16 items-start mb-24">
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">FluoroAMP iNATS</h2>
            <p className="text-[#004a87] font-bold text-sm mb-8 uppercase tracking-widest">Integrated Nucleic Acid Testing System</p>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              iNATS is the fully integrated system for fast molecular diagnostics, which combines the nucleic acids extraction and realtime PCR amplification, by using the microfluidic cartridge preassembled kit to realize the fully integrated gene data analysis for the samples. It can be widely used for many kinds of gene detection, such as the clinical diagnostic market, food safety, agriculture, army and public security.
            </p>
            <ul className="space-y-3">
              {['Portable but Stable', '2 mins easy operation', 'Touch Screen, Intuitive result', 'Sampling to PCR report < 1 Hour'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-1.5 h-1.5 bg-black rounded-full" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            {/* UPDATED IMAGE SOURCE */}
            <img 
              src="https://ik.imagekit.io/NishantSuman/picture1-Awv85BKx5zfkMpXO.avif" 
              alt="FluoroAMP iNATS Device" 
              className="w-full max-w-lg object-contain drop-shadow-2xl transition-transform hover:scale-105 duration-500"
            />
          </div>
        </section>

        {/* 3. Application Scenes */}
        <section className="mb-24">
          <h3 className="text-2xl font-bold text-[#003153] mb-6 border-b-2 border-gray-100 pb-4">Application Scenes</h3>
          <p className="text-gray-600 text-lg">
            Genetic diseases, Respiratory diseases, Food safety, Sexually transmitted diseases, Female health, Digestive diseases
          </p>
        </section>

        {/* 4. Working Principles */}
        <section className="mb-24">
          <h3 className="text-2xl font-bold text-[#003153] mb-12 border-b-2 border-gray-100 pb-4">Working Principles</h3>
          <div className="bg-gray-50 rounded-[3rem] p-12 flex flex-col md:flex-row items-center gap-12 border border-gray-100">
            <div className="md:w-1/2">
               <img 
                src="https://ik.imagekit.io/NishantSuman/Screenshot%202026-01-08%20at%2011.55.12%E2%80%AFPM.png" 
                alt="Working Principle Diagram" 
                className="w-full h-auto rounded-2xl shadow-lg"
              />
            </div>
            <div className="md:w-1/2 text-center md:text-left">
              <h4 className="text-4xl md:text-5xl font-serif italic text-gray-800 mb-8 leading-tight">
                Easy operation, Microfluidic Design
              </h4>
              <h4 className="text-4xl md:text-5xl font-serif italic text-gray-800 leading-tight">
                Closed system, no contamination
              </h4>
            </div>
          </div>
        </section>

        {/* 5. Workflow Section */}
        <section className="mb-24">
          <h3 className="text-2xl font-bold text-[#003153] mb-12 border-b-2 border-gray-100 pb-4">Workflow</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                step: '1st Step', 
                desc: 'Add sample, such as whole blood, sputum, puncture fluid, other samples after homogenizing. Add magnetic beads from the kit.',
                img: 'https://ik.imagekit.io/NishantSuman/0000.html'
              },
              { 
                step: '2nd Step', 
                desc: 'Scan the cartridge to load the preset protocol directly with the sample information, run.',
                img: 'https://ik.imagekit.io/NishantSuman/0001.jpg'
              },
              { 
                step: '3rd Step', 
                desc: 'Automatically get the report.',
                img: 'https://ik.imagekit.io/NishantSuman/2222.png'
              }
            ].map((step, i) => (
              <div key={i} className="flex flex-col h-full">
                <div className="rounded-3xl overflow-hidden mb-6 aspect-video">
                  <img src={step.img} alt={step.step} className="w-full h-full object-cover" />
                </div>
                <div className="bg-gray-50 rounded-2xl p-6 flex-grow border border-gray-100">
                  <p className="font-bold text-gray-500 mb-2 uppercase text-xs tracking-widest">{step.step}</p>
                  <p className="text-gray-700 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Features Section */}
        <section className="mb-24">
          <h3 className="text-2xl font-bold text-[#003153] mb-12 border-b-2 border-gray-100 pb-4">Features</h3>
          <div className="space-y-10">
            {[
              { title: 'Fully-closed Microfluidic Kit, No Contamination', desc: 'Without need of a three-part PCR laboratory, on-site detection after sampling can be realized through fully enclosed microfluidic cartridge. The ready-to-use kits do not require any dosage with the extraction reagents and detection reagents preassembled.' },
              { title: 'Real-time Fluorescent PCR Technology, High Sensitivity', desc: 'It combines the specificity and sensitivity of PCR detection technology, which shortens the window period of disease detection, and all the extracted nucleic acids from the sample enter the reaction system, which greatly improves the sensitivity.' },
              { title: 'From sample to report as less as in 1 hour', desc: 'The whole process, including the extraction, purification, amplification and detection of sample, will be done in about one hour, which shortens the period of detection.' },
              { title: 'Simple and intuitive software for easy operation', desc: 'It\'s easy to operate with the optimized software interface and customizable experimental program. Test results can be traced and reports can be printed.' },
              { title: 'PC control+LIS connection available', desc: '' }
            ].map((feature, i) => (
              <div key={i}>
                <h4 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h4>
                {feature.desc && <p className="text-gray-600 leading-relaxed">{feature.desc}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* 7. Specifications Section */}
        <section className="mb-24">
          <h3 className="text-2xl font-bold text-[#003153] mb-12 border-b-2 border-gray-100 pb-4">Specifications</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <tbody>
                {specs.map((spec, i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-4 px-6 bg-[#c43232] text-white font-bold w-1/3 text-sm">
                      {spec.label}
                    </td>
                    <td className="py-4 px-6 text-gray-700 text-sm">
                      {spec.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Call to Action */}
        <div className="mt-20 flex flex-col sm:flex-row justify-center gap-6">
          <button className="bg-[#003153] text-white px-14 py-5 rounded-full font-bold text-xl hover:bg-[#004163] transition-all shadow-xl">
            Inquire Now
          </button>
          <button className="border-2 border-[#003153] text-[#003153] px-14 py-5 rounded-full font-bold text-xl hover:bg-gray-50 transition-all">
            Download PDF Catalog
          </button>
        </div>
      </div>
    </div>
  );
};

export default FluoroAmpInatsDetail;
