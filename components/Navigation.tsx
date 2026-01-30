import React from 'react';
import { NAVIGATION_ITEMS, GLOBAL_SETTINGS } from '../constants';
import { Sparkles, Droplet } from 'lucide-react';

export const Navigation: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 border-b z-50 transition-all bg-white/95 backdrop-blur-md" style={{ borderColor: GLOBAL_SETTINGS.borderColor }}>
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-14 md:h-18 items-center">
          {/* Logo - Simplified and professional */}
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="p-1.5 md:p-2 rounded-lg bg-black">
              <Droplet className="w-4 h-4 md:w-5 md:h-5" style={{ color: GLOBAL_SETTINGS.goldColor }} />
            </div>
            <span className="text-base md:text-xl font-black tracking-tighter uppercase" style={{ color: GLOBAL_SETTINGS.textColor }}>ChamKili</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {NAVIGATION_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:opacity-100 opacity-40"
                style={{ color: GLOBAL_SETTINGS.textColor }}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center">
             <button 
                onClick={() => scrollToSection('giveaway')}
                className="text-white px-4 md:px-8 py-2 md:py-3 rounded-xl font-black text-[9px] md:text-xs uppercase tracking-widest shadow-xl border border-transparent active:scale-95 transition-all"
                style={{ backgroundColor: GLOBAL_SETTINGS.textColor, borderColor: GLOBAL_SETTINGS.goldColor }}
             >
              JOIN DRAW
             </button>
          </div>
        </div>
      </div>
    </nav>
  );
};