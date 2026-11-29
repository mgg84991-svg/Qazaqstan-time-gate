import React, { useMemo, useState } from 'react';
import {
  ArrowUp,
  Bookmark,
  BookOpen,
  MonitorPlay,
  Moon,
  Search,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { HISTORICAL_CHAPTERS } from '../data/historicalEras';
import {
  ARCHIVE_DOCUMENTS,
  BATTLE_CHRONICLES,
  DICTIONARY_TERMS,
  GENEALOGY_NODES,
  LIBERATION_UPRISINGS,
  MAP_LOCATIONS,
  MUSEUM_EXHIBITS,
} from '../data/interactiveModules';
import { HistoricalEvent, SearchableItem } from '../types/history';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  open,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  const allItems: SearchableItem[] = useMemo(() => {
    const list: SearchableItem[] = [];
    HISTORICAL_CHAPTERS.forEach((chap) => {
      list.push({
        id: chap.id,
        title: chap.title,
        subtitle: chap.centuryRange,
        category: 'Тарихи дәуір',
        targetSection: 'eras',
        keywords: `${chap.title} ${chap.intro} ${chap.centuryRange}`,
      });
      chap.events.forEach((ev) => {
        list.push({
          id: ev.id,
          title: ev.title,
          subtitle: `${ev.date} · ${ev.figures.join(', ')}`,
          category: 'Тарихи оқиға',
          targetSection: 'eras',
          keywords: `${ev.title} ${ev.date} ${ev.summary} ${ev.figures.join(' ')}`,
        });
      });
    });

    MUSEUM_EXHIBITS.forEach((ex) => {
      list.push({
        id: ex.id,
        title: ex.title,
        subtitle: `${ex.date} · ${ex.location}`,
        category: 'Музей жәдігері',
        targetSection: 'museum',
        keywords: `${ex.title} ${ex.date} ${ex.location} ${ex.description}`,
      });
    });

    MAP_LOCATIONS.forEach((loc) => {
      list.push({
        id: loc.id,
        title: loc.name,
        subtitle: `${loc.region} · ${loc.period}`,
        category: 'Тарихи мекен',
        targetSection: 'map',
        keywords: `${loc.name} ${loc.region} ${loc.summary} ${loc.events.join(' ')}`,
      });
    });

    DICTIONARY_TERMS.forEach((term) => {
      list.push({
        id: term.term,
        title: term.term,
        subtitle: term.definition,
        category: 'Тарихи сөздік',
        targetSection: 'archive',
        keywords: `${term.term} ${term.definition} ${term.example}`,
      });
    });

    GENEALOGY_NODES.forEach((node) => {
      list.push({
        id: node.id,
        title: node.name,
        subtitle: `${node.reign} · ${node.title}`,
        category: 'Хандар шежіресі',
        targetSection: 'explore',
        keywords: `${node.name} ${node.reign} ${node.summary}`,
      });
    });

    BATTLE_CHRONICLES.forEach((bat) => {
      list.push({
        id: bat.id,
        title: bat.name,
        subtitle: `${bat.year} · ${bat.location}`,
        category: 'Тарихи шайқас',
        targetSection: 'battles',
        keywords: `${bat.name} ${bat.year} ${bat.commanders} ${bat.summary}`,
      });
    });

    LIBERATION_UPRISINGS.forEach((up) => {
      list.push({
        id: up.id,
        title: up.title,
        subtitle: `${up.period} · ${up.leaders}`,
        category: 'Ұлт-азаттық көтеріліс',
        targetSection: 'uprisings',
        keywords: `${up.title} ${up.period} ${up.leaders} ${up.summary} ${up.region}`,
      });
    });

    ARCHIVE_DOCUMENTS.forEach((doc) => {
      list.push({
        id: doc.id,
        title: doc.title,
        subtitle: `${doc.date} · ${doc.code}`,
        category: 'Мұрағат құжаты',
        targetSection: 'archive',
        keywords: `${doc.title} ${doc.description} ${doc.excerpt}`,
      });
    });

    return list;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, allItems]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-16 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Бүкіл сайт бойынша іздеу"
    >
      <div className="max-w-2xl w-full rounded-2xl overflow-hidden bg-white dark:bg-[#0E1525] border border-[#C9A45C]/40 shadow-2xl">
        <div className="p-4 border-b border-[#8B6424]/15 dark:border-[#C9A45C]/20 flex items-center gap-3">
          <Search className="w-5 h-5 text-[#C9A45C] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Тұлға, дата, қала, жәдігер немесе термин іздеу (мысалы: Отырар, 1465, Қабанбай)..."
            className="flex-1 bg-transparent text-sm focus:outline-none text-[#171923] dark:text-[#F4EFE6]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Іздеуді жабу"
            className="p-1.5 rounded-md hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#8B6424]/10 dark:divide-[#C9A45C]/15">
          {results.map((item) => (
            <button
              key={`${item.category}-${item.id}`}
              type="button"
              onClick={() => {
                onNavigate(item.targetSection);
                onClose();
              }}
              className="w-full text-left px-5 py-3.5 hover:bg-[#FAF7F0] dark:hover:bg-[#141E33] transition-colors flex items-start justify-between gap-4 cursor-pointer"
            >
              <div>
                <div className="text-xs text-[#8B6424] dark:text-[#E2BE74] mb-0.5">
                  {item.category}
                </div>
                <div className="font-display text-lg font-semibold text-[#171923] dark:text-[#F4EFE6]">
                  {item.title}
                </div>
                <div className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9] line-clamp-1">
                  {item.subtitle}
                </div>
              </div>
              <span className="text-xs text-[#C9A45C] shrink-0 mt-1">Өту →</span>
            </button>
          ))}
          {results.length === 0 && (
            <div className="p-8 text-center text-sm text-[#6B6F7B] dark:text-[#A89F8A]">
              Сұранысыңыз бойынша нәтиже табылмады. Басқа сөзбен іздеп көріңіз.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface BookmarksDrawerProps {
  open: boolean;
  onClose: () => void;
  bookmarks: HistoricalEvent[];
  onRemoveBookmark: (ev: HistoricalEvent) => void;
  onNavigateToEras: () => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  open,
  onClose,
  bookmarks,
  onRemoveBookmark,
  onNavigateToEras,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Сақталған бетбелгілер"
    >
      <div className="w-full max-w-md bg-white dark:bg-[#0E1525] h-full p-6 border-l border-[#C9A45C]/30 flex flex-col justify-between overflow-y-auto">
        <div>
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#8B6424]/15 dark:border-[#C9A45C]/20 mb-4">
            <h3 className="font-display text-2xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
              Сақталған тарихи оқиғалар
            </h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Жабу"
              className="p-1.5 rounded hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {bookmarks.length === 0 ? (
            <p className="text-sm text-[#4A4E5A] dark:text-[#C7BFA9]">
              Әзірге бетбелгіге оқиға сақталмаған. Тарихи тараулардағы «Бетбелгі» түймесін басып, таңдаулы оқиғаларды сақтай аласыз.
            </p>
          ) : (
            <div className="space-y-3">
              {bookmarks.map((bm) => (
                <div
                  key={bm.id}
                  className="p-4 rounded-xl bg-[#FAF7F0] dark:bg-[#141E33] border border-[#8B6424]/15 dark:border-[#C9A45C]/20"
                >
                  <div className="font-mono-num text-[11px] text-[#8B6424] dark:text-[#E2BE74] mb-1">
                    {bm.date}
                  </div>
                  <h4 className="font-display text-lg font-semibold text-[#171923] dark:text-[#F4EFE6] mb-1">
                    {bm.title}
                  </h4>
                  <p className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9] line-clamp-2 mb-3">
                    {bm.summary}
                  </p>
                  <div className="flex items-center justify-between text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        onNavigateToEras();
                        onClose();
                      }}
                      className="text-[#8B6424] dark:text-[#E2BE74] underline cursor-pointer"
                    >
                      Тарауға өту
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveBookmark(bm)}
                      className="text-[#6B6F7B] hover:text-rose-500 cursor-pointer"
                    >
                      Өшіру
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface WorkspaceToolbarProps {
  darkMode: boolean;
  onToggleTheme: () => void;
  readingMode: boolean;
  onToggleReadingMode: () => void;
  presentationMode: boolean;
  onTogglePresentationMode: () => void;
  muted: boolean;
  onToggleMute: () => void;
  bookmarkCount: number;
  onOpenBookmarks: () => void;
  onOpenSearch: () => void;
}

export const WorkspaceToolbar: React.FC<WorkspaceToolbarProps> = ({
  darkMode,
  onToggleTheme,
  readingMode,
  onToggleReadingMode,
  presentationMode,
  onTogglePresentationMode,
  muted,
  onToggleMute,
  bookmarkCount,
  onOpenBookmarks,
  onOpenSearch,
}) => {
  return (
    <div className="border-b border-[#8B6424]/20 dark:border-[#C9A45C]/20 bg-[#EFE8D9]/80 dark:bg-[#0B111F]/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-medium text-[#4A4E5A] dark:text-[#C7BFA9]">
          Мұражай баптаулары мен оқу құралдары
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-white dark:bg-[#131C2E] border border-[#8B6424]/25 dark:border-[#C9A45C]/25 whitespace-nowrap cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            Іздеу
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-white dark:bg-[#131C2E] border border-[#8B6424]/25 dark:border-[#C9A45C]/25 whitespace-nowrap cursor-pointer"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5 text-[#E2BE74]" /> : <Moon className="w-3.5 h-3.5" />}
            {darkMode ? 'Күндізгі режім' : 'Түнгі режім'}
          </button>

          <button
            type="button"
            onClick={onToggleReadingMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border whitespace-nowrap cursor-pointer ${
              readingMode
                ? 'bg-[#8B6424] text-white border-[#8B6424] dark:bg-[#C9A45C] dark:text-[#080D18]'
                : 'bg-white dark:bg-[#131C2E] border-[#8B6424]/25 dark:border-[#C9A45C]/25'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Оқу режимі
          </button>

          <button
            type="button"
            onClick={onTogglePresentationMode}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border whitespace-nowrap cursor-pointer ${
              presentationMode
                ? 'bg-[#8B6424] text-white border-[#8B6424] dark:bg-[#C9A45C] dark:text-[#080D18]'
                : 'bg-white dark:bg-[#131C2E] border-[#8B6424]/25 dark:border-[#C9A45C]/25'
            }`}
          >
            <MonitorPlay className="w-3.5 h-3.5" />
            Таныстырылым
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-white dark:bg-[#131C2E] border border-[#8B6424]/25 dark:border-[#C9A45C]/25 whitespace-nowrap cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#C9A45C]" />}
            {muted ? 'Дыбыс өшірулі' : 'Дыбыс қосулы'}
          </button>

          <button
            type="button"
            onClick={onOpenBookmarks}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-white dark:bg-[#131C2E] border border-[#8B6424]/25 dark:border-[#C9A45C]/25 whitespace-nowrap cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5 text-[#C9A45C]" />
            Бетбелгі ({bookmarkCount})
          </button>
        </div>
      </div>
    </div>
  );
};

export const FloatingNavigation: React.FC<{
  onNavigate: (id: string) => void;
  onOpenSearch: () => void;
}> = ({ onNavigate, onOpenSearch }) => {
  return (
    <nav
      aria-label="Қалқымалы жылдам мәзір"
      className="non-essential-chrome fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-1 p-1.5 rounded-xl bg-[#0E1525]/92 text-[#F4EFE6] border border-[#C9A45C]/35 shadow-xl backdrop-blur-md"
    >
      {[
        { id: 'eras', label: 'Дәуірлер' },
        { id: 'museum', label: 'Мұражай' },
        { id: 'map', label: 'Карта' },
        { id: 'explore', label: 'Ойын & Тест' },
        { id: 'assistant', label: 'Тарихшы AI' },
      ].map((item) => (
        <button
          key={item.id}
          type="button"
          onClick={() => onNavigate(item.id)}
          className="px-2.5 py-1.5 text-[11px] font-medium rounded-lg hover:bg-[#C9A45C]/20 hover:text-[#E2BE74] transition-colors whitespace-nowrap cursor-pointer"
        >
          {item.label}
        </button>
      ))}
      <button
        type="button"
        onClick={onOpenSearch}
        aria-label="Іздеу"
        className="p-1.5 rounded-lg hover:bg-[#C9A45C]/20 text-[#E2BE74] cursor-pointer"
      >
        <Search className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Жоғарыға көтерілу"
        className="p-1.5 rounded-lg hover:bg-[#C9A45C]/20 text-[#E2BE74] cursor-pointer"
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
    </nav>
  );
};
