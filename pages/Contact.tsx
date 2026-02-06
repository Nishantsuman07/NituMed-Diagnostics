
import React, { useState } from 'react';
import { Phone, Mail, User, ShieldCheck, Loader2, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', contact: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  // YOUR GOOGLE DEPLOYMENT URL GOES HERE
  const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbw-pZ6Ov4uHUFOQea-eGPTh2Ksoj3Vc6B9fX6eNanrw-lH6ETn5evSjOF-K6C-7Oaa8Pg/exec";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    setError(false);

    try {
      // Sending data to Google Sheets + Triggering Email via Apps Script
      const response = await fetch(GOOGLE_SHEET_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Google Apps Script cross-origin
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formState),
      });

      // Since 'no-cors' doesn't return a standard response object we can read,
      // we assume success if no error was thrown during the fetch.
      setSubmitted(true);
      setFormState({ name: '', contact: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error('Submission Error:', err);
      setError(true);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Form */}
      <section className="relative pt-32 pb-24 px-4 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1920" 
            alt="Medical background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-white/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full text-center">
          <h1 className="text-5xl md:text-7xl font-serif text-gray-900 mb-6">Contact Us</h1>
          <p className="text-xl text-gray-800 max-w-3xl mx-auto mb-16 font-medium leading-relaxed">
            Your inquiry will be logged in our secure database and directed to our management team immediately.
          </p>

          <div className="max-w-2xl mx-auto bg-white rounded-[2rem] shadow-2xl p-8 md:p-12 border border-gray-100 relative">
            {submitted && (
              <div className="absolute inset-0 z-50 bg-white/95 rounded-[2rem] flex flex-col items-center justify-center p-8 animate-fade-in">
                <CheckCircle2 className="w-20 h-20 text-green-500 mb-6" />
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Submitted!</h3>
                <p className="text-gray-600 text-center text-lg">Your details have been saved to our records and an email notification has been sent to our team.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-[#4e829f] font-bold underline">Send another message</button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="text-left space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={(e) => setFormState({...formState, name: e.target.value})}
                  placeholder="e.g. John Doe" 
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4e829f] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Phone Number*</label>
                <input 
                  type="tel" 
                  required
                  value={formState.contact}
                  onChange={(e) => setFormState({...formState, contact: e.target.value})}
                  placeholder="+91 00000 00000" 
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4e829f] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Email Address*</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                  placeholder="name@company.com" 
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4e829f] focus:border-transparent outline-none transition-all placeholder:text-gray-400"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">Message*</label>
                <textarea 
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                  placeholder="Tell us about your requirements..." 
                  className="w-full px-5 py-4 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#4e829f] focus:border-transparent outline-none resize-none transition-all placeholder:text-gray-400"
                ></textarea>
              </div>
              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={isSending}
                  className={`w-full py-5 rounded-full font-bold text-xl flex items-center justify-center gap-2 transition-all shadow-lg bg-[#4e829f] text-white hover:bg-[#3d6b86] disabled:opacity-70`}
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Processing...
                    </>
                  ) : 'Submit Inquiry'}
                </button>
              </div>
              {error && <p className="text-red-500 text-sm text-center mt-2 font-medium">Submission failed. Please check your internet connection.</p>}
            </form>
          </div>
        </div>
      </section>

      {/* Branch Leadership Section */}
      <section className="py-24 bg-blue-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-[#4e829f] mb-3">Direct Support</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-gray-900">Regional Leadership</h3>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row items-center">
              <div className="w-full md:w-1/3 bg-gray-50 flex items-center justify-center p-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-blue-600/10 rounded-full scale-110 -z-10"></div>
                  <img 
                    src="https://ik.imagekit.io/NishantSuman/mamu-2.png?updatedAt=1767960142092" 
                    alt="Subodh Chandra Suman" 
                    className="w-48 h-48 md:w-56 md:h-56 object-cover rounded-full border-8 border-white shadow-lg"
                  />
                  <div className="absolute bottom-2 right-2 bg-green-500 p-2 rounded-full border-4 border-white">
                    <ShieldCheck className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              <div className="w-full md:w-2/3 p-10 md:p-14 text-center md:text-left">
                <h4 className="text-3xl font-bold text-gray-900 mb-1">Subodh Chandra Suman</h4>
                <p className="text-[#4e829f] font-bold text-lg mb-8 uppercase tracking-widest">Branch Manager</p>
                
                <div className="space-y-6">
                  <a href="tel:9955296315" className="flex items-center gap-4 text-gray-700 hover:text-blue-600 transition-colors group justify-center md:justify-start">
                    <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-all">
                      <Phone className="w-6 h-6 text-[#4e829f]" />
                    </div>
                    <span className="text-xl font-medium">+91 9955296315</span>
                  </a>

                  <a href="mailto:s.suman@nitumed.com" className="flex items-center gap-4 text-gray-700 hover:text-blue-600 transition-colors group justify-center md:justify-start">
                    <div className="p-3 bg-blue-50 rounded-xl group-hover:bg-blue-100 transition-all">
                      <Mail className="w-6 h-6 text-[#4e829f]" />
                    </div>
                    <span className="text-xl font-medium">s.suman@nitumed.com</span>
                  </a>
                </div>

                <div className="mt-10 pt-8 border-t border-gray-100 flex items-center gap-4 justify-center md:justify-start">
                  <User className="w-5 h-5 text-gray-400" />
                  <p className="text-gray-500 text-sm font-medium">Providing specialized assistance for the Patna region.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
