import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, Users, MapPin, Sparkles, CheckCircle2, MessageCircle, Share2 } from 'lucide-react';
import { ReservationData, PromoOffer } from '../types';
import { BRAND_ASSETS } from '../data/menuData';

interface ReservationSectionProps {
  preselectedPromo?: PromoOffer | null;
  onClearPreselectedPromo?: () => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  preselectedPromo,
  onClearPreselectedPromo
}) => {
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<ReservationData>({
    fullName: '',
    phone: '',
    email: '',
    date: today,
    time: '20:30',
    guests: 2,
    seatingArea: 'salon_principal',
    occasion: preselectedPromo ? 'celebracion' : 'romantica',
    specialNotes: preselectedPromo ? `Interesado en la experiencia: ${preselectedPromo.title}` : ''
  });

  const [confirmedBooking, setConfirmedBooking] = useState<{
    code: string;
    data: ReservationData;
  } | null>(null);

  const timeSlots = ['13:30', '14:30', '15:30', '20:00', '20:30', '21:15', '22:00', '22:45'];

  const seatingAreas = [
    { id: 'salon_principal', name: 'Salón Principal de Lujo', desc: 'Ambiente íntimo con iluminación tenue y música jazz' },
    { id: 'terraza_nocturna', name: 'Terraza Nocturna Climatizada', desc: 'Vistas exteriores elegantes bajo calefactores de diseño' },
    { id: 'mesa_horno', name: 'Mesa Frente al Horno de Leña', desc: 'Observa el showcooking del Maestro Pizzaiolo' },
    { id: 'cava_vip', name: 'Cava Privada VIP (Max 8 pax)', desc: 'Espacio exclusivo rodeado de nuestra colección de vinos' },
  ];

  const occasions = [
    { id: 'romantica', name: 'Cita Romántica' },
    { id: 'aniversario', name: 'Aniversario' },
    { id: 'cumpleanos', name: 'Cumpleaños' },
    { id: 'negocios', name: 'Cena de Negocios' },
    { id: 'celebracion', name: 'Celebración Especial' },
    { id: 'casual', name: 'Cena Informal' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) return;

    const randomCode = 'MUN-' + Math.floor(100000 + Math.random() * 900000);
    setConfirmedBooking({
      code: randomCode,
      data: { ...formData }
    });
  };

  const handleSendToWhatsApp = () => {
    if (!confirmedBooking) return;
    const { code, data } = confirmedBooking;
    const text = encodeURIComponent(
      `¡Hola Muñeca Pizzería! Confirmo mi reserva #${code}:\n\n` +
      `👤 Nombre: ${data.fullName}\n` +
      `📅 Fecha: ${data.date}\n` +
      `⏰ Hora: ${data.time}\n` +
      `👥 Personas: ${data.guests}\n` +
      `📍 Zona: ${data.seatingArea}\n` +
      `🥂 Ocasión: ${data.occasion}\n` +
      (data.specialNotes ? `📝 Notas: ${data.specialNotes}\n` : '') +
      `\n¡Muchas gracias!`
    );
    window.open(`https://wa.me/${BRAND_ASSETS.whatsappNumber.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  return (
    <section id="reservas" className="py-24 bg-[#0e0e0e] relative border-t border-[#4d4635]/30">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#f2ca50] font-semibold">
              Mesa Exclusiva
            </span>
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
          </div>

          <h2 className="font-caslon text-3xl sm:text-5xl text-[#f2ca50] font-normal tracking-tight mb-4">
            Reserva Tu Experiencia
          </h2>

          <p className="font-manrope text-sm sm:text-base text-[#d0c5af] font-light leading-relaxed">
            Asegura tu lugar en el templo de la pizza artesanal. Confirmación inmediata.
          </p>

          {preselectedPromo && (
            <div className="mt-4 p-3 bg-[#1f2020] border border-[#f2ca50]/40 inline-flex items-center gap-2 text-xs text-[#ffe088]">
              <Sparkles className="w-4 h-4 text-[#f2ca50]" />
              <span>Experiencia seleccionada: <strong>{preselectedPromo.title}</strong></span>
              {onClearPreselectedPromo && (
                <button 
                  type="button" 
                  onClick={onClearPreselectedPromo}
                  className="ml-2 underline text-[#d0c5af] hover:text-[#f2ca50]"
                >
                  Quitar
                </button>
              )}
            </div>
          )}
        </div>

        {/* Confirmation Modal / Card if booked */}
        {confirmedBooking ? (
          <div className="bg-[#1f2020] border-2 border-[#d4af37] p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-[0_0_50px_rgba(212,175,55,0.2)] animate-in zoom-in-95 duration-300">
            <div className="w-16 h-16 bg-[#d4af37]/20 border border-[#f2ca50] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-8 h-8 text-[#f2ca50]" />
            </div>

            <span className="text-xs uppercase tracking-widest text-[#f2ca50] font-bold block mb-1">
              Reserva Confirmada con Éxito
            </span>

            <h3 className="font-caslon text-3xl text-[#ffffff] font-normal mb-2">
              ¡Te esperamos, {confirmedBooking.data.fullName}!
            </h3>

            <p className="text-sm text-[#d0c5af] mb-6">
              Código de Reserva: <strong className="text-[#f2ca50] tracking-wider font-mono text-base">{confirmedBooking.code}</strong>
            </p>

            <div className="bg-[#131313] p-5 border border-[#4d4635]/40 text-left text-xs sm:text-sm space-y-2 mb-8 text-[#cfcecc]">
              <div className="flex justify-between border-b border-[#2a2a2a] pb-1.5">
                <span className="text-[#99907c]">Fecha & Hora:</span>
                <span className="font-semibold text-[#e4e2e1]">{confirmedBooking.data.date} a las {confirmedBooking.data.time}h</span>
              </div>
              <div className="flex justify-between border-b border-[#2a2a2a] pb-1.5">
                <span className="text-[#99907c]">Comensales:</span>
                <span className="font-semibold text-[#e4e2e1]">{confirmedBooking.data.guests} personas</span>
              </div>
              <div className="flex justify-between border-b border-[#2a2a2a] pb-1.5">
                <span className="text-[#99907c]">Zona Asignada:</span>
                <span className="font-semibold text-[#f2ca50]">
                  {seatingAreas.find(s => s.id === confirmedBooking.data.seatingArea)?.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#99907c]">Teléfono de Contacto:</span>
                <span className="font-semibold text-[#e4e2e1]">{confirmedBooking.data.phone}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handleSendToWhatsApp}
                className="bg-[#d4af37] text-[#131313] hover:bg-[#f2ca50] font-bold text-xs uppercase tracking-widest py-3 px-6 flex items-center justify-center gap-2 shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar Comprobante por WhatsApp</span>
              </button>

              <button
                onClick={() => setConfirmedBooking(null)}
                className="border border-[#4d4635] text-[#d0c5af] hover:text-[#f2ca50] hover:border-[#f2ca50] text-xs font-semibold uppercase tracking-wider py-3 px-5"
              >
                Hacer otra reserva
              </button>
            </div>
          </div>
        ) : (
          /* Booking Form */
          <form 
            onSubmit={handleSubmit}
            className="bg-[#1f2020]/80 border border-[#d4af37]/30 p-6 sm:p-10 shadow-2xl backdrop-blur-md space-y-8"
          >
            {/* Step 1: Date, Time, Guests */}
            <div>
              <h3 className="font-caslon text-xl text-[#f2ca50] font-normal mb-4 flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-[#f2ca50]" />
                1. Selecciona Fecha, Hora y Comensales
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Date */}
                <div>
                  <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider block mb-2">
                    Fecha
                  </label>
                  <input
                    type="date"
                    min={today}
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-3 text-xs sm:text-sm text-[#e4e2e1] focus:outline-none"
                  />
                </div>

                {/* Guests */}
                <div>
                  <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider block mb-2">
                    Comensales
                  </label>
                  <div className="flex items-center bg-[#131313] border border-[#4d4635]/60">
                    <Users className="w-4 h-4 text-[#f2ca50] ml-3" />
                    <select
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                      className="w-full bg-transparent p-3 text-xs sm:text-sm text-[#e4e2e1] focus:outline-none cursor-pointer"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 15].map(n => (
                        <option key={n} value={n} className="bg-[#1f2020] text-[#e4e2e1]">
                          {n} {n === 1 ? 'Persona' : 'Personas'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Time */}
                <div>
                  <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider block mb-2">
                    Hora del Servicio
                  </label>
                  <div className="flex items-center bg-[#131313] border border-[#4d4635]/60">
                    <Clock className="w-4 h-4 text-[#f2ca50] ml-3" />
                    <select
                      value={formData.time}
                      onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      className="w-full bg-transparent p-3 text-xs sm:text-sm text-[#e4e2e1] focus:outline-none cursor-pointer"
                    >
                      {timeSlots.map(t => (
                        <option key={t} value={t} className="bg-[#1f2020] text-[#e4e2e1]">
                          {t} hrs
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>
            </div>

            {/* Step 2: Seating Area */}
            <div>
              <h3 className="font-caslon text-xl text-[#f2ca50] font-normal mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#f2ca50]" />
                2. Elige la Zona de tu Preferencia
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {seatingAreas.map((area) => {
                  const isSelected = formData.seatingArea === area.id;
                  return (
                    <div
                      key={area.id}
                      onClick={() => setFormData({ ...formData, seatingArea: area.id as any })}
                      className={`p-4 border cursor-pointer transition-all ${
                        isSelected
                          ? 'border-[#f2ca50] bg-[#d4af37]/15 shadow-md'
                          : 'border-[#4d4635]/40 bg-[#131313]/60 hover:border-[#d4af37]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-xs sm:text-sm font-semibold ${isSelected ? 'text-[#f2ca50]' : 'text-[#e4e2e1]'}`}>
                          {area.name}
                        </span>
                        <div className={`w-3.5 h-3.5 border rounded-none flex items-center justify-center ${
                          isSelected ? 'border-[#f2ca50] bg-[#f2ca50]' : 'border-[#99907c]'
                        }`} />
                      </div>
                      <p className="text-[11px] text-[#cfcecc]/80">
                        {area.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Occasion & Contact */}
            <div>
              <h3 className="font-caslon text-xl text-[#f2ca50] font-normal mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#f2ca50]" />
                3. Datos del Titular & Ocasión
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
                
                <div>
                  <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider block mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ej. Carlos Mendoza"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-3 text-xs sm:text-sm text-[#e4e2e1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider block mb-2">
                    Teléfono Móvil (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+34 600 000 000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-3 text-xs sm:text-sm text-[#e4e2e1] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider block mb-2">
                    Correo Electrónico
                  </label>
                  <input
                    type="email"
                    placeholder="carlos@ejemplo.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-3 text-xs sm:text-sm text-[#e4e2e1] focus:outline-none"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider block mb-2">
                    Motivo / Ocasión
                  </label>
                  <select
                    value={formData.occasion}
                    onChange={(e) => setFormData({ ...formData, occasion: e.target.value as any })}
                    className="w-full bg-[#131313] border border-[#4d4635]/60 p-3 text-xs sm:text-sm text-[#e4e2e1] focus:outline-none cursor-pointer"
                  >
                    {occasions.map(occ => (
                      <option key={occ.id} value={occ.id} className="bg-[#1f2020]">
                        {occ.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider block mb-2">
                    Peticiones Especiales o Alergias
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Celíaco en la mesa, mesa tranquila, etc."
                    value={formData.specialNotes}
                    onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
                    className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-3 text-xs sm:text-sm text-[#e4e2e1] focus:outline-none"
                  />
                </div>
              </div>

            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-[#4d4635]/40 text-center">
              <button
                id="submit-reservation-btn"
                type="submit"
                className="w-full sm:w-auto min-w-[280px] bg-[#d4af37] text-[#131313] hover:bg-[#f2ca50] py-4 px-8 font-bold text-xs sm:text-sm uppercase tracking-widest shadow-[0_0_25px_rgba(212,175,55,0.3)] hover:shadow-[0_0_35px_rgba(242,202,80,0.5)] transition-all duration-200 active:scale-95 cursor-pointer"
              >
                Confirmar Reserva Inmediata
              </button>
              <p className="text-[11px] text-[#99907c] mt-3">
                Sin coste por cancelación previa hasta 2 horas antes del servicio.
              </p>
            </div>

          </form>
        )}

      </div>
    </section>
  );
};
