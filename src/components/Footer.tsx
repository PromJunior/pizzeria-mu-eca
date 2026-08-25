import React, { useState } from 'react';
import { Camera, Share2, Shield, FileText, PhoneCall, AlertTriangle, X, Check } from 'lucide-react';
import { BRAND_ASSETS } from '../data/menuData';

export const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'privacidad' | 'terminos' | 'contacto' | 'alergenos' | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Muñeca Pizzería | Artesanal Luxury Experience',
          text: 'Descubre la pizza artesanal gourmet en Madrid.',
          url: window.location.href,
        });
      } catch (err) {
        // Fallback copy
        copyUrl();
      }
    } else {
      copyUrl();
    }
  };

  const copyUrl = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <>
      <footer 
        id="main-footer"
        className="bg-[#0e0e0e] w-full py-16 border-t border-[#d4af37]/20 relative z-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
            
            {/* Col 1: Brand Logo & Copyright */}
            <div className="flex flex-col items-center md:items-start">
              <img 
                alt="Muñeca Pizzería Logo" 
                className="h-16 w-auto object-contain mb-3 opacity-90 drop-shadow-[0_0_15px_rgba(242,202,80,0.3)]" 
                src={BRAND_ASSETS.footerLogo}
              />
              <p className="font-manrope text-xs text-[#d0c5af] tracking-wide">
                © 2024 Muñeca Pizzería. Artesanal Luxury Experience.
              </p>
              <p className="text-[11px] text-[#99907c] mt-1 font-light">
                Masa madre 72h • Horno a 450°C • Ingredientes D.O.P.
              </p>
            </div>

            {/* Col 2: Legal Links */}
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8 font-manrope text-xs text-[#d0c5af] uppercase tracking-widest">
              <button 
                onClick={() => setActiveModal('privacidad')}
                className="hover:text-[#f2ca50] transition-colors cursor-pointer"
              >
                Privacidad
              </button>
              <button 
                onClick={() => setActiveModal('terminos')}
                className="hover:text-[#f2ca50] transition-colors cursor-pointer"
              >
                Términos
              </button>
              <button 
                onClick={() => setActiveModal('contacto')}
                className="hover:text-[#f2ca50] transition-colors cursor-pointer"
              >
                Contacto
              </button>
              <button 
                onClick={() => setActiveModal('alergenos')}
                className="hover:text-[#f2ca50] transition-colors cursor-pointer"
              >
                Alérgenos
              </button>
            </div>

            {/* Col 3: Social & Share Actions */}
            <div className="flex justify-center md:justify-end items-center gap-4">
              
              {/* Instagram link */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-[#1f2020] border border-[#4d4635]/40 hover:border-[#f2ca50] text-[#d0c5af] hover:text-[#f2ca50] transition-all hover:scale-105"
                aria-label="Instagram de Muñeca Pizzería"
                title="Síguenos en Instagram"
              >
                <Camera className="w-5 h-5" />
              </a>

              {/* Share button */}
              <button
                onClick={handleShare}
                className="p-3 bg-[#1f2020] border border-[#4d4635]/40 hover:border-[#f2ca50] text-[#d0c5af] hover:text-[#f2ca50] transition-all hover:scale-105 relative"
                aria-label="Compartir restaurante"
                title="Compartir enlace"
              >
                {copiedLink ? <Check className="w-5 h-5 text-[#f2ca50]" /> : <Share2 className="w-5 h-5" />}
              </button>

            </div>

          </div>

          {copiedLink && (
            <div className="mt-4 text-center text-xs text-[#f2ca50] font-semibold animate-fade-in">
              ✓ Enlace de Muñeca Pizzería copiado al portapapeles
            </div>
          )}

        </div>
      </footer>

      {/* Interactive Informational Modals */}
      {activeModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveModal(null)}
        >
          <div 
            className="bg-[#1f2020] border border-[#d4af37]/40 p-6 sm:p-8 max-w-xl w-full max-h-[85vh] overflow-y-auto text-[#e4e2e1] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveModal(null)}
              className="absolute top-4 right-4 p-2 text-[#d0c5af] hover:text-[#f2ca50]"
            >
              <X className="w-5 h-5" />
            </button>

            {activeModal === 'privacidad' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#f2ca50]">
                  <Shield className="w-5 h-5" />
                  <h3 className="font-caslon text-xl">Política de Privacidad</h3>
                </div>
                <p className="text-xs text-[#cfcecc] leading-relaxed">
                  En Muñeca Pizzería tratamos tus datos personales exclusivamente para gestionar tus reservas de mesa, consultas y pedidos personalizados. Cumplimos rigurosamente con el Reglamento General de Protección de Datos (RGPD UE 2016/679). No cedemos datos a terceros con fines publicitarios.
                </p>
                <p className="text-xs text-[#99907c]">
                  Para ejercer tus derechos de acceso, rectificación o supresión, contáctanos en: privacidad@munecapizzeria.com
                </p>
              </div>
            )}

            {activeModal === 'terminos' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#f2ca50]">
                  <FileText className="w-5 h-5" />
                  <h3 className="font-caslon text-xl">Términos del Servicio y Reservas</h3>
                </div>
                <p className="text-xs text-[#cfcecc] leading-relaxed">
                  • <strong>Tolerancia en Reservas:</strong> Las mesas se reservan por un margen de cortesía de 15 minutos tras la hora confirmada.
                  <br />• <strong>Alérgenos y Dietas:</strong> Rogamos comunicar cualquier intolerancia severa al formalizar la reserva para que el equipo de cocina adapte los procesos de elaboración.
                  <br />• <strong>Código de Vestimenta:</strong> Elegante casual.
                </p>
              </div>
            )}

            {activeModal === 'contacto' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#f2ca50]">
                  <PhoneCall className="w-5 h-5" />
                  <h3 className="font-caslon text-xl">Atención & Eventos Privados</h3>
                </div>
                <p className="text-xs text-[#cfcecc] leading-relaxed">
                  ¿Deseas reservar nuestro salón privado, catas con sommelier o eventos corporativos?
                </p>
                <div className="bg-[#131313] p-4 border border-[#4d4635]/30 space-y-2 text-xs">
                  <p><strong className="text-[#f2ca50]">Teléfono de Reservas:</strong> {BRAND_ASSETS.phone}</p>
                  <p><strong className="text-[#f2ca50]">WhatsApp VIP:</strong> {BRAND_ASSETS.whatsappNumber}</p>
                  <p><strong className="text-[#f2ca50]">Email Corporativo:</strong> {BRAND_ASSETS.email}</p>
                  <p><strong className="text-[#f2ca50]">Dirección:</strong> {BRAND_ASSETS.address}</p>
                </div>
              </div>
            )}

            {activeModal === 'alergenos' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[#f2ca50]">
                  <AlertTriangle className="w-5 h-5" />
                  <h3 className="font-caslon text-xl">Guía de Alérgenos & Opciones</h3>
                </div>
                <p className="text-xs text-[#cfcecc] leading-relaxed">
                  Información en cumplimiento del Reglamento (UE) Nº 1169/2011 sobre alérgenos en alimentos:
                </p>
                <ul className="text-xs text-[#cfcecc] space-y-1 list-disc pl-4">
                  <li><strong>Gluten:</strong> Presente en todas las masas tradicionales de trigo. Disponemos de opciones de masa adaptada bajo petición previa.</li>
                  <li><strong>Lácteos:</strong> Mozzarella di bufala campana, fior di latte, parmigiano reggiano, gorgonzola, burrata.</li>
                  <li><strong>Frutos de cáscara:</strong> Pistachos de Bronte en pizzas selectas, nueces en tablas y postres.</li>
                  <li><strong>Huevos:</strong> Presentes en tiramisú y pastas frescas al huevo.</li>
                </ul>
              </div>
            )}

            <div className="pt-4 border-t border-[#4d4635]/30 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="bg-[#d4af37] text-[#131313] hover:bg-[#f2ca50] font-bold text-xs uppercase tracking-wider py-2 px-5"
              >
                Entendido
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
};
