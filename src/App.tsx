import React, { useEffect, useState } from 'react';
import { ArrowDownRight, Compass, Menu, X } from 'lucide-react';
import { LoadingCurtain } from './components/LoadingCurtain';
import { TimeMachineAndChapters } from './components/TimeMachineAndChapters';
import { MuseumAndMapSection } from './components/MuseumAndMapSection';
import { InteractiveGamesAndGenealogy } from './components/InteractiveGamesAndGenealogy';
import { ArchiveDictionaryAssistant } from './components/ArchiveDictionaryAssistant';
import {
  BookmarksDrawer,
  FloatingNavigation,
  GlobalSearchModal,
  WorkspaceToolbar,
} from './components/GlobalSearchAndChrome';
import { MuseumVisual } from './components/MuseumVisual';
import { EraId, HistoricalEvent } from './types/history';
import { soundEngine } from './utils/sound';

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [readingMode, setReadingMode] = useState(false);
  const [presentationMode, setPresentationMode] = useState(false);
  const [muted, setMuted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeEra, setActiveEra] = useState<EraId>('ancient');
  const [exploredEras, setExploredEras] = useState<EraId[]>(['ancient']);
  const [bookmarks, setBookmarks] = useState<HistoricalEvent[]>([]);
  const [solvedDetectiveIds, setSolvedDetectiveIds] = useState<string[]>([]);
  const [completedMissionIds, setCompletedMissionIds] = useState<string[]>([]);
  const [quizBestScore, setQuizBestScore] = useState<number>(0);

  const [searchOpen, setSearchOpen] = useState(false);
  const [bookmarksOpen, setBookmarksOpen] = useState(false);

  // Тақырып, оқу режимі және таныстырылым сыныптарын <html> элементіне байлау
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    const root = document.documentElement;
    if (readingMode) root.classList.add('reading-mode');
    else root.classList.remove('reading-mode');
  }, [readingMode]);

  useEffect(() => {
    const root = document.documentElement;
    if (presentationMode) root.classList.add('presentation-mode');
    else root.classList.remove('presentation-mode');
  }, [presentationMode]);

  useEffect(() => {
    soundEngine.muted = muted;
  }, [muted]);

  // Ctrl+K / Cmd+K арқылы жылдам іздеуді ашу
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectEra = (eraId: EraId) => {
    setActiveEra(eraId);
    setExploredEras((prev) => (prev.includes(eraId) ? prev : [...prev, eraId]));
  };

  const handleToggleBookmark = (ev: HistoricalEvent) => {
    setBookmarks((prev) =>
      prev.some((b) => b.id === ev.id)
        ? prev.filter((b) => b.id !== ev.id)
        : [...prev, ev]
    );
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#171923] dark:bg-[#080D18] dark:text-[#F4EFE6] transition-colors duration-300 presentation-scale">
      {!loadingDone && <LoadingCurtain onComplete={() => setLoadingDone(true)} />}

      {/* 3-АЙМАҚТЫ БІР ЖОЛДЫ ЖОҒАРҒЫ НАВИГАЦИЯ (Top Bar Contract) */}
      <header className="sticky top-0 z-30 border-b border-[#8B6424]/20 dark:border-[#C9A45C]/20 bg-[#F7F3EA]/92 dark:bg-[#080D18]/92 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* 1-аймақ: Бір жолды бренд атауы */}
          <a
            href="#top"
            className="font-display text-lg sm:text-xl font-bold tracking-wider text-[#171923] dark:text-[#E2BE74] whitespace-nowrap shrink-0"
          >
            QAZAQSTAN — TIME GATE
          </a>

          {/* 2-аймақ: 5 ықшам сілтеме */}
          <nav
            aria-label="Негізгі мәзір"
            className="hidden md:flex items-center gap-6 text-xs lg:text-sm font-medium text-[#3B3F4C] dark:text-[#D5CEBC]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('eras')}
              className="hover:text-[#8B6424] dark:hover:text-[#E2BE74] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Дәуірлер
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('museum')}
              className="hover:text-[#8B6424] dark:hover:text-[#E2BE74] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Цифрлық мұражай
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('map')}
              className="hover:text-[#8B6424] dark:hover:text-[#E2BE74] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Тарихи карта
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('explore')}
              className="hover:text-[#8B6424] dark:hover:text-[#E2BE74] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ойын және тест
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('assistant')}
              className="hover:text-[#8B6424] dark:hover:text-[#E2BE74] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Тарихшы AI
            </button>
          </nav>

          {/* 3-аймақ: 1 негізгі әрекет түймесі + мобильді мәзір */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('eras')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" />
              Уақыт саяхаты
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Мобильді мәзір"
              className="md:hidden p-2 rounded-md border border-[#8B6424]/30 dark:border-[#C9A45C]/30 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Мобильді ашылмалы мәзір */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#8B6424]/20 dark:border-[#C9A45C]/20 bg-[#F7F3EA] dark:bg-[#0B111F] px-4 py-3 flex flex-col gap-2 text-sm">
            {[
              { id: 'eras', label: 'Дәуірлер' },
              { id: 'museum', label: 'Цифрлық мұражай' },
              { id: 'map', label: 'Тарихи карта' },
              { id: 'explore', label: 'Ойын және тест' },
              { id: 'archive', label: 'Архив және сөздік' },
              { id: 'assistant', label: 'Тарихшы AI' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-left py-2 px-2 rounded hover:bg-[#C9A45C]/15 font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* БАСТЫ ЭКРАН (CINEMATIC HERO) */}
      <section id="top" className="relative overflow-hidden border-b border-[#C9A45C]/25">
        <div className="relative min-h-[540px] lg:min-h-[620px] flex items-center">
          <div className="absolute inset-0">
            <MuseumVisual
              assetKey="hero_steppe"
              alt="Ұлы дала және сақ қорғандары"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060A14]/92 via-[#080D18]/78 to-[#080D18]/45" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-8 text-[#F4EFE6]">
              <p className="text-xs tracking-[0.25em] uppercase text-[#E2BE74] mb-4">
                ҚАЗАҚСТАН ТАРИХЫНЫҢ ИНТЕРАКТИВТІ ЦИФРЛЫҚ МҰРАЖАЙЫ
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] mb-5">
                Ұлы дала шежіресі: Сақ дәуірінен Тәуелсіз Қазақстанға дейін
              </h1>
              <p className="text-base sm:text-lg text-[#D9D2C0] max-w-2xl leading-relaxed mb-8">
                Ежелгі қорғандар мен Күлтегін тас жазбаларын, Қазақ хандығының алтын ғасырын, Алаш қайраткерлерінің мұрасын және егемен елдің қалыптасу жолын бір мұражай кеңістігінде зерттеңіз.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToSection('eras')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-md bg-[#C9A45C] text-[#080D18] hover:bg-[#E2BE74] transition-colors cursor-pointer"
                >
                  Уақыт қақпасын ашу
                  <ArrowDownRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('assistant')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium rounded-md border border-[#E2BE74]/50 text-[#F4EFE6] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Тарихшы AI-мен сұхбат
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 hidden lg:block">
              <div className="rounded-2xl overflow-hidden border border-[#C9A45C]/40 bg-[#0B111F]/90 shadow-2xl">
                <div className="h-64">
                  <MuseumVisual
                    assetKey="golden_man"
                    alt="Есік қорғанындағы Алтын адам"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-4 text-[#F4EFE6]">
                  <p className="font-mono-num text-[11px] text-[#E2BE74]">
                    БАСТЫ ЭКСПОНАТ · Б.З.Д. V–IV ҒҒ.
                  </p>
                  <p className="font-display text-lg font-semibold">
                    Есік қорғаны — Алтын адам
                  </p>
                  <p className="text-xs text-[#C7BFA9] mt-1">
                    ҚР Ұлттық музейі · Археологиялық алтын қор
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Негізгі статистикалық жолақ (Hero астында) */}
        <div className="bg-[#0B111F] text-[#F4EFE6] border-t border-[#C9A45C]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
            <div>
              <div className="font-mono-num text-lg font-semibold text-[#E2BE74]">6 дәуір</div>
              <div className="text-[#C7BFA9]">Сақ заманынан XXI ғасырға дейін</div>
            </div>
            <div>
              <div className="font-mono-num text-lg font-semibold text-[#E2BE74]">9 тарихи қала</div>
              <div className="text-[#C7BFA9]">Интерактивті географиялық картада</div>
            </div>
            <div>
              <div className="font-mono-num text-lg font-semibold text-[#E2BE74]">6 галерея</div>
              <div className="text-[#C7BFA9]">Толық экранды музей көрмелері</div>
            </div>
            <div>
              <div className="font-mono-num text-lg font-semibold text-[#E2BE74]">100% дәйекті</div>
              <div className="text-[#C7BFA9]">e-history.kz, Ұлттық музей, ЮНЕСКО</div>
            </div>
          </div>
        </div>
      </section>

      {/* МҰРАЖАЙ БАПТАУЛАРЫ МЕН ОҚУ ҚҰРАЛДАРЫ ҚАТАРЫ */}
      <WorkspaceToolbar
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((d) => !d)}
        readingMode={readingMode}
        onToggleReadingMode={() => setReadingMode((r) => !r)}
        presentationMode={presentationMode}
        onTogglePresentationMode={() => setPresentationMode((p) => !p)}
        muted={muted}
        onToggleMute={() => setMuted((m) => !m)}
        bookmarkCount={bookmarks.length}
        onOpenBookmarks={() => setBookmarksOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        <TimeMachineAndChapters
          activeEra={activeEra}
          onSelectEra={handleSelectEra}
          exploredEras={exploredEras}
          bookmarkedIds={bookmarks.map((b) => b.id)}
          onToggleBookmark={handleToggleBookmark}
        />

        <MuseumAndMapSection />

        <InteractiveGamesAndGenealogy
          exploredEras={exploredEras}
          solvedDetectiveIds={solvedDetectiveIds}
          onSolveDetective={(id) =>
            setSolvedDetectiveIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
          }
          completedMissionIds={completedMissionIds}
          onCompleteMission={(id) =>
            setCompletedMissionIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
          }
          quizBestScore={quizBestScore}
          onFinishQuiz={(score) => setQuizBestScore((prev) => Math.max(prev, score))}
        />

        <ArchiveDictionaryAssistant />
      </main>

      {/* ҚАЗАҚ ТІЛІНДЕГІ МҰРАЖАЙ ФУТЕРІ */}
      <footer className="border-t border-[#8B6424]/20 dark:border-[#C9A45C]/25 bg-[#EFE8D9] dark:bg-[#060A14] text-[#3B3F4C] dark:text-[#C7BFA9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs">
          <div>
            <h3 className="font-display text-xl font-bold text-[#171923] dark:text-[#E2BE74] mb-2">
              QAZAQSTAN — TIME GATE
            </h3>
            <p className="leading-relaxed">
              Қазақстан тарихына арналған білім беру және цифрлық музей платформасы. Барлық даталар, тұлғалар және оқиғалар ғылыми дереккөздер негізінде берілген.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2 uppercase tracking-wider">
              Пайдаланылған сенімді дереккөздер
            </h4>
            <ul className="space-y-1">
              <li>— «Қазақстан тарихы» порталы (e-history.kz)</li>
              <li>— Қазақстан Республикасының Ұлттық музейі</li>
              <li>— Қазақстан Республикасының Ұлттық архиві</li>
              <li>— ЮНЕСКО Бүкіләлемдік мұра орталығы (UNESCO)</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2 uppercase tracking-wider">
              Бөлімдерге жылдам өту
            </h4>
            <div className="flex flex-wrap gap-x-4 gap-y-1.5">
              <button type="button" onClick={() => scrollToSection('eras')} className="hover:underline cursor-pointer">
                Уақыт машинасы
              </button>
              <button type="button" onClick={() => scrollToSection('museum')} className="hover:underline cursor-pointer">
                Цифрлық мұражай
              </button>
              <button type="button" onClick={() => scrollToSection('map')} className="hover:underline cursor-pointer">
                Тарихи карта
              </button>
              <button type="button" onClick={() => scrollToSection('explore')} className="hover:underline cursor-pointer">
                Тарихи детектив
              </button>
              <button type="button" onClick={() => scrollToSection('archive')} className="hover:underline cursor-pointer">
                Архив және сөздік
              </button>
              <button type="button" onClick={() => scrollToSection('assistant')} className="hover:underline cursor-pointer">
                Тарихшы AI
              </button>
            </div>
            <p className="mt-4 text-[11px] opacity-75">
              © 2026 QAZAQSTAN — TIME GATE. Білім беру мақсатындағы цифрлық жоба.
            </p>
          </div>
        </div>
      </footer>

      <FloatingNavigation
        onNavigate={scrollToSection}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={scrollToSection}
      />

      <BookmarksDrawer
        open={bookmarksOpen}
        onClose={() => setBookmarksOpen(false)}
        bookmarks={bookmarks}
        onRemoveBookmark={handleToggleBookmark}
        onNavigateToEras={() => scrollToSection('eras')}
      />
    </div>
  );
}
