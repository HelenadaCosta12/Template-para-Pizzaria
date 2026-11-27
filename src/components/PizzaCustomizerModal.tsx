import React, {useEffect, useMemo, useState} from 'react';
import {Check, Minus, Plus, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {CRUST_OPTIONS, EXTRA_TOPPINGS, PIZZA_SIZES} from '../data/menuData';
import {CrustOption, ExtraTopping, MenuItem, PizzaSizeOption} from '../types';
import {formatCurrency} from '../utils/formatters';
import {PizzaArt} from './PizzaArt';

interface PizzaCustomizerModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (payload: {
    item: MenuItem;
    size: PizzaSizeOption | null;
    crust: CrustOption | null;
    extras: ExtraTopping[];
    notes: string;
    quantity: number;
    unitPrice: number;
  }) => void;
}

export const PizzaCustomizerModal: React.FC<PizzaCustomizerModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [selectedSize, setSelectedSize] = useState<PizzaSizeOption>(PIZZA_SIZES[1]);
  const [selectedCrust, setSelectedCrust] = useState<CrustOption>(CRUST_OPTIONS[0]);
  const [selectedExtras, setSelectedExtras] = useState<ExtraTopping[]>([]);
  const [notes, setNotes] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (item) {
      setSelectedSize(PIZZA_SIZES[1]);
      setSelectedCrust(CRUST_OPTIONS[0]);
      setSelectedExtras([]);
      setNotes('');
      setQuantity(1);
    }
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  const unitPrice = useMemo(() => {
    if (!item) return 0;
    if (!item.isCustomizable) return item.basePrice;
    const sizeAdjusted = item.basePrice * selectedSize.priceMultiplier;
    const extrasSum = selectedExtras.reduce((acc, ex) => acc + ex.price, 0);
    return Number((sizeAdjusted + selectedCrust.extraPrice + extrasSum).toFixed(2));
  }, [item, selectedSize, selectedCrust, selectedExtras]);

  const toggleExtra = (extra: ExtraTopping) => {
    setSelectedExtras((prev) =>
      prev.some((e) => e.id === extra.id)
        ? prev.filter((e) => e.id !== extra.id)
        : [...prev, extra]
    );
  };

  const handleConfirm = () => {
    if (!item) return;
    onAddToCart({
      item,
      size: item.isCustomizable ? selectedSize : null,
      crust: item.isCustomizable ? selectedCrust : null,
      extras: item.isCustomizable ? selectedExtras : [],
      notes: notes.trim(),
      quantity,
      unitPrice,
    });
    onClose();
  };

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="customizer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/60 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{opacity: 0, y: 24, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 16, scale: 0.98}}
            transition={{duration: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
              <div>
                <p className="text-xs font-medium tracking-wider text-[#9E1C16] uppercase">
                  {item.categoryLabel}
                </p>
                <h3
                  id="customizer-title"
                  className="font-display text-2xl font-bold text-stone-900"
                >
                  {item.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar personalização"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="grid grid-cols-1 gap-6 overflow-y-auto p-6 md:grid-cols-12">
              {/* Left Visual & Ingredients */}
              <div className="md:col-span-5">
                <div className="flex aspect-square items-center justify-center rounded-2xl bg-[#F3EFEA] p-6">
                  <motion.div
                    key={selectedSize.id}
                    initial={{scale: 0.92, rotate: -6}}
                    animate={{
                      scale:
                        selectedSize.id === 'individual'
                          ? 0.88
                          : selectedSize.id === 'familia'
                            ? 1.08
                            : 1,
                      rotate: 0,
                    }}
                    transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
                  >
                    <PizzaArt variant={item.visualVariant} className="h-48 w-48" />
                  </motion.div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-stone-600">
                  {item.description}
                </p>

                <div className="mt-3 text-xs text-stone-500">
                  <span className="font-semibold text-stone-700">Ingredientes: </span>
                  {item.ingredients.join(' · ')}
                </div>
              </div>

              {/* Right Customization Controls */}
              <div className="space-y-6 md:col-span-7">
                {item.isCustomizable && (
                  <>
                    {/* Size Selector */}
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-stone-900 uppercase">
                        1. Escolha o Tamanho
                      </h4>
                      <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                        {PIZZA_SIZES.map((size) => {
                          const isSelected = selectedSize.id === size.id;
                          return (
                            <button
                              key={size.id}
                              type="button"
                              onClick={() => setSelectedSize(size)}
                              className={`flex flex-col items-start rounded-xl border p-3 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16] ${
                                isSelected
                                  ? 'border-[#9E1C16] bg-red-50/60 ring-1 ring-[#9E1C16]'
                                  : 'border-stone-200 bg-white hover:border-stone-300'
                              }`}
                            >
                              <span className="text-xs font-semibold text-stone-900">
                                {size.label}
                              </span>
                              <span className="mt-0.5 text-[11px] text-stone-500 tabular-nums">
                                {size.diameter} · {size.slices} fatias
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Crust Selector */}
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-stone-900 uppercase">
                        2. Tipo de Massa e Borda
                      </h4>
                      <div className="mt-2.5 space-y-2">
                        {CRUST_OPTIONS.map((crust) => {
                          const isSelected = selectedCrust.id === crust.id;
                          return (
                            <button
                              key={crust.id}
                              type="button"
                              onClick={() => setSelectedCrust(crust)}
                              className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16] ${
                                isSelected
                                  ? 'border-[#9E1C16] bg-red-50/60 text-stone-900 font-medium'
                                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                              }`}
                            >
                              <span>{crust.label}</span>
                              <span className="font-mono text-xs text-stone-600 tabular-nums">
                                {crust.extraPrice === 0
                                  ? 'Incluída'
                                  : `+${formatCurrency(crust.extraPrice)}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Extra Toppings */}
                    <div>
                      <h4 className="text-xs font-semibold tracking-wider text-stone-900 uppercase">
                        3. Ingredientes Extras (Opcional)
                      </h4>
                      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {EXTRA_TOPPINGS.map((extra) => {
                          const isChecked = selectedExtras.some((e) => e.id === extra.id);
                          return (
                            <button
                              key={extra.id}
                              type="button"
                              onClick={() => toggleExtra(extra)}
                              className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16] ${
                                isChecked
                                  ? 'border-[#9E1C16] bg-red-50/60 text-stone-900 font-medium'
                                  : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                              }`}
                            >
                              <span className="flex items-center gap-2 pr-2">
                                <span
                                  className={`flex h-4 w-4 items-center justify-center rounded border shrink-0 ${
                                    isChecked
                                      ? 'border-[#9E1C16] bg-[#9E1C16] text-white'
                                      : 'border-stone-300 bg-white'
                                  }`}
                                >
                                  {isChecked && <Check className="h-3 w-3" />}
                                </span>
                                <span className="leading-tight">{extra.label}</span>
                              </span>
                              <span className="font-mono text-[11px] text-stone-600 tabular-nums shrink-0">
                                +{formatCurrency(extra.price)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </>
                )}

                {/* Kitchen Notes */}
                <div>
                  <label
                    htmlFor="kitchen-notes"
                    className="block text-xs font-semibold tracking-wider text-stone-900 uppercase"
                  >
                    Observações para a Cozinha
                  </label>
                  <input
                    id="kitchen-notes"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Ex.: Sem cebola, cortar em 8 fatias, bem assada..."
                    maxLength={120}
                    className="mt-2 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-[#9E1C16] focus:outline-none focus:ring-2 focus:ring-[#9E1C16]/15"
                  />
                </div>
              </div>
            </div>

            {/* Sticky Bottom Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 bg-[#FAF8F5] px-6 py-4">
              <div className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuir quantidade"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-700 hover:bg-stone-100 cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-8 text-center font-mono text-sm font-semibold tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Aumentar quantidade"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-700 hover:bg-stone-100 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirm}
                className="flex-1 sm:flex-none rounded-xl bg-[#9E1C16] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#821510] active:scale-[0.99] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16]"
              >
                Adicionar ao Pedido ·{' '}
                <span className="font-mono tabular-nums">
                  {formatCurrency(unitPrice * quantity)}
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
