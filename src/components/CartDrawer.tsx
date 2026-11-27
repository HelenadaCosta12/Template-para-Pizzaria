import React, {useEffect, useMemo, useState} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Bike,
  CheckCircle2,
  ChefHat,
  CreditCard,
  Flame,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {PROMO_CODES} from '../data/menuData';
import {
  CartItem,
  DeliveryMode,
  OrderConfirmation,
  PaymentMethod,
} from '../types';
import {formatCurrency} from '../utils/formatters';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmation';

const TRACKER_STEPS = [
  {label: 'Pedido Confirmado', detail: 'Recebido na cozinha', icon: CheckCircle2},
  {label: 'Massa Aberta à Mão', detail: 'Preparação dos ingredientes', icon: ChefHat},
  {label: 'Forno a Lenha 450°C', detail: 'Cocção em pedra refratária', icon: Flame},
  {label: 'Pronto / A Caminho', detail: 'Embalagem térmica selada', icon: Bike},
];

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('delivery');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Checkout fields
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mbway_card');
  const [formError, setFormError] = useState<string | null>(null);

  // Order confirmation state
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);
  const [trackerIndex, setTrackerIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Simulate live order progression in confirmation step
  useEffect(() => {
    if (step !== 'confirmation' || !confirmation) return;
    if (trackerIndex >= TRACKER_STEPS.length - 1) return;
    const timer = window.setTimeout(() => {
      setTrackerIndex((prev) => Math.min(TRACKER_STEPS.length - 1, prev + 1));
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [step, confirmation, trackerIndex]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const discountRate = appliedPromo ? PROMO_CODES[appliedPromo] ?? 0 : 0;
  const discount = Number((subtotal * discountRate).toFixed(2));
  const afterDiscount = Math.max(0, subtotal - discount);
  const deliveryFee =
    deliveryMode === 'pickup' || afterDiscount === 0 || afterDiscount >= 30000 ? 0 : 2900;
  const total = Number((afterDiscount + deliveryFee).toFixed(2));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (PROMO_CODES[code]) {
      setAppliedPromo(code);
      setPromoError(null);
      setPromoInput('');
    } else {
      setPromoError('Cupão inválido. Experimente FORNO20.');
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setFormError('Indique o seu nome completo para o pedido.');
      return;
    }
    if (phone.trim().length < 9) {
      setFormError('Indique um número de telemóvel válido.');
      return;
    }
    if (deliveryMode === 'delivery' && address.trim().length < 6) {
      setFormError('Indique a morada completa para entrega.');
      return;
    }

    setFormError(null);
    const orderNumber = `FB-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      orderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address:
        deliveryMode === 'delivery'
          ? address.trim()
          : 'Levantamento na Loja · Rua das Oliveiras, 240',
      deliveryMode,
      paymentMethod,
      items: [...items],
      subtotal,
      discount,
      deliveryFee,
      total,
      createdAt: new Date().toLocaleTimeString('pt-PT', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    setTrackerIndex(0);
    setStep('confirmation');
    onClearCart();
  };

  const handleResetToMenu = () => {
    setConfirmation(null);
    setStep('cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Pedido Online"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.2}}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/55 backdrop-blur-xs"
          />

          <motion.aside
            initial={{x: '100%'}}
            animate={{x: 0}}
            exit={{x: '100%'}}
            transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-4">
              <div className="flex items-center gap-2.5">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    aria-label="Voltar ao carrinho"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-stone-600 hover:bg-stone-100 cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <h2 className="font-display text-xl font-bold tracking-wide text-stone-900 uppercase">
                  {step === 'cart' && 'O Seu Pedido'}
                  {step === 'checkout' && 'Finalizar Pedido'}
                  {step === 'confirmation' && 'Pedido Confirmado'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar carrinho"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-stone-500 hover:bg-stone-100 hover:text-stone-900 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Step 1: Cart */}
            {step === 'cart' && (
              <>
                <div className="flex-1 overflow-y-auto px-5 py-4">
                  {/* Delivery vs Pickup Switch */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-[#F3EFEA] p-1">
                    <button
                      type="button"
                      onClick={() => setDeliveryMode('delivery')}
                      className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                        deliveryMode === 'delivery'
                          ? 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Bike className="h-3.5 w-3.5 text-[#9E1C16]" aria-hidden="true" />
                      <span>Entrega</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryMode('pickup')}
                      className={`flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition-all cursor-pointer ${
                        deliveryMode === 'pickup'
                          ? 'bg-white text-stone-900 shadow-xs'
                          : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Store className="h-3.5 w-3.5 text-[#9E1C16]" aria-hidden="true" />
                      <span>Levantar (15 min)</span>
                    </button>
                  </div>

                  {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3EFEA] text-stone-500">
                        <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <p className="mt-4 font-display text-lg font-semibold text-stone-900">
                        O seu cesto está vazio
                      </p>
                      <p className="mt-1 max-w-xs text-sm text-stone-500">
                        Explore as nossas pizzas artesanais de fermentação lenta e adicione a sua favorita.
                      </p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="mt-6 rounded-xl bg-[#9E1C16] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#821510] transition-colors cursor-pointer"
                      >
                        Ver Cardápio
                      </button>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4">
                      {items.map((item) => (
                        <div
                          key={item.cartItemId}
                          className="rounded-xl border border-stone-200 p-3.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="text-sm font-semibold text-stone-900">
                                {item.menuItem.name}
                              </h3>
                              {item.size && item.crust && (
                                <p className="mt-0.5 text-xs text-stone-500">
                                  {item.size.label} ({item.size.diameter}) · {item.crust.label}
                                </p>
                              )}
                              {item.extras.length > 0 && (
                                <p className="mt-0.5 text-xs text-stone-500">
                                  Extras: {item.extras.map((e) => e.label).join(', ')}
                                </p>
                              )}
                              {item.notes && (
                                <p className="mt-1 text-xs italic text-stone-500">
                                  Nota: {item.notes}
                                </p>
                              )}
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.cartItemId)}
                              aria-label={`Remover ${item.menuItem.name}`}
                              className="text-stone-400 hover:text-[#9E1C16] transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="flex items-center gap-1.5 rounded-lg border border-stone-200 p-0.5">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                                aria-label="Diminuir quantidade"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 cursor-pointer"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-6 text-center font-mono text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                                aria-label="Aumentar quantidade"
                                className="inline-flex h-7 w-7 items-center justify-center rounded-md text-stone-600 hover:bg-stone-100 cursor-pointer"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="font-mono text-sm font-semibold text-stone-900 tabular-nums">
                              {formatCurrency(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      ))}

                      {/* Promo Code Form */}
                      <form onSubmit={handleApplyPromo} className="pt-2">
                        <label
                          htmlFor="promo-code"
                          className="block text-xs font-medium text-stone-600"
                        >
                          Cupão promocional (experimente <span className="font-mono font-semibold">FORNO20</span>)
                        </label>
                        <div className="mt-1.5 flex gap-2">
                          <div className="relative flex-1">
                            <Tag
                              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
                              aria-hidden="true"
                            />
                            <input
                              id="promo-code"
                              type="text"
                              value={promoInput}
                              onChange={(e) => setPromoInput(e.target.value)}
                              placeholder="Código do cupão"
                              className="w-full rounded-lg border border-stone-200 py-2 pl-9 pr-3 text-xs uppercase text-stone-900 placeholder:normal-case placeholder:text-stone-400 focus:border-[#9E1C16] focus:outline-none"
                            />
                          </div>
                          <button
                            type="submit"
                            className="rounded-lg border border-stone-200 bg-[#F3EFEA] px-3.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-200 transition-colors cursor-pointer"
                          >
                            Aplicar
                          </button>
                        </div>
                        {promoError && (
                          <p className="mt-1.5 flex items-center gap-1 text-xs text-[#9E1C16]">
                            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{promoError}</span>
                          </p>
                        )}
                        {appliedPromo && (
                          <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-emerald-700">
                            <span>Cupão {appliedPromo} ativo (-{discountRate * 100}%)</span>
                            <button
                              type="button"
                              onClick={() => setAppliedPromo(null)}
                              className="underline hover:text-emerald-900 cursor-pointer"
                            >
                              Remover
                            </button>
                          </div>
                        )}
                      </form>
                    </div>
                  )}
                </div>

                {items.length > 0 && (
                  <div className="border-t border-stone-200 bg-[#FAF8F5] px-5 py-4">
                    <div className="space-y-1.5 text-sm">
                      <div className="flex justify-between text-stone-600">
                        <span>Subtotal</span>
                        <span className="font-mono tabular-nums">{formatCurrency(subtotal)}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-emerald-700">
                          <span>Desconto ({appliedPromo})</span>
                          <span className="font-mono tabular-nums">-{formatCurrency(discount)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-stone-600">
                        <span>
                          {deliveryMode === 'pickup'
                            ? 'Levantamento em loja'
                            : 'Taxa de entrega (grátis ≥ 30 000 Kz)'}
                        </span>
                        <span className="font-mono tabular-nums">
                          {deliveryFee === 0 ? 'Grátis' : formatCurrency(deliveryFee)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-bold text-stone-900">
                        <span>Total</span>
                        <span className="font-mono tabular-nums">{formatCurrency(total)}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep('checkout')}
                      className="mt-4 w-full rounded-xl bg-[#9E1C16] py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#821510] active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16]"
                    >
                      Continuar para Finalização
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Step 2: Checkout Form */}
            {step === 'checkout' && (
              <form onSubmit={handleSubmitOrder} className="flex flex-1 flex-col justify-between overflow-y-auto">
                <div className="space-y-4 px-5 py-5">
                  <p className="text-xs text-stone-500">
                    Este é um fluxo de pedido simulado para demonstração do template. Nenhum pagamento real será processado.
                  </p>

                  {formError && (
                    <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-[#9E1C16]">
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold text-stone-700 uppercase tracking-wider"
                    >
                      Nome Completo
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex.: Mariana Almeida"
                      className="mt-1.5 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#9E1C16] focus:outline-none focus:ring-2 focus:ring-[#9E1C16]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold text-stone-700 uppercase tracking-wider"
                    >
                      Telemóvel
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ex.: 912 345 678"
                      className="mt-1.5 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#9E1C16] focus:outline-none focus:ring-2 focus:ring-[#9E1C16]/15"
                    />
                  </div>

                  {deliveryMode === 'delivery' && (
                    <div>
                      <label
                        htmlFor="checkout-address"
                        className="block text-xs font-semibold text-stone-700 uppercase tracking-wider"
                      >
                        Morada de Entrega
                      </label>
                      <input
                        id="checkout-address"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Rua, número, andar e código postal"
                        className="mt-1.5 w-full rounded-xl border border-stone-200 px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#9E1C16] focus:outline-none focus:ring-2 focus:ring-[#9E1C16]/15"
                      />
                    </div>
                  )}

                  <div>
                    <span className="block text-xs font-semibold text-stone-700 uppercase tracking-wider">
                      Pagamento na {deliveryMode === 'delivery' ? 'Entrega' : 'Loja'}
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('mbway_card')}
                        className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          paymentMethod === 'mbway_card'
                            ? 'border-[#9E1C16] bg-red-50/70 text-[#9E1C16]'
                            : 'border-stone-200 text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        <CreditCard className="h-4 w-4" aria-hidden="true" />
                        <span>MB WAY / Cartão</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('cash')}
                        className={`flex items-center justify-center gap-2 rounded-xl border py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                          paymentMethod === 'cash'
                            ? 'border-[#9E1C16] bg-red-50/70 text-[#9E1C16]'
                            : 'border-stone-200 text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        <span>Numerário</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border-t border-stone-200 bg-[#FAF8F5] px-5 py-4">
                  <div className="mb-3 flex items-center justify-between text-sm font-bold text-stone-900">
                    <span>Total a pagar</span>
                    <span className="font-mono text-base tabular-nums">
                      {formatCurrency(total)}
                    </span>
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#9E1C16] py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#821510] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E1C16]"
                  >
                    Confirmar Pedido Online
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: Confirmation & Live Tracker */}
            {step === 'confirmation' && confirmation && (
              <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-5">
                <div className="space-y-6">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-emerald-800 uppercase tabular-nums">
                        Pedido #{confirmation.orderNumber}
                      </span>
                      <span className="font-mono text-xs text-emerald-700 tabular-nums">
                        {confirmation.createdAt}
                      </span>
                    </div>
                    <p className="mt-1 text-base font-semibold text-stone-900">
                      Obrigado, {confirmation.customerName}!
                    </p>
                    <p className="mt-0.5 text-xs text-stone-600">
                      {confirmation.address}
                    </p>
                  </div>

                  {/* Stepped Kitchen Progress Tracker */}
                  <div>
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-semibold tracking-wider text-stone-900 uppercase">
                        Estado em Tempo Real
                      </h3>
                      {trackerIndex < TRACKER_STEPS.length - 1 && (
                        <button
                          type="button"
                          onClick={() => setTrackerIndex((prev) => prev + 1)}
                          className="text-[11px] font-medium text-[#9E1C16] underline hover:text-[#7A120D] cursor-pointer"
                        >
                          Avançar etapa
                        </button>
                      )}
                    </div>

                    <ol className="mt-3 space-y-3">
                      {TRACKER_STEPS.map((trackStep, index) => {
                        const Icon = trackStep.icon;
                        const isDone = index <= trackerIndex;
                        const isCurrent = index === trackerIndex;
                        return (
                          <li
                            key={trackStep.label}
                            className={`flex items-center gap-3 rounded-xl border p-3 transition-colors ${
                              isCurrent
                                ? 'border-[#9E1C16]/40 bg-red-50/40'
                                : isDone
                                  ? 'border-stone-200 bg-white'
                                  : 'border-stone-100 bg-stone-50/60 opacity-55'
                            }`}
                          >
                            <span
                              className={`flex h-8 w-8 items-center justify-center rounded-full shrink-0 ${
                                isDone
                                  ? 'bg-[#9E1C16] text-white'
                                  : 'bg-stone-200 text-stone-500'
                              }`}
                            >
                              <Icon className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <div>
                              <p className="text-xs font-semibold text-stone-900">
                                {trackStep.label}
                              </p>
                              <p className="text-[11px] text-stone-500">{trackStep.detail}</p>
                            </div>
                          </li>
                        );
                      })}
                    </ol>
                  </div>

                  {/* Order Receipt Summary */}
                  <div className="border-t border-stone-200 pt-4">
                    <h3 className="text-xs font-semibold tracking-wider text-stone-900 uppercase">
                      Resumo do Recibo
                    </h3>
                    <ul className="mt-2.5 space-y-1.5 text-xs text-stone-600">
                      {confirmation.items.map((item) => (
                        <li key={item.cartItemId} className="flex justify-between gap-2">
                          <span>
                            {item.quantity}x {item.menuItem.name}
                          </span>
                          <span className="font-mono tabular-nums">
                            {formatCurrency(item.unitPrice * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3 flex justify-between border-t border-stone-200 pt-2 text-sm font-bold text-stone-900">
                      <span>Total Pago ({confirmation.paymentMethod === 'mbway_card' ? 'MB WAY / Cartão' : 'Numerário'})</span>
                      <span className="font-mono tabular-nums">
                        {formatCurrency(confirmation.total)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetToMenu}
                  className="mt-6 w-full rounded-xl bg-stone-900 py-3 text-sm font-semibold text-white hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  Fazer Novo Pedido
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
