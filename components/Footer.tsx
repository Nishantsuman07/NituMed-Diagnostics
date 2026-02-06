import React from 'react';
import { Facebook, Instagram, Twitter, Music2 } from 'lucide-react';
import { CONTACT_INFO } from '../constants.ts';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black">
      {/* Map Integrated Section */}
      <div className="w-full relative h-[550px] overflow-hidden flex items-center justify-center group">
        {/* Background Map Iframe */}
        <div className="absolute inset-0 z-0 grayscale contrast-125 opacity-70 transition-transform duration-700 group-hover:scale-105 pointer-events-none">
          <iframe 
            src={CONTACT_INFO.mapsUrl}
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
        
        {/* Dark Semi-transparent Overlay */}
        <div className="absolute inset-0 bg-black/60 z-10"></div>

        {/* Clickable Overlay Content Area */}
        <div className="relative z-20 w-full flex flex-col items-center text-center text-white px-4">
          <a 
            href={CONTACT_INFO.externalMapsUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group/link flex flex-col items-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-widest mb-6 uppercase group-hover/link:text-[#5a9ba6] transition-colors">
              {CONTACT_INFO.name}
            </h2>
            
            <div className="space-y-6">
              <div className="max-w-3xl">
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/90 mb-2">Corporate Office</h3>
                <p className="text-lg md:text-xl font-medium leading-relaxed">
                  {CONTACT_INFO.address}
                </p>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/90 mb-2">Days</h3>
                <p className="text-base md:text-lg">Mon-Sat (9:30 AM - 6:00 PM)</p>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-white/90 mb-2">Contact Us</h3>
                <div className="flex flex-col items-center gap-1">
                  <span className="text-lg md:text-xl font-medium">Tel: +91 {CONTACT_INFO.phone}</span>
                  <span className="text-base md:text-lg">Email: {CONTACT_INFO.email}</span>
                </div>
              </div>
            </div>
          </a>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 pt-10">
            <a href="#" className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110" aria-label="Facebook"><Facebook className="w-6 h-6" /></a>
            <a href="#" className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110" aria-label="Instagram"><Instagram className="w-6 h-6" /></a>
            <a href="#" className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110" aria-label="TikTok"><Music2 className="w-6 h-6" /></a>
            <a href="#" className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all hover:scale-110" aria-label="Twitter"><Twitter className="w-6 h-6" /></a>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#0b0b0b] py-6 border-t border-white/5 text-center text-gray-400 text-xs tracking-wide">
        <p>© 2026 Nitumed.com. All rights reserved. Providing quality solutions for your needs.</p>
      </div>
    </footer>
  );
};

export default Footer;