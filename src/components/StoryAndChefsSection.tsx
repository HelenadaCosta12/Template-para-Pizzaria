import React, {useState} from 'react';
import {ArrowRight, Award, Clock, Flame} from 'lucide-react';
import {motion} from 'motion/react';
import {CHEFS} from '../data/menuData';
import {PizzaArt} from './PizzaArt';

interface StoryAndChefsSectionProps {
  onOpenDailyOffer: () => void;
}

export const StoryAndChefsSection: React.FC<StoryAndChefsSectionProps> = ({
  onOpenDailyOffer,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      {/* Section: Craftsmanship & Featured Daily Offer */}
      <section
        id="sobre"
        className="border-y border-stone-200 bg-[#F3EFEA] py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Media Column */}
            <motion.div
              initial={{opacity: 0, x: -20}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true, margin: '-80px'}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="lg:col-span-6"
            >
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl bg-[#8A1510] shadow-lg">
                {!imgError ? (
                  <img
                    src="/assets/aistudio/image_78c6316b.png"
                    alt="Pizza Zucca e Pesto Genovese assada em forno a lenha"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-10">
                    <PizzaArt variant="abobora-pesto" className="h-64 w-64" />
                  </div>
                )}

                {/* Measured dark scrim at bottom for WCAG AA contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="font-mono text-xs font-medium tracking-wider text-amber-300 uppercase">
                    Destaque Sazonal · Cupão FORNO20
                  </p>
                  <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-wide uppercase">
                        Zucca & Pesto Genovese
                      </h3>
                      <p className="mt-0.5 text-sm text-white/80">
                        Abóbora assada na brasa, cebola roxa e manjericão fresco.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onOpenDailyOffer}
                      className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-4 py-2 text-xs font-bold text-stone-950 transition-colors hover:bg-amber-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Pedir com -20%</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Story & Precision Craftsmanship Metrics */}
            <motion.div
              initial={{opacity: 0, x: 20}}
              whileInView={{opacity: 1, x: 0}}
              viewport={{once: true, margin: '-80px'}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col justify-center lg:col-span-6"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[#9E1C16] uppercase">
                A Nossa Arte
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl text-balance">
                Tradição napolitana com ingredientes frescos do dia
              </h2>
              <p className="mt-4 text-base leading-relaxed text-stone-600">
                Cada bola de massa descansa 48 horas em maturação lenta antes de ser aberta à mão. Assamos exclusivamente em forno de pedra aquecido a lenha de carvalho para alcançar uma borda alveolar leve e aromática.
              </p>

              {/* 3 Quantitative Craftsmanship Claims (adjacent to proof) */}
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-stone-300/70 pt-6">
                <div>
                  <div className="flex items-center gap-1.5 text-[#9E1C16]">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-2xl font-bold text-stone-900 tabular-nums sm:text-3xl">
                      48h
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-stone-600">
                    Fermentação lenta a frio
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-[#9E1C16]">
                    <Flame className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-2xl font-bold text-stone-900 tabular-nums sm:text-3xl">
                      450°C
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-stone-600">
                    Cocção em pedra por 90s
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-[#9E1C16]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    <span className="font-mono text-2xl font-bold text-stone-900 tabular-nums sm:text-3xl">
                      100%
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-stone-600">
                    Farinha italiana Tipo 00
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section: Master Pizzaiolos (Fictional Template Team) */}
      <section id="chefs" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#9E1C16] uppercase">
              Equipa do Forno
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Mestres Pizzaiolos
            </h2>
          </div>
          <p className="max-w-md text-sm text-stone-600">
            Perfis fictícios de demonstração para a sua equipa de cozinha ou franchising.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CHEFS.map((chef, idx) => (
            <motion.article
              key={chef.id}
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#9E1C16] font-display text-xl font-bold tracking-wider text-white shrink-0">
                    {chef.initials}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-stone-900">{chef.name}</h3>
                    <p className="text-xs font-medium text-[#9E1C16]">{chef.role}</p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-stone-600">{chef.bio}</p>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-stone-100 pt-4 text-xs text-stone-500">
                <span>{chef.specialty}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{chef.experienceYears} anos de experiência</span>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </>
  );
};
