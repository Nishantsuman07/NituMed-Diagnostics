import React from 'react';

const Services: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden min-h-[70vh] flex items-center bg-[#000]">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://ik.imagekit.io/NishantSuman/pic1-1000-500.webp" 
            alt="Laboratory background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/30"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full text-center text-white">
          <h1 className="text-5xl md:text-8xl font-serif mb-6 animate-fade-in drop-shadow-2xl">Complete Laboratory Solutions</h1>
          <p className="text-xl md:text-2xl text-gray-200 max-w-4xl mx-auto mb-12 font-medium leading-relaxed drop-shadow-md">
            Providing ICU ventilators, molecular diagnostics instruments, histopathology instruments, laboratory microscopes, and life science products.
          </p>
          <button className="bg-white text-black px-12 py-4 rounded-full font-bold text-xl hover:bg-gray-200 transition-all shadow-xl hover:scale-105 active:scale-95">
            Explore
          </button>
        </div>
      </section>

      {/* Critical Care Solutions */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 uppercase tracking-tight">Critical Care Solutions</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Providing advance medical equipment and support to ensure optimal respiratory and critical care for patients in intensive care units.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" 
                alt="Critical Care Equipment" 
                className="rounded-[2.5rem] shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </div>
            <div className="lg:w-1/2 space-y-10 text-right">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">ICU Ventilators</h3>
                <p className="text-gray-600 text-lg">Browse our selection of ICU ventilators for critical care patients in healthcare settings.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Quality Laboratory Microscopes</h3>
                <p className="text-gray-600 text-lg">Explore our range of high-quality laboratory microscopes for accurate and reliable results.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Routine Calibration and Preventative Maintenance</h3>
                <p className="text-gray-600 text-lg">Regular calibration and preventative maintenance to ensure critical care machines, such as ventilators or monitors, provide accurate readings and reliable performance.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Biotechnology Solutions */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 uppercase tracking-tight">Biotechnology Solutions</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Explore our innovative Moleculer solutions designed to enhance your business operations and efficiency.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-10 order-2 lg:order-1">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Integration Solutions</h3>
                <p className="text-gray-600 text-lg">Seamless integration of Moleculer technologies into your existing systems for improved performance.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Custom Software Development</h3>
                <p className="text-gray-600 text-lg">Tailored software solutions to meet your unique business needs and objectives effectively.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Life Science Products</h3>
                <p className="text-gray-600 text-lg">Discover our wide selection of life science products for research and experimentation.</p>
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <img 
                src="https://ik.imagekit.io/NishantSuman/chemist-researcher-injecting-strawberry-with-organic-dna-liquid-while-working-pharmaceutical-farming-laboratory_482257-2126.avif" 
                alt="Biotechnology Solutions" 
                className="rounded-[2.5rem] shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Histopathology Element */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 uppercase tracking-tight">Histopathology Element</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Explore the services related to the preparation, analysis, and diagnosis of tissue samples for accurate medical evaluation.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img 
                src="https://ik.imagekit.io/NishantSuman/photo-1513224502586-d1e602410265.avif" 
                alt="Histopathology Equipment" 
                className="rounded-[2.5rem] shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </div>
            <div className="lg:w-1/2 space-y-10 text-right">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">High Quality Equipment</h3>
                <p className="text-gray-600 text-lg">Discover our high quality Histopathology elements with the best quality version.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Consulting Services</h3>
                <p className="text-gray-600 text-lg">Expert guidance to help you implement Moleculer solutions and optimize your processes.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Pathological Analysis and Diagnosis</h3>
                <p className="text-gray-600 text-lg">Providing expert analysis of histopathology slides to identify diseases, tumors, infections, or other abnormalities, and offering accurate diagnostic reports.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Solutions */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 uppercase tracking-tight">Clinical Solutions</h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Explore our quick and accurate diagnostic testing at the patient's bedside or near-patient location in hospitals.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 space-y-10 order-2 lg:order-1">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Equipment Calibration and Maintenance</h3>
                <p className="text-gray-600 text-lg">Regular calibration and maintenance of POCT devices ensure accuracy, reliability, and longevity through routine checks and cleaning.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Technical Support and Troubleshooting</h3>
                <p className="text-gray-600 text-lg">Providing on-site or remote technical support for POCT devices, including troubleshooting, software fixes, and user training.</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Software Updates and Integration</h3>
                <p className="text-gray-600 text-lg">Offering software updates for POCT devices, ensuring compliance and integration with hospital systems for seamless data exchange.</p>
              </div>
            </div>
            <div className="lg:w-1/2 order-1 lg:order-2">
              <img 
                src="https://ik.imagekit.io/NishantSuman/photo-1721354737629-fe43b912c095.avif" 
                alt="Clinical Solutions" 
                className="rounded-[2.5rem] shadow-2xl w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
