import React, { useState } from 'react';
import { Award, CheckCircle2, Compass, Flame, GitBranch, Printer, SearchCode, ShieldCheck, Swords } from 'lucide-react';
import {
  BADGE_DEFINITIONS,
  BATTLE_CHRONICLES,
  DETECTIVE_LEVELS,
  GENEALOGY_NODES,
  HISTORICAL_MISSIONS,
  LIBERATION_UPRISINGS,
  QUIZ_QUESTIONS,
} from '../data/interactiveModules';
import { EraId } from '../types/history';
import { MuseumVisual } from './MuseumVisual';
import { soundEngine } from '../utils/sound';

interface InteractiveGamesAndGenealogyProps {
  exploredEras: EraId[];
  solvedDetectiveIds: string[];
  onSolveDetective: (id: string) => void;
  completedMissionIds: string[];
  onCompleteMission: (id: string) => void;
  quizBestScore: number;
  onFinishQuiz: (scorePercent: number) => void;
}

export const InteractiveGamesAndGenealogy: React.FC<InteractiveGamesAndGenealogyProps> = ({
  exploredEras,
  solvedDetectiveIds,
  onSolveDetective,
  completedMissionIds,
  onCompleteMission,
  quizBestScore,
  onFinishQuiz,
}) => {
  // Детектив ойыны
  const [activeDetIndex, setActiveDetIndex] = useState(0);
  const [detChoice, setDetChoice] = useState<number | null>(null);
  const [detFeedback, setDetFeedback] = useState<string>('');

  // Тарихи миссиялар
  const [missionSelections, setMissionSelections] = useState<Record<string, number>>({});

  // Хандар шежіресі
  const [selectedRulerId, setSelectedRulerId] = useState<string>('kerey');

  // Білім тесті және сертификат
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [visitorName, setVisitorName] = useState('Айсұлу Серікқызы');

  const currentDet = DETECTIVE_LEVELS[activeDetIndex];
  const activeRuler =
    GENEALOGY_NODES.find((g) => g.id === selectedRulerId) ?? GENEALOGY_NODES[0];

  const handleCheckDetective = () => {
    if (detChoice === null) return;
    if (detChoice === currentDet.correctIndex) {
      soundEngine.playAchievement();
      onSolveDetective(currentDet.id);
      setDetFeedback(currentDet.explanation);
    } else {
      soundEngine.playChime(280, 0.2);
      setDetFeedback('Айғақтарды қайта тексеріп көріңіз — дұрыс жауап нақты археологиялық немесе жазба дерекке сүйенеді.');
    }
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    QUIZ_QUESTIONS.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    });
    const percent = Math.round((correctCount / QUIZ_QUESTIONS.length) * 100);
    setQuizSubmitted(true);
    onFinishQuiz(percent);
    if (percent >= 70) {
      soundEngine.playAchievement();
    } else {
      soundEngine.playChime(440, 0.2);
    }
  };

  const earnedBadges = {
    eras_3: exploredEras.length >= 3,
    detective_all: solvedDetectiveIds.length >= DETECTIVE_LEVELS.length,
    missions_done: completedMissionIds.length >= HISTORICAL_MISSIONS.length,
    quiz_passed: quizBestScore >= 70,
  } as Record<string, boolean>;

  const totalEarned = BADGE_DEFINITIONS.filter((b) => earnedBadges[b.requirementKey]).length;

  return (
    <div>
      {/* 4. ТАРИХИ ДЕТЕКТИВ ОЙЫНЫ */}
      <section
        id="explore"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
              07. ТАРИХИ ДЕТЕКТИВ ОЙЫНЫ · {solvedDetectiveIds.length}/{DETECTIVE_LEVELS.length} ІС АШЫЛДЫ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
              Айғақтарды зерттеп, тарихи құпияны ашыңыз
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {DETECTIVE_LEVELS.map((lvl, idx) => {
              const unlocked = idx === 0 || solvedDetectiveIds.includes(DETECTIVE_LEVELS[idx - 1].id);
              const solved = solvedDetectiveIds.includes(lvl.id);
              return (
                <button
                  key={lvl.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => {
                    setActiveDetIndex(idx);
                    setDetChoice(null);
                    setDetFeedback('');
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md whitespace-nowrap transition-colors ${
                    idx === activeDetIndex
                      ? 'bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18] cursor-pointer'
                      : unlocked
                        ? 'bg-[#EFE8D9] dark:bg-[#131C2E] text-[#171923] dark:text-[#E8DFCE] cursor-pointer'
                        : 'bg-black/10 dark:bg-white/5 text-[#6B6F7B] opacity-50 cursor-not-allowed'
                  }`}
                >
                  {lvl.levelNumber}-деңгей {solved ? '(Ашылды)' : !unlocked ? '(Құлыптаулы)' : ''}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl p-6 sm:p-8 bg-white dark:bg-[#101829] border border-[#8B6424]/25 dark:border-[#C9A45C]/30">
          <div className="flex items-center gap-2 text-xs font-mono-num text-[#8B6424] dark:text-[#C9A45C] mb-2">
            <SearchCode className="w-4 h-4" />
            <span>{currentDet.eraLabel}</span>
          </div>
          <h3 className="font-display text-2xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2">
            {currentDet.title}
          </h3>
          <p className="text-sm text-[#3B3F4C] dark:text-[#D5CEBC] mb-6 max-w-3xl">
            {currentDet.briefing}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
            {currentDet.clues.map((clue) => (
              <div
                key={clue.id}
                className="flex gap-4 p-4 rounded-xl bg-[#FAF7F0] dark:bg-[#141D30] border border-[#8B6424]/15 dark:border-[#C9A45C]/20"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0">
                  <MuseumVisual assetKey={clue.visual} alt={clue.label} />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-[#171923] dark:text-[#F4EFE6] mb-1">
                    {clue.label}
                  </h4>
                  <p className="text-xs leading-relaxed text-[#4A4E5A] dark:text-[#C7BFA9]">
                    {clue.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-5 border-t border-[#8B6424]/15 dark:border-[#C9A45C]/20">
            <p className="text-sm font-semibold text-[#171923] dark:text-[#F4EFE6] mb-3">
              {currentDet.question}
            </p>
            <div className="space-y-2 mb-4">
              {currentDet.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDetChoice(idx)}
                  className={`w-full text-left px-4 py-3 text-sm rounded-lg border transition-colors cursor-pointer ${
                    detChoice === idx
                      ? 'border-[#C9A45C] bg-[#C9A45C]/15 text-[#171923] dark:text-[#F4EFE6] font-medium'
                      : 'border-[#8B6424]/20 dark:border-[#C9A45C]/20 hover:border-[#C9A45C]/60'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCheckDetective}
                disabled={detChoice === null}
                className="px-5 py-2.5 text-xs font-semibold rounded-md bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18] disabled:opacity-40 cursor-pointer"
              >
                Шешімді тексеру
              </button>
              <span className="text-xs text-[#6B6F7B] dark:text-[#A89F8A]">
                Дереккөз: {currentDet.source}
              </span>
            </div>

            {detFeedback && (
              <div className="mt-4 p-4 rounded-lg bg-[#EFE8D9] dark:bg-[#162138] text-sm text-[#171923] dark:text-[#F4EFE6]">
                {detFeedback}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 8. ТАРИХИ МИССИЯЛАР */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20">
        <div className="mb-8">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
            08. ТАРИХИ МИССИЯЛАР · {completedMissionIds.length}/{HISTORICAL_MISSIONS.length} ОРЫНДАЛДЫ
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
            Тарихи таңдау және шешім қабылдау
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {HISTORICAL_MISSIONS.map((mis) => {
            const chosenIdx = missionSelections[mis.id];
            const chosen = chosenIdx !== undefined ? mis.choices[chosenIdx] : null;
            return (
              <article
                key={mis.id}
                className="rounded-2xl overflow-hidden bg-white dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25 flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 relative">
                    <MuseumVisual assetKey={mis.visual} alt={mis.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <span className="font-mono-num text-xs text-[#E2BE74]">{mis.year}</span>
                      <h3 className="font-display text-xl font-semibold leading-snug">
                        {mis.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    <p className="text-xs leading-relaxed text-[#3B3F4C] dark:text-[#D5CEBC]">
                      {mis.context}
                    </p>
                    <p className="text-xs font-semibold text-[#171923] dark:text-[#F4EFE6]">
                      {mis.dilemma}
                    </p>
                    <div className="space-y-2">
                      {mis.choices.map((ch, idx) => (
                        <button
                          key={ch.label}
                          type="button"
                          onClick={() => {
                            setMissionSelections((prev) => ({ ...prev, [mis.id]: idx }));
                            if (ch.isHistoricalChoice) {
                              soundEngine.playAchievement();
                              onCompleteMission(mis.id);
                            } else {
                              soundEngine.playChime(320, 0.16);
                            }
                          }}
                          className={`w-full text-left p-3 text-xs rounded-lg border transition-colors cursor-pointer ${
                            chosenIdx === idx
                              ? ch.isHistoricalChoice
                                ? 'border-emerald-500 bg-emerald-500/10 text-[#171923] dark:text-[#F4EFE6]'
                                : 'border-amber-500 bg-amber-500/10 text-[#171923] dark:text-[#F4EFE6]'
                              : 'border-[#8B6424]/20 dark:border-[#C9A45C]/20 hover:border-[#C9A45C]/60'
                          }`}
                        >
                          {ch.label}
                        </button>
                      ))}
                    </div>

                    {chosen && (
                      <div className="p-3 rounded-lg bg-[#FAF7F0] dark:bg-[#141D30] text-xs leading-relaxed">
                        <p className="font-semibold text-[#8B6424] dark:text-[#E2BE74] mb-1">
                          {chosen.isHistoricalChoice ? 'Расталған тарихи шешім' : 'Тарихи салыстыру'}
                        </p>
                        <p className="text-[#2D313D] dark:text-[#D5CEBC] mb-2">{chosen.outcome}</p>
                        <p className="italic text-[#5A5E6B] dark:text-[#A89F8A]">
                          Тағылым: {mis.historicalLesson}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <div className="px-5 py-3 border-t border-[#8B6424]/10 dark:border-[#C9A45C]/15 text-[11px] text-[#6B6F7B] dark:text-[#A89F8A]">
                  Дереккөз: {mis.source}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ҰЛЫ ШАЙҚАСТАР ХРОНИКАСЫ */}
      <section
        id="battles"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20"
      >
        <div className="mb-8">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
            08B. ЕРЛІК ШЕЖІРЕСІ · ТАРИХИ ШАЙҚАСТАР
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-3">
            Қазақстан тарихындағы ұлы шайқастар хроникасы
          </h2>
          <p className="text-sm text-[#4A4E5A] dark:text-[#C7BFA9] max-w-3xl">
            Атлахтан Аңырақай мен Ақмола бекінісіне дейінгі ел тағдырын шешкен тарихи шайқастар, қолбасшылар және әскери тактика деректері.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BATTLE_CHRONICLES.map((bat) => (
            <article
              key={bat.id}
              className="rounded-2xl overflow-hidden bg-white dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25 flex flex-col justify-between"
            >
              <div>
                <div className="h-44 relative">
                  <MuseumVisual assetKey={bat.visual} alt={bat.name} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <div className="flex items-center gap-1.5 font-mono-num text-[11px] text-[#E2BE74]">
                      <Swords className="w-3.5 h-3.5" />
                      <span>{bat.year} · {bat.location}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold leading-snug">
                      {bat.name}
                    </h3>
                  </div>
                </div>
                <div className="p-5 space-y-2.5 text-xs">
                  <p className="text-sm leading-relaxed text-[#2D313D] dark:text-[#D5CEBC]">
                    {bat.summary}
                  </p>
                  <p className="text-[#4A4E5A] dark:text-[#C7BFA9]">
                    <strong className="text-[#8B6424] dark:text-[#E2BE74]">Қолбасшылар:</strong>{' '}
                    {bat.commanders}
                  </p>
                  <p className="text-[#4A4E5A] dark:text-[#C7BFA9]">
                    <strong className="text-[#171923] dark:text-[#F4EFE6]">Қарсылас тарап:</strong>{' '}
                    {bat.opponents}
                  </p>
                  <p className="text-[#4A4E5A] dark:text-[#C7BFA9]">
                    <strong className="text-[#171923] dark:text-[#F4EFE6]">Нәтижесі:</strong>{' '}
                    {bat.outcome}
                  </p>
                  <p className="text-[#4A4E5A] dark:text-[#C7BFA9]">
                    <strong className="text-[#8B6424] dark:text-[#E2BE74]">Маңызы:</strong>{' '}
                    {bat.significance}
                  </p>
                </div>
              </div>
              <div className="px-5 py-3 border-t border-[#8B6424]/10 dark:border-[#C9A45C]/15 text-[11px] text-[#6B6F7B] dark:text-[#A89F8A]">
                Дереккөз: {bat.source}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ҰЛТ-АЗАТТЫҚ КӨТЕРІЛІСТЕР ЖӘНЕ СЫРЫМ ДАТҰЛЫ */}
      <section
        id="uprisings"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20"
      >
        <div className="mb-8">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
            08C. БОСТАНДЫҚ ЖОЛЫНДАҒЫ КҮРЕС · XVIII–XX ҒҒ.
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-3">
            Сырым Датұлы және Ұлт-азаттық көтерілістер
          </h2>
          <p className="text-sm text-[#4A4E5A] dark:text-[#C7BFA9] max-w-3xl">
            Отаршылдық саясатқа, жердің тартып алынуына және халық құқығының бұзылуына қарсы 1783 жылдан 1916 жылға дейін үзілмей жалғасқан азаттық қозғалыстарының шежіресі.
          </p>
        </div>

        {/* Сырым Датұлы көтерілісі — басты көркем картина және деректер */}
        {(() => {
          const syrym = LIBERATION_UPRISINGS[0];
          return (
            <div className="rounded-2xl overflow-hidden bg-white dark:bg-[#101829] border border-[#8B6424]/25 dark:border-[#C9A45C]/30 mb-8 grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 min-h-[280px] relative">
                <MuseumVisual
                  assetKey={syrym.visual}
                  alt={syrym.title}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="font-mono-num text-xs text-[#E2BE74]">
                    {syrym.period} · {syrym.region}
                  </span>
                  <h3 className="font-display text-2xl font-semibold leading-snug">
                    Сырым Датұлы (1742–1802 жж.)
                  </h3>
                </div>
              </div>
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#8B6424] dark:text-[#E2BE74] mb-2">
                    <Flame className="w-4 h-4" />
                    <span>КІШІ ЖҮЗДЕГІ 14 ЖЫЛДЫҚ ҰЛТ-АЗАТТЫҚ КӨТЕРІЛІС</span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-3">
                    {syrym.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2D313D] dark:text-[#D5CEBC] mb-4">
                    {syrym.summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div className="p-3 rounded-lg bg-[#FAF7F0] dark:bg-[#141D30]">
                      <strong className="block text-[#8B6424] dark:text-[#E2BE74] mb-1">Көтеріліс себептері</strong>
                      <span className="text-[#3B3F4C] dark:text-[#C7BFA9]">{syrym.causes}</span>
                    </div>
                    <div className="p-3 rounded-lg bg-[#FAF7F0] dark:bg-[#141D30]">
                      <strong className="block text-[#8B6424] dark:text-[#E2BE74] mb-1">Нәтижесі мен реформасы</strong>
                      <span className="text-[#3B3F4C] dark:text-[#C7BFA9]">{syrym.outcome}</span>
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#8B6424]/15 dark:border-[#C9A45C]/20 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B6F7B] dark:text-[#A89F8A]">
                  <span>Тарихи маңызы: {syrym.significance}</span>
                  <span>Дереккөз: {syrym.source}</span>
                </div>
              </div>
            </div>
          );
        })()}

        {/* Басқа да ірі ұлт-азаттық көтерілістер */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIBERATION_UPRISINGS.slice(1).map((up) => (
            <article
              key={up.id}
              className="rounded-2xl overflow-hidden bg-white dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25 flex flex-col justify-between"
            >
              <div>
                <div className="h-48 relative">
                  <MuseumVisual assetKey={up.visual} alt={up.title} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/25 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <span className="font-mono-num text-[11px] text-[#E2BE74]">
                      {up.period} · {up.region}
                    </span>
                    <h3 className="font-display text-xl font-semibold leading-snug">
                      {up.title}
                    </h3>
                  </div>
                </div>
                <div className="p-5 space-y-2.5 text-xs">
                  <p className="text-sm leading-relaxed text-[#2D313D] dark:text-[#D5CEBC]">
                    {up.summary}
                  </p>
                  <p className="text-[#4A4E5A] dark:text-[#C7BFA9]">
                    <strong className="text-[#8B6424] dark:text-[#E2BE74]">Басшылары:</strong>{' '}
                    {up.leaders}
                  </p>
                  <p className="text-[#4A4E5A] dark:text-[#C7BFA9]">
                    <strong className="text-[#171923] dark:text-[#F4EFE6]">Негізгі себебі:</strong>{' '}
                    {up.causes}
                  </p>
                  <p className="text-[#4A4E5A] dark:text-[#C7BFA9]">
                    <strong className="text-[#171923] dark:text-[#F4EFE6]">Нәтижесі:</strong>{' '}
                    {up.outcome}
                  </p>
                </div>
              </div>
              <div className="px-5 py-3 border-t border-[#8B6424]/10 dark:border-[#C9A45C]/15 text-[11px] text-[#6B6F7B] dark:text-[#A89F8A]">
                Дереккөз: {up.source}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 13. ТАРИХИ ШЕЖІРЕ (ҚАЗАҚ ХАНДАРЫНЫҢ ӘУЛЕТТІК ТІЗБЕГІ) */}
      <section
        id="genealogy"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20"
      >
        <div className="mb-8">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
            09. ТАРИХИ ШЕЖІРЕ · ҒЫЛЫМИ НЕГІЗДЕЛГЕН ГЕНЕАЛОГИЯ ({GENEALOGY_NODES.length} БИЛЕУШІ)
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-3">
            Қазақ хандары мен билеушілерінің шежіресі
          </h2>
          <p className="text-sm text-[#4A4E5A] dark:text-[#C7BFA9] max-w-3xl">
            Тек тарихи жазба дереккөздерде («Тарих-и Рашиди», «Жамиғ ат-тауарих», мұрағат актілері) расталған әулеттік сабақтастық. Төмендегі шежіре ағашындағы немесе кезеңдердегі кез келген ханды басып, толық деректі ашыңыз.
          </p>
        </div>

        {/* Интерактивті визуалды шежіре сызбасы (SVG Lineage Diagram) */}
        <div className="mb-8 p-4 sm:p-6 rounded-2xl bg-[#0B111F] border border-[#C9A45C]/30 text-[#F4EFE6] overflow-x-auto">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E2BE74] mb-4">
            <GitBranch className="w-4 h-4" />
            <span>ТӨРЕ ӘУЛЕТІНІҢ ГЕНЕАЛОГИЯЛЫҚ АҒАШЫ (ТІКЕЛЕЙ САБАҚТАСТЫҚ СЫЗБАСЫ)</span>
          </div>
          <svg
            viewBox="0 0 960 445"
            className="w-full min-w-[780px] h-auto select-none"
            role="img"
            aria-label="Қазақ хандарының генеалогиялық шежіре сызбасы"
          >
            {/* Байланыс сызықтары */}
            <g stroke="#C9A45C" strokeOpacity="0.45" strokeWidth="1.6" fill="none">
              {/* Жошы -> Орыс */}
              <path d="M490 40 L490 62" />
              {/* Орыс -> Керей, Барақ */}
              <path d="M490 92 L490 103 L260 103 L260 114" />
              <path d="M490 103 L560 103 L560 114" />
              {/* Керей -> Бұрындық */}
              <path d="M260 144 L260 156 L110 156 L110 168" />
              {/* Барақ -> Жәнібек */}
              <path d="M560 144 L560 168" />
              {/* Жәнібек -> Қасым, Шығай, Әбілқайыр */}
              <path d="M560 198 L560 212 L240 212 L240 226" />
              <path d="M560 212 L560 226" />
              <path d="M560 212 L840 212 L840 226" strokeDasharray="4 3" />
              {/* Қасым -> Хақназар */}
              <path d="M240 256 L240 286" />
              {/* Шығай -> Тәуекел & Есім */}
              <path d="M560 256 L560 271 L410 271 L410 286" />
              <path d="M560 271 L590 271 L590 286" />
              {/* Әбілқайыр -> Бөкей -> Жәңгір Бөкейұлы */}
              <path d="M840 256 L840 286" strokeDasharray="4 3" />
              <path d="M840 316 L840 346" />
              {/* Есім -> Салқам Жәңгір -> Тәуке */}
              <path d="M590 316 L590 331 L410 331 L410 346" />
              <path d="M410 376 L410 404" />
              {/* Уәли-Бақы тармағы -> Абылай -> Кенесары */}
              <path d="M590 316 L590 346" strokeDasharray="4 3" />
              <path d="M590 376 L590 404" strokeDasharray="4 3" />
            </g>

            {[
              { id: 'joshy', x: 425, y: 10, label: 'Жошы хан' },
              { id: 'orys', x: 425, y: 62, label: 'Орыс хан' },
              { id: 'kerey', x: 195, y: 114, label: 'Керей хан' },
              { id: 'baraq', x: 495, y: 114, label: 'Барақ хан' },
              { id: 'burunduq', x: 45, y: 168, label: 'Бұрындық хан' },
              { id: 'zhanibek', x: 495, y: 168, label: 'Әз-Жәнібек хан' },
              { id: 'qasym', x: 175, y: 226, label: 'Қасым хан' },
              { id: 'shygai', x: 495, y: 226, label: 'Шығай хан' },
              { id: 'abilqaiyr', x: 775, y: 226, label: 'Әбілқайыр хан' },
              { id: 'haqnazar', x: 175, y: 286, label: 'Хақназар хан' },
              { id: 'tauekel', x: 345, y: 286, label: 'Тәуекел хан' },
              { id: 'esim', x: 525, y: 286, label: 'Есім хан' },
              { id: 'bokey', x: 775, y: 286, label: 'Бөкей хан' },
              { id: 'zhangir', x: 345, y: 346, label: 'Салқам Жәңгір' },
              { id: 'abylai', x: 525, y: 346, label: 'Абылай хан' },
              { id: 'zhangir_bokey', x: 775, y: 346, label: 'Жәңгір Бөкейұлы' },
              { id: 'tauke', x: 345, y: 404, label: 'Тәуке хан' },
              { id: 'kenesary', x: 525, y: 404, label: 'Кенесары хан' },
            ].map((item) => {
              const active = selectedRulerId === item.id;
              return (
                <g
                  key={item.id}
                  onClick={() => {
                    soundEngine.playChime(580, 0.1);
                    setSelectedRulerId(item.id);
                  }}
                  className="cursor-pointer"
                >
                  <rect
                    x={item.x}
                    y={item.y}
                    width="130"
                    height="30"
                    rx="6"
                    fill={active ? '#C9A45C' : '#141D30'}
                    stroke="#C9A45C"
                    strokeOpacity={active ? 1 : 0.45}
                    strokeWidth={active ? 2 : 1}
                  />
                  <text
                    x={item.x + 65}
                    y={item.y + 19}
                    textAnchor="middle"
                    fill={active ? '#080D18' : '#F4EFE6'}
                    fontSize="11"
                    fontWeight="600"
                  >
                    {item.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-4">
            {[
              { label: 'Түпкі бастау және Ақ Орда', ids: ['joshy', 'orys', 'baraq'] },
              { label: 'Қазақ хандығының негізін қалаушылар және алғашқы хандар', ids: ['kerey', 'zhanibek', 'burunduq'] },
              { label: 'XVI ғасыр: Хандықтың күшею дәуірі', ids: ['qasym', 'haqnazar', 'shygai', 'tauekel'] },
              { label: 'XVII–XVIII ғғ. Хандар ордасы (Салқам Жәңгір — Тәуке — Әбілмәмбет)', ids: ['esim', 'zhangir', 'tauke', 'bolat', 'sameke', 'abilmambet'] },
              { label: 'XVIII–XIX ғғ. Үш жүз, Кіші жүз, Бөкей Ордасы және Азаттық хандары', ids: ['abilqaiyr', 'bokey', 'zhangir_bokey', 'abylai', 'kenesary'] },
            ].map((tier) => (
              <div
                key={tier.label}
                className="p-4 rounded-xl bg-[#FAF7F0] dark:bg-[#0E1525] border border-[#8B6424]/20 dark:border-[#C9A45C]/20"
              >
                <div className="text-xs font-semibold text-[#8B6424] dark:text-[#C9A45C] mb-3">
                  {tier.label}
                </div>
                <div className="flex flex-wrap gap-3">
                  {tier.ids.map((id) => {
                    const node = GENEALOGY_NODES.find((n) => n.id === id);
                    if (!node) return null;
                    const active = node.id === selectedRulerId;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playChime(560, 0.1);
                          setSelectedRulerId(node.id);
                        }}
                        className={`text-left px-4 py-3 rounded-lg border transition-all cursor-pointer ${
                          active
                            ? 'bg-[#8B6424] text-white border-[#8B6424] dark:bg-[#C9A45C] dark:text-[#080D18] dark:border-[#C9A45C]'
                            : 'bg-white dark:bg-[#141D30] text-[#171923] dark:text-[#F4EFE6] border-[#8B6424]/20 dark:border-[#C9A45C]/25 hover:border-[#C9A45C]'
                        }`}
                      >
                        <div className="font-display text-lg font-semibold leading-tight">
                          {node.name}
                        </div>
                        <div className="font-mono-num text-[11px] opacity-80 mt-0.5">
                          {node.reign}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4 rounded-2xl overflow-hidden bg-white dark:bg-[#101829] border border-[#8B6424]/25 dark:border-[#C9A45C]/30">
            <div className="h-44 relative">
              <MuseumVisual assetKey="painting_khans" alt={activeRuler.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <p className="font-mono-num text-[11px] text-[#E2BE74]">
                  {activeRuler.branch} · {activeRuler.reign}
                </p>
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-display text-3xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-1">
                {activeRuler.name}
              </h3>
              <p className="text-xs font-medium text-[#6B6F7B] dark:text-[#A89F8A] mb-4">
                {activeRuler.title}
              </p>
              <p className="text-sm leading-relaxed text-[#2D313D] dark:text-[#D5CEBC] mb-5">
                {activeRuler.summary}
              </p>
              {activeRuler.parentId && (
                <p className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9] mb-3">
                  Ата-тектік байланыс:{' '}
                  <button
                    type="button"
                    onClick={() => setSelectedRulerId(activeRuler.parentId!)}
                    className="underline text-[#8B6424] dark:text-[#E2BE74] cursor-pointer"
                  >
                    {GENEALOGY_NODES.find((n) => n.id === activeRuler.parentId)?.name}
                  </button>{' '}
                  әулетінен
                </p>
              )}
              <p className="text-[11px] text-[#6B6F7B] dark:text-[#A89F8A] pt-3 border-t border-[#8B6424]/15 dark:border-[#C9A45C]/20">
                Дереккөз: {activeRuler.source}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. ЖЕТІСТІКТЕР, ҚОРЫТЫНДЫ ТЕСТ ЖӘНЕ ТАНЫМДЫҚ СЕРТИФИКАТ */}
      <section
        id="quiz"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20"
      >
        <div className="mb-8">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
            10. БІЛІМ ТЕКСЕРУ, ЖЕТІСТІК БЕЛГІЛЕРІ ЖӘНЕ СЕРТИФИКАТ · {QUIZ_QUESTIONS.length} СҰРАҚ
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
            Ықшам қорытынды тест және мұражай сертификаты
          </h2>
        </div>

        {/* Жетістік белгілері */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {BADGE_DEFINITIONS.map((badge) => {
            const unlocked = earnedBadges[badge.requirementKey];
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-xl border transition-colors ${
                  unlocked
                    ? 'bg-[#C9A45C]/15 border-[#C9A45C] text-[#171923] dark:text-[#F4EFE6]'
                    : 'bg-[#FAF7F0] dark:bg-[#0E1525] border-[#8B6424]/15 dark:border-[#C9A45C]/15 opacity-75'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Award className={`w-5 h-5 ${unlocked ? 'text-[#C9A45C]' : 'text-[#6B6F7B]'}`} />
                  <span className="font-mono-num text-[11px]">
                    {unlocked ? 'Иеленді' : 'Күтілуде'}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold mb-1">{badge.title}</h3>
                <p className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9]">{badge.description}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Тест сұрақтары */}
          <div className="lg:col-span-7 space-y-4">
            {QUIZ_QUESTIONS.map((q, idx) => {
              const selected = quizAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-5 rounded-xl bg-white dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25"
                >
                  <p className="text-sm font-semibold text-[#171923] dark:text-[#F4EFE6] mb-3">
                    {idx + 1}. {q.question}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isPicked = selected === optIdx;
                      const showCorrect = quizSubmitted && optIdx === q.correctIndex;
                      const showWrong = quizSubmitted && isPicked && optIdx !== q.correctIndex;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            if (!quizSubmitted) {
                              setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            }
                          }}
                          className={`w-full text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors cursor-pointer ${
                            showCorrect
                              ? 'border-emerald-500 bg-emerald-500/15'
                              : showWrong
                                ? 'border-rose-500 bg-rose-500/15'
                                : isPicked
                                  ? 'border-[#C9A45C] bg-[#C9A45C]/15'
                                  : 'border-[#8B6424]/20 dark:border-[#C9A45C]/20 hover:border-[#C9A45C]/60'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
                    <p className="mt-3 text-xs text-[#4A4E5A] dark:text-[#C7BFA9]">
                      {q.explanation} (Дереккөз: {q.source})
                    </p>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleSubmitQuiz}
                className="px-6 py-3 text-sm font-semibold rounded-md bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18] cursor-pointer"
              >
                Нәтижені тексеру
              </button>
              {quizSubmitted && (
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="px-4 py-3 text-xs font-medium rounded-md border border-[#C9A45C]/40 cursor-pointer"
                >
                  Тестті қайта тапсыру
                </button>
              )}
              {quizBestScore > 0 && (
                <span className="font-mono-num text-sm font-semibold text-[#8B6424] dark:text-[#E2BE74]">
                  Үздік нәтиже: {quizBestScore}%
                </span>
              )}
            </div>
          </div>

          {/* ИНТЕРАКТИВТІ ТАНЫМДЫҚ СЕРТИФИКАТ */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-xl bg-[#FAF7F0] dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25">
              <label
                htmlFor="cert-name"
                className="block text-xs font-semibold text-[#8B6424] dark:text-[#C9A45C] mb-2"
              >
                Сертификат иесінің аты-жөні:
              </label>
              <input
                id="cert-name"
                type="text"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                placeholder="Аты-жөніңізді жазыңыз"
                className="w-full px-3.5 py-2 text-sm rounded-md bg-white dark:bg-[#080D18] border border-[#8B6424]/30 dark:border-[#C9A45C]/30 focus:outline-none focus:border-[#C9A45C]"
              />
            </div>

            <div
              id="certificate-printable"
              className="p-6 sm:p-8 rounded-2xl bg-[#FBF8F1] text-[#171923] border-2 border-[#C9A45C] relative overflow-hidden"
            >
              <div className="border border-[#C9A45C]/50 p-5 rounded-xl text-center">
                <div className="flex justify-center mb-3">
                  {quizBestScore >= 70 ? (
                    <CheckCircle2 className="w-8 h-8 text-[#8B6424]" />
                  ) : (
                    <Compass className="w-8 h-8 text-[#8B6424]" />
                  )}
                </div>
                <p className="text-[11px] tracking-[0.25em] uppercase text-[#8B6424] font-semibold mb-2">
                  QAZAQSTAN — TIME GATE ЦИФРЛЫҚ МУЗЕЙІ
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2">
                  ТАНЫМДЫҚ СЕРТИФИКАТ
                </h3>
                <p className="text-xs text-[#4A4E5A] mb-4">
                  Осы сертификат Қазақстан тарихының уақыт қақпасы бағдарламасын сәтті меңгергені үшін беріледі:
                </p>
                <p className="font-display text-2xl font-semibold text-[#8B6424] border-b border-[#C9A45C]/50 pb-2 mb-4">
                  {visitorName.trim() || 'Құрметті зерттеуші'}
                </p>

                <div className="grid grid-cols-2 gap-3 text-xs text-left bg-[#F2EBD9] p-3 rounded-lg mb-4">
                  <div>
                    <span className="text-[#6B6F7B]">Тест нәтижесі:</span>{' '}
                    <strong className="font-mono-num">{quizBestScore}%</strong>
                  </div>
                  <div>
                    <span className="text-[#6B6F7B]">Жетістіктер:</span>{' '}
                    <strong className="font-mono-num">{totalEarned}/4</strong>
                  </div>
                </div>

                {quizBestScore >= 70 ? (
                  <p className="text-xs font-semibold text-emerald-800 flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-4 h-4" />
                    Толық бекітілді — 70% межеден сәтті өттіңіз
                  </p>
                ) : (
                  <p className="text-xs text-[#6B6F7B]">
                    Сертификатты ресми белсендіру үшін тестілеуден кемінде 70% жинаңыз.
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              disabled={quizBestScore < 70}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-semibold rounded-md bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18] disabled:opacity-45 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Сертификатты басып шығару / PDF сақтау
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
