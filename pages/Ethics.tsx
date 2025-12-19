import React from 'react';
import { Scale, Heart, ShieldAlert, Sparkles, Quote, CheckCircle2, AlertTriangle, Milestone, Eye } from 'lucide-react';

const Ethics: React.FC = () => {
  return (
    <div className="bg-white min-h-screen py-20 animate-in fade-in duration-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-black text-xs font-bold uppercase tracking-widest mb-6 border border-slate-200">
            <Scale size={14} className="text-[#F5C105]" /> Uitdragen & Ethiek
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-black mb-6 uppercase italic tracking-tighter">Normen, Waarden <span className="text-[#F5C105]">& Ethiek</span></h1>
          <p className="text-xl text-slate-600 leading-relaxed italic max-w-2xl mx-auto">
            "Professionele integriteit is de match tussen wat je zegt, wat je denkt en wat je doet in de praktijk."
          </p>
        </div>

        {/* Vision Formation Section */}
        <section className="mb-24">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-black rounded-lg text-[#F5C105]">
              <Eye size={24} />
            </div>
            <h2 className="text-2xl font-black text-black uppercase italic">Visievorming door Praktijk</h2>
          </div>
          <div className="prose prose-slate lg:prose-lg max-w-none text-slate-700 leading-relaxed space-y-6">
            <p className="text-lg">
              Mijn visie op het vakgebied is niet in een klaslokaal ontstaan, maar op het veld, bij de obstakels en in de press-tent. 
              Gedurende mijn stage bij Strong Viking heb ik gemerkt dat sport vaak als een resultaatgericht instrument wordt 
              ingezet. Hoewel resultaat telt, heb ik mijn visie bijgesteld naar 
              <span className="font-bold text-black border-b-4 border-[#F5C105] ml-1">sport als middel tot maatschappelijke verbinding</span>.
            </p>
          </div>
        </section>

        {/* Main Ethical Dilemma Section */}
        <section className="mb-24">
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2 bg-[#F5C105] rounded-lg text-black">
              <Scale size={24} />
            </div>
            <h2 className="text-2xl font-black text-black uppercase italic">Ethische Vraagstelling</h2>
          </div>

          <div className="bg-slate-900 rounded-[3rem] p-8 md:p-12 text-white shadow-2xl relative overflow-hidden border border-white/5 mb-12">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Quote size={120} />
            </div>

            <div className="relative z-10">
              <div className="mb-10">
                <span className="text-[#F5C105] text-xs font-black uppercase tracking-[0.3em] mb-4 block">De Stelling</span>
                <h3 className="text-2xl md:text-3xl font-bold leading-tight italic">
                  "In hoeverre mag een sportevenement in zijn marketing overdreven prestaties, extreme obstakels of heldhaftige verhalen promoten, ook als dat beeld niet realistisch is voor de gemiddelde deelnemer?"
                </h3>
              </div>

              <div className="space-y-8 text-slate-300 leading-relaxed text-lg">
                <div className="bg-white/5 p-8 rounded-2xl border-l-4 border-[#F5C105]">
                  <p>
                    Als ik terugkijk op dit ethische dilemma, dan is het voor mij duidelijk dat ik altijd zou kiezen voor een <span className="text-white font-bold">gezonde balans</span>. Ik wil mensen niet teleurstellen met valse beloftes of iets mooier maken dan het is. Dat is voor mij een kwestie van normen en waarden en daar wil ik niet van afwijken.
                  </p>
                </div>

                <p className="text-base">
                  Vanuit commercieel perspectief begrijp ik waarom overdreven marketing wordt ingezet en ik heb ook respect voor organisaties die dit op een nette en verantwoorde manier doen. Denk aan campagnes waarin realistische beelden worden gecombineerd met een vleugje overdrijving om enthousiasme op te wekken. Dat vind ik een sterke aanpak.
                </p>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h4 className="text-[#F5C105] font-black uppercase text-sm tracking-widest flex items-center gap-2">
                      <Milestone size={16} /> Mijn Aanpak
                    </h4>
                    <p className="text-sm">
                      Zelf zou ik ervoor kiezen om bij promotie altijd ook realistisch materiaal te laten zien, bijvoorbeeld een deelnemer die het lastig heeft maar toch doorzet. Zo laat je zien dat het evenement uitdagend is, maar haalbaar voor wie zich inzet.
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-[#F5C105] font-black uppercase text-sm tracking-widest flex items-center gap-2">
                      <Heart size={16} /> Centrale Waarden
                    </h4>
                    <p className="text-sm">
                      De waarden die voor mij centraal staan zijn <span className="text-white">gezondheid, inclusie en participatie</span>. Het geeft mij voldoening als iemand zijn of haar doel behaalt of een persoonlijke grens overwint. Succesbeleving en plezier zijn daarbij voor mij onlosmakelijk verbonden.
                    </p>
                  </div>
                </div>

                <div className="pt-8 border-t border-white/10 space-y-6">
                  <p className="text-base">
                    Als ik die ervaring kan faciliteren door het evenement aantrekkelijk te promoten, zonder risico op misleiding, dan zou ik dat 100% doen. De vraag blijft natuurlijk of dat in alle gevallen haalbaar is. Als blijkt dat het niet mogelijk is om die balans te behouden zonder af te glijden naar misleiding, dan kies ik voor eerlijkheid. Mensen verdienen duidelijkheid over wat hen te wachten staat.
                  </p>
                  
                  <div className="bg-white/5 p-6 rounded-xl italic text-slate-200 text-base border-l-2 border-[#F5C105]">
                    "Op de lange termijn geloof ik dat dat niet alleen ethisch juist is, maar ook beter voor de reputatie en het succes van een evenement. Marketing mag prikkelen en inspireren, maar niet voorbij de grens waar creatief aansporen overgaat in bewuste misleiding. Die grens ligt voor mij op het moment dat de gemiddelde deelnemer bij normale voorbereiding een wezenlijk andere ervaring krijgt dan het marketingbeeld suggereert."
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reflection: Alignment vs Mismatch */}
        <section className="mb-24 p-10 bg-slate-50 rounded-[2.5rem] border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-10">
              <div className="p-2 bg-black rounded-lg text-[#F5C105]">
                <ShieldAlert size={24} />
              </div>
              <h2 className="text-2xl font-black text-black uppercase italic">Reflectie: De Match in Handelen</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-4 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-black flex items-center gap-2 uppercase italic">
                  <CheckCircle2 className="text-[#F5C105]" size={20} />
                  Waar het matchte
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  De organisatie streeft naar maximale klanttevredenheid. Mijn waarde <span className="font-bold text-black">'oprechte aandacht'</span> en de focus op <span className="font-bold text-black">succesbeleving</span> sloot hier naadloos op aan bij het helpen van deelnemers in de Press & Info tent.
                </p>
              </div>

              <div className="space-y-4 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-black text-black flex items-center gap-2 uppercase italic">
                  <AlertTriangle className="text-black" size={20} />
                  Waar het schuurde
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Mijn waarde <span className="font-bold text-black">'transparantie'</span> kwam soms in het gedrang door de commerciële behoefte aan overdreven storytelling. Ik leerde hierin de balans te vinden door eerlijkheid te verkiezen boven snelle marketingwinst.
                </p>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#F5C105]/5 rounded-full translate-x-32 translate-y-32 -z-0"></div>
        </section>

        {/* Final Vision Statement */}
        <div className="bg-black rounded-[3rem] p-12 text-white flex flex-col items-center text-center shadow-2xl border-t-8 border-[#F5C105]">
           <Sparkles size={48} className="mb-6 opacity-30 text-[#F5C105]" />
           <p className="text-2xl md:text-3xl font-bold leading-relaxed mb-8 italic">
             “Mijn visie is dat sport in de toekomst niet alleen draait om presteren, maar vooral om inclusie, gezondheid en slimme oplossingen die echt werken in het dagelijks leven.”
           </p>
           <div className="flex items-center gap-4">
             <div className="w-12 h-12 rounded-full bg-[#F5C105] flex items-center justify-center text-black shadow-lg shadow-[#F5C105]/20">
                <Heart size={20} className="fill-current" />
             </div>
             <span className="font-black uppercase tracking-[0.2em] text-sm text-[#F5C105]">Visie op de Toekomst</span>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Ethics;