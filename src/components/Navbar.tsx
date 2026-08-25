import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu as MenuIcon, X, MessageCircle, Calendar } from 'lucide-react';
import { BRAND_ASSETS } from '../data/menuData';

interface NavbarProps {
  cartItemCount: number;
  onOpenCart: () => void;
  onOpenReservation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartItemCount, onOpenCart, onOpenReservation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Menú', href: '#menu' },
    { label: 'Experiencia', href: '#experiencia' },
    { label: 'Promociones', href: '#promociones' },
    { label: 'Reservas', href: '#reservas' },
    { label: 'Ubicación', href: '#ubicacion' },
  ];

  const handleWhatsAppDirect = () => {
    const message = encodeURIComponent('¡Hola Muñeca Pizzería! Me gustaría consultar la carta y hacer un pedido.');
    window.open(`https://wa.me/${BRAND_ASSETS.whatsappNumber.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  return (
    <nav 
      id="main-navbar"
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#131313]/95 backdrop-blur-md border-b border-[#d4af37]/25 shadow-2xl py-2' 
          : 'bg-[#131313]/80 backdrop-blur-sm border-b border-[#4d4635]/30 py-4'
      }`}
    >
      <div className="flex justify-between items-center px-4 sm:px-8 md:px-12 max-w-7xl mx-auto h-16 md:h-18">
        
        {/* Brand */}
        <a 
          href="#" 
          id="nav-brand-logo"
          className="flex items-center gap-3 transition-transform hover:scale-105 active:scale-95 group"
        >
          <div className="relative">
            <img 
              alt="Muñeca Pizzería Logo" 
              className="h-11 sm:h-13 w-auto object-contain drop-shadow-[0_0_12px_rgba(242,202,80,0.35)] transition-all duration-300 group-hover:drop-shadow-[0_0_18px_rgba(242,202,80,0.6)]" 
              src={BRAND_ASSETS.logo}
            />
          </div>
          <span className="font-caslon text-xl sm:text-2xl text-[#f2ca50] tracking-tight font-medium hidden sm:block">
            Muñeca Pizzería
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 font-manrope text-sm uppercase tracking-widest text-[#d0c5af]">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-1 hover:text-[#f2ca50] transition-colors duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#f2ca50] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Reserve quick button */}
          <button
            id="nav-quick-reserve-btn"
            onClick={onOpenReservation}
            className="hidden sm:flex items-center gap-2 border border-[#d4af37]/40 hover:border-[#f2ca50] text-[#f2ca50] px-3.5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 hover:bg-[#f2ca50]/10"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Reservar</span>
          </button>

          {/* Cart trigger button */}
          <button
            id="nav-cart-trigger-btn"
            onClick={onOpenCart}
            className="relative p-2.5 text-[#f2ca50] hover:text-[#ffe088] bg-[#1f2020] border border-[#d4af37]/30 hover:border-[#f2ca50] transition-all duration-200 flex items-center justify-center group"
            title="Ver carrito de pedido"
            aria-label="Ver carrito"
          >
            <ShoppingBag className="w-5 h-5 transition-transform group-hover:scale-110" />
            {cartItemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#f2ca50] text-[#131313] text-[11px] font-bold h-5 min-w-[20px] px-1 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                {cartItemCount}
              </span>
            )}
          </button>

          {/* Pedir WhatsApp Button */}
          <button
            id="nav-whatsapp-btn"
            onClick={handleWhatsAppDirect}
            className="hidden md:inline-flex items-center gap-2 bg-[#d4af37] text-[#1a1500] font-manrope text-xs font-bold uppercase tracking-widest py-3 px-5 hover:bg-[#f2ca50] shadow-[0_0_15px_rgba(212,175,55,0.25)] hover:shadow-[0_0_25px_rgba(242,202,80,0.4)] transition-all duration-200 active:scale-95 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Pedir WhatsApp</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-[#f2ca50] p-2 bg-[#1f2020] border border-[#d4af37]/30 focus:outline-none"
            aria-label="Abrir menú de navegación"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#131313]/98 border-b border-[#d4af37]/30 px-6 py-6 space-y-4 shadow-2xl backdrop-blur-xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-manrope text-sm uppercase tracking-widest text-[#e4e2e1] hover:text-[#f2ca50] py-2 border-b border-[#2a2a2a] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full border border-[#d4af37] text-[#f2ca50] py-3 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#f2ca50]/10"
            >
              <Calendar className="w-4 h-4" />
              <span>Reservar Mesa</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleWhatsAppDirect();
              }}
              className="w-full bg-[#d4af37] text-[#131313] py-3 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#f2ca50]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Pedir por WhatsApp</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
