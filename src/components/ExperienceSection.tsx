import React from 'react';
import { Flame, Clock, Sparkles, Award, ShieldCheck, Wine } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experiencia" className="py-24 bg-[#0e0e0e] relative overflow-hidden border-t border-[#4d4635]/30">
      
      {/* Ambient background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#f2ca50] font-semibold">
              Nuestra Filosofía
            </span>
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
          </div>

          <h2 className="font-caslon text-3xl sm:text-5xl text-[#f2ca50] font-normal tracking-tight mb-4">
            El Arte de la Experiencia Gastronómica
          </h2>

          <p className="font-manrope text-sm sm:text-base text-[#d0c5af] font-light leading-relaxed">
            En Muñeca Pizzería redefinimos la pizza artesanal transformando ingredientes nobles 
            en una experiencia sensorial de lujo, fuego y tradición.
          </p>
        </div>

        {/* Feature 1: Two Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          
          {/* Visual Showcase */}
          <div className="relative">
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#1f2020] border border-[#d4af37]/40 shadow-2xl relative group">
              <img 
                src="https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1000&q=80" 
                alt="Horno artesanal a 450 grados" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-[#f2ca50] text-xs uppercase tracking-widest font-bold block mb-1">
                  Corazón del Restaurante
                </span>
                <p className="font-caslon text-xl sm:text-2xl text-[#ffffff] font-normal">
                  Horno de Cúpula de Piedra Volcánica del Vesubio
                </p>
              </div>
            </div>

            {/* Decorative Gold Frame Offset */}
            <div className="hidden sm:block absolute -bottom-4 -right-4 w-full h-full border border-[#d4af37]/30 pointer-events-none -z-10" />
          </div>

          {/* Text Story */}
          <div className="space-y-6 lg:pl-6">
            <h3 className="font-caslon text-2xl sm:text-3xl text-[#f2ca50] font-normal leading-snug">
              72 Horas de Fermentación: La Búsqueda de la Perfección
            </h3>
            
            <p className="font-manrope text-sm sm:text-base text-[#cfcecc] leading-relaxed">
              Nuestra masa viva comienza con harinas italianas de trigo antiguo seleccionadas por su pureza. 
              Sometida a un proceso de maduración en frío de tres días completos, logramos una estructura alveolada, 
              un borde crujiente ("cornicione") e incomparablemente ligero y digestivo.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4 p-3 bg-[#1f2020]/60 border border-[#4d4635]/30">
                <Flame className="w-5 h-5 text-[#f2ca50] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-bold text-[#f2ca50] tracking-wider mb-1">
                    Fuego de Leña Noble
                  </h4>
                  <p className="text-xs text-[#cfcecc]">
                    Madera de roble y encina seca que aportan el característico perfume ahumado de la auténtica Campania.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-3 bg-[#1f2020]/60 border border-[#4d4635]/30">
                <ShieldCheck className="w-5 h-5 text-[#f2ca50] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs uppercase font-bold text-[#f2ca50] tracking-wider mb-1">
                    Denominazione d’Origine Protetta (D.O.P.)
                  </h4>
                  <p className="text-xs text-[#cfcecc]">
                    Tomates San Marzano recolectados a mano, mozzarella di bufala campana con envío semanal desde Nápoles.
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-6">
          
          <div className="p-6 sm:p-8 bg-[#1f2020]/70 border border-[#4d4635]/40 hover:border-[#d4af37] transition-colors relative group">
            <div className="text-[#f2ca50] font-caslon text-3xl mb-4 font-light opacity-80 group-hover:opacity-100">
              01
            </div>
            <h4 className="font-caslon text-lg text-[#f2ca50] mb-2 font-normal">
              Masa Madre Viva
            </h4>
            <p className="text-xs sm:text-sm text-[#cfcecc] leading-relaxed">
              Cultivada a diario con hidratación al 75% para garantizar una ligereza que sorprende al primer bocado.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-[#1f2020]/70 border border-[#4d4635]/40 hover:border-[#d4af37] transition-colors relative group">
            <div className="text-[#f2ca50] font-caslon text-3xl mb-4 font-light opacity-80 group-hover:opacity-100">
              02
            </div>
            <h4 className="font-caslon text-lg text-[#f2ca50] mb-2 font-normal">
              90 Segundos al Fuego
            </h4>
            <p className="text-xs sm:text-sm text-[#cfcecc] leading-relaxed">
              La altísima temperatura sella los jugos naturales del tomate y derrite el queso sin deshidratar los ingredientes.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-[#1f2020]/70 border border-[#4d4635]/40 hover:border-[#d4af37] transition-colors relative group">
            <div className="text-[#f2ca50] font-caslon text-3xl mb-4 font-light opacity-80 group-hover:opacity-100">
              03
            </div>
            <h4 className="font-caslon text-lg text-[#f2ca50] mb-2 font-normal">
              Trufa & Oro Gastronómico
            </h4>
            <p className="text-xs sm:text-sm text-[#cfcecc] leading-relaxed">
              Trufas negras de Umbría, jamón de bellota 100% ibérico y destellos de oro comestible en creaciones únicas.
            </p>
          </div>

          <div className="p-6 sm:p-8 bg-[#1f2020]/70 border border-[#4d4635]/40 hover:border-[#d4af37] transition-colors relative group">
            <div className="text-[#f2ca50] font-caslon text-3xl mb-4 font-light opacity-80 group-hover:opacity-100">
              04
            </div>
            <h4 className="font-caslon text-lg text-[#f2ca50] mb-2 font-normal">
              Cava & Sommelier
            </h4>
            <p className="text-xs sm:text-sm text-[#cfcecc] leading-relaxed">
              Más de 60 referencias de vinos de la Toscana, Piamonte y Champagne seleccionados para cada plato.
            </p>
          </div>

        </div>

        {/* Quote Banner */}
        <div className="mt-16 p-8 sm:p-12 bg-gradient-to-r from-[#1f2020] via-[#2a2a2a] to-[#1f2020] border border-[#d4af37]/30 text-center max-w-4xl mx-auto shadow-2xl relative">
          <p className="font-caslon text-xl sm:text-2xl text-[#ffe088] italic mb-4 leading-relaxed font-light">
            «La pizza no es solo comida rápida de calle; cuando se trata con reverencia, es una de las mayores expresiones de la alta gastronomía italiana.»
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-6 h-[1px] bg-[#f2ca50]" />
            <span className="text-xs uppercase tracking-widest text-[#d0c5af] font-manrope font-semibold">
              Maestro Pizzaiolo & Fundador • Muñeca Pizzería
            </span>
            <div className="w-6 h-[1px] bg-[#f2ca50]" />
          </div>
        </div>

      </div>
    </section>
  );
};
