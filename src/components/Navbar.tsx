import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Globe } from 'lucide-react';
import { getAssetPath } from '../utils/assets';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0714]/90 backdrop-blur-xl border-b border-purple-500/15 py-3.5 shadow-2xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="w-full px-6 sm:px-12 lg:px-16 xl:px-20">
        <div className="flex items-center justify-between">
          
          {/* Circular Logo */}
          <a href="#" className="flex items-center gap-3.5 group">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-purple-950/80 border-2 border-purple-400/30 p-1 flex items-center justify-center group-hover:border-cyan-400 transition-all shadow-md group-hover:scale-105">
              <img
                src={getAssetPath('assets/NBC_Logo.png')}
                alt="NBC Logo"
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-white flex items-center gap-2">
                NBC
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                </span>
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-purple-300/80">
                Engineering Studio
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-10 text-base font-semibold text-slate-200">
            <a href="#projects" className="hover:text-cyan-300 transition-colors">
              Projects
            </a>
            <a href="#tech" className="hover:text-cyan-300 transition-colors">
              Tech Stack
            </a>
            <a href="#team" className="hover:text-cyan-300 transition-colors">
              Team
            </a>
            <a href="#contact" className="hover:text-cyan-300 transition-colors">
              Contact
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://github.com/Pinghtdog/NBC"
              target="_blank"
              rel="noreferrer"
              className="p-2.5 rounded-xl bg-purple-950/60 hover:bg-purple-900/60 border border-purple-500/20 text-slate-200 hover:text-white transition-all"
              title="GitHub Repository"
            >
              <Globe className="w-4 h-4 text-cyan-400" />
            </a>

            <a
              href="#contact"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-semibold text-sm shadow-lg shadow-purple-500/20 flex items-center gap-1.5 transition-all"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-purple-950/80 border border-purple-500/20 text-slate-300 hover:text-white"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0714]/95 backdrop-blur-2xl border-b border-purple-500/20 px-6 pt-4 pb-6 space-y-3 mt-3 animate-in fade-in slide-in-from-top-3">
          <a
            href="#projects"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold text-slate-200 hover:text-cyan-300"
          >
            Projects
          </a>
          <a
            href="#tech"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold text-slate-200 hover:text-cyan-300"
          >
            Tech Stack
          </a>
          <a
            href="#team"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold text-slate-200 hover:text-cyan-300"
          >
            Team
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block py-2.5 text-base font-semibold text-slate-200 hover:text-cyan-300"
          >
            Contact
          </a>
          <div className="pt-3 border-t border-purple-500/20">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold text-sm block"
            >
              Get in Touch
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
