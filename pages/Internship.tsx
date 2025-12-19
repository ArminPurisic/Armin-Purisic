import React from 'react';
import { Building2, ListChecks, ArrowRight, MapPin, Globe, UserCheck, MessageSquare, Users, Star, Layout, Store, HelpCircle, Laptop, Trophy } from 'lucide-react';
import { InternshipTask } from '../types';

const mockTasks: InternshipTask[] = [
  { 
    id: 1, 
    title: "Vrijwilligers Projectleider", 
    description: "Verantwoordelijk voor het volledige proces: van het werven en communiceren tot het begeleiden van het team op de eventdagen zelf." 
  },
  { 
    id: 2, 
    title: "Influencer Project", 
    description: "Het werven van influencers, het onderhouden van de communicatie en het afstemmen van afspraken tussen de influencers en de organisatie." 
  },
  { 
    id: 3, 
    title: "Content Planning & Beheer", 
    description: "Schrijven van captions, verwerken van content van externe/interne partijen en het structureren van de content Sharepoint." 
  },
  { 
    id: 4, 
    title: "Press & Info Coördinatie", 
    description: "Een toegankelijk aanspreekpunt voor iedereen: vragen beantwoorden, beloningen uitdelen, merchandise verkopen en ondersteuning bieden in de Press & Info tent." 
  },
];

const Internship: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-500 bg-white">
      {/* AI-Style Header */}
      <div className="h-[50vh] bg-black relative flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop" 
          alt="Professional Scene" 
          className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-white"></div>
        
        <div className="relative z-10 text-center max-w-4xl px-4">
           <h1 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-4">
             Stage & Praktijk: <br />
             <span className="text-[#F5C105]">Strong Viking</span>
           </h1>
           <p className="text-slate-200 text-lg font-medium">Van strategische kantooruren tot actie in de modder.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 relative z-20 pb-24">
        
        {/* Floating Profile Card */}
        <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 p-8 md:p-12 mb-20">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#F5C105] rounded-2xl text-black">
                <Building2 size={32} />
              </div>
              <div>
                <h2 className="text-3xl font-black text-black uppercase tracking-tight">Strong Viking</h2>
                <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Organisatie Profiel</p>
              </div>
            </div>
            <p className="text-slate-600 text-xl leading-relaxed font-medium">
              Als stagiair bij Strong Viking ligt mijn focus op marketing en communicatie vanuit ons hoofdkantoor. Hoewel ik op eventdagen ook hands-on ondersteuning bied bij logistieke werkzaamheden, is mijn stage hoofdzakelijk gericht op het versterken van de merkbeleving en het online bereik van de organisatie.
            </p>
            <div className="flex flex-wrap gap-8 pt-6 border-t border-slate-100">
              <div className="flex items-center gap-2 text-sm font-black text-black">
                <MapPin size={20} className="text-[#F5C105]" /> Nederland / België / Duitsland
              </div>
              <div className="flex items-center gap-2 text-sm font-black text-black">
                <Globe size={20} className="text-[#F5C105]" /> strongviking.com
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          <section>
            <div className="flex items-center gap-3 mb-10">
              <div className="p-2 bg-black rounded-lg text-[#F5C105]">
                <ListChecks size={24} />
              </div>
              <h2 className="text-2xl font-black text-black uppercase">Mijn Werkzaamheden</h2>
            </div>
            <div className="space-y-4">
              {mockTasks.map((task, index) => (
                <div key={task.id} className="flex gap-6 p-6 rounded-3xl bg-slate-50 border border-slate-100 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                  <div className="shrink-0 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm text-black border border-slate-100 group">
                    {index === 0 && <Users size={24} className="group-hover:text-[#F5C105] transition-colors" />}
                    {index === 1 && <Star size={24} className="group-hover:text-[#F5C105] transition-colors" />}
                    {index === 2 && <Layout size={24} className="group-hover:text-[#F5C105] transition-colors" />}
                    {index === 3 && <Store size={24} className="group-hover:text-[#F5C105] transition-colors" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-black mb-1">{task.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{task.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-8">
            <div className="flex items-center gap-3 mb-10">
              <div className="p-2 bg-[#F5C105] rounded-lg text-black">
                <MessageSquare size={24} />
              </div>
              <h2 className="text-2xl font-black text-black uppercase">Professionele Impact</h2>
            </div>
            
            <div className="bg-black text-white p-10 rounded-[3rem] relative overflow-hidden shadow-2xl border border-[#F5C105]/20">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4 text-[#F5C105]">Leiderschap & Communicatie</h3>
                <p className="text-slate-300 leading-relaxed italic mb-8">
                  "Het managen van vrijwilligers en influencers vraagt om directe, heldere communicatie en het vermogen om de visie van Strong Viking authentiek over te dragen op verschillende stakeholders."
                </p>
                <div className="flex items-center gap-4">
                  <div className="h-px flex-grow bg-white/20"></div>
                  <span className="text-xs font-black uppercase tracking-widest text-[#F5C105]">Armin Purisic</span>
                </div>
              </div>
              <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-[#F5C105]/10 rounded-full blur-3xl"></div>
            </div>

            <div className="p-8 bg-slate-50 rounded-[2rem] border border-slate-200">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center text-[#F5C105]">
                  <HelpCircle size={24} />
                </div>
                <h4 className="text-lg font-black uppercase italic">Aanspreekpunt op events</h4>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Tijdens de eventdagen fungeer ik als cruciaal informatiepunt. Of het nu gaat om merchandising of specifieke deelnemersvragen in de Press & Info tent, ik zorg dat elke 'Viking' met een glimlach en het juiste antwoord weer op pad gaat.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Internship;