import React from 'react';
import {PizzaVisualVariant} from '../types';

interface PizzaArtProps {
  variant: PizzaVisualVariant;
  className?: string;
}

export const PizzaArt: React.FC<PizzaArtProps> = ({variant, className = 'w-44 h-44'}) => {
  if (variant === 'focaccia') {
    return (
      <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
        <defs>
          <radialGradient id="focacciaCrust" cx="45%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#F5D396" />
            <stop offset="70%" stopColor="#DFA559" />
            <stop offset="100%" stopColor="#B8762E" />
          </radialGradient>
        </defs>
        <ellipse cx="112" cy="116" rx="82" ry="64" fill="rgba(28,25,23,0.12)" />
        <rect
          x="30"
          y="46"
          width="160"
          height="124"
          rx="26"
          fill="url(#focacciaCrust)"
          stroke="#9A5B1F"
          strokeWidth="2.5"
        />
        {/* Olive oil dimples */}
        {[
          [60, 76],
          [95, 70],
          [135, 74],
          [162, 92],
          [75, 112],
          [115, 108],
          [150, 126],
          [65, 140],
          [108, 142],
        ].map(([cx, cy], idx) => (
          <circle key={idx} cx={cx} cy={cy} r="7" fill="#C78637" opacity="0.55" />
        ))}
        {/* Rosemary needles & sea salt */}
        {[
          [66, 86, -24],
          [125, 84, 30],
          [92, 122, 12],
          [145, 115, -35],
        ].map(([x, y, rot], idx) => (
          <g key={idx} transform={`translate(${x} ${y}) rotate(${rot})`}>
            <path d="M-12 0 L12 0" stroke="#3F6212" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M-6 -4 L-2 0 M0 -5 L3 0 M6 -4 L8 0" stroke="#4D7C0F" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
        {[
          [82, 92],
          [116, 94],
          [140, 102],
          [78, 130],
          [128, 136],
        ].map(([x, y], idx) => (
          <rect key={idx} x={x} y={y} width="3.5" height="3.5" rx="0.6" fill="#FFFBEB" opacity="0.9" />
        ))}
      </svg>
    );
  }

  if (variant === 'tiramisu') {
    return (
      <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
        <ellipse cx="110" cy="122" rx="76" ry="52" fill="rgba(28,25,23,0.12)" />
        <rect x="44" y="54" width="132" height="112" rx="22" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="3" />
        <rect x="54" y="64" width="112" height="92" rx="16" fill="#F5E6C8" />
        {/* Cocoa powder texture */}
        <rect x="58" y="68" width="104" height="84" rx="12" fill="#5C3218" />
        {/* Mascarpone cream dollops */}
        {[
          [82, 92],
          [110, 92],
          [138, 92],
          [82, 128],
          [110, 128],
          [138, 128],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="12" fill="#FFFBEB" opacity="0.94" />
            <circle cx={cx} cy={cy} r="6" fill="#78350F" opacity="0.35" />
          </g>
        ))}
        {/* Mint sprig */}
        <path d="M138 68 C148 56, 160 60, 152 74 C146 78, 139 74, 138 68 Z" fill="#15803D" />
      </svg>
    );
  }

  if (variant === 'limonada') {
    return (
      <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
        <circle cx="110" cy="114" r="76" fill="rgba(28,25,23,0.08)" />
        {/* Top-down glass rim */}
        <circle cx="110" cy="110" r="68" fill="#FEF08A" stroke="#F5F5F4" strokeWidth="7" />
        <circle cx="110" cy="110" r="60" fill="#FDE047" opacity="0.85" />
        {/* Ice cubes */}
        <rect x="76" y="76" width="28" height="28" rx="6" transform="rotate(14 90 90)" fill="#FFFFFF" opacity="0.55" />
        <rect x="114" y="84" width="26" height="26" rx="6" transform="rotate(-18 127 97)" fill="#FFFFFF" opacity="0.5" />
        <rect x="88" y="114" width="30" height="28" rx="6" transform="rotate(8 103 128)" fill="#FFFFFF" opacity="0.5" />
        {/* Lemon slice */}
        <circle cx="126" cy="122" r="22" fill="#FACC15" stroke="#FEF9C3" strokeWidth="3" />
        <circle cx="126" cy="122" r="16" fill="#FEF08A" />
        {/* Mint leaf */}
        <path d="M84 114 C72 98, 92 86, 102 104 C98 112, 90 116, 84 114 Z" fill="#16A34A" />
      </svg>
    );
  }

  const isBianca = variant === 'tartufo-funghi' || variant === 'quattro-formaggi';

  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`crust-${variant}`} cx="45%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#F0C784" />
          <stop offset="78%" stopColor="#D49547" />
          <stop offset="100%" stopColor="#8C4A19" />
        </radialGradient>
        <radialGradient id={`sauce-${variant}`} cx="50%" cy="50%" r="55%">
          <stop offset="0%" stopColor={isBianca ? '#F7EFE0' : '#B91C1C'} />
          <stop offset="100%" stopColor={isBianca ? '#E8D9BE' : '#881313'} />
        </radialGradient>
      </defs>

      {/* Soft plate shadow */}
      <circle cx="112" cy="115" r="92" fill="rgba(28, 25, 23, 0.14)" />

      {/* Wood-fired crust */}
      <circle cx="110" cy="110" r="90" fill={`url(#crust-${variant})`} />

      {/* Leopard charring spots around crust */}
      {[
        [45, 58, 5],
        [72, 34, 6],
        [124, 28, 5],
        [168, 50, 6],
        [188, 95, 5],
        [182, 146, 6],
        [146, 184, 5],
        [92, 190, 6],
        [44, 166, 5],
        [28, 114, 6],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#451A03" opacity="0.6" />
      ))}

      {/* Sauce base */}
      <circle cx="110" cy="110" r="74" fill={`url(#sauce-${variant})`} />

      {/* Melted Fior di Latte islands */}
      {[
        [84, 78, 19],
        [132, 74, 18],
        [144, 116, 20],
        [114, 144, 19],
        [76, 126, 18],
        [108, 104, 21],
      ].map(([cx, cy, r], i) => (
        <circle
          key={i}
          cx={cx}
          cy={cy}
          r={r}
          fill={variant === 'quattro-formaggi' ? '#FEF3C7' : '#FFFDF7'}
          opacity="0.92"
        />
      ))}

      {/* Variant-specific toppings */}
      {variant === 'abobora-pesto' && (
        <g>
          {/* Roasted golden squash cubes */}
          {[
            [72, 76, 12],
            [116, 62, 18],
            [142, 92, -10],
            [132, 134, 25],
            [86, 140, -18],
            [68, 108, 8],
            [106, 98, -14],
          ].map(([x, y, rot], i) => (
            <rect
              key={i}
              x={x}
              y={y}
              width="14"
              height="14"
              rx="3"
              transform={`rotate(${rot} ${x + 7} ${y + 7})`}
              fill="#F59E0B"
              stroke="#B45309"
              strokeWidth="1"
            />
          ))}
          {/* Red onion rings */}
          {[
            [92, 86],
            [134, 114],
            [98, 128],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="13" fill="none" stroke="#6B21A8" strokeWidth="2.5" opacity="0.85" />
          ))}
          {/* Pesto dollops */}
          {[
            [122, 84],
            [80, 124],
            [118, 146],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="6.5" fill="#15803D" opacity="0.9" />
          ))}
          {/* Basil leaves */}
          <path d="M100 100 C92 84, 116 80, 114 98 Z" fill="#22C55E" />
          <path d="M126 122 C134 106, 150 118, 136 128 Z" fill="#16A34A" />
        </g>
      )}

      {variant === 'margherita' && (
        <g>
          {[
            [92, 84, -20],
            [136, 96, 35],
            [106, 136, -12],
            [76, 116, 48],
            [114, 108, 15],
          ].map(([x, y, rot], i) => (
            <path
              key={i}
              d="M0 0 C-9 -14, 9 -18, 10 0 C5 6, -3 6, 0 0 Z"
              transform={`translate(${x} ${y}) rotate(${rot})`}
              fill="#16A34A"
            />
          ))}
        </g>
      )}

      {variant === 'diavola' && (
        <g>
          {[
            [80, 78],
            [128, 72],
            [146, 110],
            [126, 146],
            [82, 140],
            [68, 106],
            [108, 108],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="12" fill="#991B1B" stroke="#7F1D1D" strokeWidth="1.5" />
              <circle cx={cx - 3} cy={cy - 3} r="2" fill="#FCA5A5" opacity="0.55" />
              <circle cx={cx + 4} cy={cy + 2} r="1.8" fill="#FCA5A5" opacity="0.55" />
            </g>
          ))}
          {/* Chili flakes */}
          {[
            [98, 92],
            [122, 124],
            [92, 126],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.2" fill="#DC2626" />
          ))}
        </g>
      )}

      {variant === 'prosciutto-rucula' && (
        <g>
          {[
            [82, 86, 20],
            [132, 88, -25],
            [120, 136, 10],
            [80, 128, -15],
          ].map(([x, y, rot], i) => (
            <path
              key={i}
              d="M-16 -4 C-6 -12, 8 -8, 16 2 C8 10, -8 8, -16 -4 Z"
              transform={`translate(${x} ${y}) rotate(${rot})`}
              fill="#E11D48"
              opacity="0.78"
            />
          ))}
          {/* Arugula leaves */}
          {[
            [104, 88, 12],
            [114, 118, -32],
            [96, 120, 44],
            [134, 112, 22],
          ].map(([x, y, rot], i) => (
            <path
              key={i}
              d="M0 0 L6 -14 L10 -6 L16 -12 L10 2 Z"
              transform={`translate(${x} ${y}) rotate(${rot})`}
              fill="#15803D"
            />
          ))}
        </g>
      )}

      {variant === 'tartufo-funghi' && (
        <g>
          {[
            [80, 82, 15],
            [134, 80, -25],
            [144, 120, 40],
            [106, 144, -10],
            [74, 122, 25],
            [110, 106, -35],
          ].map(([x, y, rot], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${rot})`}>
              <path d="M-10 2 C-10 -8, 10 -8, 10 2 Z" fill="#78716C" />
              <rect x="-3" y="2" width="6" height="7" rx="2" fill="#A8A29E" />
            </g>
          ))}
          {/* Black truffle flecks */}
          {[
            [96, 98],
            [122, 102],
            [102, 124],
            [126, 130],
            [88, 110],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.8" fill="#1C1917" />
          ))}
        </g>
      )}

      {variant === 'burrata-pomodoro' && (
        <g>
          {/* Cherry tomatoes */}
          {[
            [74, 82],
            [138, 78],
            [148, 126],
            [82, 142],
            [68, 118],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="7.5" fill="#DC2626" stroke="#991B1B" strokeWidth="1" />
          ))}
          {/* Center whole burrata */}
          <circle cx="110" cy="110" r="24" fill="#FFFFFF" stroke="#E7E5E4" strokeWidth="2" />
          <path d="M98 104 C106 98, 116 100, 122 106" stroke="#D6D3D1" strokeWidth="2" fill="none" />
          {/* Pesto drizzle */}
          <circle cx="110" cy="110" r="5" fill="#15803D" />
        </g>
      )}

      {variant === 'quattro-formaggi' && (
        <g>
          {/* Gorgonzola blue-green veins */}
          {[
            [84, 86],
            [132, 92],
            [114, 136],
            [82, 128],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="9" fill="#E7E5E4" />
              <circle cx={cx - 2} cy={cy + 1} r="2" fill="#475569" opacity="0.7" />
              <circle cx={cx + 3} cy={cy - 2} r="1.5" fill="#475569" opacity="0.7" />
            </g>
          ))}
          {/* Honey swirl */}
          <path
            d="M78 102 Q110 80 140 108 T96 138"
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.75"
          />
        </g>
      )}

      {variant === 'calabrese-cipolla' && (
        <g>
          {/* Sausage pieces */}
          {[
            [82, 78],
            [134, 84],
            [140, 128],
            [84, 136],
            [106, 108],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="8" fill="#B45309" />
          ))}
          {/* Red onion rings */}
          {[
            [108, 80],
            [74, 112],
            [126, 114],
            [104, 142],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="12" fill="none" stroke="#7E22CE" strokeWidth="2.2" />
          ))}
          {/* Black olives */}
          {[
            [92, 98],
            [140, 104],
            [116, 130],
            [76, 94],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5" fill="none" stroke="#1C1917" strokeWidth="3.2" />
          ))}
        </g>
      )}
    </svg>
  );
};
