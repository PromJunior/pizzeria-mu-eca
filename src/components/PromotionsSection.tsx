import React from 'react';
import { Calendar, CheckCircle, Sparkles, Clock, MessageCircle } from 'lucide-react';
import { PROMOTIONS, BRAND_ASSETS } from '../data/menuData';
import { PromoOffer } from '../types';

interface PromotionsSectionProps {
  onSelectPromo: (promo: PromoOffer) => void;
}

export const PromotionsSection: React.FC<PromotionsSectionProps> = ({ onSelectPromo }) => {
  const handleAskPromoWhatsApp = (promo: PromoOffer) => {
    const text = encodeURIComponent(`Hola Muñeca Pizzería, me interesa reservar la experiencia "${promo.title}" (${promo.priceTag}). ¿Qué disponibilidad tienen?`);
    window.open(`https://wa.me/${BRAND_ASSETS.whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <section id="promociones" className="py-24 bg-[#131313] relative border-t border-[#4d4635]/20">
      
      {/* Background ambient */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#f2ca50] font-semibold">
              Eventos & Veladas
            </span>
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
          </div>

          <h2 className="font-caslon text-3xl sm:text-5xl text-[#f2ca50] font-normal tracking-tight mb-4">
            Experiencias & Promociones Exclusivas
          </h2>

          <p className="font-manrope text-sm sm:text-base text-[#d0c5af] font-light leading-relaxed">
            Diseñadas para celebrar momentos inolvidables con maridajes selectos, música en vivo y menús degustación de autor.
          </p>
        </div>

        {/* Promotions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROMOTIONS.map((promo) => (
            <div
              key={promo.id}
              className="bg-[#1f2020] border border-[#4d4635]/40 hover:border-[#d4af37] transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-xl group"
            >
              {/* Promo Banner Image */}
              <div className="relative h-56 w-full overflow-hidden bg-[#131313]">
                <img
                  src={promo.image}
                  alt={promo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1f2020] via-black/40 to-transparent" />
                
                {/* Days Active Badge */}
                <div className="absolute top-3 left-3 bg-[#131313]/90 text-[#f2ca50] border border-[#f2ca50]/50 text-[11px] font-semibold px-3 py-1 flex items-center gap-1.5 shadow">
                  <Clock className="w-3.5 h-3.5 text-[#f2ca50]" />
                  <span>{promo.daysActive}</span>
                </div>

                {/* Price Tag Badge */}
                <div className="absolute bottom-3 right-3 bg-[#d4af37] text-[#131313] font-bold text-xs px-3 py-1 uppercase tracking-wider shadow">
                  {promo.priceTag}
                </div>
              </div>

              {/* Promo Content */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-caslon text-xl sm:text-2xl text-[#f2ca50] font-normal mb-1 group-hover:text-[#ffe088] transition-colors">
                    {promo.title}
                  </h3>
                  
                  <p className="text-xs uppercase tracking-wider text-[#d0c5af] font-semibold mb-3">
                    {promo.subtitle}
                  </p>

                  <p className="font-manrope text-xs sm:text-sm text-[#cfcecc] leading-relaxed mb-5">
                    {promo.description}
                  </p>

                  {/* Included bullets */}
                  <div className="space-y-2 mb-6 pt-2 border-t border-[#4d4635]/30">
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#f2ca50] block mb-2">
                      Incluye:
                    </span>
                    {promo.includes.map((inc, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#cfcecc]">
                        <CheckCircle className="w-3.5 h-3.5 text-[#f2ca50] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-[#4d4635]/30 flex flex-col sm:flex-row gap-2.5">
                  <button
                    onClick={() => onSelectPromo(promo)}
                    className="flex-1 bg-[#d4af37] text-[#131313] hover:bg-[#f2ca50] py-3 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-1.5 transition-colors shadow"
                  >
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Reservar Mesa</span>
                  </button>

                  <button
                    onClick={() => handleAskPromoWhatsApp(promo)}
                    className="border border-[#4d4635] text-[#d0c5af] hover:border-[#f2ca50] hover:text-[#f2ca50] py-3 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                    title="Consultar por WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4 text-[#f2ca50]" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
