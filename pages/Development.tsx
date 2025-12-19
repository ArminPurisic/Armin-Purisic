import React, { useState } from 'react';
import { CheckCircle2, Circle, Briefcase, GraduationCap, Award, Cpu, Globe, Rocket, Terminal, Presentation, Layout, X, ArrowRight, Sparkles, FileCheck, Search, Users2, ThumbsUp, Zap } from 'lucide-react';
import { LearningGoal } from '../types';

interface ProfilingActivity {
  id: number;
  title: string;
  category: string;
  description: string;
  fullReflection?: string;
  icon: React.ReactNode;
}

const mockGoals: LearningGoal[] = [
  {
    id: 1,
    title: "Commerciële Technologie & Media",
    description: "Het ontwikkelen van een commerciële denk- en werkwijze op het gebied van technologie, met een specifieke focus op social media en kunstmatige intelligentie.",
    reflection: "Van strategisch denken in fase 1 naar concrete innovatie en teamwaardering in fase 2.",
    status: 'In ontwikkeling',
    details: {
      phase1: "In het eerste half jaar heb ik mijn strategisch inzicht vergroot. Ik leerde dat marketing draait om structuur, timing en doelgerichtheid in plaats van enkel creativiteit. Hoewel mijn initiatief werd gewaardeerd, merkte ik dat ideeën zonder concrete uitvoering weinig impact maken. Mijn brede inzet leidde soms tot versnipperde focus, een belangrijk leermoment voor mijn professionele prioritering.",
      phase2: "In het tweede half jaar heb ik een grote stap gezet in mijn commerciële mindset. Door zelf de contentplanning te beheren en een AI-captionbot te ontwikkelen, creëerde ik direct tijdswinst och consistentie. De waardering van mijn collega's tijdens de 'Dag van de Stagiair' bevestigde dat mijn proactieve en leergierige houding een directe meerwaarde is voor de organisatie.",
      feedback: "Afgelopen zondag was het de dag van de stagiair... We zijn super blij met jou als stagiair. Je bent enthousiast, leergierig en je pakt dingen goed op. Echt een fijne aanvulling op ons team! - Jos, Celine & Bas",
      imageUrl: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=2148&auto=format&fit=crop"
    }
  },
  {
    id: 2,
    title: "AI Mastering: Prompting & GPT's",
    description: "Leren hoe AI op een slimme en effectieve manier ingezet kan worden door middel van geavanceerd prompten en het ontwikkelen van op maat gemaakte GPT's.",
    reflection: "Automatisering en efficiëntie door contextrijke AI-toepassingen en MAKE-workflows.",
    status: 'In ontwikkeling',
    details: {
      phase1: "Fase 1 & 2: Efficiëntie & Vertrouwen. Door contextrijke prompts and bots leverde ik sneller werk van hogere kwaliteit, wat leidde tot vervroegde afstudeerkansen. Een periode van laksheid door het vroege succes heb ik bewust omgezet in hernieuwde discipline. Mijn methodiek onderscheidt zich door een ethisch verantwoorde aanpak, waardoor ik inmiddels zelfs anderen mag introduceren in AI.",
      phase2: "Fase 3 & 4: Automatisering in Praktijk. Ik bouwde een werkende MAKE-workflow tussen Freshdesk en Excel om handmatige data-overdracht te elimineren. Ondanks technische obstakels bij de uiteindelijke koppeling, bewees dit proces mijn vermogen om complexe systemen te doorgronden en risico's te managen voor een enorme toekomstige tijdsbesparing.",
      feedback: "Je laat zien dat je de logica achter AI begrijpt. De kwaliteit van je stukken is door slimme prompting enorm gestegen. - Stage team",
      imageUrl: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
    }
  },
  {
    id: 3,
    title: "Office365 Optimalisatie",
    description: "Het optimaal leren gebruiken van Office365-tools om de professionele workflow, databeheer en rapportages naar een hoger niveau te tillen.",
    reflection: "Van visuele Trello-planningen naar proactief taakbeheer binnen het Microsoft-ecosysteem.",
    status: 'In ontwikkeling',
    details: {
      phase1: "Fase 1 & 2: Ontwikkeling & Grip. Door Trello creëerde ik een visueel overzicht dat rust gaf in mijn werkproces. De 'zelfcheck' momenten en een extra kolom voor toekomstige taken hielpen mij om realistische keuzes te maken en prioriteiten te bewaken. Medestudenten en mijn coach waren onder de indruk van de visuele helderheid en discipline in het bijhouden van de planning.",
      phase2: "Fase 3 & 4: Van Planning naar Actie. De overstap naar Teams-notificaties maakte mij proactiever ('man van de actie'). Ik leerde dat planning niet losstaat van communicatie na een afstemmingsfout over een vrije dag. Door de contentplanning voor oktober volledig vooruit te werken, bewees ik dat structurele voorbereiding loont en rust creëert in een dynamische werkomgeving.",
      feedback: "Als je iets hebt gevonden dat voor jou werkt om je taken bij te houden moet je dat blijven gebruiken voor structuur, maar het geeft ook rust, it komt vanzelf in je ritme. - communicatie specialist",
      imageUrl: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=2072&auto=format&fit=crop"
    }
  }
];

const profilingActivities: ProfilingActivity[] = [
  { 
    id: 1, 
    title: "E-learning: AI voor studenten", 
    category: "Educatie", 
    description: "Praktische AI-vaardigheden als verlengstuk van het professionele denken.", 
    fullReflection: "Tijdens mijn afstudeerjaar volgde ik de e-learning 'AI voor Studenten' van Tom Naberink. Deze cursus bood een praktische introductie in AI-toepassingen binnen het hbo, met een sterke focus op het experimenteren met tools zoals ChatGPT. Een cruciaal inzicht was het 'mens-bot-mens' principe: de mens behoudt altijd de regie en kritische blik over de door de bot gegenereerde output. Ik leerde effectief prompten, chatbots bouwen en AI inzetten als strategisch verlengstuk voor mijn scriptie en professionele workflow.",
    icon: <Cpu size={20} />
  },
  { 
    id: 2, 
    title: "AI Workshop Alumni HAN", 
    category: "Netwerk", 
    description: "Inzicht in strategische AI-toepassingen binnen het werkveld van Sport en Bewegen.", 
    fullReflection: "Op 8 mei nam ik deel aan een workshop van Guus Witjes over AI binnen Sport en Bewegen. De sessie behandelde de basisprincipes en het strategisch gebruik van AI, waarbij Guus enthousiast toonde hoe je effectief kunt prompten och eigen GPT's bouwt. Hoewel de inhoud voor mij als dagelijks AI-gebruiker basaal was, bood het horen van Guus' visie en zijn creatieve toepassingen waardevolle inspiratie. Het bevestigde mijn huidige kennisniveau en gaf me nieuwe ideeën.",
    icon: <Globe size={20} />
  },
  { 
    id: 3, 
    title: "Contentmarketing met AI", 
    category: "Marketing", 
    description: "Strategisch gebruik van generatieve AI och automatisering voor impactvolle content.", 
    fullReflection: "Op 4 juni heb ik op de HAN deelgenomen aan het AI Experience Lab, een intensieve ochtend gericht op contentmarketing en automatisering. Wat deze workshop uniek maakte, was de combinatie van SEO-optimalisatie, prompting en automatisering via Make.com. Ik leerde hoe je apps aan elkaar koppelt om taken volledig te automatiseren. Deze workshop heeft mijn visie op efficiëntie veranderd: door slimme workflows en prompts te combineren, bespaar je als professional enorme hoeveelheden tijd.",
    icon: <Layout size={20} />
  },
  { 
    id: 4, 
    title: "Waves' 25: Keynote Live Stream", 
    category: "Inspiratie", 
    description: "Keynote event van Make over AI-automatisering en de toekomst van no-code workflows.", 
    fullReflection: "Op 16 oktober 2025 volgde ik de Waves '25 livestream van Make uit München. Dit event was een openbaring voor mijn visie op professionele schaalbaarheid. De introductie van MAIA, de AI-bot die scenario's bouwt via natuurlijke taal, neemt de technische drempel van automatisering volledig weg. Ik ontdekte hoe koppelingen tussen Freshdesk, Excel och ChatGPT niet alleen tijd besparen, maar echt 'AI-waarde' toevoegen aan een organisatie.",
    icon: <Rocket size={20} />
  },
  { 
    id: 5, 
    title: "Agents in actie", 
    category: "Automation", 
    description: "Verdieping in automation best practices en de inzet van AI-agents in organisaties.", 
    fullReflection: "Tijdens de webinar 'Agents in Actie' door Make, Lely och Chapman Bright leerde ik dat echte winst niet voortkomt uit losse AI-tools, maar uit de integratie van AI in volledige bedrijfsprocessen. De sessie toonde hoe je productiviteit verhoogt door handmatig copy-paste werk te elimineren via slimme koppelingen. Een krachtig voorbeeld was the 'Postcall Hero' agent, die na een call automatisch transcripties verwerkt en CRM-updates suggereert.",
    icon: <Terminal size={20} />
  },
  { 
    id: 6, 
    title: "AI Workshop: Afstudeerprogramma", 
    category: "Leiderschap", 
    description: "Zelfstandig een workshop gegeven over AI tijdens het afstuderen aan derdejaars studenten.", 
    fullReflection: "Op 6 november gaf ik samen met Job een 75-minuten durende workshop op de HAN voor derdejaars studenten. We bewezen de waarde van AI binnen het afstudeerprogramma door persoonlijke ervaringen en bots (zoals mijn eigen evaluatiebot) te tonen. Ik maakte visuele toepassingen, deelde praktijkervaringen en liet zien hoe AI ondersteunend kan zijn bij complexe evaluaties. De groep werd geactiveerd en geïnspireerd, met veel vragen over eigen implementaties.",
    icon: <Presentation size={20} />
  },
  { 
    id: 7, 
    title: "Marketing basis cursus - HubSpot", 
    category: "Data", 
    description: "Gecertificeerde cursus via HubSpot Academy voor inbound marketing en digitale strategie.", 
    fullReflection: "Ik heb de marketingcursus van HubSpot Academy gevolgd, waarin de basisprincipes van digitale marketing centraal stonden. Tijdens de cursus leerde ik over de customer journey, inbound marketing och de kracht van contentcreatie. Wat me opviel is dat, zelfs in een algemene marketingcursus, automation en efficiëntie centraal staan. Dit bevestigt mijn visie dat technologie de motor is voor een moderne marketeer.",
    icon: <Globe size={20} />
  }
];

const Development: React.FC = () => {
  const [selectedGoal, setSelectedGoal] = useState<LearningGoal | null>(null);
  const [selectedActivity, setSelectedActivity] = useState<ProfilingActivity | null>(null);

  return (
    <div className="bg-slate-50 min-h-screen py-16 animate-in slide-in-from-bottom duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-black mb-4 uppercase italic tracking-tighter">Mijn <span className="text-[#F5C105]">Ontwikkeling</span></h1>
          <div className="h-2 w-24 bg-[#F5C105] rounded-full mb-6"></div>
          <p className="text-xl text-slate-600 max-w-2xl font-medium">
            De brug tussen sportkunde en technologische innovatie. Klik op een kaart voor details en bewijsvoering.
          </p>
        </div>

        {/* Learning Goals Section */}
        <div className="mb-24">
          <div className="flex items-center gap-3 mb-10 text-black">
            <div className="p-3 bg-black rounded-xl text-[#F5C105]">
              <GraduationCap size={28} />
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight italic">3 Leerdoelen</h2>
          </div>
          <div className="grid gap-8">
            {mockGoals.map((goal) => (
              <div 
                key={goal.id} 
                onClick={() => goal.details && setSelectedGoal(goal)}
                className={`bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm transition-all hover:shadow-xl group ${goal.details ? 'cursor-pointer' : ''}`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                  <div className="max-w-3xl">
                    <h3 className="text-2xl font-black text-black mb-4 uppercase italic group-hover:text-[#F5C105] transition-colors">{goal.title}</h3>
                    <p className="text-lg text-slate-600 leading-relaxed font-medium">{goal.description}</p>
                  </div>
                  <div className={`shrink-0 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2 ${
                    goal.status === 'Behaald' ? 'bg-[#F5C105] text-black shadow-lg shadow-[#F5C105]/20' : 
                    'bg-slate-900 text-white'
                  }`}>
                    {goal.status === 'Behaald' ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                    {goal.status}
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-8 border-l-8 border-[#F5C105] flex justify-between items-center group-hover:bg-slate-100 transition-colors">
                  <div>
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Focus & Reflectie</h4>
                    <p className="text-slate-800 italic text-lg leading-relaxed">"{goal.reflection}"</p>
                  </div>
                  {goal.details && (
                    <div className="hidden md:flex items-center gap-2 text-xs font-black uppercase text-[#F5C105] bg-black px-4 py-2 rounded-lg">
                      Bekijk Detail <ArrowRight size={14} />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Profiling Activities Section */}
        <div>
          <div className="flex items-center gap-3 mb-10 text-black">
            <div className="p-3 bg-black rounded-xl text-[#F5C105]">
              <Briefcase size={28} />
            </div>
            <h2 className="text-3xl font-black uppercase tracking-tight italic">Profileringsactiviteiten</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {profilingActivities.map((activity) => (
              <div 
                key={activity.id} 
                onClick={() => setSelectedActivity(activity)}
                className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-slate-50 rounded-2xl text-black border border-slate-100 group-hover:bg-[#F5C105] transition-colors">
                    {activity.icon}
                  </div>
                  <span className="text-[10px] font-black text-[#F5C105] bg-black px-3 py-1 rounded-full uppercase tracking-widest">
                    {activity.category}
                  </span>
                </div>
                <h3 className="text-lg font-black text-black mb-3 uppercase tracking-tight group-hover:text-[#F5C105] transition-colors">{activity.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium line-clamp-2">{activity.description}</p>
                <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[#F5C105]">
                    <Award size={14} />
                    <span className="text-[10px] font-black uppercase tracking-widest">Lees meer</span>
                  </div>
                  <ArrowRight size={16} className="text-slate-300 group-hover:text-black group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Goal Detail Modal */}
        {selectedGoal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl relative">
              <button 
                onClick={() => setSelectedGoal(null)}
                className="absolute top-8 right-8 p-3 bg-slate-100 hover:bg-[#F5C105] rounded-2xl transition-colors z-20 shadow-lg"
              >
                <X size={24} />
              </button>
              
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-16">
                  <span className="text-xs font-black text-[#F5C105] uppercase tracking-[0.3em] mb-4 inline-block">Deep Dive Reflectie</span>
                  <h2 className="text-4xl font-black text-black mb-8 uppercase italic leading-tight">{selectedGoal.title}</h2>
                  
                  <div className="space-y-10">
                    <div className="relative pl-8 border-l-4 border-[#F5C105]">
                       <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-3">Fase 1: Ontwikkeling</h4>
                       <p className="text-slate-700 leading-relaxed font-medium">{selectedGoal.details?.phase1}</p>
                    </div>
                    
                    <div className="relative pl-8 border-l-4 border-black">
                       <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-3">Fase 2: Resultaat & Toekomst</h4>
                       <p className="text-slate-700 leading-relaxed font-medium">{selectedGoal.details?.phase2}</p>
                    </div>

                    {selectedGoal.details?.feedback && (
                      <div className="mt-12 group">
                        <div className="bg-white p-10 rounded-sm shadow-xl border border-slate-100 relative transform rotate-1 hover:rotate-0 transition-transform duration-500 max-w-md">
                           <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-8 bg-[#F5C105]/40 backdrop-blur-sm rounded-sm"></div>
                           <div className="flex justify-between items-start mb-6">
                              <Sparkles className="text-[#F5C105]" size={24} />
                              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Feedback Kaart</span>
                           </div>
                           <p className="text-slate-800 italic font-medium leading-relaxed text-lg mb-6 font-serif">
                             "{selectedGoal.details.feedback}"
                           </p>
                           <div className="flex justify-end">
                              <span className="text-xs font-black uppercase tracking-widest text-black border-b-2 border-[#F5C105]">Expert Review</span>
                           </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="bg-slate-100 relative min-h-[400px]">
                  {selectedGoal.details?.imageUrl && (
                    <img 
                      src={selectedGoal.details.imageUrl} 
                      alt={selectedGoal.title} 
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-12">
                     <div className="max-w-xs">
                       <div className="w-12 h-1 bg-[#F5C105] mb-4"></div>
                       <p className="text-white font-black text-2xl uppercase italic tracking-tighter leading-tight">
                         {selectedGoal.id === 2 ? '"AI is geen vervanging, maar een krachtige versneller."' : selectedGoal.id === 3 ? '"Structuur is het fundament van een professionele focus."' : '"Kennis is de basis, impact is het resultaat."'}
                       </p>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Profiling Activity Detail Modal (Text Focused) */}
        {selectedActivity && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[3rem] shadow-2xl relative">
              <button 
                onClick={() => setSelectedActivity(null)}
                className="absolute top-8 right-8 p-3 bg-slate-100 hover:bg-[#F5C105] rounded-2xl transition-colors z-20 shadow-lg"
              >
                <X size={24} />
              </button>
              
              <div className="p-8 md:p-16">
                <div className="flex items-center gap-4 mb-10">
                  <div className="p-4 bg-black text-[#F5C105] rounded-2xl">
                    {selectedActivity.icon}
                  </div>
                  <div>
                    <span className="text-xs font-black text-[#F5C105] uppercase tracking-[0.3em] mb-1 block">Profileringsbewijs</span>
                    <h2 className="text-3xl font-black text-black uppercase italic tracking-tight leading-tight">{selectedActivity.title}</h2>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-slate-50 p-8 md:p-12 rounded-[2rem] border border-slate-100">
                    <h4 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                      <FileCheck size={18} className="text-[#F5C105]" /> Reflectie & Resultaat
                    </h4>
                    <p className="text-slate-700 leading-relaxed font-medium text-lg whitespace-pre-line">
                      {selectedActivity.fullReflection || selectedActivity.description}
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div className="bg-black text-white p-6 rounded-2xl border-l-4 border-[#F5C105]">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Activiteit</p>
                      <p className="font-bold text-sm uppercase italic">{selectedActivity.category}</p>
                    </div>
                    <div className="bg-slate-100 p-6 rounded-2xl border-l-4 border-black">
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Status</p>
                      <p className="font-bold text-sm uppercase italic text-black">Voltooid</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Development;