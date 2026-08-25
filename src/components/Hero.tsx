import React from 'react';
import { Sparkles, Flame, Clock, Award, ChevronDown } from 'lucide-react';
import { BRAND_ASSETS } from '../data/menuData';

interface HeroProps {
  onExploreMenu: () => void;
  onOrderNow: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onOrderNow }) => {
  return (
    <section 
      id="hero-section"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#131313]"
    >
      {/* Background Mood & Imagery */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <div 
          className="w-full h-full bg-cover bg-center bg-no-repeat opacity-45 mix-blend-luminosity scale-105 transition-transform duration-1000 ease-out"
          style={{ backgroundImage: `url('${BRAND_ASSETS.heroPizzaBg}')` }}
        />
        {/* Deep ambient dark gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/70 to-[#131313]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(242,202,80,0.12)_0%,_rgba(19,19,19,0.85)_65%,_#131313_100%)]" />
      </div>

      {/* Main Content Box */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 text-center flex flex-col items-center">
        
        {/* Subtle Decorative Crest */}
        <div className="flex items-center gap-3 mb-6 opacity-90">
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#f2ca50]" />
          <span className="text-[#f2ca50] text-xs uppercase tracking-[0.25em] font-manrope font-semibold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#f2ca50]" />
            Alta Gastronomía Italiana
          </span>
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#f2ca50]" />
        </div>

        {/* Hero Title Matching Design */}
        <h1 
          id="hero-main-title"
          className="font-caslon text-4xl sm:text-6xl md:text-7xl lg:text-[76px] text-[#f2ca50] mb-6 max-w-4xl leading-[1.12] tracking-tight drop-shadow-[0_4px_30px_rgba(0,0,0,0.8)] font-normal"
        >
          La Pizza que Convierte Momentos en Celebraciones
        </h1>

        {/* Subtitle */}
        <p 
          id="hero-subtitle"
          className="font-manrope text-lg sm:text-xl text-[#d0c5af] max-w-2xl mb-10 leading-relaxed font-light"
        >
          Sabor artesanal con ingredientes premium en un ambiente de lujo.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto justify-center items-center mb-16">
          <button
            id="hero-ver-menu-btn"
            onClick={onExploreMenu}
            className="w-full sm:w-auto border border-[#f2ca50] text-[#f2ca50] hover:bg-[#f2ca50]/15 hover:border-[#ffe088] transition-all duration-300 py-4 px-10 font-manrope text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-center shadow-lg active:scale-95 cursor-pointer"
          >
            Ver Menú
          </button>

          <button
            id="hero-pedir-ahora-btn"
            onClick={onOrderNow}
            className="w-full sm:w-auto bg-[#d4af37] text-[#1a1500] hover:bg-[#f2ca50] transition-all duration-300 py-4 px-10 font-manrope text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-center shadow-[0_0_30px_rgba(212,175,55,0.35)] hover:shadow-[0_0_40px_rgba(242,202,80,0.55)] active:scale-95 cursor-pointer"
          >
            Pedir Ahora
          </button>
        </div>

        {/* Luxury Highlights Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 pt-8 border-t border-[#d4af37]/20 w-full max-w-4xl text-left">
          
          <div className="flex items-center gap-3 p-3 bg-[#1f2020]/40 rounded border border-[#4d4635]/20">
            <Flame className="w-6 h-6 text-[#f2ca50] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-[#f2ca50] font-semibold">Horno a 450°C</p>
              <p className="text-xs text-[#cfcecc]">Piedra volcánica y leña</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-[#1f2020]/40 rounded border border-[#4d4635]/20">
            <Clock className="w-6 h-6 text-[#f2ca50] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-[#f2ca50] font-semibold">Masa Madre 72h</p>
              <p className="text-xs text-[#cfcecc]">Fermentación lenta y ligera</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-[#1f2020]/40 rounded border border-[#4d4635]/20">
            <Award className="w-6 h-6 text-[#f2ca50] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-[#f2ca50] font-semibold">Origen D.O.P.</p>
              <p className="text-xs text-[#cfcecc]">Ingredientes de Italia</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 bg-[#1f2020]/40 rounded border border-[#4d4635]/20">
            <Sparkles className="w-6 h-6 text-[#f2ca50] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-wider text-[#f2ca50] font-semibold">Cava Privada</p>
              <p className="text-xs text-[#cfcecc]">Maridajes de autor</p>
            </div>
          </div>

        </div>

        {/* Scroll indicator */}
        <a 
          href="#menu" 
          className="mt-12 text-[#d0c5af]/60 hover:text-[#f2ca50] flex flex-col items-center gap-1 transition-colors group cursor-pointer"
          aria-label="Desplazarse hacia el menú"
        >
          <span className="text-[11px] uppercase tracking-widest font-mono">Descubre la carta</span>
          <ChevronDown className="w-4 h-4 animate-bounce group-hover:text-[#f2ca50]" />
        </a>

      </div>
    </section>
  );
};
