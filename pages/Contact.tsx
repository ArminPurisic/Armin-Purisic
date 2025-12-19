import React from 'react';
import { Mail, Linkedin, Send, Instagram } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-20 flex items-center animate-in fade-in duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="bg-white rounded-[3rem] overflow-hidden shadow-2xl border border-slate-100 grid md:grid-cols-5">
          
          {/* Contact Info Sidebar */}
          <div className="md:col-span-2 bg-black p-12 text-white">
            <h1 className="text-3xl font-black mb-8 uppercase tracking-tight italic">Laten we <span className="text-[#F5C105]">Connecten</span>.</h1>
            <p className="text-slate-400 mb-12 leading-relaxed">
              Heb je vragen over mijn portfolio, mijn visie op sport of ben je op zoek naar een gedreven professional? 
              Ik sta altijd open voor een goed gesprek.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-3 bg-[#F5C105] rounded-xl text-black transition-transform group-hover:scale-110">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Email</p>
                  <a href="mailto:Armin_purisic@hotmail.com" className="font-medium text-lg hover:text-[#F5C105] transition-all">Armin_purisic@hotmail.com</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-3 bg-[#F5C105] rounded-xl text-black transition-transform group-hover:scale-110">
                  <Linkedin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">LinkedIn</p>
                  <a href="https://www.linkedin.com/in/armin-purisic-7325371b7/" target="_blank" rel="noopener noreferrer" className="font-medium text-lg hover:text-[#F5C105] transition-all truncate block max-w-[200px] md:max-w-full">armin-purisic</a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-3 bg-[#F5C105] rounded-xl text-black transition-transform group-hover:scale-110">
                  <Instagram size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Instagram</p>
                  <a href="https://www.instagram.com/purisicarmin/" target="_blank" rel="noopener noreferrer" className="font-medium text-lg hover:text-[#F5C105] transition-all">@purisicarmin</a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-3 p-12 lg:p-16">
            <h2 className="text-2xl font-black text-black mb-8 uppercase tracking-tight">Stuur een bericht</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Naam</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F5C105]/20 focus:border-[#F5C105] transition-all" placeholder="Jouw naam" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Email</label>
                  <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F5C105]/20 focus:border-[#F5C105] transition-all" placeholder="email@voorbeeld.nl" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Onderwerp</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F5C105]/20 focus:border-[#F5C105] transition-all" placeholder="Waar gaat het over?" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Bericht</label>
                <textarea rows={5} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#F5C105]/20 focus:border-[#F5C105] transition-all resize-none" placeholder="Typ hier je bericht..."></textarea>
              </div>
              <button className="w-full sm:w-auto bg-black hover:bg-slate-900 text-[#F5C105] font-black py-4 px-10 rounded-xl transition-all flex items-center justify-center gap-2 group uppercase tracking-widest">
                Verstuur Bericht
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;