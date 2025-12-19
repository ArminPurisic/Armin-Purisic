import React from 'react';
import { Users, Share2, Instagram, TrendingUp, Video, Camera, Heart, CheckCircle2, AlertTriangle, MessageCircle, BarChart3, Zap, Eye } from 'lucide-react';

const LUK67: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16 animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-700 rounded-full text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-lg shadow-blue-700/20">
            <Users size={14} /> Leeruitkomst 6 & 7 Recap
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-black mb-6 uppercase italic tracking-tighter">
            Samenwerken & <span className="text-blue-700">Managen</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium italic">
            "Regie voeren over creatieve content en influencer-partnerships voor STYREKX."
          </p>
        </div>

        {/* LUK 6: Het Projectplan */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-blue-700 rounded-3xl shadow-xl text-white">
              <Zap size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black uppercase italic leading-none">LUK 6: Het Projectplan</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">STYREKX Influencer-traject 2025</p>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 mb-12">
            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              <div className="space-y-6">
                <div className="p-8 bg-slate-900 rounded-[2rem] text-white border-l-8 border-blue-500">
                  <h4 className="text-blue-500 font-black uppercase text-xs tracking-widest mb-4">De Missie</h4>
                  <p className="text-slate-300 leading-relaxed text-lg italic">
                    "Het versterken van merkbekendheid en ticketverkoop voor de eerste STYREKX editie via strategische micro-influencer samenwerkingen binnen de fitnessbranche."
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-slate-50 rounded-2xl">
                    <Users className="text-blue-700 mb-3" size={24} />
                    <h5 className="font-black text-xs uppercase mb-1">Micro-Influencers</h5>
                    <p className="text-[10px] text-slate-500">Focus op hoge betrokkenheid en oprechte geloofwaardigheid.</p>
                  </div>
                  <div className="p-6 bg-slate-50 rounded-2xl">
                    <Video className="text-blue-700 mb-3" size={24} />
                    <h5 className="font-black text-xs uppercase mb-1">Content Regie</h5>
                    <p className="text-[10px] text-slate-500">Begeleiding cameraploeg en bewaking merkidentiteit.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                 <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100">
                    <h4 className="font-black text-blue-900 uppercase italic text-sm mb-4">Mijn Rol als Regisseur</h4>
                    <p className="text-slate-700 text-sm leading-relaxed mb-6">
                      Tijdens het eventweekend was ik verantwoordelijk voor de aansturing van fotografen en de influencer. Ik zorgde ervoor dat de juiste sfeerbeelden werden gevangen die aansloten bij de energie van STYREKX.
                    </p>
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 rounded-full bg-blue-700 flex items-center justify-center text-white">
                          <Camera size={18} />
                       </div>
                       <span className="text-[10px] font-black uppercase tracking-widest text-blue-900">Directe Aansturing Crew</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* LUK 7: De Evaluatie + Resultaten */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-black rounded-3xl shadow-xl text-blue-400">
              <TrendingUp size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black uppercase italic leading-none">LUK 7: De Evaluatie + Resultaten</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">Impact Analyse & Content Performance</p>
            </div>
          </div>

          {/* Social Metrics Dashboard */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
             {[
               { icon: <Eye size={20} />, label: "Weergaven", value: "47.000", color: "bg-blue-600" },
               { icon: <Heart size={20} />, label: "Likes", value: "564", color: "bg-rose-500" },
               { icon: <Share2 size={20} />, label: "Shares", value: "82", color: "bg-indigo-500" },
               { icon: <TrendingUp size={20} />, label: "Volgersgroei", value: "+1.100", color: "bg-emerald-500" }
             ].map((stat, i) => (
               <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm text-center">
                  <div className={`w-10 h-10 ${stat.color} rounded-xl flex items-center justify-center text-white mx-auto mb-3 shadow-lg`}>
                    {stat.icon}
                  </div>
                  <p className="text-2xl font-black text-black">{stat.value}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
               </div>
             ))}
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm">
               <div className="flex items-center gap-3 mb-8">
                  <Instagram className="text-blue-700" />
                  <span className="font-black uppercase tracking-widest text-xs">Succesfactoren</span>
               </div>
               <div className="space-y-6 text-slate-700">
                  <p className="leading-relaxed font-medium">
                    De influencer-video is het best presterende bericht op STYREKX social media. De focus op <span className="font-bold text-black italic">finishmomenten en community gevoel</span> resulteerde in een groei van 2.000 naar 3.100 volgers.
                  </p>
                  <div className="bg-blue-50 p-6 rounded-2xl border-l-4 border-blue-700">
                    <p className="text-sm italic leading-relaxed text-blue-900">
                      "De kwaliteit werd als zeer professioneel beoordeeld en droeg direct bij aan de emotionele lading en geloofwaardigheid van het nieuwe evenement."
                    </p>
                  </div>
               </div>
            </div>

            <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-xl flex flex-col justify-between border-t-8 border-rose-500">
               <div>
                  <div className="flex items-center gap-3 mb-8">
                    <AlertTriangle className="text-rose-500" />
                    <span className="font-black uppercase tracking-widest text-xs text-rose-500">De Harde Les</span>
                  </div>
                  <p className="text-slate-300 leading-relaxed mb-8">
                    Tijdens het evenement werd één post geplaatst op basis van een <span className="text-white font-bold">screenshot</span> in plaats van professioneel beeld. Een onprofessionele fout die niet past bij de merkuitstraling.
                  </p>
               </div>
               <div className="p-4 bg-white/5 rounded-xl text-xs italic text-slate-400 border border-white/10">
                  "Lesson learned: Consequent vasthouden aan kwaliteitsnormen, ongeacht de tijdsdruk van live verslaglegging."
               </div>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="bg-white rounded-[3rem] p-12 border-2 border-blue-100 relative overflow-hidden">
             <h4 className="text-center font-black uppercase text-sm mb-12 tracking-widest">Feedback Stakeholders</h4>
             <div className="grid md:grid-cols-3 gap-12">
                <div className="text-center space-y-4">
                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-700">
                      <MessageCircle size={20} />
                   </div>
                   <h5 className="font-black text-black uppercase text-xs">Influencer</h5>
                   <p className="text-[10px] text-slate-500 leading-relaxed">"Zeer positief over de snelle en duidelijke communicatie."</p>
                </div>
                <div className="text-center space-y-4">
                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-700">
                      <BarChart3 size={20} />
                   </div>
                   <h5 className="font-black text-black uppercase text-xs">Race Director</h5>
                   <p className="text-[10px] text-slate-500 leading-relaxed">"Onder de indruk van het bereik en de merkzichtbaarheid."</p>
                </div>
                <div className="text-center space-y-4">
                   <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto text-blue-700">
                      <TrendingUp size={20} />
                   </div>
                   <h5 className="font-black text-black uppercase text-xs">Crew Feedback</h5>
                   <p className="text-[10px] text-slate-500 leading-relaxed">"Open houding voor feedback, mag in de toekomst nog standvastiger zijn in contentkeuzes."</p>
                </div>
             </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default LUK67;