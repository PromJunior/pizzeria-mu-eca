import React, { useState } from 'react';
import { X, Plus, Minus, Check, Sparkles, Wine, ShieldCheck, Flame, ShoppingBag } from 'lucide-react';
import { MenuItem, ExtraOption } from '../types';

interface ItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number, selectedExtras: ExtraOption[], specialNotes: string) => void;
}

export const ItemModal: React.FC<ItemModalProps> = ({ item, onClose, onAddToCart }) => {
  if (!item) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedExtras, setSelectedExtras] = useState<ExtraOption[]>([]);
  const [specialNotes, setSpecialNotes] = useState('');

  const toggleExtra = (extra: ExtraOption) => {
    if (selectedExtras.some(e => e.id === extra.id)) {
      setSelectedExtras(selectedExtras.filter(e => e.id !== extra.id));
    } else {
      setSelectedExtras([...selectedExtras, extra]);
    }
  };

  const extrasPrice = selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
  const totalPrice = (item.price + extrasPrice) * quantity;

  const handleAdd = () => {
    onAddToCart(item, quantity, selectedExtras, specialNotes);
    onClose();
  };

  return (
    <div 
      id="item-detail-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        id="item-detail-modal-card"
        className="bg-[#1f2020] border border-[#d4af37]/40 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative text-[#e4e2e1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-[#131313]/80 hover:bg-[#131313] text-[#f2ca50] border border-[#d4af37]/30 transition-colors"
          aria-label="Cerrar ventana"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#131313]">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f2020] via-transparent to-black/40" />

          {/* Badges on image */}
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            {item.badge && (
              <span className="bg-[#d4af37] text-[#131313] text-xs font-bold px-3 py-1 uppercase tracking-wider shadow-md">
                {item.badge}
              </span>
            )}
            {item.dopCertified && (
              <span className="bg-[#131313]/90 text-[#f2ca50] border border-[#f2ca50]/50 text-xs font-semibold px-2.5 py-1 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#f2ca50]" />
                D.O.P. Certificado
              </span>
            )}
            {item.isChefSpecial && (
              <span className="bg-[#4d4635] text-[#ffe088] text-xs font-medium px-2.5 py-1 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" />
                Creación del Chef
              </span>
            )}
          </div>
        </div>

        {/* Modal Content Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          <div>
            <div className="flex justify-between items-start gap-4">
              <div>
                <h2 className="font-caslon text-2xl sm:text-3xl text-[#f2ca50] font-normal">
                  {item.name}
                </h2>
                {item.italianName && (
                  <p className="text-sm italic text-[#d0c5af] font-serif mt-0.5">
                    {item.italianName}
                  </p>
                )}
              </div>
              <span className="font-caslon text-2xl sm:text-3xl text-[#ffe088] font-bold shrink-0">
                {item.price.toFixed(2)}€
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#cfcecc] mt-3 leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Ingredients list */}
          <div className="p-4 bg-[#131313]/60 border border-[#4d4635]/30">
            <h4 className="text-xs uppercase font-bold text-[#f2ca50] tracking-widest mb-2 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              Ingredientes & Selección
            </h4>
            <div className="flex flex-wrap gap-2">
              {item.ingredients.map((ing, i) => (
                <span key={i} className="text-xs bg-[#2a2a2a] text-[#e4e2e1] px-2.5 py-1 border border-[#4d4635]/20">
                  {ing}
                </span>
              ))}
            </div>

            {/* Allergens */}
            {item.allergens.length > 0 && (
              <div className="mt-3 pt-3 border-t border-[#353535] text-xs text-[#d0c5af]/80">
                <span className="text-[#f2ca50] font-medium">Alérgenos: </span>
                {item.allergens.join(', ')}
              </div>
            )}
          </div>

          {/* Pairing Wine suggestion */}
          {item.pairingWine && (
            <div className="flex items-center gap-3 p-3 bg-[#2a2a2a]/60 border-l-2 border-[#f2ca50]">
              <Wine className="w-5 h-5 text-[#f2ca50] shrink-0" />
              <div className="text-xs">
                <span className="text-[#f2ca50] font-semibold uppercase tracking-wider block">Sugerencia de Maridaje:</span>
                <span className="text-[#e4e2e1] italic">{item.pairingWine}</span>
              </div>
            </div>
          )}

          {/* Extras and Customization */}
          {item.availableExtras && item.availableExtras.length > 0 && (
            <div>
              <h4 className="text-xs uppercase font-bold text-[#f2ca50] tracking-widest mb-3">
                Añadir Toppings & Extras Gourmet
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {item.availableExtras.map((extra) => {
                  const isSelected = selectedExtras.some(e => e.id === extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      onClick={() => toggleExtra(extra)}
                      className={`flex justify-between items-center p-3 text-xs border text-left transition-all ${
                        isSelected 
                          ? 'border-[#f2ca50] bg-[#d4af37]/15 text-[#ffe088]' 
                          : 'border-[#4d4635]/40 bg-[#131313]/40 text-[#cfcecc] hover:border-[#d4af37]/50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-4 h-4 rounded-none border flex items-center justify-center ${
                          isSelected ? 'border-[#f2ca50] bg-[#f2ca50] text-[#131313]' : 'border-[#99907c]'
                        }`}>
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{extra.name}</span>
                      </div>
                      <span className="font-semibold text-[#f2ca50]">+{extra.price.toFixed(2)}€</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Special Notes */}
          <div>
            <label className="text-xs uppercase font-bold text-[#d0c5af] tracking-widest block mb-2">
              Instrucciones Especiales / Preferencias
            </label>
            <textarea
              rows={2}
              value={specialNotes}
              onChange={(e) => setSpecialNotes(e.target.value)}
              placeholder="Ej. Masa muy tostada, cortar en 8 porciones, etc."
              className="w-full bg-[#131313] border border-[#4d4635]/60 focus:border-[#f2ca50] p-3 text-xs text-[#e4e2e1] focus:outline-none transition-colors"
            />
          </div>

          {/* Quantity and Add to Cart Bar */}
          <div className="pt-4 border-t border-[#4d4635]/40 flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Quantity Selector */}
            <div className="flex items-center border border-[#d4af37]/40 bg-[#131313]">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="p-3 text-[#f2ca50] hover:bg-[#2a2a2a] transition-colors"
                aria-label="Disminuir cantidad"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-5 font-bold text-sm text-[#e4e2e1]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="p-3 text-[#f2ca50] hover:bg-[#2a2a2a] transition-colors"
                aria-label="Aumentar cantidad"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Total & Submit */}
            <button
              id="modal-add-to-cart-btn"
              type="button"
              onClick={handleAdd}
              className="w-full sm:w-auto flex-1 bg-[#d4af37] text-[#1a1500] hover:bg-[#f2ca50] py-3.5 px-6 font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg transition-all duration-200"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Añadir al Pedido • {totalPrice.toFixed(2)}€</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
