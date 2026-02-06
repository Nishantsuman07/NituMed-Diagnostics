
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import Home from './pages/Home.tsx';
import Products from './pages/Products.tsx';
import ProductDetail from './pages/ProductDetail.tsx';
import InstaPreserveDetail from './pages/InstaPreserveDetail.tsx';
import FluoroAmpInatsDetail from './pages/FluoroAmpInatsDetail.tsx';
import CriticalCareDetail from './pages/CriticalCareDetail.tsx';
import BioTechnologyDetail from './pages/BioTechnologyDetail.tsx';
import HistopathologyDetail from './pages/HistopathologyDetail.tsx';
import ClinicalDiagnosticsDetail from './pages/ClinicalDiagnosticsDetail.tsx';
import Services from './pages/Services.tsx';
import Contact from './pages/Contact.tsx';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            {/* Specialized routes for high-fidelity product pages */}
            <Route path="/product/instapreserve" element={<InstaPreserveDetail />} />
            <Route path="/product/fluoroamp-inats" element={<FluoroAmpInatsDetail />} />
            <Route path="/product/critical-care" element={<CriticalCareDetail />} />
            <Route path="/product/biotechnology" element={<BioTechnologyDetail />} />
            <Route path="/product/histopathology" element={<HistopathologyDetail />} />
            <Route path="/product/clinical-diagnostics" element={<ClinicalDiagnosticsDetail />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
