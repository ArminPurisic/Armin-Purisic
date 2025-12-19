
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const VikingHelmetLogo = () => (
  <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Base of helmet */}
    <path d="M20 55C20 35 33.4315 20 50 20C66.5685 20 80 35 80 55V65H20V55Z" fill="black" />
    <path d="M25 55C25 40 36.1929 28 50 28C63.8071 28 75 40 75 55V60H25V55Z" fill="#F5C105" />
    {/* Nose guard */}
    <path d="M47 50V75L50 78L53 75V50H47Z" fill="black" />
    {/* Horns */}
    <path d="M80 40C85 30 95 25 95 15C90 20 85 30 80 40Z" fill="black" />
    <path d="M20 40C15 30 5 25 5 15C10 20 15 30 20 40Z" fill="black" />
    {/* Details */}
    <circle cx="50" cy="35" r="3" fill="black" />
    <rect x="25" y="52" width="50" height="3" fill="black" />
  </svg>
);

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Mijn Ontwikkeling', path: '/ontwikkeling' },
    { name: 'Stage & Praktijk', path: '/stage' },
    { name: 'Normen & Ethiek', path: '/ethiek' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full bg-white/95 backdrop-blur-md z-50 shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="h-10 w-10 flex items-center justify-center transition-transform group-hover:scale-110">
              <VikingHelmetLogo />
            </div>
            <span className="font-extrabold text-xl tracking-tight text-black uppercase">ARMIN PURISIC</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-bold uppercase tracking-wider transition-colors duration-200 hover:text-[#F5C105] ${
                  isActive(link.path) ? 'text-black border-b-4 border-[#F5C105]' : 'text-slate-500'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-black hover:text-[#F5C105]">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-4 rounded-md text-base font-black uppercase tracking-tight ${
                  isActive(link.path) ? 'bg-[#F5C105] text-black' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
