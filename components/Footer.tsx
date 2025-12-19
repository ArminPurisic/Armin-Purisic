
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Visitekaart Armin Purisic - Professionele Identiteit (LUK 8.2)
        </p>
        <div className="mt-4 flex justify-center space-x-6">
          <span className="text-xs uppercase tracking-widest">Overtuiging</span>
          <span className="text-xs uppercase tracking-widest text-[#F5C105]">•</span>
          <span className="text-xs uppercase tracking-widest">Authenticiteit</span>
          <span className="text-xs uppercase tracking-widest text-[#F5C105]">•</span>
          <span className="text-xs uppercase tracking-widest">Vakmanschap</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
