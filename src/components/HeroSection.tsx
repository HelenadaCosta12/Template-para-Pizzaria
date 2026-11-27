import React, {useRef, useState} from 'react';
import {ArrowDown, Flame, Sparkles} from 'lucide-react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {PizzaArt} from './PizzaArt';

interface HeroSectionProps {
  onOpenDailyOffer: () => void;
  onOrderNow: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenDailyOffer,
  onOrderNow,
}) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const pizzaY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 48]);
  const pizzaScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.06]);
  const garnishY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -36]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 28]);

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="hero-crimson-texture relative overflow-hidden pt-10 pb-24 sm:pt-14 sm:pb-28 text-white"
    >
      {/* Floating left cherry tomato garnish inspired by reference */}
      <motion.div
        style={{y: garnishY}}
        animate={prefersReducedMotion ? undefined : {y: [0, -8, 0], rotate: [0, 4, 0]}}
        transition={{duration: 5.5, repeat: Infinity, ease: 'easeInOut'}}
        className="pointer-events-none absolute left-[-18px] top-[52%] z-10 hidden sm:block"
        aria-hidden="true"
      >
        <svg width="78" height="86" viewBox="0 0 80 88" className="drop-shadow-[0_14px_18px_rgba(0,0,0,0.45)]">
          <circle cx="34" cy="54" r="24" fill="#DC2626" />
          <circle cx="27" cy="46" r="7" fill="#FCA5A5" opacity="0.35" />
          <path d="M34 34 L24 18 L34 26 L46 14 L40 29 L56 26 L38 35 Z" fill="#15803D" />
          <path d="M36 28 C46 10, 64 2, 74 4 C64 16, 48 24, 36 28 Z" fill="#16A34A" />
        </svg>
      </motion.div>

      {/* Floating right chili garnish inspired by reference */}
      <motion.div
        style={{y: garnishY}}
        animate={prefersReducedMotion ? undefined : {y: [0, 10, 0], rotate: [0, -5, 0]}}
        transition={{duration: 6, repeat: Infinity, ease: 'easeInOut'}}
        className="pointer-events-none absolute right-[-14px] top-[34%] z-10 hidden sm:block"
        aria-hidden="true"
      >
        <svg width="76" height="76" viewBox="0 0 80 80" className="drop-shadow-[0_14px_18px_rgba(0,0,0,0.45)]">
          <path
            d="M66 26 C52 22, 34 30, 34 46 C34 58, 46 68, 60 62 C70 58, 76 34, 66 26 Z"
            fill="#B91C1C"
          />
          <ellipse cx="47" cy="40" rx="6" ry="10" transform="rotate(24 47 40)" fill="#F87171" opacity="0.35" />
          <path d="M62 24 C68 18, 74 18, 78 22" stroke="#15803D" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </motion.div>

      <div className="relative mx-auto flex max-w-6xl flex-col items-center px-4 text-center sm:px-6">
        {/* Fictional template kicker */}
        <motion.p
          initial={{opacity: 0, y: 10}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.45, ease: [0.16, 1, 0.3, 1]}}
          className="mb-3 text-xs font-medium tracking-[0.22em] text-amber-200/90 uppercase"
        >
          Forno a Lenha · Fermentação 48h · Lisboa
        </motion.p>

        {/* Gold calligraphic "Original" with thin horizontal rule */}
        <motion.div
          style={{y: titleY}}
          initial={{opacity: 0, scale: 0.96}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.6, delay: 0.05, ease: [0.16, 1, 0.3, 1]}}
          className="relative flex w-full max-w-md items-center justify-center"
        >
          <span className="h-[1px] flex-1 bg-amber-300/60" aria-hidden="true" />
          <span
            className="px-4 font-serif text-3xl italic tracking-wide text-amber-300 sm:text-4xl"
            style={{textShadow: '0 4px 16px rgba(0,0,0,0.3)'}}
          >
            Original
          </span>
          <span className="h-[1px] flex-1 bg-amber-300/60" aria-hidden="true" />
        </motion.div>

        {/* Giant bold condensed white display headline */}
        <motion.h1
          style={{y: titleY}}
          initial={{opacity: 0, y: 18}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
          className="distressed-headline mt-1 font-display text-[4.5rem] leading-[0.88] font-bold tracking-[0.04em] text-white uppercase sm:text-[7.25rem] md:text-[8.75rem]"
        >
          ITALIANA
        </motion.h1>

        {/* Centerpiece Pizza Dome animated from the user's reference image */}
        <div className="relative mt-4 flex w-full max-w-[740px] justify-center sm:mt-2">
          <motion.div
            style={{y: pizzaY, scale: pizzaScale}}
            initial={{opacity: 0, y: 40, scale: 0.95}}
            animate={{opacity: 1, y: 0, scale: 1}}
            transition={{duration: 0.85, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
            className="relative w-full max-w-[660px]"
          >
            {/* Semi-circular arched pizza frame */}
            <div className="relative mx-auto aspect-[16/9.6] w-full overflow-hidden rounded-t-[999px] shadow-[0_-10px_50px_rgba(30,4,2,0.45)] ring-1 ring-white/10">
              {!imgError ? (
                <img
                  src="/assets/aistudio/image_78c6316b.png"
                  alt="Pizza italiana artesanal com abóbora assada, cebola roxa, pesto e folhas de manjericão"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.46]"
                  style={{
                    objectPosition: '49% 73%',
                    transform: 'scale(1.42)',
                  }}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#7D140F] pt-8">
                  <PizzaArt variant="abobora-pesto" className="h-[115%] w-[115%]" />
                </div>
              )}

              {/* Smooth top vignette blending upper arc into crimson hero */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#901711]/90 via-[#901711]/35 to-transparent"
              />
            </div>

            {/* Interactive Golden Scalloped "OFERTA DO DIA" Seal */}
            <motion.button
              type="button"
              onClick={onOpenDailyOffer}
              initial={{opacity: 0, scale: 0.8, rotate: -10}}
              animate={
                prefersReducedMotion
                  ? {opacity: 1, scale: 1, rotate: 0}
                  : {
                      opacity: 1,
                      scale: 1,
                      rotate: [0, 3, -2, 0],
                      y: [0, -5, 0],
                    }
              }
              transition={{
                opacity: {duration: 0.5, delay: 0.35},
                scale: {duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1]},
                rotate: {duration: 7, repeat: Infinity, ease: 'easeInOut'},
                y: {duration: 4.5, repeat: Infinity, ease: 'easeInOut'},
              }}
              whileHover={{scale: 1.08}}
              whileTap={{scale: 0.96}}
              className="group absolute right-2 top-[22%] z-20 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-amber-400 text-stone-950 shadow-[0_12px_28px_rgba(0,0,0,0.35)] ring-4 ring-amber-300/40 transition-shadow hover:bg-amber-300 sm:right-4 sm:top-[20%] sm:h-28 sm:w-28 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white cursor-pointer"
              aria-label="Ver Oferta do Dia com 20 por cento de desconto"
            >
              <span className="border border-dashed border-stone-900/35 absolute inset-1.5 rounded-full pointer-events-none" />
              <Sparkles className="h-3.5 w-3.5 text-[#8A1510] mb-0.5" aria-hidden="true" />
              <span className="font-display text-sm font-bold leading-none tracking-wide uppercase sm:text-base">
                OFERTA
              </span>
              <span className="font-display text-sm font-bold leading-tight tracking-wide uppercase sm:text-base">
                DO DIA
              </span>
              <span className="mt-0.5 font-mono text-[11px] font-bold text-[#8A1510] tabular-nums">
                -20%
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Bottom concave alabaster wave transitioning seamlessly to the menu */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 leading-none">
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="h-16 w-full sm:h-24"
          aria-hidden="true"
        >
          <path
            d="M0,0 Q720,128 1440,0 L1440,120 L0,120 Z"
            fill="#FAF8F5"
          />
        </svg>
      </div>

      {/* Subtle herb/peppercorn accents resting on the white wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-4 z-10 mx-auto hidden max-w-4xl justify-between px-12 sm:flex"
      >
        <div className="flex items-center gap-6 opacity-80">
          <span className="h-2 w-2 rounded-full bg-stone-800" />
          <svg width="26" height="26" viewBox="0 0 28 28">
            <path d="M14 26 C6 20, 4 10, 14 4 C24 10, 22 20, 14 26 Z" fill="#16A34A" />
          </svg>
        </div>
        <div className="flex items-center gap-6 opacity-80">
          <svg width="24" height="24" viewBox="0 0 28 28">
            <path d="M14 26 C6 20, 4 10, 14 4 C24 10, 22 20, 14 26 Z" fill="#15803D" />
          </svg>
          <span className="h-2 w-2 rounded-full bg-stone-800" />
        </div>
      </div>

      {/* Iconic Centered Circular "PEDIR PIZZA" CTA straddling the curved wave */}
      <div className="absolute bottom-2 left-1/2 z-20 -translate-x-1/2 sm:bottom-3">
        <motion.button
          type="button"
          onClick={onOrderNow}
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1]}}
          whileHover={{y: -4, scale: 1.03}}
          whileTap={{scale: 0.96}}
          className="group relative flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white text-stone-900 shadow-[0_14px_30px_rgba(28,25,23,0.18)] ring-1 ring-stone-200 sm:h-28 sm:w-28 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#9E1C16] cursor-pointer"
        >
          {/* Golden outer crescent halo underneath */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 -z-10 rounded-full bg-gradient-to-b from-transparent via-amber-400/90 to-amber-500 transition-transform duration-300 group-hover:scale-105"
          />
          {/* Small crimson arrow disc at top */}
          <span className="absolute -top-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#9E1C16] text-white shadow-md transition-transform duration-200 group-hover:translate-y-0.5">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span className="mt-1 font-display text-sm font-bold leading-tight tracking-wider uppercase sm:text-base">
            PEDIR
          </span>
          <span className="font-display text-sm font-bold leading-tight tracking-wider uppercase text-[#9E1C16] sm:text-base">
            PIZZA
          </span>
        </motion.button>
      </div>

      {/* Subtle quick feature row inside crimson band edge on desktop? No, keep hero clean and focused! */}
      <div className="sr-only">
        <Flame />
      </div>
    </section>
  );
};
