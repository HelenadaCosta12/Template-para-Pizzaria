import React, {useMemo, useState} from 'react';
import {Check, Flame, Leaf, Plus, Search, SlidersHorizontal} from 'lucide-react';
import {motion, AnimatePresence} from 'motion/react';
import {MENU_CATEGORIES, MENU_ITEMS} from '../data/menuData';
import {MenuCategory, MenuItem} from '../types';
import {formatCurrency} from '../utils/formatters';
import {PizzaArt} from './PizzaArt';

interface MenuSectionProps {
  onSelectCustomize: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onSelectCustomize,
  onQuickAdd,
}) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyVegetarian, setOnlyVegetarian] = useState(false);
  const [onlySpicy, setOnlySpicy] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== 'todas' && item.category !== activeCategory) {
        return false;
      }
      if (onlyVegetarian && !item.isVegetarian) {
        return false;
      }
      if (onlySpicy && !item.isSpicy) {
        return false;
      }
      if (query) {
        const matchName = item.name.toLowerCase().includes(query);
        const matchDesc = item.description.toLowerCase().includes(query);
        const matchIng = item.ingredients.some((ing) => ing.toLowerCase().includes(query));
        return matchName || matchDesc || matchIng;
      }
      return true;
    });
  }, [activeCategory, searchQuery, onlyVegetarian, onlySpicy]);

  const handleQuickAddClick = (e: React.MouseEvent, item: MenuItem) => {
    e.stopPropagation();
    onQuickAdd(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  return (
    <section id="cardapio" className="mx-auto max-w-6xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16">
      {/* Editorial Section Heading */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#9E1C16] uppercase">
            Cardápio Interativo
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl text-balance">
            Assadas em pedra refratária a 450°C
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600 sm:text-base">
            Clique em qualquer pizza para escolher o tamanho, borda e ingredientes extras, ou adicione diretamente ao seu pedido.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Procurar sabor ou ingrediente..."
            aria-label="Procurar no cardápio"
            className="w-full rounded-xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-sm text-stone-900 placeholder:text-stone-400 transition-colors focus:border-[#9E1C16] focus:outline-none focus:ring-2 focus:ring-[#9E1C16]/15"
          />
        </div>
      </div>

      {/* Category Segmented Controls & Dietary Filter Toggles */}
      <div className="mt-8 flex flex-col gap-3 border-b border-stone-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Categorias do cardápio"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16] ${
                  isActive
                    ? 'bg-[#9E1C16] text-white shadow-sm'
                    : 'bg-[#F3EFEA] text-stone-700 hover:bg-stone-200/80 hover:text-stone-900'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setOnlyVegetarian((v) => !v)}
            aria-pressed={onlyVegetarian}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16] ${
              onlyVegetarian
                ? 'border-emerald-700 bg-emerald-50 text-emerald-900'
                : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900'
            }`}
          >
            <Leaf className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            <span>Vegetariana</span>
          </button>

          <button
            type="button"
            onClick={() => setOnlySpicy((s) => !s)}
            aria-pressed={onlySpicy}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16] ${
              onlySpicy
                ? 'border-[#9E1C16] bg-red-50 text-[#9E1C16]'
                : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300 hover:text-stone-900'
            }`}
          >
            <Flame className="h-3.5 w-3.5 text-[#9E1C16]" aria-hidden="true" />
            <span>Picante</span>
          </button>
        </div>
      </div>

      {/* Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-stone-200 bg-white px-6 py-14 text-center">
          <p className="font-display text-xl font-semibold text-stone-900">
            Nenhum item encontrado
          </p>
          <p className="mt-1 text-sm text-stone-600">
            Experimente limpar os filtros ou pesquisar outro ingrediente.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('todas');
              setSearchQuery('');
              setOnlyVegetarian(false);
              setOnlySpicy(false);
            }}
            className="mt-5 rounded-lg bg-[#9E1C16] px-4 py-2 text-xs font-semibold text-white hover:bg-[#821510] transition-colors cursor-pointer"
          >
            Repor Filtros
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const wasAdded = justAddedId === item.id;
              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{opacity: 0, y: 16}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, scale: 0.96}}
                  transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                  onClick={() => onSelectCustomize(item)}
                  className="group flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_32px_rgba(28,25,23,0.08)] cursor-pointer"
                >
                  <div>
                    {/* Visual Canvas */}
                    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#F3EFEA] p-4">
                      {item.isDailyOffer && (
                        <span className="absolute left-3 top-3 z-10 font-mono text-[11px] font-semibold tracking-wider text-[#9E1C16] uppercase">
                          Oferta do Dia · -20%
                        </span>
                      )}
                      <div className="transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-6">
                        <PizzaArt variant={item.visualVariant} className="h-44 w-44 sm:h-48 sm:w-48" />
                      </div>
                    </div>

                    {/* Clean Unboxed Metadata */}
                    <div className="mt-4 flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-medium uppercase tracking-wider text-stone-600">
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.weightOrVolume}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.prepTimeMin} min</span>
                    </div>

                    <div className="mt-1.5 flex items-start justify-between gap-3">
                      <h3 className="text-lg font-semibold leading-snug text-stone-900 group-hover:text-[#9E1C16] transition-colors">
                        {item.name}
                      </h3>
                      {(item.isVegetarian || item.isSpicy) && (
                        <div className="flex items-center gap-1.5 pt-1 text-stone-500 shrink-0">
                          {item.isVegetarian && (
                            <span title="Vegetariana">
                              <Leaf className="h-4 w-4 text-emerald-700" aria-label="Vegetariana" />
                            </span>
                          )}
                          {item.isSpicy && (
                            <span title="Picante">
                              <Flame className="h-4 w-4 text-[#9E1C16]" aria-label="Picante" />
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-stone-600">
                      {item.description}
                    </p>
                  </div>

                  {/* Aligned Price & Actions Footer */}
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono text-base font-semibold text-stone-900 tabular-nums">
                        {formatCurrency(item.basePrice)}
                      </span>
                      {item.originalPrice && (
                        <span className="font-mono text-xs text-stone-400 line-through tabular-nums">
                          {formatCurrency(item.originalPrice)}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {item.isCustomizable && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectCustomize(item);
                          }}
                          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-stone-200 px-3 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16]"
                        >
                          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Personalizar</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={(e) => handleQuickAddClick(e, item)}
                        className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16] ${
                          wasAdded
                            ? 'bg-emerald-700 text-white'
                            : 'bg-[#9E1C16] text-white hover:bg-[#821510] active:scale-[0.97]'
                        }`}
                      >
                        {wasAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Adicionado</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Pedir</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </section>
  );
};
