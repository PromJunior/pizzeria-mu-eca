import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { ExperienceSection } from './components/ExperienceSection';
import { PromotionsSection } from './components/PromotionsSection';
import { ReservationSection } from './components/ReservationSection';
import { LocationSection } from './components/LocationSection';
import { CartDrawer } from './components/CartDrawer';
import { ItemModal } from './components/ItemModal';
import { Footer } from './components/Footer';
import { MenuItem, CartItem, ExtraOption, PromoOffer } from './types';
import { MessageCircle, ShoppingBag, Check } from 'lucide-react';
import { BRAND_ASSETS } from './data/menuData';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeItemModal, setActiveItemModal] = useState<MenuItem | null>(null);
  const [preselectedPromo, setPreselectedPromo] = useState<PromoOffer | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Add customized item from modal
  const handleAddToCart = (
    item: MenuItem,
    quantity: number,
    selectedExtras: ExtraOption[],
    specialNotes: string
  ) => {
    const extrasTotal = selectedExtras.reduce((s, e) => s + e.price, 0);
    const itemTotal = (item.price + extrasTotal) * quantity;
    const cartItemId = `${item.id}-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`;

    const newCartItem: CartItem = {
      id: cartItemId,
      menuItem: item,
      quantity,
      selectedExtras,
      specialNotes,
      itemTotal
    };

    setCartItems(prev => [...prev, newCartItem]);
    showToast(`Añadido: ${quantity}x ${item.name}`);
  };

  // Quick add default item directly from menu card
  const handleQuickAdd = (item: MenuItem) => {
    const cartItemId = `${item.id}-${Date.now()}`;
    const existingIdx = cartItems.findIndex(
      ci => ci.menuItem.id === item.id && ci.selectedExtras.length === 0 && !ci.specialNotes
    );

    if (existingIdx > -1) {
      setCartItems(prev => {
        const next = [...prev];
        const existing = next[existingIdx];
        const newQty = existing.quantity + 1;
        next[existingIdx] = {
          ...existing,
          quantity: newQty,
          itemTotal: existing.menuItem.price * newQty
        };
        return next;
      });
    } else {
      const newCartItem: CartItem = {
        id: cartItemId,
        menuItem: item,
        quantity: 1,
        selectedExtras: [],
        itemTotal: item.price
      };
      setCartItems(prev => [...prev, newCartItem]);
    }
    showToast(`Añadido: 1x ${item.name}`);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems(prev => {
      return prev
        .map(ci => {
          if (ci.id === cartId) {
            const newQty = ci.quantity + delta;
            if (newQty <= 0) return null;
            const extrasPrice = ci.selectedExtras.reduce((s, e) => s + e.price, 0);
            return {
              ...ci,
              quantity: newQty,
              itemTotal: (ci.menuItem.price + extrasPrice) * newQty
            };
          }
          return ci;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems(prev => prev.filter(ci => ci.id !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePromoSelect = (promo: PromoOffer) => {
    setPreselectedPromo(promo);
    scrollToSection('reservas');
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = cartItems.reduce((sum, item) => sum + item.itemTotal, 0);

  return (
    <div className="min-h-screen bg-[#131313] text-[#e4e2e1] selection:bg-[#f2ca50]/30 selection:text-[#f2ca50] font-manrope relative">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-24 right-6 z-50 bg-[#1f2020] border border-[#f2ca50] text-[#f2ca50] px-4 py-3 shadow-[0_0_25px_rgba(242,202,80,0.35)] flex items-center gap-2 text-xs font-semibold uppercase tracking-wider animate-in fade-in slide-in-from-bottom-3 duration-200">
          <Check className="w-4 h-4 text-[#f2ca50]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Top Navigation */}
      <Navbar
        cartItemCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenReservation={() => scrollToSection('reservas')}
      />

      {/* Hero Section */}
      <Hero
        onExploreMenu={() => scrollToSection('menu')}
        onOrderNow={() => scrollToSection('menu')}
      />

      {/* Menu Showcase Section */}
      <MenuSection
        onSelectItem={(item) => setActiveItemModal(item)}
        onQuickAdd={handleQuickAdd}
      />

      {/* Experience & Craftsmanship Section */}
      <ExperienceSection />

      {/* Promotions & Events Section */}
      <PromotionsSection onSelectPromo={handlePromoSelect} />

      {/* Table Reservations Section */}
      <ReservationSection
        preselectedPromo={preselectedPromo}
        onClearPreselectedPromo={() => setPreselectedPromo(null)}
      />

      {/* Location & Map Section */}
      <LocationSection />

      {/* Footer */}
      <Footer />

      {/* Item Customization Modal */}
      <ItemModal
        item={activeItemModal}
        onClose={() => setActiveItemModal(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Floating Bottom Cart Bar for Mobile when items exist */}
      {totalCartCount > 0 && !isCartOpen && (
        <div className="md:hidden fixed bottom-4 left-4 right-4 z-40 animate-in slide-in-from-bottom-4 duration-300">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-[#d4af37] text-[#131313] py-3.5 px-5 font-bold text-xs uppercase tracking-widest flex items-center justify-between shadow-[0_0_30px_rgba(212,175,55,0.4)] border border-[#ffe088]"
          >
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 fill-current" />
              <span>Ver Pedido ({totalCartCount} items)</span>
            </div>
            <span className="font-caslon text-sm font-bold">
              {totalCartPrice.toFixed(2)}€ →
            </span>
          </button>
        </div>
      )}

      {/* Floating WhatsApp Action Pill */}
      <a
        href={`https://wa.me/${BRAND_ASSETS.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hola Muñeca Pizzería, quisiera información.')}`}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-40 bg-[#1f2020]/90 hover:bg-[#131313] border border-[#d4af37]/40 text-[#f2ca50] p-3 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.8)] hover:scale-110 transition-all flex items-center gap-2 group hidden sm:flex"
        title="Chatear por WhatsApp"
      >
        <MessageCircle className="w-5 h-5 text-[#25D366] fill-[#25D366]" />
        <span className="text-xs font-semibold text-[#e4e2e1] pr-1 group-hover:text-[#f2ca50]">
          WhatsApp
        </span>
      </a>

    </div>
  );
}
