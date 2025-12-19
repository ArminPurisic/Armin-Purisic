import React from 'react';
import { Search, BarChart3, Share2, Smartphone, Lightbulb, Target, CheckCircle2, TrendingUp, Users, Presentation, MessageSquare, PieChart } from 'lucide-react';

const LUK45: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16 animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 rounded-full text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-lg shadow-emerald-600/20">
            <Search size={14} /> Leeruitkomst 4 & 5 Recap
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-black mb-6 uppercase italic tracking-tighter">
            Praktijk<span className="text-emerald-600">verbetering</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium italic">
            "Datagestuurd onderzoek naar mediastrategieën voor wereldwijde impact."
          </p>
        </div>

        {/* LUK 4: Het Onderzoek */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-emerald-600 rounded-3xl shadow-xl text-white">
              <Search size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black uppercase italic leading-none">LUK 4: Het Onderzoek</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">Mediabeleid & Bereik-optimalisatie</p>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 mb-12">
            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              <div className="space-y-6">
                <div className="p-8 bg-slate-900 rounded-[2rem] text-white border-l-8 border-emerald-500">
                  <h4 className="text-emerald-500 font-black uppercase text-xs tracking-widest mb-4">De Aanleiding</h4>
                  <p className="text-slate-300 leading-relaxed text-lg italic">
                    "Strong Viking weet nog onvoldoende welke mediavormen effectief zijn om het bereik te vergroten. Het doel: concrete aanbevelingen voor marketingmanager Bas Klunder om het bereik van Strong Viking te vergroten bij huidige en nieuwe doelgroepen."
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-slate-50 rounded-2xl">
                    <PieChart className="text-emerald-600 mb-3" size={24} />
                    <h5 className="font-black text-xs uppercase mb-1">Mixed Methods</h5>
                    <p className="text-[10px] text-slate-500">Qualitatieve interviews + Kwantitatieve enquête.</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-2xl">
                    <Target className="text-emerald-600 mb-3" size={24} />
                    <h5 className="font-black text-xs uppercase mb-1">Doelgroep</h5>
                    <p className="text-[10px] text-slate-500">Deelnemers, niet-deelnemers & experts.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center items-center text-center p-12 bg-emerald-50 rounded-[3rem] border border-emerald-100 relative overflow-hidden">
                <div className="relative z-10">
                  <span className="text-emerald-600 font-black text-6xl md:text-8xl tracking-tighter mb-2 block">8,84</span>
                  <p className="text-emerald-800 font-black uppercase tracking-widest text-sm mb-6">Gemiddelde Beoordeling</p>
                  <p className="text-emerald-600/60 text-xs max-w-[200px] leading-relaxed">
                    Bevestiging dat de merkbeleving van Strong Viking extreem positief is onder de doelgroep.
                  </p>
                </div>
                <TrendingUp className="absolute -bottom-8 -right-8 w-64 h-64 text-emerald-600/5 -rotate-12" />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 bg-slate-50 rounded-3xl space-y-4">
                <h4 className="font-black text-black uppercase italic text-sm">Online Dominantie</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  De doelgroep bevindt zich online. <span className="font-bold">Instagram en Facebook</span> zijn favoriet voor updates, gevolgd door YouTube en e-mail. Visuele content (foto/video) scoort het best.
                </p>
              </div>
              <div className="p-8 bg-slate-50 rounded-3xl space-y-4">
                <h4 className="font-black text-black uppercase italic text-sm">De Kracht van Mond-tot-Mond</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Meer dan de helft is via via bekend geraakt met Strong Viking. Offline middelen (borden) werken ondersteunend voor herkenning, maar online zorgt voor de conversie.
                </p>
              </div>
              <div className="p-8 bg-slate-50 rounded-3xl space-y-4">
                <h4 className="font-black text-black uppercase italic text-sm">Multichannel Samenhang</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Experts benadrukken: geen losse flodders. Succes zit in herhaling, consistentie en een slimme mix van online, offline en externe kanalen.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* LUK 5: Het Advies */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-black rounded-3xl shadow-xl text-emerald-500">
              <Lightbulb size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black uppercase italic leading-none">LUK 5: Het Advies</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">Strategische Roadmap</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm">
               <div className="flex items-center gap-3 mb-8">
                  <Smartphone className="text-emerald-600" />
                  <span className="font-black uppercase tracking-widest text-xs">Visuele Content & TikTok</span>
               </div>
               <div className="space-y-6 text-slate-700">
                  <p className="leading-relaxed">
                    Versterk de online zichtbaarheid door in te zetten op een sterke visuele strategie via <span className="font-bold">Instagram en Facebook</span>. 
                  </p>
                  <div className="bg-emerald-600 text-white p-6 rounded-2xl shadow-lg shadow-emerald-600/20">
                    <p className="text-xs font-black uppercase mb-2">TikTok als Groeikanaal</p>
                    <p className="text-sm leading-relaxed italic">
                      "Inzet voor organisch bereik en merkbekendheid. Ontwikkeling door jonge makers of stagiaires die trends feilloos aanvoelen."
                    </p>
                  </div>
               </div>
            </div>

            <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-xl flex flex-col justify-between">
               <div>
                  <div className="flex items-center gap-3 mb-8">
                    <Users className="text-emerald-400" />
                    <span className="font-black uppercase tracking-widest text-xs text-emerald-400">LinkedIn & Zakelijk</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-8">
                    Strategische inzet voor HR-professionals en bedrijven. Focus op <span className="text-white font-bold">groepsinschrijvingen, bedrijfsuitjes en duurzame partnerships</span>.
                  </p>
               </div>
               <div className="pt-8 border-t border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                     <CheckCircle2 size={16} className="text-emerald-400" />
                     <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Conversiegericht</span>
                  </div>
                  <div className="flex items-center gap-2">
                     <BarChart3 size={16} className="text-emerald-400" />
                     <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Datagestuurd</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Strategy Summary */}
          <div className="bg-white rounded-[3rem] p-12 border-2 border-emerald-100 relative overflow-hidden">
             <div className="relative z-10 grid md:grid-cols-3 gap-12 text-center">
                <div>
                   <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-emerald-600">
                      <Presentation size={24} />
                   </div>
                   <h5 className="font-black text-black uppercase text-xs mb-2">Testen & Meten</h5>
                   <p className="text-[10px] text-slate-500">Continu optimaliseren op basis van data; alleen succesvolle kanalen opschalen.</p>
                </div>
                <div>
                   <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-emerald-600">
                      <Share2 size={24} />
                   </div>
                   <h5 className="font-black text-black uppercase text-xs mb-2">Multichannel Mix</h5>
                   <p className="text-[10px] text-slate-500">Online zorgt voor activatie, offline borden voor de nodige herkenning.</p>
                </div>
                <div>
                   <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-emerald-600">
                      <MessageSquare size={24} />
                   </div>
                   <h5 className="font-black text-black uppercase text-xs mb-2">Social Proof</h5>
                   <p className="text-[10px] text-slate-500">Word-of-mouth versterken met deelbare content die inspireert tot actie.</p>
                </div>
             </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default LUK45;