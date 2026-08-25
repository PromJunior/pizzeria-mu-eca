import React from 'react';
import { MapPin, Clock, Phone, Mail, Car, Shield, Navigation, MessageCircle } from 'lucide-react';
import { BRAND_ASSETS } from '../data/menuData';

export const LocationSection: React.FC = () => {
  const handleOpenGoogleMaps = () => {
    const query = encodeURIComponent('Calle Serrano 88, Salamanca, Madrid');
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, '_blank');
  };

  const handleWhatsAppContact = () => {
    const text = encodeURIComponent('Hola Muñeca Pizzería, quisiera información sobre el restaurante y ubicación.');
    window.open(`https://wa.me/${BRAND_ASSETS.whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <section id="ubicacion" className="py-24 bg-[#131313] relative border-t border-[#4d4635]/20">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#f2ca50] font-semibold">
              Encuéntranos
            </span>
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
          </div>

          <h2 className="font-caslon text-3xl sm:text-5xl text-[#f2ca50] font-normal tracking-tight mb-4">
            Ubicación & Contacto
          </h2>

          <p className="font-manrope text-sm sm:text-base text-[#d0c5af] font-light leading-relaxed">
            Situados en el corazón del exclusivo Barrio de Salamanca, con servicio de Valet Parking y reservas privadas.
          </p>
        </div>

        {/* 2 Column: Info Card & Styled Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Details Column (5 cols) */}
          <div className="lg:col-span-5 bg-[#1f2020] border border-[#d4af37]/30 p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
            
            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#131313] border border-[#d4af37]/40 text-[#f2ca50] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-[#f2ca50] tracking-wider mb-1">
                    Dirección
                  </h4>
                  <p className="text-sm text-[#e4e2e1] font-medium">
                    {BRAND_ASSETS.address}
                  </p>
                  <p className="text-xs text-[#99907c] mt-0.5">
                    Madrid, España (Metro Serrano / Rubén Darío)
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#131313] border border-[#d4af37]/40 text-[#f2ca50] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-[#f2ca50] tracking-wider mb-1">
                    Horario de Servicio
                  </h4>
                  <p className="text-xs sm:text-sm text-[#e4e2e1]">
                    <strong>Almuerzos:</strong> 13:30h – 16:30h
                  </p>
                  <p className="text-xs sm:text-sm text-[#e4e2e1]">
                    <strong>Cenas:</strong> 20:00h – 00:30h
                  </p>
                  <p className="text-[11px] text-[#f2ca50] mt-1 font-semibold">
                    Abierto de Lunes a Domingo
                  </p>
                </div>
              </div>

              {/* Contact & Phone */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#131313] border border-[#d4af37]/40 text-[#f2ca50] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-[#f2ca50] tracking-wider mb-1">
                    Teléfono & WhatsApp
                  </h4>
                  <p className="text-sm text-[#e4e2e1] font-medium">
                    {BRAND_ASSETS.phone}
                  </p>
                  <p className="text-xs text-[#99907c] mt-0.5">
                    {BRAND_ASSETS.email}
                  </p>
                </div>
              </div>

              {/* Valet Parking */}
              <div className="flex items-start gap-4 pt-2 border-t border-[#4d4635]/30">
                <div className="p-3 bg-[#131313] border border-[#4d4635]/40 text-[#d0c5af] shrink-0">
                  <Car className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider mb-1">
                    Valet Parking Gratuito
                  </h4>
                  <p className="text-xs text-[#cfcecc]">
                    Servicio de aparcacoches disponible para todas las reservas de cena y parking vigilado concertado.
                  </p>
                </div>
              </div>

            </div>

            {/* Quick Action Buttons */}
            <div className="pt-8 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleOpenGoogleMaps}
                className="flex-1 bg-[#d4af37] text-[#131313] hover:bg-[#f2ca50] font-bold text-xs uppercase tracking-widest py-3 px-4 flex items-center justify-center gap-2 transition-colors shadow"
              >
                <Navigation className="w-4 h-4" />
                <span>Cómo Llegar (Maps)</span>
              </button>

              <button
                onClick={handleWhatsAppContact}
                className="border border-[#4d4635] text-[#e4e2e1] hover:border-[#f2ca50] hover:text-[#f2ca50] font-semibold text-xs uppercase tracking-widest py-3 px-4 flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#f2ca50]" />
                <span>Contactar</span>
              </button>
            </div>

          </div>

          {/* Styled Luxury Map View (7 cols) */}
          <div className="lg:col-span-7 bg-[#1f2020] border border-[#4d4635]/40 overflow-hidden relative min-h-[380px] sm:min-h-[460px] flex flex-col justify-between shadow-2xl">
            
            {/* Map Background Layer with Dark Luxury Aesthetics */}
            <div className="absolute inset-0 bg-[#161616] overflow-hidden">
              <div 
                className="w-full h-full bg-cover bg-center opacity-60 mix-blend-luminosity filter contrast-125"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')`
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/60 to-transparent" />
            </div>

            {/* Top Map Badge */}
            <div className="relative z-10 p-6 flex justify-between items-start">
              <span className="bg-[#131313]/90 text-[#f2ca50] border border-[#d4af37]/40 px-3 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur-md">
                Barrio de Salamanca • Zona Exclusiva
              </span>
            </div>

            {/* Center Map Pin */}
            <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center my-auto">
              <div className="relative">
                <div className="w-14 h-14 bg-[#f2ca50] rounded-full flex items-center justify-center shadow-[0_0_35px_rgba(242,202,80,0.6)] animate-pulse">
                  <MapPin className="w-7 h-7 text-[#131313] fill-current" />
                </div>
                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-1 bg-black/80 rounded-full blur-xs" />
              </div>
              
              <div className="mt-4 bg-[#131313]/95 border border-[#d4af37] px-5 py-3 shadow-2xl backdrop-blur-md">
                <h5 className="font-caslon text-base text-[#f2ca50] font-normal">
                  Muñeca Pizzería
                </h5>
                <p className="text-xs text-[#d0c5af]">Calle Serrano 88, Madrid</p>
              </div>
            </div>

            {/* Bottom Map Bar */}
            <div className="relative z-10 p-4 bg-[#131313]/90 border-t border-[#4d4635]/40 flex flex-wrap items-center justify-between gap-3 text-xs text-[#cfcecc]">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-[#f2ca50]" />
                <span>Zona VIP con aparcamiento exclusivo</span>
              </div>
              <button
                onClick={handleOpenGoogleMaps}
                className="text-[#f2ca50] hover:text-[#ffe088] underline font-semibold uppercase tracking-wider"
              >
                Abrir en pantalla completa →
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
