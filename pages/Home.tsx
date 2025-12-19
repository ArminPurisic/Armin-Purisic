import React from 'react';
import { ChevronRight, Target, Eye, Activity, FileText, Cpu, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const VikingShieldIcon = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer White Border */}
    <circle cx="50" cy="50" r="46" stroke="white" strokeWidth="4" fill="black" />
    
    {/* Shield Segments (Yellow, Green, Blue, Red) */}
    <path d="M50 50 L50 4 A46 46 0 0 1 96 50 Z" fill="#F5C105" /> {/* Yellow - Top Right */}
    <path d="M50 50 L4 50 A46 46 0 0 1 50 4 Z" fill="#10b981" /> {/* Green - Top Left */}
    <path d="M50 50 L50 96 A46 46 0 0 1 4 50 Z" fill="#1d4ed8" /> {/* Blue - Bottom Left */}
    <path d="M50 50 L96 50 A46 46 0 0 1 50 96 Z" fill="#be123c" /> {/* Red - Bottom Right */}
    
    {/* Center Boss (Metal part in the middle) */}
    <circle cx="50" cy="50" r="12" fill="white" />
    <circle cx="50" cy="50" r="10" fill="black" />
    <circle cx="50" cy="50" r="4" fill="white" />
    
    {/* Rim Rivets */}
    <circle cx="50" cy="8" r="2" fill="white" />
    <circle cx="50" cy="92" r="2" fill="white" />
    <circle cx="8" cy="50" r="2" fill="white" />
    <circle cx="92" cy="50" r="2" fill="white" />
  </svg>
);

const lukSections = [
  {
    title: "LUK 1, 2 & 3",
    subtitle: "Aanbod & Ontwikkeling",
    path: "/luk-123",
    color: "bg-[#F5C105]", // Geel
    hoverColor: "group-hover:bg-[#d9ab04]",
    iconColor: "text-black"
  },
  {
    title: "LUK 4 & 5",
    subtitle: "Praktijkverbetering",
    path: "/luk-45",
    color: "bg-emerald-600", // Groen
    hoverColor: "group-hover:bg-emerald-700",
    iconColor: "text-white"
  },
  {
    title: "LUK 6 & 7",
    subtitle: "Samenwerken & Managen",
    path: "/luk-67",
    color: "bg-blue-700", // Blauw
    hoverColor: "group-hover:bg-blue-800",
    iconColor: "text-white"
  },
  {
    title: "LUK 8 & 9",
    subtitle: "Professionele Identiteit",
    path: "/luk-89",
    color: "bg-rose-700", // Rood
    hoverColor: "group-hover:bg-rose-800",
    iconColor: "text-white"
  }
];

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center bg-black overflow-hidden">
        <div className="absolute inset-0">
           <img 
            src="https://images.unsplash.com/photo-1594911772125-07fc7a2d8d9f?q=80&w=2070&auto=format&fit=crop" 
            alt="Strong Viking Style Event" 
            className="w-full h-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <div className="flex items-center gap-6 mb-8">
            <div className="h-24 w-24 drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
              <VikingShieldIcon />
            </div>
            <div className="h-14 w-px bg-white/20"></div>
            <span className="inline-block px-4 py-1.5 bg-[#F5C105] text-black text-sm font-black uppercase tracking-widest rounded-full shadow-lg shadow-[#F5C105]/20">
              Armin Purisic
            </span>
          </div>
          
          <h1 className="text-8xl md:text-[10rem] font-black mb-6 leading-none tracking-tighter uppercase italic">
            <span className="text-[#F5C105]">Visite</span>kaart
          </h1>
          
          <p className="max-w-2xl text-xl md:text-2xl text-slate-300 mb-10 leading-relaxed font-medium">
            Mijn professionele reis bij Strong Viking. Ontdek mijn groei, visie en competenties als Sport en Bewegen professional.
          </p>
          
          <div className="flex flex-wrap gap-6">
            <Link to="/ontwikkeling" className="bg-[#F5C105] hover:bg-white text-black px-12 py-5 rounded-full font-black text-xl transition-all flex items-center gap-3 group shadow-2xl shadow-[#F5C105]/30">
              BEKIJK MIJN GROEI <ChevronRight size={24} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-20 items-start">
            
            {/* Mission */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-black text-[#F5C105] rounded-3xl shadow-lg">
                  <Target size={32} />
                </div>
                <h2 className="text-4xl font-black text-black uppercase tracking-tight italic">Mijn Missie</h2>
              </div>
              <div className="space-y-6">
                <p className="text-xl text-slate-700 leading-relaxed">
                  Mijn missie als <span className="font-black text-black underline decoration-[#F5C105] decoration-4">sportkundige</span> is om mensen op een inspirerende en professionele manier in beweging te brengen, met oog voor zowel persoonlijke ontwikkeling als maatschappelijke impact.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Ik streef ernaar sport- en beweegactiviteiten toegankelijk, doordacht en doelgericht vorm te geven. Daarbij zet ik mijn organisatorisch talent, <span className="font-bold text-black">technologische kennis</span> en empathisch vermogen in om optimale ervaringen te creëren voor diverse doelgroepen.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Door praktijkgericht onderzoek, innovatie en samenwerking wil ik bijdragen aan duurzame verbeteringen in het sport- en beweegveld. Mijn handelen is gericht op <span className="font-bold text-black italic">groei, verbinding</span> en het versterken van de vitaliteit van individuen en gemeenschappen.
                </p>
              </div>
              <div className="flex gap-4 pt-4">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#F5C105] bg-black px-4 py-2 rounded-lg">
                  <Users size={16} /> Verbinding
                </div>
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-black bg-slate-100 px-4 py-2 rounded-lg">
                  Impact
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-[#F5C105] text-black rounded-3xl shadow-lg">
                  <Eye size={32} />
                </div>
                <h2 className="text-4xl font-black text-black uppercase tracking-tight italic">Mijn Visie</h2>
              </div>
              <div className="space-y-6">
                <p className="text-xl text-slate-700 leading-relaxed font-bold italic">
                  "Ik geloof dat de sportkundige van de toekomst niet alleen een uitvoerder is, maar ook een strategisch denker die technologie, data en creativiteit effectief weet te combineren."
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  In mijn visie staat de continue ontwikkeling van zowel de professional als het sport landscapes centraal, met <span className="font-black text-black">AI en digitale tools</span> als krachtige ondersteuning. Ik zie sport als een middel om maatschappelijke uitdagingen aan te pakken, zoals inclusie, gezondheid en mentale weerbaarheid.
                </p>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Mijn rol is om bruggen te slaan tussen theorie & praktijk en mensen in staat te stellen het beste uit zichzelf te halen. De sportsector heeft behoefte aan <span className="font-bold text-black">innovatieve, reflectieve en verbindende professionals</span> en daar wil ik er één van zijn.
                </p>
              </div>
              <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 flex items-center gap-8 shadow-sm group">
                 <div className="p-4 bg-white rounded-2xl shadow-sm group-hover:bg-[#F5C105] transition-colors duration-500">
                    <Cpu className="text-black shrink-0" size={40} />
                 </div>
                 <p className="text-lg font-bold text-slate-800 italic leading-snug">
                   Strategische inzet van technologie en data als motor voor innovatie.
                 </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Project Overview Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <span className="text-sm font-black text-[#F5C105] uppercase tracking-[0.3em] bg-black px-6 py-2 rounded-full mb-6 inline-block">Leeruitkomsten</span>
             <h2 className="text-5xl font-black text-black mb-4 uppercase tracking-tighter italic">Portfolio Projecten</h2>
             <div className="h-2 w-32 bg-[#F5C105] mx-auto rounded-full mb-8"></div>
             <p className="text-slate-500 max-w-2xl mx-auto text-lg font-medium">Klik op een categorie om de specifieke bewijsvoering per LUK te bekijken.</p>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {lukSections.map((luk, index) => (
                <Link to={luk.path} key={index} className="group relative aspect-[3/4] bg-white rounded-[3rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-200 cursor-pointer block">
                  {/* Background Accents */}
                  <div className={`absolute top-0 right-0 w-full h-full ${luk.color} opacity-5 transition-colors duration-500 ${luk.hoverColor}`}></div>
                  <div className={`absolute -right-16 -top-16 w-64 h-64 ${luk.color} rounded-full opacity-10 blur-3xl group-hover:opacity-30 transition-opacity`}></div>
                  
                  {/* Content Area */}
                  <div className="relative h-full p-10 flex flex-col justify-between z-10">
                    <div className="space-y-6">
                      <div className={`w-14 h-14 ${luk.color} rounded-2xl flex items-center justify-center ${luk.iconColor} shadow-xl transition-transform group-hover:scale-110 group-hover:rotate-6`}>
                        <FileText size={28} />
                      </div>
                      <div className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">PROJECT</div>
                    </div>

                    <div>
                      <h3 className="text-3xl font-black text-slate-900 mb-3 leading-tight uppercase italic">
                        {luk.title}
                      </h3>
                      <div className={`h-2 w-16 ${luk.color} rounded-full mb-6 transition-all duration-500 group-hover:w-full`}></div>
                      <p className="text-sm font-bold text-slate-600 leading-relaxed uppercase tracking-wide">
                        {luk.subtitle}
                      </p>
                    </div>

                    <div className="pt-8 border-t border-slate-100 flex justify-between items-center">
                       <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Details</span>
                       <ChevronRight size={20} className={`text-slate-300 transition-all duration-300 group-hover:translate-x-3 group-hover:text-black`} />
                    </div>
                  </div>
                </Link>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;