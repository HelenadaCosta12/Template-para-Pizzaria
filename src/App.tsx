/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useMemo, useState} from 'react';
import {CheckCircle2, ShoppingBag} from 'lucide-react';
import {AnimatePresence, MotionConfig, motion} from 'motion/react';
import {CartDrawer} from './components/CartDrawer';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {MenuSection} from './components/MenuSection';
import {Navbar} from './components/Navbar';
import {PizzaCustomizerModal} from './components/PizzaCustomizerModal';
import {StoryAndChefsSection} from './components/StoryAndChefsSection';
import {CRUST_OPTIONS, MENU_ITEMS, PIZZA_SIZES} from './data/menuData';
import {CartItem, CrustOption, ExtraTopping, MenuItem, PizzaSizeOption} from './types';

const CART_STORAGE_KEY = 'forno_bella_cart_v1';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage errors
    }
  }, [cartItems]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const showAddedToast = (itemName: string) => {
    setToastMessage(`${itemName} adicionado ao pedido`);
    window.setTimeout(() => {
      setToastMessage((curr) =>
        curr === `${itemName} adicionado ao pedido` ? null : curr
      );
    }, 2600);
  };

  const addConfiguredItemToCart = (payload: {
    item: MenuItem;
    size: PizzaSizeOption | null;
    crust: CrustOption | null;
    extras: ExtraTopping[];
    notes: string;
    quantity: number;
    unitPrice: number;
  }) => {
    const extrasSignature = payload.extras
      .map((e) => e.id)
      .sort()
      .join(',');
    const cartItemId = [
      payload.item.id,
      payload.size?.id ?? 'std',
      payload.crust?.id ?? 'std',
      extrasSignature,
      payload.notes.toLowerCase(),
    ].join('|');

    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.cartItemId === cartItemId);
      if (existing) {
        return prev.map((ci) =>
          ci.cartItemId === cartItemId
            ? {...ci, quantity: ci.quantity + payload.quantity}
            : ci
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          menuItem: payload.item,
          size: payload.size,
          crust: payload.crust,
          extras: payload.extras,
          notes: payload.notes,
          quantity: payload.quantity,
          unitPrice: payload.unitPrice,
        },
      ];
    });

    showAddedToast(payload.item.name);
  };

  const handleQuickAdd = (item: MenuItem) => {
    addConfiguredItemToCart({
      item,
      size: item.isCustomizable ? PIZZA_SIZES[1] : null,
      crust: item.isCustomizable ? CRUST_OPTIONS[0] : null,
      extras: [],
      notes: '',
      quantity: 1,
      unitPrice: item.basePrice,
    });
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? {...item, quantity: item.quantity + delta}
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOpenDailyOffer = () => {
    const dailyOffer = MENU_ITEMS.find((item) => item.isDailyOffer) ?? MENU_ITEMS[0];
    setCustomizingItem(dailyOffer);
  };

  const handleScrollToMenu = () => {
    const el = document.getElementById('cardapio');
    if (el) {
      el.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF8F5] text-stone-900">
        <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

        <main>
          <HeroSection
            onOpenDailyOffer={handleOpenDailyOffer}
            onOrderNow={handleScrollToMenu}
          />

          <MenuSection
            onSelectCustomize={(item) => setCustomizingItem(item)}
            onQuickAdd={handleQuickAdd}
          />

          <StoryAndChefsSection onOpenDailyOffer={handleOpenDailyOffer} />
        </main>

        <Footer onOpenCart={() => setIsCartOpen(true)} />

        <PizzaCustomizerModal
          item={customizingItem}
          onClose={() => setCustomizingItem(null)}
          onAddToCart={addConfiguredItemToCart}
        />

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        {/* Subtle Non-Blocking Added-to-Cart Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: 12}}
              transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
              className="fixed bottom-4 right-4 z-40 flex items-center gap-3 rounded-xl bg-stone-900 px-4 py-3 text-xs font-medium text-white shadow-xl"
              role="status"
              aria-live="polite"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  setIsCartOpen(true);
                }}
                className="ml-1 inline-flex items-center gap-1 rounded-md bg-[#9E1C16] px-2.5 py-1 font-semibold text-white hover:bg-[#821510] transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-3 w-3" aria-hidden="true" />
                <span>Ver Cesto</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
