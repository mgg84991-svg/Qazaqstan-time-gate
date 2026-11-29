import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Compass,
  Maximize2,
  Shuffle,
  X,
} from 'lucide-react';
import {
  CURATED_GALLERIES,
  DAILY_HISTORY_MOMENTS,
  HISTORICAL_CHAPTERS,
  RANDOM_FACTS,
} from '../data/historicalEras';
import { EraId, GalleryItem, HistoricalEvent } from '../types/history';
import { MuseumVisual } from './MuseumVisual';
import { soundEngine } from '../utils/sound';

interface TimeMachineAndChaptersProps {
  activeEra: EraId;
  onSelectEra: (eraId: EraId) => void;
  exploredEras: EraId[];
  bookmarkedIds: string[];
  onToggleBookmark: (event: HistoricalEvent) => void;
}

export const TimeMachineAndChapters: React.FC<TimeMachineAndChaptersProps> = ({
  activeEra,
  onSelectEra,
  exploredEras,
  bookmarkedIds,
  onToggleBookmark,
}) => {
  const currentChapter =
    HISTORICAL_CHAPTERS.find((c) => c.id === activeEra) ?? HISTORICAL_CHAPTERS[0];

  const [dailyIndex, setDailyIndex] = useState(0);
  const [randomFact, setRandomFact] = useState(RANDOM_FACTS[0]);
  const [activeGalleryId, setActiveGalleryId] = useState(CURATED_GALLERIES[0].id);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const handleRandomCentury = () => {
    soundEngine.playEraTransition();
    const others = HISTORICAL_CHAPTERS.filter((c) => c.id !== activeEra);
    const pick = others[Math.floor(Math.random() * others.length)] ?? HISTORICAL_CHAPTERS[0];
    onSelectEra(pick.id);
  };

  const handleRandomFact = () => {
    soundEngine.playChime(587, 0.16);
    const others = RANDOM_FACTS.filter((f) => f.title !== randomFact.title);
    const pick = others[Math.floor(Math.random() * others.length)] ?? RANDOM_FACTS[0];
    setRandomFact(pick);
  };

  const activeGallery =
    CURATED_GALLERIES.find((g) => g.id === activeGalleryId) ?? CURATED_GALLERIES[0];
  const allGalleryItems = CURATED_GALLERIES.flatMap((g) => g.items);

  const navigateLightbox = (dir: -1 | 1) => {
    if (!lightboxItem) return;
    const idx = allGalleryItems.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + allGalleryItems.length) % allGalleryItems.length;
    setLightboxItem(allGalleryItems[nextIdx]);
  };

  const currentDaily = DAILY_HISTORY_MOMENTS[dailyIndex];

  return (
    <div id="eras">
      {/* 1. УАҚЫТ МАШИНАСЫ ТӘЖІРИБЕСІ */}
      <section className="relative overflow-hidden border-b border-[#C9A45C]/20">
        <div
          className={`bg-gradient-to-b ${currentChapter.atmosphereColor} dark:opacity-100 transition-colors duration-500`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
                  01. УАҚЫТ МАШИНАСЫ · {exploredEras.length}/6 ДӘУІР ЗЕРТТЕЛДІ
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
                  Ғасырлар қойнауына саяхат
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleRandomCentury}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18] hover:opacity-90 transition-opacity whitespace-nowrap cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                  Кездейсоқ ғасырды ашу
                </button>
                <button
                  type="button"
                  onClick={handleRandomFact}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium rounded-md border border-[#8B6424]/40 dark:border-[#C9A45C]/40 text-[#171923] dark:text-[#F4EFE6] hover:bg-[#C9A45C]/15 transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                  Кездейсоқ тарихи дерек
                </button>
              </div>
            </div>

            {/* Ғасырларды таңдау панелі */}
            <div
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-8"
              role="tablist"
              aria-label="Тарихи дәуірлер"
            >
              {HISTORICAL_CHAPTERS.map((chap) => {
                const isActive = chap.id === activeEra;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      soundEngine.playEraTransition();
                      onSelectEra(chap.id);
                    }}
                    className={`text-left p-3 rounded-lg border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#8B6424] text-white border-[#8B6424] dark:bg-[#C9A45C] dark:text-[#080D18] dark:border-[#C9A45C]'
                        : 'bg-white/80 dark:bg-[#11192B]/80 text-[#171923] dark:text-[#E8DFCE] border-[#8B6424]/20 dark:border-[#C9A45C]/20 hover:border-[#C9A45C]/60'
                    }`}
                  >
                    <div className="font-mono-num text-[11px] opacity-80 truncate">
                      {chap.indexLabel}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold mt-0.5 truncate">
                      {chap.title.split(':')[0]}
                    </div>
                    <div className="font-mono-num text-[11px] opacity-75 mt-1 truncate">
                      {chap.centuryRange}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Кездейсоқ тарихи дерек + Бүгінгі тарихи сәт */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
              <div className="lg:col-span-7 p-6 rounded-xl bg-white/90 dark:bg-[#101829]/90 border border-[#8B6424]/20 dark:border-[#C9A45C]/25">
                <div className="flex items-center justify-between gap-4 mb-2">
                  <span className="text-xs tracking-wider uppercase text-[#8B6424] dark:text-[#C9A45C] font-semibold">
                    Бүгінгі тарихи сәт
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setDailyIndex(
                          (prev) => (prev - 1 + DAILY_HISTORY_MOMENTS.length) % DAILY_HISTORY_MOMENTS.length
                        )
                      }
                      aria-label="Алдыңғы тарихи сәт"
                      className="p-1.5 rounded border border-[#C9A45C]/30 hover:bg-[#C9A45C]/15 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDailyIndex((prev) => (prev + 1) % DAILY_HISTORY_MOMENTS.length)
                      }
                      aria-label="Келесі тарихи сәт"
                      className="p-1.5 rounded border border-[#C9A45C]/30 hover:bg-[#C9A45C]/15 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="font-mono-num text-xs text-[#5A5E6B] dark:text-[#C7BFA9] mb-1">
                  {currentDaily.dateLabel} · {currentDaily.factTag}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2">
                  {currentDaily.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#3B3F4C] dark:text-[#D5CEBC] mb-3">
                  {currentDaily.summary}
                </p>
                <p className="text-xs text-[#6B6F7B] dark:text-[#A89F8A]">
                  Дереккөз: {currentDaily.source}
                </p>
              </div>

              <div className="lg:col-span-5 p-6 rounded-xl bg-[#EFE8D9]/90 dark:bg-[#141E33]/90 border border-[#8B6424]/20 dark:border-[#C9A45C]/25 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs tracking-wider uppercase text-[#8B6424] dark:text-[#C9A45C] font-semibold">
                      Кездейсоқ тарихи дерек
                    </span>
                    <button
                      type="button"
                      onClick={handleRandomFact}
                      className="text-xs text-[#8B6424] dark:text-[#E2BE74] underline underline-offset-4 cursor-pointer"
                    >
                      Басқа дерек
                    </button>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2">
                    {randomFact.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#3B3F4C] dark:text-[#D5CEBC]">
                    {randomFact.fact}
                  </p>
                </div>
                <p className="text-xs text-[#6B6F7B] dark:text-[#A89F8A] mt-4">
                  Дереккөз: {randomFact.source}
                </p>
              </div>
            </div>

            {/* ТАҢДАЛҒАН ДӘУІРДІҢ КИНЕМАТОГРАФИЯЛЫҚ КӨРІНІСІ */}
            <motion.div
              key={currentChapter.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-2xl overflow-hidden bg-white dark:bg-[#0E1525] border border-[#8B6424]/25 dark:border-[#C9A45C]/30"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-[430px]">
                  <MuseumVisual
                    assetKey={currentChapter.heroVisual}
                    alt={currentChapter.heroCaption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <p className="font-mono-num text-xs text-[#E2BE74] mb-1">
                      {currentChapter.indexLabel} · {currentChapter.centuryRange}
                    </p>
                    <p className="text-xs sm:text-sm text-white/90">{currentChapter.heroCaption}</p>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2">
                      {currentChapter.title}
                    </h3>
                    <p className="text-sm text-[#8B6424] dark:text-[#C9A45C] mb-4">
                      {currentChapter.subtitle}
                    </p>
                    <p className="reading-prose text-sm sm:text-base leading-relaxed text-[#2D313D] dark:text-[#D9D2C0] mb-6">
                      {currentChapter.intro}
                    </p>

                    <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#8B6424]/15 dark:border-[#C9A45C]/20 mb-6">
                      {currentChapter.keyStats.map((st) => (
                        <div key={st.label}>
                          <div className="text-[11px] text-[#6B6F7B] dark:text-[#A89F8A]">
                            {st.label}
                          </div>
                          <div className="font-mono-num text-xs sm:text-sm font-semibold text-[#171923] dark:text-[#F4EFE6] mt-0.5">
                            {st.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Осы дәуірдің негізгі оқиғалары (7 міндетті элементі бар визуалды баяндау) */}
              <div className="p-6 sm:p-8 border-t border-[#8B6424]/15 dark:border-[#C9A45C]/20">
                <h4 className="font-display text-2xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-6">
                  Дәуірдің шешуші тарихи оқиғалары
                </h4>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {currentChapter.events.map((ev) => {
                    const isSaved = bookmarkedIds.includes(ev.id);
                    return (
                      <article
                        key={ev.id}
                        className="rounded-xl overflow-hidden bg-[#FAF7F0] dark:bg-[#131B2E] border border-[#8B6424]/15 dark:border-[#C9A45C]/20 flex flex-col"
                      >
                        <div className="relative h-56">
                          <MuseumVisual
                            assetKey={ev.visual}
                            alt={ev.visualCaption}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                            <span className="font-mono-num text-xs text-[#E2BE74]">
                              {ev.date}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                soundEngine.playChime(660, 0.12);
                                onToggleBookmark(ev);
                              }}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-black/65 text-white text-xs hover:bg-black/85 transition-colors cursor-pointer"
                            >
                              {isSaved ? (
                                <>
                                  <BookmarkCheck className="w-3.5 h-3.5 text-[#E2BE74]" />
                                  Сақталды
                                </>
                              ) : (
                                <>
                                  <Bookmark className="w-3.5 h-3.5" />
                                  Бетбелгі
                                </>
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                          <div>
                            <h5 className="font-display text-xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2">
                              {ev.title}
                            </h5>
                            <p className="reading-prose text-sm leading-relaxed text-[#2D313D] dark:text-[#D5CEBC] mb-3">
                              {ev.summary}
                            </p>
                            <p className="text-xs leading-relaxed text-[#4A4E5A] dark:text-[#C7BFA9] mb-2">
                              <strong className="text-[#8B6424] dark:text-[#E2BE74]">
                                Тарихи маңызы:
                              </strong>{' '}
                              {ev.significance}
                            </p>
                            <p className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9]">
                              <strong className="text-[#171923] dark:text-[#F4EFE6]">
                                Тарихи тұлғалар:
                              </strong>{' '}
                              {ev.figures.join(' · ')}
                            </p>
                          </div>

                          <div className="pt-3 border-t border-[#8B6424]/15 dark:border-[#C9A45C]/15 text-[11px] space-y-1 text-[#5A5E6B] dark:text-[#A89F8A]">
                            <p>{ev.evidenceNote}</p>
                            <p>Дереккөз: {ev.source}</p>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 5. ИНТЕРАКТИВТІ АРНАЙЫ ФОТОГАЛЕРЕЯЛАР (6 ГАЛЕРЕЯ) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-b border-[#C9A45C]/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
              02. КӨРКЕМ ЭКСПОЗИЦИЯ · 6 ТАҚЫРЫПТЫҚ ГАЛЕРЕЯ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
              Тарихи суреттер мен мұралар галереясы
            </h2>
          </div>
          <p className="text-xs text-[#5A5E6B] dark:text-[#A89F8A]">
            Толық экранда көру үшін кез келген суретті басыңыз
          </p>
        </div>

        {/* Галерея қойындылары */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CURATED_GALLERIES.map((gal) => {
            const active = gal.id === activeGalleryId;
            return (
              <button
                key={gal.id}
                type="button"
                onClick={() => {
                  soundEngine.playChime(520, 0.1);
                  setActiveGalleryId(gal.id);
                }}
                className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18]'
                    : 'bg-[#EFE8D9] dark:bg-[#131C2E] text-[#171923] dark:text-[#E8DFCE] hover:bg-[#C9A45C]/25'
                }`}
              >
                {gal.title}
              </button>
            );
          })}
        </div>

        <p className="text-sm text-[#4A4E5A] dark:text-[#C7BFA9] mb-6">{activeGallery.subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeGallery.items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEngine.playChime(600, 0.12);
                setLightboxItem(item);
              }}
              className="group text-left rounded-xl overflow-hidden bg-white dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25 hover:border-[#C9A45C] transition-all cursor-pointer"
            >
              <div className="relative h-60 overflow-hidden">
                <MuseumVisual
                  assetKey={item.visual}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute top-3 right-3 p-2 rounded-md bg-black/60 text-white opacity-85 group-hover:opacity-100">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="font-mono-num text-[11px] text-[#E2BE74]">{item.date}</span>
                  <h3 className="font-display text-lg font-semibold leading-snug">{item.title}</h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-xs leading-relaxed text-[#3B3F4C] dark:text-[#D5CEBC] mb-2">
                  {item.caption}
                </p>
                <p className="text-[11px] text-[#6B6F7B] dark:text-[#A89F8A]">
                  Дереккөз: {item.source}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ТОЛЫҚ ЭКРАНДЫ ЛАЙТБОКС КӨРЕРМЕНІ */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/92 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <button
            type="button"
            onClick={() => setLightboxItem(null)}
            aria-label="Жабу"
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => navigateLightbox(-1)}
            aria-label="Алдыңғы сурет"
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 mr-2 sm:mr-5 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full bg-[#0E1525] border border-[#C9A45C]/30 rounded-2xl overflow-hidden text-[#F4EFE6]">
            <div className="h-[52vh] sm:h-[62vh] bg-black flex items-center justify-center">
              <MuseumVisual
                assetKey={lightboxItem.visual}
                alt={lightboxItem.title}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-mono-num text-xs text-[#E2BE74] mb-1">
                  {lightboxItem.date} · {lightboxItem.source}
                </p>
                <h3 className="font-display text-2xl font-semibold mb-1">{lightboxItem.title}</h3>
                <p className="text-sm text-[#D5CEBC]">{lightboxItem.caption}</p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigateLightbox(1)}
            aria-label="Келесі сурет"
            className="p-3 rounded-full bg-white/10 text-white hover:bg-white/20 ml-2 sm:ml-5 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};
