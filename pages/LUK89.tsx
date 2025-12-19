import React from 'react';
import { Target, ShieldCheck, TrendingUp, Cpu, Users, Heart, Sparkles, MessageSquare, BarChart3, CheckCircle2, ArrowRight, Zap, GraduationCap, PenTool } from 'lucide-react';
import { Link } from 'react-router-dom';

const LUK89: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16 animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-700 rounded-full text-white text-xs font-bold uppercase tracking-widest mb-6 shadow-lg shadow-rose-700/20">
            <Target size={14} /> Leeruitkomst 8 & 9 Recap
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-black mb-6 uppercase italic tracking-tighter">
            Professionele <span className="text-rose-700">Identiteit</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium italic">
            "De sportkundige van de toekomst: Mensgericht, datagestuurd en innovatief."
          </p>
        </div>

        {/* LUK 8: Professionele Identiteit & Visie */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-rose-700 rounded-3xl shadow-xl text-white">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black uppercase italic leading-none">LUK 8: Ontwikkelen & verantwoorden</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">Sport, Bewegen & Technologie</p>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="p-8 bg-slate-900 rounded-[2rem] text-white border-l-8 border-rose-500">
                  <p className="text-slate-300 leading-relaxed text-lg italic">
                    "Dit jaar heb ik met behulp van AI Studio deze website/app gebouwd om niet alleen mijn AI-skills te tonen, maar ook mijn volledige werk van het afgelopen jaar overzichtelijk te presenteren."
                  </p>
                </div>
                <div className="prose prose-slate max-w-none text-slate-700 space-y-4">
                  <p>
                    Mijn visie op sport en bewegen is helder: ik zie sport als een essentieel middel voor <span className="font-bold text-black">gezondheid, inclusie en duurzame gedragsverandering</span>. In mijn wereld is technologie — zoals AI en data — ondersteunend aan de praktijk; de mens blijft altijd centraal staan.
                  </p>
                  <p>
                    Maatschappelijke ontwikkelingen, zoals de toenemende digitalisering en de roep om vitaliteit, hebben deze visie gevormd. Dit zie je terug in mijn praktijkvoorbeelden: van het stroomlijnen van de <span className="font-bold">vrijwilligerscoördinatie bij Strong Viking</span> tot het vertalen van complexe <span className="font-bold">onderzoeks- en marketinginzichten</span> naar een concrete, uitvoerbare strategie.
                  </p>
                  <p className="text-sm italic text-slate-500">
                    Ik ben me bewust van de spanningen tussen innovatie en de menselijke maat, en tussen snelheid en zorgvuldigheid. Ik ga hiermee om door altijd kritisch te reflecteren: voegt deze techniek echt waarde toe voor de eindgebruiker?
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-rose-50 p-8 rounded-[2.5rem] border border-rose-100 flex flex-col justify-between h-full">
                  <div>
                    <Sparkles className="text-rose-600 mb-6" size={40} />
                    <h4 className="text-xl font-black text-rose-900 uppercase italic mb-4">Mijn Belofte</h4>
                    <p className="text-rose-800 font-medium leading-relaxed mb-8">
                      "Als professional wil ik de brug slaan tussen technologische mogelijkheden en menselijke behoeften, om zo een gezondere en meer verbonden maatschappij te creëren."
                    </p>
                  </div>
                  <Link to="/ethiek" className="inline-flex items-center gap-2 text-xs font-black uppercase text-rose-700 bg-white px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all">
                    Lees meer over ethiek <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
            <div className="mt-12 p-6 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-slate-500 text-center italic">
              Op een andere pagina lees je meer over mijn ontwikkeling, mijn normen en waarden en hoe ik omga met ethische vraagstukken.
            </div>
          </div>
        </section>

        {/* LUK 9: Ontwikkeling & Profilering */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-black rounded-3xl shadow-xl text-rose-500">
              <TrendingUp size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black uppercase italic leading-none">LUK 9: Profileren</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">Methodisch Groeien & Profileren</p>
            </div>
          </div>

          {/* Feedback Dashboard */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 text-center">
              <MessageSquare className="text-rose-600 mx-auto mb-4" size={32} />
              <p className="text-4xl font-black text-black mb-1">50+</p>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Feedback Momenten</p>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 text-center">
              <Users className="text-rose-600 mx-auto mb-4" size={32} />
              <p className="text-4xl font-black text-black mb-1">10</p>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Betrokken Stakeholders</p>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 text-center">
              <BarChart3 className="text-rose-600 mx-auto mb-4" size={32} />
              <p className="text-4xl font-black text-black mb-1">100%</p>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">PDCA Gevoerd</p>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 mb-12">
             <div className="prose prose-slate max-w-none text-slate-700 mb-12">
                <h3 className="text-2xl font-black text-black uppercase italic mb-6">Planmatige Groei</h3>
                <p className="text-lg leading-relaxed">
                  Ik werk planmatig en methodisch aan mijn professionele ontwikkeling. Ik signaleer hiaten in mijn kennis — zoals de behoefte aan meer datagedreven marketinginzichten — en vertaal die naar persoonlijke ontwikkeldoelen. Hierbij hanteer ik een vaste aanpak met een <span className="font-bold">weekplanning, concrete acties en vaste reflectiemomenten</span>. 
                </p>
                <p className="text-lg leading-relaxed mt-4">
                  Structureel haal ik feedback op bij mijn stagebegeleider, collega's, docenten en medestudenten. Op basis van deze kritische reflectie stel ik mijn doelen continu bij. Dit is direct zichtbaar in mijn resultaten: zo verbeterde ik de <span className="font-bold">vrijwilligerscommunicatie</span> aanzienlijk after feedback over onduidelijkheden, en werd een <span className="font-bold">marketing/AI-project</span> aantoonbaar effectiever nadat ik de koers bijstuurde op basis van gebruikerservaringen.
                </p>
             </div>

             <div className="border-t border-slate-100 pt-12">
                <div className="flex items-center gap-3 mb-8">
                  <Zap className="text-rose-600" />
                  <h4 className="text-xl font-black text-black uppercase italic">Mijn profilering</h4>
                </div>
                <div className="grid md:grid-cols-2 gap-12">
                   <div className="space-y-6">
                      <p className="text-slate-600 leading-relaxed">
                        In het werkveld sport en bewegen positioneer ik me als een professional die <span className="font-bold text-black">innovatie koppelt aan menselijkheid</span>. Ik onderscheid me door de unieke combinatie van sportpraktijk, organisatorisch talent en geavanceerde AI-toepassing. Mijn talent voor het structureren van complexe data is mijn grootste kracht, terwijl ik blijf werken aan mijn 'soft skills' om impactvolle gesprekken nog effectiever te voeren.
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {['Make Waves 25', 'AI Workshop HAN', 'Strong Viking Events', 'Marketing E-Learning'].map((tag, i) => (
                          <span key={i} className="px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500">{tag}</span>
                        ))}
                      </div>
                   </div>
                   <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
                      <div className="relative z-10">
                        <h5 className="text-rose-500 font-black uppercase text-xs tracking-widest mb-6">Volgende Stappen</h5>
                        <ul className="space-y-4">
                           {[
                             "Certificering in advanced data analytics voor sportmarketing.",
                             "Doorontwikkelen van de AI-evaluatiebot voor grootschalige evenementen.",
                             "Versterken van mijn netwerk binnen technologische sport-innovatiehubs."
                           ].map((step, i) => (
                             <li key={i} className="flex items-start gap-3">
                                <div className="mt-1"><CheckCircle2 size={16} className="text-rose-500" /></div>
                                <p className="text-sm font-medium text-slate-300">{step}</p>
                             </li>
                           ))}
                        </ul>
                      </div>
                      <GraduationCap className="absolute -bottom-8 -right-8 w-32 h-32 text-white/5 -rotate-12" />
                   </div>
                </div>
             </div>
          </div>
          
          <div className="flex justify-center">
            <Link to="/ontwikkeling" className="bg-black text-[#F5C105] px-10 py-4 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-rose-700 hover:text-white transition-all flex items-center gap-3 group">
               Bekijk alle bewijsvoering <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
};

export default LUK89;