import React, { useState } from 'react';
import { VisualAssetKey } from '../types/history';

const PHOTO_MAP: Partial<Record<VisualAssetKey, string>> = {
  hero_steppe: '/src/assets/images/hero_kazakh_steppe_gate_1795939021694.jpg',
  golden_man: '/src/assets/images/museum_golden_man_1795939021218.jpg',
  turkic_stones: '/src/assets/images/turkic_balbal_stones_1795939020685.jpg',
  turkistan_mausoleum: '/src/assets/images/khanate_turkistan_mausoleum_1795939020522.jpg',
  alash_archive: '/src/assets/images/alash_archival_era_1795939021644.jpg',
  modern_astana: '/src/assets/images/modern_astana_skyline_1795939022503.jpg',
  painting_khans: '/src/assets/images/painting_kazakh_khans_1795940340862.jpg',
  painting_syrym: '/src/assets/images/painting_syrym_batyr_1795940341009.jpg',
  painting_anyrakai: '/src/assets/images/painting_anyrakai_battle_1795940340845.jpg',
  painting_uprising: '/src/assets/images/painting_liberation_uprising_1795940342794.jpg',
};

interface MuseumVisualProps {
  assetKey: VisualAssetKey;
  alt: string;
  className?: string;
  objectPosition?: string;
}

export const MuseumVisual: React.FC<MuseumVisualProps> = ({
  assetKey,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'object-center',
}) => {
  const [imgError, setImgError] = useState(false);
  const photoUrl = PHOTO_MAP[assetKey];

  if (photoUrl && !imgError) {
    return (
      <img
        src={photoUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} ${objectPosition}`}
        loading="lazy"
      />
    );
  }

  return <ArchivalSvgPlate assetKey={assetKey} alt={alt} className={className} />;
};

const ArchivalSvgPlate: React.FC<{
  assetKey: VisualAssetKey;
  alt: string;
  className?: string;
}> = ({ assetKey, alt, className = '' }) => {
  const renderArt = () => {
    switch (assetKey) {
      case 'svg_saka_deer':
        return (
          <svg viewBox="0 0 400 280" className="w-full h-full" role="img" aria-label={alt}>
            <defs>
              <radialGradient id="sakaGold" cx="50%" cy="45%" r="55%">
                <stop offset="0%" stopColor="#E6C374" />
                <stop offset="65%" stopColor="#B8893A" />
                <stop offset="100%" stopColor="#5C4018" />
              </radialGradient>
            </defs>
            <rect width="400" height="280" fill="#0B111E" />
            <circle cx="200" cy="140" r="108" fill="none" stroke="#C9A45C" strokeOpacity="0.28" strokeDasharray="4 6" />
            <circle cx="200" cy="140" r="88" fill="#131C2E" stroke="#C9A45C" strokeWidth="1.5" />
            {/* Сақ аң стиліндегі бұғы сұлбасы */}
            <path
              d="M145 178 C155 152, 180 144, 215 148 C242 152, 260 135, 265 112 C255 116, 244 114, 238 104 C252 94, 264 78, 256 64 C244 74, 232 82, 224 72 C226 56, 214 48, 200 54 C204 68, 196 80, 184 82 C176 70, 166 66, 156 72 C168 84, 168 98, 156 112 C142 126, 134 150, 145 178 Z"
              fill="url(#sakaGold)"
              stroke="#F3DBA0"
              strokeWidth="1.5"
            />
            <path d="M162 178 L152 204 M218 176 L232 204" stroke="#E6C374" strokeWidth="3" strokeLinecap="round" />
            <text x="200" y="254" textAnchor="middle" fill="#C9A45C" fontSize="11" letterSpacing="3">
              САҚ АҢ СТИЛІ · АРХЕОЛОГИЯЛЫҚ ПЛАСТИНА
            </text>
          </svg>
        );
      case 'svg_orkhon_runes':
        return (
          <svg viewBox="0 0 400 280" className="w-full h-full" role="img" aria-label={alt}>
            <rect width="400" height="280" fill="#0D1422" />
            <path d="M140 255 L154 44 C156 32, 244 32, 246 44 L260 255 Z" fill="#1B2436" stroke="#C9A45C" strokeWidth="1.5" />
            <line x1="176" y1="68" x2="176" y2="230" stroke="#C9A45C" strokeOpacity="0.4" />
            <line x1="200" y1="62" x2="200" y2="230" stroke="#C9A45C" strokeOpacity="0.4" />
            <line x1="224" y1="68" x2="224" y2="230" stroke="#C9A45C" strokeOpacity="0.4" />
            {/* Көне түркі руникалық таңбаларының көркем бейнесі */}
            <g stroke="#E2BE74" strokeWidth="2" fill="none">
              <path d="M168 85 L184 95 L168 105 M176 118 L176 138 M169 124 L183 132" />
              <path d="M176 150 L168 164 L184 164 Z M176 178 L176 202 M168 190 L184 190" />
              <path d="M192 84 L208 84 L200 100 Z M194 116 L206 136 M206 116 L194 136" />
              <path d="M200 152 L200 176 M192 160 L208 168 M194 190 L200 206 L206 190" />
              <path d="M216 88 L232 88 M224 88 L224 108 M218 122 L230 132 L218 142" />
              <path d="M224 156 L224 182 M217 166 L231 166 M216 196 L232 206" />
            </g>
            <text x="200" y="268" textAnchor="middle" fill="#C9A45C" fontSize="10" letterSpacing="2.5">
              КӨНЕ ТҮРКІ БІТІК ЖАЗУЫ · VI–VIII ҒҒ.
            </text>
          </svg>
        );
      case 'svg_otyrar_coin':
        return (
          <svg viewBox="0 0 400 280" className="w-full h-full" role="img" aria-label={alt}>
            <rect width="400" height="280" fill="#0B111C" />
            <circle cx="150" cy="140" r="76" fill="#182235" stroke="#C9A45C" strokeWidth="2" />
            <circle cx="150" cy="140" r="64" fill="none" stroke="#C9A45C" strokeDasharray="3 4" />
            <polygon points="150,94 190,140 150,186 110,140" fill="none" stroke="#E2BE74" strokeWidth="1.5" />
            <circle cx="255" cy="140" r="76" fill="#151E30" stroke="#C9A45C" strokeWidth="2" />
            <circle cx="255" cy="140" r="62" fill="none" stroke="#E2BE74" strokeOpacity="0.6" />
            <path d="M232 132 Q255 112 278 132 Q255 154 232 132 Z" fill="none" stroke="#E2BE74" strokeWidth="1.5" />
            <circle cx="255" cy="158" r="8" fill="none" stroke="#C9A45C" />
            <text x="200" y="252" textAnchor="middle" fill="#C9A45C" fontSize="11" letterSpacing="2.5">
              ОТЫРАР КҮМІС ДИРХЕМІ · XIII Ғ.
            </text>
          </svg>
        );
      case 'svg_khanate_tamga':
        return (
          <svg viewBox="0 0 400 280" className="w-full h-full" role="img" aria-label={alt}>
            <rect width="400" height="280" fill="#0C1322" />
            <rect x="60" y="34" width="280" height="212" rx="4" fill="#121A2B" stroke="#C9A45C" strokeOpacity="0.45" />
            <rect x="70" y="44" width="260" height="192" fill="none" stroke="#C9A45C" strokeOpacity="0.2" />
            <circle cx="200" cy="130" r="56" fill="none" stroke="#E2BE74" strokeWidth="2" />
            {/* Төре таңбасы және шаңырақ оюы */}
            <path d="M170 130 L230 130 M200 92 L200 168 M182 106 L218 154 M218 106 L182 154" stroke="#E2BE74" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="200" cy="130" r="18" fill="#121A2B" stroke="#C9A45C" strokeWidth="2" />
            <text x="200" y="220" textAnchor="middle" fill="#E8DFCE" fontSize="12" letterSpacing="3">
              ҚАЗАҚ ХАНДЫҒЫНЫҢ МӨРІ · XV–XVIII ҒҒ.
            </text>
          </svg>
        );
      case 'svg_taraz_pattern':
      case 'svg_otyrar_city':
        return (
          <svg viewBox="0 0 400 280" className="w-full h-full" role="img" aria-label={alt}>
            <rect width="400" height="280" fill="#0C1424" />
            {/* Ортағасырлық сәулеттік кесене мен бекініс сызбасы */}
            <path d="M65 220 L65 135 L110 135 L110 105 L200 58 L290 105 L290 135 L335 135 L335 220 Z" fill="#162136" stroke="#C9A45C" strokeWidth="1.8" />
            <path d="M158 220 L158 148 C158 118, 242 118, 242 148 L242 220" fill="#0D1524" stroke="#E2BE74" strokeWidth="2" />
            <path d="M100 220 L100 165 L128 165 L128 220 M272 220 L272 165 L300 165 L300 220" fill="none" stroke="#C9A45C" strokeOpacity="0.6" />
            <circle cx="200" cy="96" r="14" fill="none" stroke="#E2BE74" />
            <text x="200" y="254" textAnchor="middle" fill="#C9A45C" fontSize="11" letterSpacing="2.5">
              {assetKey === 'svg_otyrar_city' ? 'КӨНЕ ОТЫРАР ҚАЛАСЫНЫҢ СӘУЛЕТІ' : 'ТАРАЗ · АЙША БИБІ ӨРНЕГІ'}
            </text>
          </svg>
        );
      case 'svg_alash_press':
      case 'svg_almaty_verny':
        return (
          <svg viewBox="0 0 400 280" className="w-full h-full" role="img" aria-label={alt}>
            <rect width="400" height="280" fill="#141821" />
            <rect x="44" y="28" width="312" height="224" fill="#EAE0CC" rx="2" />
            <rect x="56" y="40" width="288" height="200" fill="none" stroke="#473A26" strokeWidth="1.2" />
            <line x1="68" y1="78" x2="332" y2="78" stroke="#2D2416" strokeWidth="2.5" />
            <text x="200" y="66" textAnchor="middle" fill="#1C170F" fontSize="19" fontWeight="bold" letterSpacing="3">
              {assetKey === 'svg_alash_press' ? 'ҚАЗАҚ · 1913' : 'АЛМАТЫ МҰРАҒАТЫ'}
            </text>
            <line x1="68" y1="98" x2="188" y2="98" stroke="#6B5A40" strokeWidth="4" />
            <line x1="68" y1="112" x2="188" y2="112" stroke="#6B5A40" strokeWidth="2" />
            <line x1="68" y1="124" x2="176" y2="124" stroke="#6B5A40" strokeWidth="2" />
            <line x1="68" y1="136" x2="182" y2="136" stroke="#6B5A40" strokeWidth="2" />
            <line x1="212" y1="98" x2="332" y2="98" stroke="#6B5A40" strokeWidth="4" />
            <line x1="212" y1="112" x2="332" y2="112" stroke="#6B5A40" strokeWidth="2" />
            <line x1="212" y1="124" x2="320" y2="124" stroke="#6B5A40" strokeWidth="2" />
            <rect x="68" y="156" width="264" height="66" fill="#DFD2B7" stroke="#8C744E" strokeDasharray="3 2" />
            <text x="200" y="194" textAnchor="middle" fill="#3B2E1B" fontSize="11" letterSpacing="1.5">
              «ОЯН, ҚАЗАҚ!» · ҰЛТТЫҚ БАСПАСӨЗ МҰРАСЫ
            </text>
          </svg>
        );
      case 'svg_tenge_emblem':
        return (
          <svg viewBox="0 0 400 280" className="w-full h-full" role="img" aria-label={alt}>
            <rect width="400" height="280" fill="#091322" />
            <circle cx="200" cy="135" r="82" fill="#102038" stroke="#C9A45C" strokeWidth="2" />
            <circle cx="200" cy="135" r="68" fill="none" stroke="#E2BE74" strokeDasharray="4 4" />
            <path d="M164 98 L236 98 M164 114 L236 114 M200 114 L200 176" stroke="#E2BE74" strokeWidth="7" strokeLinecap="round" />
            <text x="200" y="252" textAnchor="middle" fill="#C9A45C" fontSize="11" letterSpacing="2.5">
              ҰЛТТЫҚ ТЕҢГЕ · 1993 Ж. 15 ҚАРАША
            </text>
          </svg>
        );
      case 'svg_hero_portrait':
      default:
        return (
          <svg viewBox="0 0 400 280" className="w-full h-full" role="img" aria-label={alt}>
            <rect width="400" height="280" fill="#0B111F" />
            <circle cx="200" cy="132" r="78" fill="#141E32" stroke="#C9A45C" strokeWidth="1.5" />
            <path d="M160 198 C164 166, 236 166, 240 198" fill="#C9A45C" fillOpacity="0.25" stroke="#E2BE74" strokeWidth="1.5" />
            <circle cx="200" cy="116" r="26" fill="#1C2840" stroke="#E2BE74" strokeWidth="1.5" />
            <path d="M174 106 L200 84 L226 106" fill="none" stroke="#E2BE74" strokeWidth="2" />
            <text x="200" y="252" textAnchor="middle" fill="#C9A45C" fontSize="11" letterSpacing="2.5">
              ДАЛА ҚАҺАРМАНДАРЫНЫҢ МҰРАҒАТЫ
            </text>
          </svg>
        );
    }
  };

  return (
    <div className={`relative overflow-hidden bg-[#0B111E] ${className}`}>
      {renderArt()}
    </div>
  );
};
