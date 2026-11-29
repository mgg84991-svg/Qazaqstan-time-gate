import React, { useState } from 'react';
import { Eye, MapPin, MoveHorizontal, X, ZoomIn, ZoomOut } from 'lucide-react';
import {
  MAP_LOCATIONS,
  MUSEUM_EXHIBITS,
  THEN_VS_NOW_ITEMS,
} from '../data/interactiveModules';
import { PANORAMIC_LOCATIONS } from '../data/historicalEras';
import { MuseumExhibit } from '../types/history';
import { MuseumVisual } from './MuseumVisual';
import { soundEngine } from '../utils/sound';

export const MuseumAndMapSection: React.FC = () => {
  const [exhibitFilter, setExhibitFilter] = useState<string>('all');
  const [selectedExhibit, setSelectedExhibit] = useState<MuseumExhibit | null>(null);
  const [selectedLocationId, setSelectedLocationId] = useState<string>(MAP_LOCATIONS[4].id);
  const [activeTvnId, setActiveTvnId] = useState<string>(THEN_VS_NOW_ITEMS[0].id);
  const [sliderPos, setSliderPos] = useState<number>(50);
  const [activePanoIndex, setActivePanoIndex] = useState<number>(0);
  const [panoZoom, setPanoZoom] = useState<number>(1);
  const [panoPanX, setPanoPanX] = useState<number>(50);

  const categories = ['all', 'Археология', 'Тарихи жазба ескерткіш', 'Нумизматика', 'Сәулет және жәдігер', 'Тарихи қолжазбалар', 'Мемлекеттік рәміздер'];

  const filteredExhibits =
    exhibitFilter === 'all'
      ? MUSEUM_EXHIBITS
      : MUSEUM_EXHIBITS.filter((e) => e.category === exhibitFilter);

  const activeLocation =
    MAP_LOCATIONS.find((m) => m.id === selectedLocationId) ?? MAP_LOCATIONS[0];
  const activeTvn =
    THEN_VS_NOW_ITEMS.find((t) => t.id === activeTvnId) ?? THEN_VS_NOW_ITEMS[0];
  const activePano = PANORAMIC_LOCATIONS[activePanoIndex];

  return (
    <div>
      {/* 2. ЦИФРЛЫҚ МҰРАЖАЙ */}
      <section
        id="museum"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20"
      >
        <div className="mb-8">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
            03. ЦИФРЛЫҚ МҰРАЖАЙ · ЖӘДІГЕРЛЕР КАТАЛОГЫ
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-3">
            Қазақстан тарихының асыл жәдігерлері
          </h2>
          <p className="text-sm sm:text-base text-[#4A4E5A] dark:text-[#C7BFA9] max-w-3xl">
            Археологиялық олжалар, ежелгі теңгелер, тас бітіктер мен тарихи қолжазбалардың музейлік тізілімі. Әр жәдігерде мерзімі, табылған орны және ресми дереккөзі көрсетілген.
          </p>
        </div>

        {/* Сүзгі түймелері */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => {
            const active = exhibitFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundEngine.playChime(500, 0.1);
                  setExhibitFilter(cat);
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18]'
                    : 'bg-[#EFE8D9] dark:bg-[#131C2E] text-[#171923] dark:text-[#E8DFCE] hover:bg-[#C9A45C]/20'
                }`}
              >
                {cat === 'all' ? 'Барлық жәдігерлер' : cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredExhibits.map((item) => (
            <article
              key={item.id}
              className="rounded-xl overflow-hidden bg-white dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 bg-[#0B111E]">
                  <MuseumVisual
                    assetKey={item.visual}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                  <span className="absolute bottom-2.5 left-3 font-mono-num text-[11px] text-[#E2BE74]">
                    {item.accessionNo} · {item.date}
                  </span>
                </div>
                <div className="p-4">
                  <div className="text-[11px] text-[#8B6424] dark:text-[#C9A45C] mb-1">
                    {item.category}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4A4E5A] dark:text-[#C7BFA9] line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="px-4 pb-4 pt-2 border-t border-[#8B6424]/10 dark:border-[#C9A45C]/15 flex items-center justify-between gap-2">
                <span className="text-[11px] text-[#6B6F7B] dark:text-[#A89F8A] truncate">
                  {item.location}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playChime(640, 0.12);
                    setSelectedExhibit(item);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#8B6424] dark:text-[#E2BE74] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Толығырақ
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ЖӘДІГЕРДІ ТЕКСЕРУ МОДАЛЫ */}
      {selectedExhibit && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedExhibit.title}
        >
          <div className="max-w-3xl w-full bg-white dark:bg-[#0E1525] border border-[#C9A45C]/35 rounded-2xl overflow-hidden shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 h-64 md:h-auto bg-[#0B111E]">
                <MuseumVisual
                  assetKey={selectedExhibit.visual}
                  alt={selectedExhibit.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-7 p-6 relative">
                <button
                  type="button"
                  onClick={() => setSelectedExhibit(null)}
                  aria-label="Жабу"
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <p className="font-mono-num text-xs text-[#8B6424] dark:text-[#C9A45C] mb-1">
                  {selectedExhibit.accessionNo} · {selectedExhibit.category}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-3 pr-8">
                  {selectedExhibit.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#2D313D] dark:text-[#D5CEBC] mb-5">
                  {selectedExhibit.description}
                </p>

                <dl className="divide-y divide-[#8B6424]/15 dark:divide-[#C9A45C]/20 text-xs">
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#6B6F7B] dark:text-[#A89F8A]">Мерзімі</dt>
                    <dd className="font-mono-num font-medium text-right">{selectedExhibit.date}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#6B6F7B] dark:text-[#A89F8A]">Табылған / орналасқан жері</dt>
                    <dd className="font-medium text-right">{selectedExhibit.location}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#6B6F7B] dark:text-[#A89F8A]">Материалы мен техникасы</dt>
                    <dd className="font-medium text-right">{selectedExhibit.material}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#6B6F7B] dark:text-[#A89F8A]">Ғылыми мәртебесі</dt>
                    <dd className="font-medium text-right">{selectedExhibit.evidenceStatus}</dd>
                  </div>
                  <div className="py-2 flex justify-between gap-4">
                    <dt className="text-[#6B6F7B] dark:text-[#A89F8A]">Дереккөз</dt>
                    <dd className="font-medium text-right">{selectedExhibit.source}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. ИНТЕРАКТИВТІ ГЕОГРАФИЯЛЫҚ ТАРИХ КАРТАСЫ */}
      <section
        id="map"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20"
      >
        <div className="mb-8">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
            04. ИНТЕРАКТИВТІ ГЕОГРАФИЯЛЫҚ ТАРИХ
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-3">
            Қазақстанның тарихи картасы және ежелгі қалалар
          </h2>
          <p className="text-sm sm:text-base text-[#4A4E5A] dark:text-[#C7BFA9] max-w-3xl">
            Картадағы нүктелерді басып, ежелгі шаһарлар, археологиялық жаңалықтар және тарихи өңірлер туралы мәліметтерді зерттеңіз.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-2xl p-4 sm:p-6 bg-[#0B1221] border border-[#C9A45C]/30 relative overflow-hidden">
            <svg
              viewBox="0 0 100 92"
              className="w-full h-auto max-h-[460px]"
              role="img"
              aria-label="Қазақстанның тарихи картасы"
            >
              {/* Координаталық тор */}
              <g stroke="#C9A45C" strokeOpacity="0.1" strokeWidth="0.2">
                <line x1="0" y1="23" x2="100" y2="23" />
                <line x1="0" y1="46" x2="100" y2="46" />
                <line x1="0" y1="69" x2="100" y2="69" />
                <line x1="25" y1="0" x2="25" y2="92" />
                <line x1="50" y1="0" x2="50" y2="92" />
                <line x1="75" y1="0" x2="75" y2="92" />
              </g>

              {/* Қазақстан аумағының көркем географиялық сұлбасы */}
              <path
                d="M12 42 L20 35 L32 24 L45 14 L58 10 L71 14 L82 22 L91 34 L89 48 L84 62 L79 74 L67 80 L55 82 L47 76 L42 66 L31 66 L24 72 L16 64 L11 54 Z"
                fill="#141F36"
                stroke="#C9A45C"
                strokeOpacity="0.55"
                strokeWidth="0.55"
              />

              {/* Ұлы Жібек жолы бағытының үзік сызығы */}
              <path
                d="M16 55 Q34 62 50 71 T60 78 T78 72"
                fill="none"
                stroke="#E2BE74"
                strokeOpacity="0.45"
                strokeWidth="0.55"
                strokeDasharray="1.4 1.2"
              />

              {/* Аймақ нүктелері */}
              {MAP_LOCATIONS.map((loc) => {
                const isSelected = loc.id === activeLocation.id;
                return (
                  <g
                    key={loc.id}
                    onClick={() => {
                      soundEngine.playChime(620, 0.12);
                      setSelectedLocationId(loc.id);
                    }}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        cx={loc.x}
                        cy={loc.y}
                        r="3.8"
                        fill="#C9A45C"
                        fillOpacity="0.25"
                      />
                    )}
                    <circle
                      cx={loc.x}
                      cy={loc.y}
                      r={isSelected ? '2.1' : '1.45'}
                      fill={isSelected ? '#E2BE74' : '#C9A45C'}
                      stroke="#080D18"
                      strokeWidth="0.45"
                    />
                    <text
                      x={loc.x}
                      y={loc.y - 3.1}
                      textAnchor="middle"
                      fill={isSelected ? '#FFFFFF' : '#D5CEBC'}
                      fontSize={isSelected ? '2.9' : '2.35'}
                      fontWeight={isSelected ? 'bold' : 'normal'}
                    >
                      {loc.name.split(' (')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#C7BFA9]">
              <span>Сары үзік сызық: Ұлы Жібек жолының негізгі керуен бағыты</span>
              <span>Барлығы {MAP_LOCATIONS.length} тарихи нүкте</span>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl overflow-hidden bg-white dark:bg-[#101829] border border-[#8B6424]/25 dark:border-[#C9A45C]/30 flex flex-col justify-between">
            <div>
              <div className="h-52 relative">
                <MuseumVisual
                  assetKey={activeLocation.visual}
                  alt={activeLocation.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <div className="flex items-center gap-1.5 text-xs text-[#E2BE74]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{activeLocation.region} · {activeLocation.period}</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold">{activeLocation.name}</h3>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-sm leading-relaxed text-[#2D313D] dark:text-[#D5CEBC]">
                  {activeLocation.summary}
                </p>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B6424] dark:text-[#C9A45C] mb-1.5">
                    Негізгі тарихи оқиғалар
                  </h4>
                  <ul className="space-y-1 text-xs text-[#4A4E5A] dark:text-[#C7BFA9]">
                    {activeLocation.events.map((ev) => (
                      <li key={ev}>— {ev}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B6424] dark:text-[#C9A45C] mb-1">
                    Ескерткіштер мен жаңалықтар
                  </h4>
                  <p className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9]">
                    {activeLocation.discoveries}
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 py-3 border-t border-[#8B6424]/15 dark:border-[#C9A45C]/15 text-[11px] text-[#6B6F7B] dark:text-[#A89F8A]">
              Дереккөз: {activeLocation.source}
            </div>
          </div>
        </div>
      </section>

      {/* 5. БҰРЫН ЖӘНЕ ҚАЗІР (THEN VS NOW) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
              05. УАҚЫТ САЛЫСТЫРУЫ · БҰРЫН ЖӘНЕ ҚАЗІР
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
              Тарихи қалалар келбетінің өзгерісі
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {THEN_VS_NOW_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  soundEngine.playChime(540, 0.1);
                  setActiveTvnId(item.id);
                }}
                className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                  activeTvnId === item.id
                    ? 'bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18]'
                    : 'bg-[#EFE8D9] dark:bg-[#131C2E] text-[#171923] dark:text-[#E8DFCE]'
                }`}
              >
                {item.city}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 relative h-[320px] sm:h-[400px] rounded-2xl overflow-hidden border border-[#8B6424]/25 dark:border-[#C9A45C]/30 select-none">
            {/* Қазіргі көрініс (оң жақ / негізгі қабат) */}
            <MuseumVisual
              assetKey={activeTvn.modernVisual}
              alt={activeTvn.modernTitle}
              className="w-full h-full object-cover"
            />

            {/* Бұрынғы көрініс (сол жақ кесілген қабат) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <MuseumVisual
                assetKey={activeTvn.historicalVisual}
                alt={activeTvn.historicalTitle}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Бөлгіш сызық */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-[#E2BE74] shadow-lg pointer-events-none"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#C9A45C] text-[#080D18] flex items-center justify-center shadow-lg">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>

            <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/70 text-[#E2BE74] text-xs font-medium">
              Бұрын ({activeTvn.historicalPeriod})
            </div>
            <div className="absolute top-3 right-3 px-2.5 py-1 rounded bg-black/70 text-white text-xs font-medium">
              Қазір ({activeTvn.modernPeriod})
            </div>

            <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3 bg-black/65 backdrop-blur-sm px-4 py-2 rounded-lg">
              <label htmlFor="tvn-slider" className="text-xs text-white whitespace-nowrap">
                Сырғытпа:
              </label>
              <input
                id="tvn-slider"
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="w-full accent-[#C9A45C]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25">
              <p className="font-mono-num text-xs text-[#8B6424] dark:text-[#C9A45C] mb-1">
                ТАРИХИ КЕЗЕҢ · {activeTvn.historicalPeriod}
              </p>
              <h3 className="font-display text-xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2">
                {activeTvn.historicalTitle}
              </h3>
              <p className="text-sm leading-relaxed text-[#3B3F4C] dark:text-[#D5CEBC]">
                {activeTvn.historicalDesc}
              </p>
            </div>

            <div className="p-5 rounded-xl bg-[#FAF7F0] dark:bg-[#131C2E] border border-[#8B6424]/20 dark:border-[#C9A45C]/25 flex flex-col justify-between">
              <div>
                <p className="font-mono-num text-xs text-[#8B6424] dark:text-[#C9A45C] mb-1">
                  ЗАМАНАУИ КЕЛБЕТ · {activeTvn.modernPeriod}
                </p>
                <h3 className="font-display text-xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2">
                  {activeTvn.modernTitle}
                </h3>
                <p className="text-sm leading-relaxed text-[#3B3F4C] dark:text-[#D5CEBC]">
                  {activeTvn.modernDesc}
                </p>
              </div>
              <p className="text-[11px] text-[#6B6F7B] dark:text-[#A89F8A] mt-3">
                Дереккөз: {activeTvn.source}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. ПАНОРАМАЛЫҚ ТӘЖІРИБЕ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
              06. ПАНОРАМАЛЫҚ ФОТОЭКСПОЗИЦИЯ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
              Тарихи мекендердің кең панорамасы
            </h2>
          </div>
          <p className="text-xs text-[#5A5E6B] dark:text-[#A89F8A]">
            Жоғары ажыратымдылықтағы кеңформатты фотосуреттерді жақындатып қарау
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden bg-[#0A111E] border border-[#C9A45C]/30">
          <div className="relative h-[300px] sm:h-[420px] overflow-hidden">
            <div
              className="w-full h-full transition-transform duration-300"
              style={{
                transform: `scale(${panoZoom})`,
                transformOrigin: `${panoPanX}% 50%`,
              }}
            >
              <MuseumVisual
                assetKey={activePano.visual}
                alt={activePano.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-4 left-5 right-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-white">
              <div>
                <p className="font-mono-num text-xs text-[#E2BE74]">
                  {activePano.period} · {activePano.source}
                </p>
                <h3 className="font-display text-2xl font-semibold">{activePano.title}</h3>
                <p className="text-xs sm:text-sm text-white/85 max-w-2xl">
                  {activePano.description}
                </p>
              </div>
              <div className="flex items-center gap-2 bg-black/65 p-2 rounded-lg shrink-0">
                <button
                  type="button"
                  onClick={() => setPanoZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  aria-label="Кішірейту"
                  className="p-1.5 rounded hover:bg-white/15 cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="font-mono-num text-xs w-12 text-center">
                  {Math.round(panoZoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={() => setPanoZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
                  aria-label="Үлкейту"
                  className="p-1.5 rounded hover:bg-white/15 cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={panoPanX}
                  onChange={(e) => setPanoPanX(Number(e.target.value))}
                  aria-label="Панораманы жылжыту"
                  className="w-20 accent-[#C9A45C]"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-[#C9A45C]/15 bg-[#0E1525]">
            {PANORAMIC_LOCATIONS.map((loc, idx) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => {
                  setActivePanoIndex(idx);
                  setPanoZoom(1);
                  setPanoPanX(50);
                }}
                className={`p-3.5 text-left transition-colors cursor-pointer ${
                  idx === activePanoIndex
                    ? 'bg-[#C9A45C]/20 text-[#E2BE74]'
                    : 'text-[#D5CEBC] hover:bg-white/5'
                }`}
              >
                <div className="font-mono-num text-[11px] opacity-75">{loc.period}</div>
                <div className="text-xs font-semibold truncate">{loc.title}</div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
