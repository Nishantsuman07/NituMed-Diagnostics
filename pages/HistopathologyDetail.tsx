
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const HistopathologyDetail: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-16 bg-white min-h-screen font-sans">
      {/* 1. Hero Section */}
      <section className="relative h-[400px] overflow-hidden flex items-center justify-center text-center">
        <div className="absolute inset-0">
          <img 
            src="https://ik.imagekit.io/NishantSuman/123.avif" 
            alt="Histopathology Hero" 
            className="w-full h-full object-cover brightness-[0.4]"
          />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-4">
          <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tight animate-fade-in">
            Histopathology
          </h1>
          <p className="text-lg md:text-xl text-white font-medium max-w-3xl mx-auto leading-relaxed opacity-90">
            Advanced solutions for medical tissue diagnostics.
          </p>
        </div>
      </section>

      {/* 2. Product Synopsys Header */}
      <section className="py-20 text-center bg-white border-b border-gray-100">
        <h2 className="text-4xl md:text-6xl font-black text-[#003153] tracking-tight uppercase">
          PRODUCT SYNOPSYS
        </h2>
      </section>

      {/* 3. About Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-20 items-center">
          <div className="lg:w-1/2">
            <h3 className="text-4xl md:text-5xl font-bold text-[#003153] mb-6">About Histopathology</h3>
            <h4 className="text-2xl font-bold text-[#00667e] mb-8 border-l-4 border-[#00667e] pl-4">What is Histopathology Service?</h4>
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>
                Histopathology is the study of tissue samples to diagnose diseases, particularly cancers and other abnormalities, at a microscopic level. In a histopathology service, tissues are typically obtained through biopsies or surgeries and processed to prepare slides for examination under a microscope.
              </p>
              <p>
                A trained pathologist analyzes these slides to identify any pathological changes, such as cancerous cells, inflammation, or other diseases.
              </p>
            </div>
          </div>
          <div className="lg:w-1/2 flex justify-center">
            <div className="relative w-full max-w-lg aspect-square group">
              <div 
                className="w-full h-full overflow-hidden transition-transform duration-700 group-hover:scale-105 shadow-2xl" 
                style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=1000" 
                  alt="Microscopic Cells" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-[#003153]/5 -z-10 scale-110" style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Grossing Workstations */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 text-center mb-24 uppercase tracking-tight">
            Grossing Workstations
          </h2>
          
          <div className="space-y-32">
            {/* Workstation One User */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2">
                <img src="https://ik.imagekit.io/NishantSuman/grossing-workstation-mac-msw-113-new.png" alt="Grossing Workstation One User" className="rounded-3xl shadow-xl w-full h-auto bg-white p-4" />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-4 inline-block">Grossing Workstation One User</h3>
                <ul className="space-y-4">
                  {['Dedicated Grossing Area', 'Ergonomic Design', 'Built-In Ventilation System', 'Durable and Easy-to-Clean Surfaces', 'Specimen Handling and Trays'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Workstation Two User */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2 order-2 md:order-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-4 inline-block">Grossing Workstation Two User</h3>
                <ul className="space-y-4">
                  {['Ventilation and Fume Extraction', 'Chemical-Resistant and Easy-to-Clean Surfaces', 'Dual Specimen Handling Areas', 'Reduced Cross-Contamination', 'Compact Design with Dual Stations'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:w-1/2 order-1 md:order-2">
                <img src="https://ik.imagekit.io/NishantSuman/Anatomie-Pathologique-Table-Macroscopie-2-scaled.jpg" alt="Grossing Workstation Two User" className="rounded-3xl shadow-xl w-full h-auto bg-white p-4" />
              </div>
            </div>

            {/* Pathology Inspection Systems */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2">
                <div className="relative">
                  <img src="https://ik.imagekit.io/NishantSuman/pis-pathological-inspection-system-tissue-inspection-system-labeling-YKbEEqrg3yuPzvP7.avif" alt="Pathology Inspection Systems" className="rounded-3xl shadow-xl w-full h-auto bg-white p-4" />
                  {/* Decorative labels logic (mockup) */}
                  <div className="absolute top-1/4 -right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-blue-100">Camera</div>
                  <div className="absolute top-1/2 -right-8 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-blue-100">LED Light</div>
                  <div className="absolute bottom-1/4 -left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold shadow-sm border border-blue-100">Work Area</div>
                </div>
              </div>
              <div className="md:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-4 inline-block">Pathology Inspection Systems</h3>
                <ul className="space-y-4">
                  {['Digital Pathology Integration', 'Quantitative and Qualitative Analysis', 'Remote Access and Telepathology', 'High-Throughput Capabilities', 'Enhanced Image Storage and Management'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Tissue Processor */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 text-center mb-24 uppercase tracking-tight">
            Tissue Processor
          </h2>
          
          <div className="space-y-32">
            {/* Moving Reagent Type */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2">
                <img src="https://ik.imagekit.io/NishantSuman/conxport-vacuum-tissue-processor.jpg" alt="Moving Reagent Type" className="rounded-3xl shadow-xl w-full h-auto max-w-sm mx-auto bg-white p-4" />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2 inline-block">Moving Reagent Type</h3>
                <p className="text-sm font-bold text-blue-600 mb-6 italic">Vacuum Tissue Processor (MTA-VTA)</p>
                <ul className="space-y-4">
                  {['Efficient Tissue Processing', 'Improved Quality', 'Reduced Processing Time', 'Consistency and Reproducibility', 'Versatile Applications'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Moving Tissue Type */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2 order-2 md:order-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2 inline-block">Moving Tissue Type</h3>
                <p className="text-sm font-bold text-blue-600 mb-6 italic">Microprocessor Controlled (MTP-E SERIES)</p>
                <ul className="space-y-4">
                  {['Real-Time Control', 'Easy Data Processing', 'Energy Efficiency', 'Interfacing Capabilities', 'Reliability & Stability'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:w-1/2 order-1 md:order-2">
                <img src="https://ik.imagekit.io/NishantSuman/images.jpeg" alt="Moving Tissue Type" className="rounded-3xl shadow-xl w-full h-auto max-w-sm mx-auto bg-white p-4" />
              </div>
            </div>

            {/* Vacuum Type */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2">
                <img src="https://ik.imagekit.io/NishantSuman/images.jpeg" alt="Vacuum Type" className="rounded-3xl shadow-xl w-full h-auto max-w-sm mx-auto bg-white p-4" />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2 inline-block">Vacuum (MTP-EP SERIES)</h3>
                <ul className="space-y-4">
                  {['Vacuum-Assisted Processing', 'Improved Tissue Quality', 'Reduced Processing Time', 'User-Friendly Interface', 'Maintenance & Durability'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Microtome */}
      <section className="py-24 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 text-center mb-24 uppercase tracking-tight">
            Microtome
          </h2>
          
          <div className="space-y-32">
            {/* Manual Rotary Microtome */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2">
                <img src="https://ik.imagekit.io/NishantSuman/rotary-microtome-mrm-rm.jpeg" alt="MRM-RM Manual Rotary Microtome" className="rounded-3xl shadow-xl w-full h-auto bg-white p-4" />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-4 inline-block">MRM-RM Manual Rotary Microtome</h3>
                <ul className="space-y-4">
                  {['Manual Operation', 'Versatile Cutting Range', 'Adjustable Section Thickness', 'Stable Cutting Platform', 'Blade Compatibility'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Semi Automatic Microtome */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2 order-2 md:order-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-4 inline-block">MRM-ST Semi Automatic Microtome</h3>
                <ul className="space-y-4">
                  {['Semi-Automatic Operation', 'Adjustable Section Thickness', 'High Throughput for Large Volumes', 'Motorized Feed', 'Improved Cutting Accuracy', 'Versatile Applications'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:w-1/2 order-1 md:order-2">
                <img src="https://ik.imagekit.io/NishantSuman/images%20(1).jpeg" alt="MRM-ST Semi Automatic Microtome" className="rounded-3xl shadow-xl w-full h-auto bg-white p-4" />
              </div>
            </div>

            {/* Fully Automatic Microtome */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2">
                <img src="https://ik.imagekit.io/NishantSuman/fully-automatic-rotary-microtome-rmt-75.jpeg" alt="MRM-AT Fully Automatic Microtome" className="rounded-3xl shadow-xl w-full h-auto bg-white p-4" />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-4 inline-block">MRM-AT Fully Automatic Microtome</h3>
                <ul className="space-y-4">
                  {['Consistent and Reproducible Results', 'Advanced Digital Controls and Programming', 'High Throughput for Large Volumes', 'Vibration-Free Operation', 'Motorized Specimen Feed and Cutting Mechanism'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Tissue Flotation Bath */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-black text-gray-900 text-center mb-24 uppercase tracking-tight">
            Tissue Flotation Bath
          </h2>
          
          <div className="space-y-32">
            {/* Manual Tissue Flotation Bath */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2">
                <img src="https://ik.imagekit.io/NishantSuman/tissue-flotation-bath-1684296612-6897406.jpeg" alt="Manual Tissue Flotation Bath" className="rounded-3xl shadow-xl w-full h-auto max-w-sm mx-auto bg-white p-4" />
              </div>
              <div className="md:w-1/2">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-4 inline-block">Manual Tissue Flotation Bath</h3>
                <ul className="space-y-4">
                  {['Temperature Control', 'Simple Design and Easy to Use', 'Prevention of Shrinking or Distortion', 'Useful for Delicate Tissues', 'Essential for High-Quality Histological Results'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Digital Tissue Flotation Bath */}
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="md:w-1/2 order-2 md:order-1">
                <h3 className="text-3xl font-bold text-gray-900 mb-8 border-b-2 border-gray-200 pb-4 inline-block">Digital Tissue Flotation Bath</h3>
                <ul className="space-y-4">
                  {['Automatic Temperature Regulation', 'User-Friendly Digital Interface', 'Safe and Controlled Environment', 'Better Tissue Integrity', 'Advanced Data Logging and Traceability', 'Reduced Human Error'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-gray-700 text-lg">
                      <div className="w-2 h-2 bg-blue-600 rounded-full" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:w-1/2 order-1 md:order-2">
                <img src="https://ik.imagekit.io/NishantSuman/tissue-flotation-bath-digital-model.jpg" alt="Digital Tissue Flotation Bath" className="rounded-3xl shadow-xl w-full h-auto max-w-sm mx-auto bg-white p-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Back Button Navigation */}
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

export default HistopathologyDetail;
