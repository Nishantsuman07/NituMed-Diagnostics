
import React, { useEffect, useState } from 'react';
import { 
  ThermometerSnowflake, 
  ShieldCheck, 
  Leaf, 
  MapPin, 
  UserPlus, 
  CircleDollarSign,
  FlaskConical,
  Activity,
  Microscope,
  Zap,
  ArrowLeft,
  X,
  CheckCircle2
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface ProductItem {
  title: string;
  desc: string;
  fullDetail: string;
  applications: string[];
}

const InstaPreserveDetail: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedProduct]);

  const productRange: ProductItem[] = [
    { 
      title: 'RNASafe', 
      desc: 'instaPRESERVE RNASafe is a cutting-edge preservation solution developed to stabilize RNA in biological specimens at ambient temperature.',
      fullDetail: 'instaPRESERVE RNASafe is a cutting-edge preservation solution developed to stabilize RNA in biological specimens at ambient temperature. This product eliminates the need for cold storage, making it ideal for researchers working in remote areas or environments where access to dry ice or liquid nitrogen is limited. It provides high-quality isolation even after prolonged storage.',
      applications: ['RNA Sequencing', 'Gene Expression Analysis', 'Field Research', 'Biobanking']
    },
    { 
      title: 'ProteinSafe', 
      desc: 'For biomedical research, a broad array of proteins are preferred choices. ProteinSafe ensures stability without loss or denaturation.',
      fullDetail: 'For biomedical research, a broad array of proteins are preferred choices. However, during the storage of biospecimens and coagulated blood, many useful proteins are lost, hampering research efforts. This is where instaPRESERVE ProteinSafe plays a crucial role. Any biological sample, including blood, can be directly transferred and stored for an extended period.',
      applications: ['Proteomics', 'Enzyme Assays', 'Biomarker Discovery', 'Clinical Trials']
    },
    { 
      title: 'NucleoSafe', 
      desc: 'A wide array of methodologies for collecting and storing biological samples documented for room temperature stability.',
      fullDetail: 'A wide array of methodologies for collecting, transporting, and storing biological samples has been extensively documented, introducing an innovative approach for room temperature storage. NucleoSafe emerges within the realms of life science for room temperature stability and molecular integrity.',
      applications: ['DNA Extraction', 'Genomics', 'Legal & Forensics', 'Population Studies']
    },
    { 
      title: 'CellSafe', 
      desc: 'instaPRESERVE CellSafe is an advanced preservation medium specifically designed for the transport and short-term storage of human cell lines.',
      fullDetail: 'instaPRESERVE CellSafe is an advanced preservation medium specifically designed for the transport and short-term storage of human cell lines. It ensures cell integrity and viability during transit or temporary storage, eliminating the need for cold chain logistics or Dry ice.',
      applications: ['Cell Culture', 'Stem Cell Research', 'Virology', 'Transplant Immunology']
    },
    { 
      title: 'TissueSafe', 
      desc: 'TissueSafe serves as a safe alternative for formalin in medical institutions due to the known risks associated with formalin exposure.',
      fullDetail: 'TissueSafe serves as a safe alternative for formalin in medical institutions due to the known risks associated with formalin exposure. It contains non-toxic and biodegradable components that effectively maintain tissue architecture for histopathological analysis.',
      applications: ['Histopathology', 'Biopsy Preservation', 'Surgical Pathology', 'Educational Anatomy']
    },
    { 
      title: 'MedSafe', 
      desc: 'instaPRESERVE MedSafe revolutionizes the storage, transport, and analysis of anatomical specimens for medical colleges.',
      fullDetail: 'instaPRESERVE MedSafe revolutionizes the storage, transport, and analysis of anatomical specimens for medical colleges, providing a comprehensive solution to enhance efficiency and reliability in education and research.',
      applications: ['Anatomical Dissection', 'Medical Training', 'Specimen Archiving', 'Museum Displays']
    },
    { 
      title: 'Embalming Solution', 
      desc: 'instaPRESERVE represents a recent advancement in embalming solutions, positioned as a viable alternative to formaldehyde.',
      fullDetail: 'instaPRESERVE represents a recent advancement in embalming solutions, positioned as a viable alternative to formaldehyde-based fluids with improved safety. It provides excellent tissue preservation without the harsh chemical odor.',
      applications: ['Funeral Services', 'Medical Schools', 'Forensic Medicine', 'Long-term preservation']
    },
    { 
      title: '10X Tissue Fixative', 
      desc: 'A non-toxic tissue fixative that eliminates the need for formalin, saving time and providing excellent morphology.',
      fullDetail: 'A non-toxic tissue fixative that eliminates the need for formalin, saving time and providing excellent preservation of tissue morphology and molecular integrity. The 10X concentrate offers a cost-effective and space-saving solution for high-volume laboratories.',
      applications: ['Routine Histology', 'Immunohistochemistry (IHC)', 'Diagnostic Pathology', 'Research Staining']
    },
    { 
      title: 'MicrobSafe', 
      desc: 'A reagent for efficient microbial shipment, storage and regrowth at ambient temperature.',
      fullDetail: 'A reagent for efficient microbial shipment, storage and regrowth at ambient temperature. It provides an innovative solution for preserving bacterial samples without loss of viability during transit through remote regions.',
      applications: ['Microbiology', 'Pathogen Surveillance', 'Clinical Microbiology', 'Environmental Sampling']
    },
    { 
      title: '25X Tissue Fixative', 
      desc: 'A high-concentration non-toxic tissue fixative that eliminates the need for formalin.',
      fullDetail: 'A high-concentration non-toxic tissue fixative that eliminates the need for formalin, saving time and providing excellent preservation of tissue morphology and molecular integrity for complex molecular assays.',
      applications: ['Molecular Pathology', 'Advanced Research', 'Large-scale Processing', 'Specialized Staining']
    },
    { 
      title: '25X NucleoSafe', 
      desc: 'A concentrated array of methodologies for collecting, transporting, and storing biological samples.',
      fullDetail: 'A concentrated array of methodologies for collecting, transporting, and storing biological samples. NucleoSafe emerges within the realms of life science for room temperature stability and high-yield DNA recovery.',
      applications: ['High-throughput Genomics', 'Population Biobanking', 'Remote Sample Collection', 'Molecular Research']
    },
    { 
      title: '50X Tissue Fixative', 
      desc: 'Provides an innovative solution for preserving tissue samples in ultra-concentrated format.',
      fullDetail: 'Provides an innovative solution for preserving tissue samples. The proprietary formulation ensures optimal preservation of tissue architecture even at high concentrations, ideal for industrial-scale pathology.',
      applications: ['Commercial Labs', 'Bio-repositories', 'High-volume Diagnostics', 'Specimen Banking']
    },
  ];

  const otherRange = [
    { title: 'Neuomag-T Tissue DNA Extraction Ki', desc: 'Neuomag-T is designed for the extraction of high-quality, intact genomic DNA from fresh, frozen, and ethanol-preserved mammalian tissues.' },
    { title: 'Neuomag-P Plant DNA Extraction Kit', desc: 'Neuomag-P is designed for the extraction of high-quality, intact genomic DNA from fresh, frozen, plant specimens.' },
    { title: '100bp DNA Ladder- EcoSafe', desc: 'Introducing our 100 bp DNA Ladder—a premium molecular weight marker crafted for precise DNA fragment size estimation in gel electrophoresis.' },
  ];

  const benefits = [
    { title: 'Cold-Chain Independent', desc: 'instaPRESERVE eliminates the need for complex and expensive cold-chain systems, offering a scalable solution.', icon: <ThermometerSnowflake className="w-10 h-10" /> },
    { title: 'Long-Term Stability', desc: 'The platform ensures the long-term viability of biological samples, maintaining their molecular integrity without refrigeration.', icon: <Activity className="w-10 h-10" /> },
    { title: 'Portability & Scalability', desc: 'instaPRESERVE\'s design allows easy transportation of samples without temperature constraints, ideal for remote areas.', icon: <MapPin className="w-10 h-10" /> },
    { title: 'Sustainability Focus', desc: 'The platform helps reduce the environmental footprint associated with energy-intensive cold storage systems.', icon: <Leaf className="w-10 h-10" /> },
    { title: 'User-Friendly', desc: 'With simple storage protocols and no need for specialized equipment, instaPRESERVE is easy to use for both small labs and large biobanks.', icon: <UserPlus className="w-10 h-10" /> },
    { title: 'Cost-Effective', desc: 'By eliminating the need for constant temperature regulation, instaPRESERVE significantly reduces storage and transportation costs.', icon: <CircleDollarSign className="w-10 h-10" /> },
  ];

  return (
    <div className="pt-16 bg-white min-h-screen">
      {/* 1. Specialized Header */}
      <section className="relative h-[250px] overflow-hidden flex items-center justify-center bg-[#1a0b2e]">
        <div className="absolute inset-0 bg-[url('https://ik.imagekit.io/NishantSuman/pngtree-ai-powered-healthcare-precision-diagnostic-tools-3d-interface-image_16973202.jpg')] opacity-20"></div>
        <h1 className="text-6xl md:text-7xl font-bold text-white tracking-[0.2em] uppercase animate-fade-in z-10 drop-shadow-lg">
          instaPRESERVE
        </h1>
      </section>

      {/* 2. Introduction Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <div className="relative group">
              <img 
                src="https://ik.imagekit.io/NishantSuman/ChatGPT%20Image%20Jan%209,%202026,%2012_15_09%20AM.png" 
                alt="Scientist" 
                className="rounded-3xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]" 
              />
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#4a2b63] rounded-2xl -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
            </div>
          </div>
          <div className="lg:w-1/2 text-right">
            <h2 className="text-3xl md:text-4xl font-bold text-[#00667e] mb-8 uppercase tracking-tight">
              REVOLUTIONIZING BIOSPECIMEN PRESERVATION
            </h2>
            <div className="space-y-6 text-gray-700 leading-relaxed text-lg">
              <p>
                Discover instaPRESERVE, a game-changing innovation developed by Neuome Technologies Pvt. Ltd., designed to tackle the challenges of traditional biospecimen management. From addressing inefficiencies in storing vast samples to reducing the environmental impact of conventional cold chain systems, instaPRESERVE represents a transformative leap in preservation technology.
              </p>
              <p>
                Driven by Neuome's commitment to redefining biobanking practices, instaPRESERVE transcends traditional methods with its efficient, cost-effective, and environmentally sustainable approach to biospecimen storage (FORMALIN FREE). By eliminating the need for cold chains, this groundbreaking platform offers long-term stability and significantly reduces operational and capital expenses.
              </p>
              <p>
                More than just a technology, instaPRESERVE embodies Neuome's dedication to solving critical market needs and pioneering innovative solutions that shape the future of scientific research. Join us in revolutionizing preservation standards and unlocking new possibilities for the global research community with instaPRESERVE.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product Range Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-[#1a0b2e] text-center mb-20 uppercase tracking-widest border-b-2 border-gray-100 pb-8">
            instaPRESERVE Product Range
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {productRange.map((p, i) => (
              <div key={i} className="bg-[#4a2b63] text-white p-10 rounded-2xl shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl flex flex-col items-center text-center">
                <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mb-8 border border-white/20">
                  <FlaskConical className="w-12 h-12 text-blue-200" />
                </div>
                <h4 className="text-2xl font-bold mb-6 tracking-wide">{p.title}</h4>
                <p className="text-sm text-white/80 leading-relaxed font-light line-clamp-3">{p.desc}</p>
                <div className="mt-8 pt-6 border-t border-white/10 w-full flex justify-center">
                  <button 
                    onClick={() => setSelectedProduct(p)}
                    className="text-xs font-bold uppercase tracking-widest text-blue-200 hover:text-white transition-all hover:scale-105"
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Other Product Range Section */}
      <section className="py-24 bg-[#e8fafa]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-[#00667e] text-center mb-20 uppercase tracking-widest">
            Other Product Range
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {otherRange.map((p, i) => (
              <div key={i} className="bg-[#4a2b63] text-white p-12 rounded-[2rem] shadow-xl flex flex-col items-center text-center border-b-8 border-blue-400">
                <div className="mb-8 p-4 bg-white/10 rounded-full">
                  <Zap className="w-10 h-10 text-yellow-300" />
                </div>
                <h4 className="text-2xl font-bold mb-6">{p.title}</h4>
                <p className="text-sm text-white/70 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Benefits Section: Why Choose */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-4xl font-bold text-[#1a0b2e] text-center mb-24 uppercase tracking-widest">
            Why instaPRESERVE?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {benefits.map((item, i) => (
              <div key={i} className="bg-[#1a0b2e] text-white p-12 rounded-3xl flex flex-col items-start shadow-xl group hover:bg-[#2a1b4e] transition-all duration-300 border border-white/5">
                <div className="mb-8 p-4 bg-white/10 rounded-2xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-2xl font-bold mb-6 tracking-wide group-hover:text-blue-300 transition-colors">{item.title}</h4>
                <p className="text-sm text-white/60 leading-relaxed font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Back Button */}
      <div className="py-20 text-center">
        <Link to="/products" className="inline-flex items-center gap-3 text-[#1a0b2e] font-bold text-xl hover:text-blue-600 transition-colors">
          <ArrowLeft className="w-6 h-6" /> Back to Product Catalog
        </Link>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="bg-white rounded-[2.5rem] w-full max-w-3xl overflow-hidden shadow-2xl relative animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-6 right-6 p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors z-10"
            >
              <X className="w-6 h-6 text-gray-900" />
            </button>

            <div className="flex flex-col">
              <div className="bg-[#4a2b63] p-10 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-white/10 rounded-xl">
                    <FlaskConical className="w-8 h-8 text-blue-200" />
                  </div>
                  <span className="text-sm font-bold uppercase tracking-widest text-blue-200">Preservation Specialist</span>
                </div>
                <h2 className="text-4xl font-bold">{selectedProduct.title}</h2>
              </div>

              <div className="p-10 space-y-8">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00667e] mb-4">Detailed Overview</h3>
                  <p className="text-gray-700 leading-relaxed text-lg">
                    {selectedProduct.fullDetail}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00667e] mb-4">Key Applications</h3>
                    <ul className="space-y-3">
                      {selectedProduct.applications.map((app, i) => (
                        <li key={i} className="flex items-center gap-3 text-gray-600">
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                          <span>{app}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                    <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#00667e] mb-4">Technical Specs</h3>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex justify-between">
                        <span>Storage</span>
                        <span className="font-bold text-gray-900">Ambient (15-30°C)</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shelf Life</span>
                        <span className="font-bold text-gray-900">24 Months</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Hazard</span>
                        <span className="font-bold text-gray-900">Non-Toxic</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex gap-4">
                  <button className="flex-1 py-4 bg-[#1a0b2e] text-white rounded-xl font-bold hover:bg-[#2a1b4e] transition-all shadow-lg">
                    Request Spec Sheet
                  </button>
                  <button className="flex-1 py-4 border-2 border-gray-200 text-gray-900 rounded-xl font-bold hover:bg-gray-50 transition-all">
                    Inquire for Bulk
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-scale-in {
          animation: scale-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default InstaPreserveDetail;
