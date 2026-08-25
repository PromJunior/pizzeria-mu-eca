import React, { useState, useMemo } from 'react';
import { Search, Sparkles, ShieldCheck, Flame, Plus, Eye, Wine } from 'lucide-react';
import { CategoryId, MenuItem } from '../types';
import { MENU_ITEMS } from '../data/menuData';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onSelectItem, onQuickAdd }) => {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('pizzas');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'dop' | 'chef' | 'veg'>('all');

  const categories: { id: CategoryId; label: string; icon: string }[] = [
    { id: 'pizzas', label: 'Pizzas Artesanales', icon: '🍕' },
    { id: 'antipasti', label: 'Antipasti & Entradas', icon: '🫒' },
    { id: 'pastas', label: 'Pastas & Especialidades', icon: '🍝' },
    { id: 'vinos', label: 'Vinos & Cava', icon: '🍷' },
    { id: 'cocteles', label: 'Coctelería de Autor', icon: '🍸' },
    { id: 'postres', label: 'Postres Gourmet', icon: '🍨' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category match
      const matchCat = item.categoryId === activeCategory;

      // Search match
      const q = searchQuery.toLowerCase();
      const matchSearch =
        !searchQuery ||
        item.name.toLowerCase().includes(q) ||
        (item.italianName && item.italianName.toLowerCase().includes(q)) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.some(ing => ing.toLowerCase().includes(q));

      // Filter match
      let matchFilter = true;
      if (selectedFilter === 'dop') matchFilter = !!item.dopCertified;
      if (selectedFilter === 'chef') matchFilter = !!item.isChefSpecial;
      if (selectedFilter === 'veg') matchFilter = !!item.isVegetarian;

      return matchCat && matchSearch && matchFilter;
    });
  }, [activeCategory, searchQuery, selectedFilter]);

  return (
    <section id="menu" className="py-24 bg-[#131313] relative border-t border-[#4d4635]/20">
      
      {/* Decorative background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
            <span className="text-xs uppercase tracking-[0.25em] text-[#f2ca50] font-semibold">
              Carta Gastronómica
            </span>
            <div className="w-8 h-[1px] bg-[#f2ca50]" />
          </div>

          <h2 className="font-caslon text-3xl sm:text-5xl text-[#f2ca50] font-normal tracking-tight mb-4">
            Nuestras Creaciones Artesanales
          </h2>
          
          <p className="font-manrope text-sm sm:text-base text-[#d0c5af] font-light leading-relaxed">
            Cada pizza es elaborada con harina de trigo italiana tipo 00 molida a piedra, 
            fermentación lenta de 72 horas y cocida en nuestro horno de leña a 450°C.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 mb-8 gap-2 no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-3 text-xs sm:text-sm font-manrope font-semibold uppercase tracking-wider whitespace-nowrap transition-all duration-200 border flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#d4af37] text-[#131313] border-[#d4af37] shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                    : 'bg-[#1f2020]/60 text-[#cfcecc] border-[#4d4635]/40 hover:border-[#d4af37]/60 hover:text-[#f2ca50]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 bg-[#1f2020]/70 border border-[#4d4635]/30 mb-10">
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#99907c]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar por nombre, trufa, burrata..."
              className="w-full bg-[#131313] border border-[#4d4635]/50 pl-10 pr-4 py-2.5 text-xs text-[#e4e2e1] placeholder-[#99907c] focus:outline-none focus:border-[#f2ca50] transition-colors"
            />
          </div>

          {/* Quick Filter Tags */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            <span className="text-xs text-[#99907c] uppercase font-semibold mr-1">Filtrar:</span>
            
            <button
              onClick={() => setSelectedFilter('all')}
              className={`px-3 py-1.5 text-xs transition-colors ${
                selectedFilter === 'all'
                  ? 'bg-[#f2ca50]/20 text-[#f2ca50] border border-[#f2ca50]'
                  : 'bg-[#131313] text-[#d0c5af] border border-[#4d4635]/40 hover:text-[#f2ca50]'
              }`}
            >
              Todos ({MENU_ITEMS.filter(i => i.categoryId === activeCategory).length})
            </button>

            <button
              onClick={() => setSelectedFilter('chef')}
              className={`px-3 py-1.5 text-xs transition-colors flex items-center gap-1 ${
                selectedFilter === 'chef'
                  ? 'bg-[#f2ca50]/20 text-[#f2ca50] border border-[#f2ca50]'
                  : 'bg-[#131313] text-[#d0c5af] border border-[#4d4635]/40 hover:text-[#f2ca50]'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#f2ca50]" />
              Especial Chef
            </button>

            <button
              onClick={() => setSelectedFilter('dop')}
              className={`px-3 py-1.5 text-xs transition-colors flex items-center gap-1 ${
                selectedFilter === 'dop'
                  ? 'bg-[#f2ca50]/20 text-[#f2ca50] border border-[#f2ca50]'
                  : 'bg-[#131313] text-[#d0c5af] border border-[#4d4635]/40 hover:text-[#f2ca50]'
              }`}
            >
              <ShieldCheck className="w-3 h-3 text-[#f2ca50]" />
              Origen D.O.P.
            </button>

            <button
              onClick={() => setSelectedFilter('veg')}
              className={`px-3 py-1.5 text-xs transition-colors ${
                selectedFilter === 'veg'
                  ? 'bg-[#f2ca50]/20 text-[#f2ca50] border border-[#f2ca50]'
                  : 'bg-[#131313] text-[#d0c5af] border border-[#4d4635]/40 hover:text-[#f2ca50]'
              }`}
            >
              Vegetariano
            </button>
          </div>

        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#1f2020]/30 border border-[#4d4635]/20 p-8">
            <p className="text-base text-[#d0c5af] mb-3">No encontramos platos que coincidan con tu búsqueda.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedFilter('all'); }}
              className="text-xs uppercase tracking-widest text-[#f2ca50] underline hover:text-[#ffe088]"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`menu-card-${item.id}`}
                className="group bg-[#1f2020] border border-[#4d4635]/40 hover:border-[#d4af37] transition-all duration-300 flex flex-col justify-between overflow-hidden relative shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
              >
                {/* Image Container */}
                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-[#131313]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f2020] via-transparent to-black/30" />

                  {/* Badges on card */}
                  <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
                    {item.badge && (
                      <span className="bg-[#d4af37] text-[#131313] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 shadow">
                        {item.badge}
                      </span>
                    )}
                    {item.dopCertified && (
                      <span className="bg-[#131313]/90 text-[#f2ca50] border border-[#f2ca50]/50 text-[10px] font-semibold px-2 py-0.5 backdrop-blur-sm flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        D.O.P.
                      </span>
                    )}
                  </div>

                  {/* Price Tag in top right */}
                  <div className="absolute top-3 right-3 bg-[#131313]/95 border border-[#d4af37]/40 px-3 py-1">
                    <span className="font-caslon text-base font-bold text-[#f2ca50]">
                      {item.price.toFixed(2)}€
                    </span>
                  </div>

                  {/* Quick view trigger button overlay */}
                  <button
                    onClick={() => onSelectItem(item)}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/40 backdrop-blur-[2px] transition-opacity duration-200"
                    aria-label={`Ver detalles de ${item.name}`}
                  >
                    <span className="bg-[#131313] text-[#f2ca50] border border-[#f2ca50] px-4 py-2 text-xs uppercase tracking-widest font-semibold flex items-center gap-2 shadow-xl hover:bg-[#f2ca50] hover:text-[#131313] transition-colors">
                      <Eye className="w-3.5 h-3.5" />
                      Ver Detalles
                    </span>
                  </button>
                </div>

                {/* Content Container */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="mb-2">
                      <h3 className="font-caslon text-xl text-[#f2ca50] font-normal group-hover:text-[#ffe088] transition-colors">
                        {item.name}
                      </h3>
                      {item.italianName && (
                        <p className="text-xs italic text-[#d0c5af] font-serif mt-0.5 line-clamp-1">
                          {item.italianName}
                        </p>
                      )}
                    </div>

                    <p className="font-manrope text-xs sm:text-sm text-[#cfcecc] line-clamp-3 leading-relaxed mb-4">
                      {item.description}
                    </p>

                    {/* Wine Pairing Indicator if available */}
                    {item.pairingWine && (
                      <div className="flex items-center gap-1.5 text-[11px] text-[#d0c5af]/80 mb-4 bg-[#131313]/60 px-2.5 py-1.5 border border-[#4d4635]/20">
                        <Wine className="w-3.5 h-3.5 text-[#f2ca50] shrink-0" />
                        <span className="truncate italic">Maridaje: {item.pairingWine}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom Actions */}
                  <div className="pt-4 border-t border-[#4d4635]/30 flex items-center justify-between gap-3">
                    <button
                      onClick={() => onSelectItem(item)}
                      className="text-xs uppercase font-semibold text-[#d0c5af] hover:text-[#f2ca50] transition-colors"
                    >
                      Personalizar
                    </button>

                    <button
                      onClick={() => onQuickAdd(item)}
                      className="bg-[#d4af37] text-[#131313] hover:bg-[#f2ca50] px-4 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>Añadir</span>
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
