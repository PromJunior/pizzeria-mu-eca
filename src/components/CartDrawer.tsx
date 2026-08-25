import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, ArrowRight, Receipt, CheckCircle } from 'lucide-react';
import { CartItem } from '../types';
import { BRAND_ASSETS } from '../data/menuData';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const [orderType, setOrderType] = useState<'delivery' | 'dinein' | 'pickup'>('delivery');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [tableNumber, setTableNumber] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.itemTotal, 0);
  const deliveryFee = orderType === 'delivery' ? 3.50 : 0.00;
  const total = subtotal + deliveryFee;

  const generateWhatsAppMessage = () => {
    let msg = `🍕 *PEDIDO MUÑECA PIZZERÍA*\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `👤 *Cliente:* ${customerName || 'Cliente'}\n`;
    msg += `📱 *Teléfono:* ${customerPhone || 'No especificado'}\n`;
    msg += `📍 *Tipo:* ${
      orderType === 'delivery'
        ? `Delivery a domicilio\n🏠 *Dirección:* ${deliveryAddress || 'Pendiente de indicar'}`
        : orderType === 'dinein'
        ? `Consumo en Restaurante (Mesa ${tableNumber || 'Sin número'})`
        : 'Recogida en Restaurante (Take Away)'
    }\n`;
    msg += `━━━━━━━━━━━━━━━━━━━━━\n\n`;
    msg += `*DETALLE DEL PEDIDO:*\n`;

    cartItems.forEach((item, idx) => {
      msg += `\n${idx + 1}. *${item.quantity}x ${item.menuItem.name}* — ${item.itemTotal.toFixed(2)}€\n`;
      if (item.selectedExtras.length > 0) {
        msg += `   └ Extras: ${item.selectedExtras.map(e => e.name).join(', ')}\n`;
      }
      if (item.specialNotes) {
        msg += `   └ Nota: ${item.specialNotes}\n`;
      }
    });

    msg += `\n━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `Subtotal: ${subtotal.toFixed(2)}€\n`;
    if (deliveryFee > 0) {
      msg += `Envío Gourmet: ${deliveryFee.toFixed(2)}€\n`;
    }
    msg += `*TOTAL A PAGAR: ${total.toFixed(2)}€*\n`;
    if (orderNotes) {
      msg += `\n💬 *Observaciones:* ${orderNotes}\n`;
    }
    msg += `━━━━━━━━━━━━━━━━━━━━━\n`;
    msg += `¡Muchas gracias por su atención!`;

    return encodeURIComponent(msg);
  };

  const handleSendWhatsAppOrder = () => {
    if (cartItems.length === 0) return;
    const url = `https://wa.me/${BRAND_ASSETS.whatsappNumber.replace(/[^0-9]/g, '')}?text=${generateWhatsAppMessage()}`;
    window.open(url, '_blank');
  };

  return (
    <div 
      id="cart-drawer-backdrop"
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="cart-drawer-panel"
        className="w-full max-w-md bg-[#191a1a] border-l border-[#d4af37]/30 h-full flex flex-col justify-between shadow-2xl text-[#e4e2e1] relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-5 sm:p-6 border-b border-[#4d4635]/40 flex items-center justify-between bg-[#131313]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#f2ca50]" />
            <h3 className="font-caslon text-xl text-[#f2ca50] font-normal">
              Tu Pedido Gourmet
            </h3>
            <span className="bg-[#2a2a2a] text-[#ffe088] text-xs font-semibold px-2 py-0.5 border border-[#4d4635]">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
            aria-label="Cerrar carrito"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body / Items list */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#99907c]">
              <ShoppingBag className="w-16 h-16 stroke-1 mb-4 text-[#4d4635]" />
              <p className="font-caslon text-lg text-[#d0c5af] mb-1">Tu bolsa está vacía</p>
              <p className="text-xs text-[#99907c] max-w-xs mb-6">
                Descubre nuestras pizzas al horno de leña e ingredientes D.O.P. y añade tus favoritas.
              </p>
              <button
                onClick={onClose}
                className="border border-[#f2ca50] text-[#f2ca50] hover:bg-[#f2ca50]/10 px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors"
              >
                Explorar Carta
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Items List */}
              {cartItems.map((item) => (
                <div 
                  key={item.id}
                  className="bg-[#1f2020] border border-[#4d4635]/40 p-4 space-y-2 relative"
                >
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h4 className="font-caslon text-base text-[#f2ca50] font-normal leading-tight">
                        {item.menuItem.name}
                      </h4>
                      <span className="text-xs text-[#ffe088] font-bold">
                        {item.itemTotal.toFixed(2)}€
                      </span>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-[#99907c] hover:text-[#ffb4ab] p-1 transition-colors"
                      title="Eliminar del pedido"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Extras */}
                  {item.selectedExtras.length > 0 && (
                    <div className="text-[11px] text-[#cfcecc] bg-[#131313]/60 p-2 border border-[#4d4635]/20">
                      <span className="text-[#f2ca50] font-medium">Extras: </span>
                      {item.selectedExtras.map(e => e.name).join(', ')}
                    </div>
                  )}

                  {/* Notes */}
                  {item.specialNotes && (
                    <p className="text-[11px] text-[#99907c] italic">
                      «{item.specialNotes}»
                    </p>
                  )}

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#353535]">
                    <span className="text-[11px] text-[#99907c]">Cantidad</span>
                    <div className="flex items-center border border-[#4d4635] bg-[#131313]">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 text-[#f2ca50] hover:bg-[#2a2a2a]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-bold text-[#e4e2e1]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 text-[#f2ca50] hover:bg-[#2a2a2a]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Order Mode Selection */}
              <div className="pt-4 border-t border-[#4d4635]/40 space-y-3">
                <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-wider block">
                  Modalidad de Pedido
                </label>
                
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderType('delivery')}
                    className={`py-2 px-1 text-[11px] font-semibold border transition-all ${
                      orderType === 'delivery'
                        ? 'border-[#f2ca50] bg-[#d4af37]/20 text-[#ffe088]'
                        : 'border-[#4d4635] bg-[#131313] text-[#cfcecc]'
                    }`}
                  >
                    🛵 A Domicilio
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType('pickup')}
                    className={`py-2 px-1 text-[11px] font-semibold border transition-all ${
                      orderType === 'pickup'
                        ? 'border-[#f2ca50] bg-[#d4af37]/20 text-[#ffe088]'
                        : 'border-[#4d4635] bg-[#131313] text-[#cfcecc]'
                    }`}
                  >
                    🛍️ Take Away
                  </button>

                  <button
                    type="button"
                    onClick={() => setOrderType('dinein')}
                    className={`py-2 px-1 text-[11px] font-semibold border transition-all ${
                      orderType === 'dinein'
                        ? 'border-[#f2ca50] bg-[#d4af37]/20 text-[#ffe088]'
                        : 'border-[#4d4635] bg-[#131313] text-[#cfcecc]'
                    }`}
                  >
                    🍽️ En Mesa
                  </button>
                </div>

                {/* Customer Details Form */}
                <div className="space-y-2.5 pt-2">
                  <input
                    type="text"
                    placeholder="Tu Nombre Completo *"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-2.5 text-xs text-[#e4e2e1] focus:outline-none"
                  />

                  <input
                    type="tel"
                    placeholder="Teléfono móvil *"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-2.5 text-xs text-[#e4e2e1] focus:outline-none"
                  />

                  {orderType === 'delivery' && (
                    <input
                      type="text"
                      placeholder="Dirección completa de entrega (Calle, Nº, Piso) *"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-2.5 text-xs text-[#e4e2e1] focus:outline-none animate-in fade-in duration-150"
                    />
                  )}

                  {orderType === 'dinein' && (
                    <input
                      type="text"
                      placeholder="Número de mesa (si ya estás sentado) *"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-2.5 text-xs text-[#e4e2e1] focus:outline-none animate-in fade-in duration-150"
                    />
                  )}

                  <textarea
                    rows={2}
                    placeholder="Notas para el repartidor o cocina (opcional)"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-2.5 text-xs text-[#e4e2e1] focus:outline-none"
                  />
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Drawer Footer & Checkout Controls */}
        {cartItems.length > 0 && (
          <div className="p-5 sm:p-6 border-t border-[#4d4635]/40 bg-[#131313] space-y-4">
            
            {/* Price Calculations */}
            <div className="space-y-1.5 text-xs text-[#cfcecc]">
              <div className="flex justify-between">
                <span>Subtotal productos:</span>
                <span className="font-semibold text-[#e4e2e1]">{subtotal.toFixed(2)}€</span>
              </div>
              
              {deliveryFee > 0 && (
                <div className="flex justify-between">
                  <span>Envío Gourmet climatizado:</span>
                  <span className="font-semibold text-[#e4e2e1]">{deliveryFee.toFixed(2)}€</span>
                </div>
              )}

              <div className="flex justify-between text-base font-bold text-[#f2ca50] pt-2 border-t border-[#353535]">
                <span>Total:</span>
                <span className="font-caslon text-xl">{total.toFixed(2)}€</span>
              </div>
            </div>

            {/* Primary Action Button: WhatsApp */}
            <button
              id="cart-checkout-whatsapp-btn"
              onClick={handleSendWhatsAppOrder}
              className="w-full bg-[#d4af37] text-[#131313] hover:bg-[#f2ca50] py-3.5 px-4 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all cursor-pointer active:scale-95"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Enviar Pedido a WhatsApp</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            {/* Simulated Receipt Trigger */}
            <div className="flex justify-between items-center text-xs">
              <button
                onClick={() => setShowReceiptModal(true)}
                className="text-[#d0c5af] hover:text-[#f2ca50] flex items-center gap-1 underline"
              >
                <Receipt className="w-3.5 h-3.5" />
                <span>Ver ticket digital</span>
              </button>

              <button
                onClick={onClearCart}
                className="text-[#99907c] hover:text-[#ffb4ab]"
              >
                Vaciar cesta
              </button>
            </div>

          </div>
        )}

      </div>

      {/* Digital Receipt Modal Simulator */}
      {showReceiptModal && (
        <div 
          className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
          onClick={() => setShowReceiptModal(false)}
        >
          <div 
            className="bg-[#1f2020] border border-[#d4af37] p-8 max-w-md w-full shadow-2xl space-y-6 text-[#e4e2e1] font-mono text-xs"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center border-b border-dashed border-[#4d4635] pb-4">
              <h4 className="font-caslon text-xl text-[#f2ca50] font-normal mb-1">
                MUÑECA PIZZERÍA
              </h4>
              <p className="text-[11px] text-[#99907c]">{BRAND_ASSETS.address}</p>
              <p className="text-[11px] text-[#99907c]">Tel: {BRAND_ASSETS.phone}</p>
              <p className="text-[10px] text-[#f2ca50] mt-2">RECIBO DIGITAL #REC-{Math.floor(10000 + Math.random() * 90000)}</p>
            </div>

            <div className="space-y-2">
              {cartItems.map((item, idx) => (
                <div key={idx} className="flex justify-between">
                  <span>{item.quantity}x {item.menuItem.name}</span>
                  <span className="font-bold">{item.itemTotal.toFixed(2)}€</span>
                </div>
              ))}
            </div>

            <div className="border-t border-dashed border-[#4d4635] pt-3 space-y-1">
              <div className="flex justify-between text-[#99907c]">
                <span>Subtotal:</span>
                <span>{subtotal.toFixed(2)}€</span>
              </div>
              {deliveryFee > 0 && (
                <div className="flex justify-between text-[#99907c]">
                  <span>Envío:</span>
                  <span>{deliveryFee.toFixed(2)}€</span>
                </div>
              )}
              <div className="flex justify-between text-sm font-bold text-[#f2ca50] pt-1">
                <span>TOTAL:</span>
                <span>{total.toFixed(2)}€</span>
              </div>
            </div>

            <div className="text-center text-[10px] text-[#99907c] pt-2">
              ¡Gracias por confiar en Muñeca Pizzería!
            </div>

            <button
              onClick={() => setShowReceiptModal(false)}
              className="w-full bg-[#d4af37] text-[#131313] py-2.5 text-xs uppercase font-bold tracking-wider hover:bg-[#f2ca50]"
            >
              Cerrar Ticket
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
