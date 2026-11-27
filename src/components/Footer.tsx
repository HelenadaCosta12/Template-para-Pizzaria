import React from 'react';
import {Clock, MapPin, Phone} from 'lucide-react';

interface FooterProps {
  onOpenCart: () => void;
}

export const Footer: React.FC<FooterProps> = ({onOpenCart}) => {
  return (
    <footer id="contato" className="border-t border-stone-200 bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-display text-2xl font-bold tracking-tight text-white">
              Forno Bella
            </span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone-400">
              Pizzaria artesanal italiana de fermentação natural e forno a lenha. Template demonstrativo com marca e contactos fictícios.
            </p>
            <button
              type="button"
              onClick={onOpenCart}
              className="mt-5 rounded-lg bg-[#9E1C16] px-4 py-2 text-xs font-semibold text-white hover:bg-[#821510] transition-colors cursor-pointer"
            >
              Abrir Pedido Online
            </button>
          </div>

          <div className="space-y-3 text-sm md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Localização & Horário (Fictício)
            </h3>
            <p className="flex items-start gap-2.5 text-stone-400">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>Rua das Oliveiras, 240 · 1200-000 Lisboa</span>
            </p>
            <p className="flex items-center gap-2.5 text-stone-400">
              <Phone className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span className="font-mono tabular-nums">+351 210 000 000</span>
            </p>
            <p className="flex items-center gap-2.5 text-stone-400">
              <Clock className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>Terça a Domingo · 12:00 – 23:30</span>
            </p>
          </div>

          <div className="space-y-2.5 text-sm md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-white uppercase">
              Navegação
            </h3>
            <ul className="space-y-2 text-stone-400">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Início
                </a>
              </li>
              <li>
                <a href="#cardapio" className="hover:text-white transition-colors">
                  Cardápio Interativo
                </a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">
                  A Nossa Arte
                </a>
              </li>
              <li>
                <a href="#chefs" className="hover:text-white transition-colors">
                  Mestres Pizzaiolos
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Forno Bella · Template Fictício de Pizzaria</p>
          <p>Cupão demonstrativo: <span className="font-mono text-stone-400">FORNO20</span></p>
        </div>
      </div>
    </footer>
  );
};
