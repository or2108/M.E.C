'use client';

import { usePathname } from 'next/navigation';

/**
 * Low-tier stage: no WebGL at all. These 2.5D posters keep the product on
 * screen with pure SVG + CSS so phones on save-data still get the brand.
 */

function GlassDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.96" />
        <stop offset="0.22" stopColor="#F7FCFC" stopOpacity="0.9" />
        <stop offset="0.52" stopColor="#FFFFFF" stopOpacity="0.98" />
        <stop offset="0.78" stopColor="#E9EEEF" stopOpacity="0.85" />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.96" />
      </linearGradient>
      <linearGradient id={`${id}-silver`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#C9D3D5" />
        <stop offset="0.18" stopColor="#FFFFFF" />
        <stop offset="0.42" stopColor="#E9EEEF" />
        <stop offset="0.68" stopColor="#FFFFFF" />
        <stop offset="1" stopColor="#BFCACC" />
      </linearGradient>
      <linearGradient id={`${id}-serum`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F0F9FA" />
        <stop offset="1" stopColor="#D9F0F2" />
      </linearGradient>
      <radialGradient id={`${id}-halo`} cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#F0F9FA" stopOpacity="0.95" />
        <stop offset="0.55" stopColor="#F0F9FA" stopOpacity="0.4" />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="9" />
      </filter>
    </defs>
  );
}

function BottlePoster() {
  return (
    <svg viewBox="0 0 260 560" className="stage-poster__svg" aria-hidden="true">
      <GlassDefs id="fb" />
      <ellipse cx="130" cy="524" rx="82" ry="16" fill="#E9EEEF" opacity="0.55" filter="url(#fb-soft)" />
      <ellipse cx="130" cy="300" rx="150" ry="210" fill="url(#fb-halo)" />
      {/* cap */}
      <rect x="96" y="52" width="68" height="70" rx="14" fill="url(#fb-silver)" />
      <rect x="96" y="52" width="68" height="70" rx="14" fill="none" stroke="#FFFFFF" strokeOpacity="0.7" />
      <rect x="99" y="118" width="62" height="12" rx="6" fill="#17A2A8" opacity="0.9" />
      {/* glass */}
      <path
        d="M84 158c0-14 12-22 26-24h40c14 2 26 10 26 24v270c0 20-14 34-34 34h-24c-20 0-34-14-34-34V158Z"
        fill="url(#fb-glass)"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      {/* serum */}
      <path
        d="M96 300h68v118c0 12-8 20-20 20h-28c-12 0-20-8-20-20V300Z"
        fill="url(#fb-serum)"
        opacity="0.95"
      />
      {/* pipette */}
      <rect x="124" y="120" width="12" height="214" rx="6" fill="#FFFFFF" opacity="0.7" />
      <rect x="126" y="132" width="8" height="150" rx="4" fill="#D9F0F2" />
      {/* label */}
      <rect x="92" y="318" width="76" height="120" rx="2" fill="#FFFFFF" stroke="#17A2A8" strokeOpacity="0.55" />
      <g fill="#17A2A8" transform="translate(130 350) scale(0.22) translate(-100 -68)">
        <path d="M0 0C-16-16-27-42-22-62C-18-79-8-91 0-100C8-91 18-79 22-62C27-42 16-16 0 0Z" transform="translate(100 98) scale(.8)" />
        <path d="M0 0C-16-16-27-42-22-62C-18-79-8-91 0-100C8-91 18-79 22-62C27-42 16-16 0 0Z" transform="translate(100 98) rotate(-40) scale(.6)" />
        <path d="M0 0C-16-16-27-42-22-62C-18-79-8-91 0-100C8-91 18-79 22-62C27-42 16-16 0 0Z" transform="translate(100 98) rotate(40) scale(.6)" />
      </g>
      <text x="130" y="404" textAnchor="middle" fill="#1C1917" fontFamily="Georgia, serif" fontStyle="italic" fontSize="15">
        Shirley
      </text>
      <text x="130" y="422" textAnchor="middle" fill="#17A2A8" fontSize="7" letterSpacing="2">
        COSMETIC · 30 ML
      </text>
      <rect x="112" y="432" width="36" height="1" fill="#17A2A8" opacity="0.5" />
      {/* highlight */}
      <rect x="98" y="180" width="8" height="250" rx="4" fill="#FFFFFF" opacity="0.75" />
    </svg>
  );
}

function JarPoster() {
  return (
    <svg viewBox="0 0 320 420" className="stage-poster__svg" aria-hidden="true">
      <GlassDefs id="fj" />
      <ellipse cx="160" cy="380" rx="110" ry="18" fill="#E9EEEF" opacity="0.5" filter="url(#fj-soft)" />
      <ellipse cx="160" cy="210" rx="160" ry="170" fill="url(#fj-halo)" />
      {/* lid */}
      <rect x="54" y="74" width="212" height="58" rx="20" fill="url(#fj-silver)" />
      <rect x="54" y="120" width="212" height="12" rx="6" fill="#FFFFFF" opacity="0.8" />
      <rect x="54" y="74" width="212" height="58" rx="20" fill="none" stroke="#FFFFFF" strokeOpacity="0.6" />
      {/* body */}
      <path
        d="M68 146c0-8 6-14 14-14h156c8 0 14 6 14 14v170c0 26-20 46-46 46H114c-26 0-46-20-46-46V146Z"
        fill="url(#fj-glass)"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <path d="M84 214h152v96c0 18-14 32-32 32h-88c-18 0-32-14-32-32v-96Z" fill="url(#fj-serum)" opacity="0.9" />
      <rect x="88" y="236" width="144" height="84" rx="2" fill="#FFFFFF" stroke="#17A2A8" strokeOpacity="0.45" />
      <text x="160" y="274" textAnchor="middle" fill="#1C1917" fontFamily="Georgia, serif" fontStyle="italic" fontSize="17">
        Shirley
      </text>
      <text x="160" y="292" textAnchor="middle" fill="#17A2A8" fontSize="7" letterSpacing="2">
        REPAIR BALM · 50 ML
      </text>
      <rect x="88" y="146" width="10" height="170" rx="5" fill="#FFFFFF" opacity="0.7" />
    </svg>
  );
}

function LotusPoster() {
  return (
    <svg viewBox="0 0 420 320" className="stage-poster__svg stage-poster__svg--lotus" aria-hidden="true">
      <defs>
        <linearGradient id="fl-petal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4EC3C8" />
          <stop offset="1" stopColor="#17A2A8" />
        </linearGradient>
        <radialGradient id="fl-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#F0F9FA" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="210" cy="150" rx="200" ry="150" fill="url(#fl-halo)" />
      <g transform="translate(210 236) scale(1.55)">
        {[-66, 66, -45, 45, -23, 23, 0].map((angle, i) => (
          <path
            key={angle}
            d="M0 0C-16-16-27-42-22-62C-18-79-8-91 0-100C8-91 18-79 22-62C27-42 16-16 0 0Z"
            transform={`rotate(${angle}) scale(${0.55 + i * 0.045})`}
            fill="url(#fl-petal)"
          />
        ))}
        {[-52, 52, -27, 27, 0].map((angle, i) => (
          <path
            key={`i-${angle}`}
            d="M0 0C-16-16-27-42-22-62C-18-79-8-91 0-100C8-91 18-79 22-62C27-42 16-16 0 0Z"
            transform={`rotate(${angle}) scale(${0.4 + i * 0.05})`}
            fill="#D9F0F2"
            stroke="#17A2A8"
            strokeWidth="1.4"
          />
        ))}
      </g>
      <path d="M58 268C104 300 316 300 362 268C316 288 104 288 58 268Z" fill="#4EC3C8" opacity="0.45" />
      <path d="M40 280C98 316 322 316 380 280C322 304 98 304 40 280Z" fill="#4EC3C8" opacity="0.25" />
    </svg>
  );
}

function AmpoulesPoster() {
  const vials = [
    { x: 54, y: 120, fillY: 220, fillH: 130, color: '#17A2A8' },
    { x: 130, y: 86, fillY: 165, fillH: 185, color: '#4EC3C8' },
    { x: 206, y: 132, fillY: 245, fillH: 105, color: '#2CB5BA' },
  ];
  return (
    <svg viewBox="0 0 320 420" className="stage-poster__svg" aria-hidden="true">
      <GlassDefs id="fa" />
      <ellipse cx="160" cy="378" rx="115" ry="18" fill="#E9EEEF" opacity="0.5" filter="url(#fa-soft)" />
      <ellipse cx="160" cy="215" rx="150" ry="165" fill="url(#fa-halo)" />
      {vials.map((v, i) => (
        <g key={i}>
          <rect x={v.x + 12} y={v.y} width="36" height="22" rx="4" fill="url(#fa-silver)" />
          <path
            d={`M${v.x + 12} ${v.y + 22} L${v.x} ${v.y + 52} V344 C${v.x} 356 ${v.x + 10} 364 ${v.x + 22} 364 H${v.x + 38} C${v.x + 50} 364 ${v.x + 60} 356 ${v.x + 60} 344 V${v.y + 52} L${v.x + 48} ${v.y + 22} Z`}
            fill="url(#fa-glass)"
            stroke="#FFFFFF"
            strokeWidth="1.8"
          />
          <rect x={v.x + 6} y={v.fillY} width="48" height={v.fillH} rx="12" fill={v.color} opacity="0.82" />
          <rect x={v.x + 10} y={v.y + 60} width="6" height="210" rx="3" fill="#FFFFFF" opacity="0.65" />
        </g>
      ))}
    </svg>
  );
}

const ROUTE_KIND: Array<{ match: (p: string) => boolean; kind: 'bottle' | 'jar' | 'ampoules' | 'lotus'; word: string }> = [
  { match: (p) => p.startsWith('/shop') || p.startsWith('/product'), kind: 'jar', word: 'BALM' },
  { match: (p) => p.startsWith('/treatments'), kind: 'ampoules', word: 'RITUAL' },
  { match: (p) => p.startsWith('/about') || p.startsWith('/contact'), kind: 'lotus', word: 'LOTUS' },
  { match: (p) => p === '/', kind: 'bottle', word: 'SERUM' },
];

export function StageFallback() {
  const pathname = usePathname();
  const kind = ROUTE_KIND.find((r) => r.match(pathname))?.kind ?? 'bottle';

  return (
    <div className={`stage-poster stage-poster--${kind}`} aria-hidden="true">
      {kind === 'bottle' && <BottlePoster />}
      {kind === 'jar' && <JarPoster />}
      {kind === 'ampoules' && <AmpoulesPoster />}
      {kind === 'lotus' && <LotusPoster />}
    </div>
  );
}

/**
 * Compact-tier formula diagram: six separated layers with Hebrew labels,
 * drawn as a clean technical plate instead of running the exploded 3D scene.
 */
export function FormulaDiagramFallback() {
  const layers = [
    { y: 24, h: 46, label: 'מכסה מברשות כסף', code: 'CAP' },
    { y: 78, h: 18, label: 'טבעת טיטניום', code: 'COLLAR' },
    { y: 104, h: 96, label: 'פיפטת זכוכית', code: 'PIPETTE' },
    { y: 208, h: 150, label: 'בקבוק זכוכית מט', code: 'GLASS' },
    { y: 366, h: 54, label: 'סרום היאלורוני', code: 'SERUM' },
    { y: 428, h: 46, label: 'תווית דפוס', code: 'LABEL' },
  ];

  return (
    <svg viewBox="0 0 320 500" className="formula-diagram" aria-hidden="true">
      <defs>
        <linearGradient id="fd-line" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#17A2A8" stopOpacity="0" />
          <stop offset="0.5" stopColor="#17A2A8" stopOpacity="0.7" />
          <stop offset="1" stopColor="#17A2A8" stopOpacity="0" />
        </linearGradient>
      </defs>
      {layers.map((layer, i) => (
        <g key={layer.code}>
          <rect
            x="88"
            y={layer.y}
            width="144"
            height={layer.h}
            rx={i === 3 ? 16 : i === 0 ? 10 : 4}
            fill="rgba(255,255,255,0.55)"
            stroke="#17A2A8"
            strokeOpacity="0.35"
          />
          <line x1="20" y1={layer.y + layer.h / 2} x2="88" y2={layer.y + layer.h / 2} stroke="url(#fd-line)" strokeWidth="1" />
          <text
            x="14"
            y={layer.y + layer.h / 2 + 3}
            textAnchor="end"
            fill="#525860"
            fontSize="9"
            fontFamily="Heebo, sans-serif"
            direction="rtl"
          >
            {layer.label}
          </text>
          <text
            x="240"
            y={layer.y + layer.h / 2 + 3}
            fill="#17A2A8"
            fontSize="7"
            letterSpacing="1.6"
            fontFamily="Heebo, sans-serif"
          >
            {String(i + 1).padStart(2, '0')} · {layer.code}
          </text>
        </g>
      ))}
    </svg>
  );
}
