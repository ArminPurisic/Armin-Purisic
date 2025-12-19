import React from 'react';
import { Workflow, ShieldCheck, ClipboardCheck, ArrowRight, Users, Mail, CheckCircle2, AlertTriangle, Lightbulb, Zap, Rocket, Calendar } from 'lucide-react';

const LUK123: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-16 animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-black rounded-full text-[#F5C105] text-xs font-bold uppercase tracking-widest mb-6">
            <Workflow size={14} /> Leeruitkomst 1, 2 & 3 Recap
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-black mb-6 uppercase italic tracking-tighter">
            Aanbod & <span className="text-[#F5C105]">Ontwikkeling</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-medium italic">
            "Van strategisch herontwerp tot operationele meesterschap bij Strong Viking."
          </p>
        </div>

        {/* LUK 1: Het (Her)ontwerp */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-[#F5C105] rounded-3xl shadow-xl text-black">
              <Workflow size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black uppercase italic leading-none">LUK 1: Voorbereiding</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">Het (Her)ontwerp van het Vrijwilligersprogramma</p>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-slate-100 mb-12">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <div className="p-6 bg-slate-50 rounded-2xl border-l-4 border-black">
                  <h4 className="text-sm font-black uppercase text-black mb-2">De Kern</h4>
                  <p className="text-slate-700 leading-relaxed">
                    Hoofdstuk 5 beschrijft het (her)ontwerp van een vernieuwd vrijwilligersprogramma dat het volledige proces van aanmelding tot follow-up professioneler en overzichtelijker maakt, zonder het plezier en de verbondenheid (Viking-DNA) te verliezen.
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-black uppercase text-slate-400 tracking-widest mb-4">Focus op Knelpunten</h4>
                  <ul className="space-y-3">
                    {['Late/onvolledige communicatie', 'Onduidelijke informatie vooraf', 'No-shows en extra werkdruk op eventdagen'].map((item, i) => (
                      <li key={i} className="flex items-center gap-3 text-slate-700 font-medium italic">
                        <div className="w-1.5 h-1.5 bg-[#F5C105] rounded-full"></div> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="space-y-6">
                <h4 className="text-sm font-black uppercase text-slate-400 tracking-widest">Doelgroep Analyse</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-black text-white rounded-2xl shadow-lg">
                    <p className="text-[#F5C105] font-black text-xs uppercase mb-2">Studenten (16-25j)</p>
                    <p className="text-xs leading-relaxed opacity-80">Behoefte aan instructie, koppeling met leerdoelen en actieve begeleiding.</p>
                  </div>
                  <div className="p-6 bg-slate-100 text-black rounded-2xl">
                    <p className="font-black text-xs uppercase mb-2 text-slate-500">Reguliere Vrijwilligers</p>
                    <p className="text-xs leading-relaxed">Zelfstandiger, maar waarderen helderheid over logistiek en tijden.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16">
              <h3 className="text-2xl font-black text-black uppercase italic mb-8 flex items-center gap-3">
                <Lightbulb className="text-[#F5C105]" /> Vijf Kernonderdelen
              </h3>
              <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
                {[
                  { title: "Communicatie", desc: "Vaste e-mailmomenten & visuele instructies." },
                  { title: "Taakverdeling", desc: "Voorkeuren ophalen via scholen/docenten." },
                  { title: "Ontvangst", desc: "Persoonlijke start & kleurcodes op hesjes." },
                  { title: "Waardering", desc: "Focus op wederkerigheid & Viking-DNA." },
                  { title: "Follow-up", desc: "Bedankmail met foto's & enquêtes." }
                ].map((step, i) => (
                  <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-[#F5C105] transition-all group">
                    <div className="text-[#F5C105] font-black text-4xl mb-4 opacity-20 group-hover:opacity-100 transition-opacity">{i+1}</div>
                    <h5 className="font-black text-xs uppercase text-black mb-2">{step.title}</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 p-8 bg-black rounded-[2rem] text-white flex flex-col md:flex-row items-center gap-8 border-t-8 border-[#F5C105]">
               <div className="p-4 bg-white/10 rounded-2xl text-[#F5C105]">
                  <Zap size={32} />
               </div>
               <div>
                  <h4 className="text-xl font-bold mb-2">Ambitie: Automatisering</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    Een belangrijk nieuw element is de ambitie om aanmeldingen te automatiseren: standaardaanmeldingen worden automatisch verwerkt in Excel/SharePoint, terwijl de mailbox vrijblijft voor persoonlijke opvolging.
                  </p>
               </div>
            </div>
          </div>
        </section>

        {/* LUK 2: Uitvoering */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-black rounded-3xl shadow-xl text-[#F5C105]">
              <ShieldCheck size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black uppercase italic leading-none">LUK 2: Uitvoering</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">Projectleiding in de Praktijk</p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="md:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-3 mb-8 text-black">
                <Calendar className="text-[#F5C105]" />
                <span className="font-black uppercase tracking-widest text-xs">Event Verslag: Sept 2024</span>
              </div>
              <div className="prose prose-slate max-w-none space-y-6">
                <p className="text-lg text-slate-700 leading-relaxed italic border-l-4 border-[#F5C105] pl-6">
                  Tijdens twee weekenden (Gent en Amsterdam) was ik als projectleider verantwoordelijk voor het bewaken van de dagplanning en het aansturen van vrijwilligers in een dynamische setting.
                </p>
                <div className="grid grid-cols-2 gap-8 py-6">
                   <div className="space-y-2">
                     <p className="font-black uppercase text-[10px] text-slate-400">Locatie 1</p>
                     <p className="font-bold text-black">Gent (13-14 sept)</p>
                     <p className="text-xs text-slate-500">Focus op snelle bijsturing bij onweer en vervroegde afsluiting.</p>
                   </div>
                   <div className="space-y-2">
                     <p className="font-black uppercase text-[10px] text-slate-400">Locatie 2</p>
                     <p className="font-bold text-black">Amsterdam (27-28 sept)</p>
                     <p className="text-xs text-slate-500">Bewaken van veiligheid en minimale bezetting per obstakel.</p>
                   </div>
                </div>
                <p className="text-slate-600">
                  Door no-shows, wisselverzoeken en omstandigheden zoals onweer moest ik continu monitoren en snel bijsturen. Mijn zichtbaarheid op het terrein en duidelijke communicatie voorkwamen onrust en zorgden voor een positieve vrijwilligerservaring.
                </p>
              </div>
            </div>

            <div className="bg-[#F5C105] rounded-[3rem] p-10 text-black shadow-xl flex flex-col justify-between">
              <div>
                <h4 className="text-xl font-black uppercase italic mb-6">Mijn Leerpunt</h4>
                <p className="font-medium leading-relaxed italic mb-8">
                  "Sterk vrijwilligersmanagement draait om flexibiliteit én helder verwachtingsmanagement: eerlijk zijn over wat wel/niet kan, om vertrouwen te houden."
                </p>
              </div>
              <div className="pt-8 border-t border-black/10">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center text-white">
                     <Users size={18} />
                   </div>
                   <p className="text-[10px] font-black uppercase">Mensgericht Leiderschap</p>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* LUK 3: Evaluatie */}
        <section className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="p-4 bg-black rounded-3xl shadow-xl text-[#F5C105]">
              <ClipboardCheck size={32} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-black uppercase italic leading-none">LUK 3: Evaluatie</h2>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-sm mt-1">Analyse & Toekomstvisie 2026</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Sterke Punten */}
            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5">
                  <CheckCircle2 size={120} className="text-emerald-500" />
               </div>
               <h4 className="text-xl font-black text-black uppercase italic mb-8 flex items-center gap-2">
                  <CheckCircle2 className="text-emerald-500" /> Sterke Basis
               </h4>
               <ul className="space-y-6">
                 {[
                   { t: "Communicatie", d: "Mails zijn duidelijk, informatief en op tijd." },
                   { t: "Sfeer & Motivatie", d: "Vrijwilligers voelen zich persoonlijk gewaardeerd." },
                   { t: "Samenwerking", d: "Soepele afstemming met ROC, CIOS en HAN." },
                   { t: "Uitstraling", d: "Professionele ontvangst en Viking-branding." }
                 ].map((item, i) => (
                   <li key={i} className="relative pl-6">
                     <div className="absolute left-0 top-1.5 w-2 h-2 bg-emerald-500 rounded-full"></div>
                     <p className="font-bold text-black text-sm uppercase mb-1">{item.t}</p>
                     <p className="text-xs text-slate-500">{item.d}</p>
                   </li>
                 ))}
               </ul>
            </div>

            {/* Verbeterpunten */}
            <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 p-8 opacity-5">
                  <AlertTriangle size={120} className="text-[#F5C105]" />
               </div>
               <h4 className="text-xl font-black text-[#F5C105] uppercase italic mb-8 flex items-center gap-2">
                  <AlertTriangle /> Groeikansen
               </h4>
               <ul className="space-y-6">
                 {[
                   { t: "Taakindeling", d: "Komt vaak laat door last-minute wijzigingen." },
                   { t: "Follow-up", d: "Nog te weinig structurele her-aanmelding van studenten." },
                   { t: "Stabiliteit België", d: "Behoefte aan vaste partners voor edities daar." },
                   { t: "Balans in Taken", d: "Sommige posten bieden nog te weinig uitdaging." }
                 ].map((item, i) => (
                   <li key={i} className="relative pl-6">
                     <div className="absolute left-0 top-1.5 w-2 h-2 bg-[#F5C105] rounded-full"></div>
                     <p className="font-bold text-[#F5C105] text-sm uppercase mb-1">{item.t}</p>
                     <p className="text-xs text-slate-400">{item.d}</p>
                   </li>
                 ))}
               </ul>
            </div>
          </div>

          {/* De Toekomst 2026 */}
          <div className="mt-12 bg-white rounded-[3rem] p-12 border-2 border-dashed border-slate-200 text-center">
             <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-black">
                <Rocket size={32} />
             </div>
             <h4 className="text-2xl font-black text-black uppercase italic mb-4">Blik op 2026</h4>
             <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
               Op basis van feedback wordt het proces verder aangescherpt. Een belangrijke wijziging voor 2026 is de verbeterde catering: 
               vrijwilligers kunnen rekenen op een <span className="font-bold text-black underline decoration-[#F5C105] decoration-4">volwaardig lunchpakket</span> in plaats van alleen een nutritionpakket, voor betere ondersteuning tijdens de lange eventdagen.
             </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default LUK123;