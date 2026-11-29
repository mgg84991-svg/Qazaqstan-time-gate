import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Landmark, RotateCcw, Search, Send, ShieldAlert, Sparkles } from 'lucide-react';
import {
  ARCHIVE_DOCUMENTS,
  DICTIONARY_TERMS,
  VERIFIED_KNOWLEDGE_BASE,
} from '../data/interactiveModules';
import { VisualAssetKey } from '../types/history';
import { MuseumVisual } from './MuseumVisual';
import { soundEngine } from '../utils/sound';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  dates?: string[];
  keyFigures?: string[];
  relatedTopics?: string[];
  sources?: string[];
  verificationNote?: string;
  visual?: VisualAssetKey;
  sourceMode?: 'ai' | 'knowledge-base';
}

const SUGGESTED_QUESTIONS = [
  'Қазақстан тарихы қай кезеңнен басталады?',
  'Алтын адам қай жерден табылды?',
  'Қазақ хандығы қашан құрылды?',
  'Абылай ханның тарихтағы орны қандай?',
  'Алаш қозғалысының мақсаты қандай болды?',
  'Қазақстан тәуелсіздігін қашан алды?',
  'Ұлы Жібек жолы Қазақстанға қалай әсер етті?',
  'Қазақтың әйгілі батырлары кімдер?',
  'Түркі қағанаты қандай мемлекет болды?',
];

const VISUAL_MAP: Record<string, VisualAssetKey> = {
  steppe: 'hero_steppe',
  golden_man: 'golden_man',
  turkic: 'turkic_stones',
  turkistan: 'turkistan_mausoleum',
  alash: 'alash_archive',
  astana: 'modern_astana',
};

export const ArchiveDictionaryAssistant: React.FC = () => {
  const [dictQuery, setDictQuery] = useState('');
  const [aiConfigured, setAiConfigured] = useState<boolean | null>(null);
  const [kbFilter, setKbFilter] = useState('');
  const [questionInput, setQuestionInput] = useState('');
  const [loadingAi, setLoadingAi] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'assistant',
      text: 'Сәлеметсіз бе! Мен — «Тарихшы AI». Қазақстан тарихының сақ дәуірінен тәуелсіздікке дейінгі кез келген кезеңі, тұлғалары мен жәдігерлері туралы сұрақ қойыңыз. Барлық жауаптар тек расталған тарихи дереккөздерге сүйенеді.',
      relatedTopics: SUGGESTED_QUESTIONS.slice(0, 3),
      sources: ['e-history.kz', 'ҚР Ұлттық музейі', 'ҚР Ұлттық архиві', 'UNESCO'],
      verificationNote: 'Дереккөздер мен ғылыми фактілерге негізделген анықтамалық жүйе.',
      visual: 'hero_steppe',
      sourceMode: 'knowledge-base',
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch('/api/historian/status')
      .then((res) => res.json())
      .then((data) => setAiConfigured(Boolean(data.aiConfigured)))
      .catch(() => setAiConfigured(false));
  }, []);

  const filteredTerms = DICTIONARY_TERMS.filter((t) => {
    const q = dictQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      t.term.toLowerCase().includes(q) ||
      t.definition.toLowerCase().includes(q) ||
      t.era.toLowerCase().includes(q)
    );
  });

  const filteredKnowledgeTopics = VERIFIED_KNOWLEDGE_BASE.filter((entry) => {
    const q = kbFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.question.toLowerCase().includes(q) ||
      entry.answer.toLowerCase().includes(q) ||
      entry.keywords.some((k) => k.toLowerCase().includes(q))
    );
  });

  const findLocalKnowledge = (query: string) => {
    const q = query.toLowerCase();
    let bestMatch = null as (typeof VERIFIED_KNOWLEDGE_BASE)[0] | null;
    let maxScore = 0;

    for (const entry of VERIFIED_KNOWLEDGE_BASE) {
      let score = 0;
      if (entry.question.toLowerCase() === q) score += 10;
      for (const kw of entry.keywords) {
        if (q.includes(kw.toLowerCase())) score += 3;
      }
      const words = q.split(/\s+/).filter((w) => w.length > 3);
      for (const w of words) {
        if (entry.question.toLowerCase().includes(w) || entry.answer.toLowerCase().includes(w)) {
          score += 1;
        }
      }
      if (score > maxScore) {
        maxScore = score;
        bestMatch = entry;
      }
    }

    return maxScore >= 2 ? bestMatch : null;
  };

  const handleAsk = async (rawQuestion?: string) => {
    const query = (rawQuestion ?? questionInput).trim();
    if (!query || loadingAi) return;

    soundEngine.playChime(580, 0.12);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    if (!rawQuestion) setQuestionInput('');

    // Егер серверде AI қосылған болса — /api/historian шақырамыз
    if (aiConfigured) {
      setLoadingAi(true);
      try {
        const res = await fetch('/api/historian', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question: query }),
        });
        const data = await res.json();
        if (res.ok && data.answer) {
          const aiMsg: ChatMessage = {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.answer,
            dates: data.dates,
            keyFigures: data.keyFigures,
            relatedTopics: data.relatedTopics,
            sources: data.sources,
            verificationNote: data.verificationNote,
            visual: VISUAL_MAP[data.suggestedVisual] ?? 'hero_steppe',
            sourceMode: 'ai',
          };
          setMessages((prev) => [...prev, aiMsg]);
          setLoadingAi(false);
          setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
          return;
        }
      } catch {
        // Төмендегі тексерілген дерекқорға ауысамыз
      }
      setLoadingAi(false);
    }

    // Офлайн тексерілген білім қоры (жасанды AI ретінде көрсетілмейді)
    const match = findLocalKnowledge(query);
    if (match) {
      const kbMsg: ChatMessage = {
        id: `kb-${Date.now()}`,
        role: 'assistant',
        text: match.answer,
        dates: match.dates,
        keyFigures: match.keyFigures,
        relatedTopics: match.relatedTopics,
        sources: match.sources,
        verificationNote: match.verificationNote,
        visual: VISUAL_MAP[match.suggestedVisual] ?? 'hero_steppe',
        sourceMode: 'knowledge-base',
      };
      setMessages((prev) => [...prev, kbMsg]);
    } else {
      const fallbackMsg: ChatMessage = {
        id: `fb-${Date.now()}`,
        role: 'assistant',
        text: 'Кешіріңіз, тікелей AI байланысы белсенді емес, ал сұрағыңызға нақты сәйкес келетін дайын мақала жергілікті тексерілген қордан табылмады. Төмендегі ұсынылған тақырыптардың бірін таңдаңыз немесе түйін сөзбен («Алтын адам», «Абылай хан», «Алаш», «1991») сұрап көріңіз.',
        relatedTopics: SUGGESTED_QUESTIONS.slice(0, 5),
        sources: ['e-history.kz', 'ҚР Ұлттық музейі'],
        verificationNote: 'Ойдан дерек құрастыруға тыйым салынғандықтан, тек расталған жазбалар ғана ұсынылады.',
        sourceMode: 'knowledge-base',
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    }

    setTimeout(() => chatEndRef.current?.scrollIntoView({ behavior: 'smooth' }), 100);
  };

  return (
    <div>
      {/* 9. ТАРИХИ АРХИВ */}
      <section
        id="archive"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20"
      >
        <div className="mb-8">
          <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
            11. ТАРИХИ АРХИВ · ҚҰЖАТТАР МЕН ҚОЛЖАЗБАЛАР
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
            Мұрағаттық деректер және түпнұсқа үзінділер
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ARCHIVE_DOCUMENTS.map((doc) => (
            <article
              key={doc.id}
              className="rounded-2xl overflow-hidden bg-white dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25 flex flex-col sm:flex-row"
            >
              <div className="sm:w-48 h-48 sm:h-auto shrink-0">
                <MuseumVisual assetKey={doc.visual} alt={doc.title} />
              </div>
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <p className="font-mono-num text-[11px] text-[#8B6424] dark:text-[#C9A45C] mb-1">
                    {doc.code} · {doc.docType} · {doc.date}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#171923] dark:text-[#F4EFE6] mb-2">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9] mb-3">
                    {doc.description}
                  </p>
                  <blockquote className="p-3 rounded-lg bg-[#FAF7F0] dark:bg-[#141D30] font-display italic text-sm text-[#171923] dark:text-[#F4EFE6]">
                    {doc.excerpt}
                  </blockquote>
                </div>
                <p className="text-[11px] text-[#6B6F7B] dark:text-[#A89F8A] mt-3">
                  Дереккөз: {doc.source}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. ТАРИХИ СӨЗДІК */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
              12. ТАРИХИ СӨЗДІК · ГЛОССАРИЙ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
              Тарихи терминдер мен ұғымдар анықтамалығы
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6F7B]" />
            <input
              type="text"
              value={dictQuery}
              onChange={(e) => setDictQuery(e.target.value)}
              placeholder="Термин іздеу (мысалы: қаған, жарғы)..."
              aria-label="Тарихи сөздіктен іздеу"
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-lg bg-white dark:bg-[#101829] border border-[#8B6424]/25 dark:border-[#C9A45C]/30 focus:outline-none focus:border-[#C9A45C]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTerms.map((item) => (
            <article
              key={item.term}
              className="p-5 rounded-xl bg-white dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-display text-2xl font-semibold text-[#8B6424] dark:text-[#E2BE74]">
                    {item.term}
                  </h3>
                  <span className="text-[11px] text-[#6B6F7B] dark:text-[#A89F8A]">{item.era}</span>
                </div>
                <p className="text-sm leading-relaxed text-[#2D313D] dark:text-[#D5CEBC] mb-2">
                  {item.definition}
                </p>
                <p className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9] mb-1">
                  <strong>Төркіні:</strong> {item.etymology}
                </p>
                <p className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9]">
                  <strong>Мысал:</strong> {item.example}
                </p>
              </div>
              <p className="text-[11px] text-[#6B6F7B] dark:text-[#A89F8A] mt-3 pt-2 border-t border-[#8B6424]/10 dark:border-[#C9A45C]/15">
                Дереккөз: {item.source}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* МӘДЕНИ МҰРАНЫ САҚТАУ МАҢЫЗЫ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#C9A45C]/20">
        <div className="rounded-2xl p-6 sm:p-10 bg-[#EFE8D9] dark:bg-[#101829] border border-[#8B6424]/25 dark:border-[#C9A45C]/30 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C]">
              <Landmark className="w-4 h-4" />
              <span>ҰЛТТЫҚ ЖАДЫ МЕН МҰРАНЫ ҚОРҒАУ</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
              Қазақстанның мәдени мұрасын сақтау неге маңызды?
            </h2>
            <p className="reading-prose text-sm sm:text-base leading-relaxed text-[#2D313D] dark:text-[#D5CEBC]">
              Тарихи ескерткіштер, ежелгі қолжазбалар, тас жазбалар мен археологиялық жәдігерлер — халықтың өткені мен болашағын жалғайтын тірі шежіре. Қожа Ахмет Ясауи кесенесі мен Тамғалы петроглифтерінің ЮНЕСКО қорғауына алынуы және ҚР Ұлттық музейі мен Ұлттық архивінің цифрландыру жұмыстары бұл мұраны келер ұпаққа бұрмалаусыз жеткізуге қызмет етеді.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-3.5 rounded-lg bg-white/80 dark:bg-[#141E33]">
                <div className="font-mono-num text-xl font-semibold text-[#8B6424] dark:text-[#E2BE74]">
                  6 нысан
                </div>
                <div className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9]">
                  ЮНЕСКО Бүкіләлемдік мұралар тізімінде
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-white/80 dark:bg-[#141E33]">
                <div className="font-mono-num text-xl font-semibold text-[#8B6424] dark:text-[#E2BE74]">
                  25 000+
                </div>
                <div className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9]">
                  Ресми есепке алынған тарихи-мәдени ескерткіштер
                </div>
              </div>
              <div className="p-3.5 rounded-lg bg-white/80 dark:bg-[#141E33]">
                <div className="font-mono-num text-xl font-semibold text-[#8B6424] dark:text-[#E2BE74]">
                  100% дәйек
                </div>
                <div className="text-xs text-[#4A4E5A] dark:text-[#C7BFA9]">
                  Ғылыми негізделген дереккөздерге сүйену
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 h-72 sm:h-80 rounded-xl overflow-hidden border border-[#C9A45C]/30">
            <MuseumVisual
              assetKey="turkistan_mausoleum"
              alt="Түркістандағы Қожа Ахмет Ясауи кесенесі"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 14. ТАРИХШЫ AI — ҚАЗАҚСТАН ТАРИХЫН БІРГЕ ЗЕРТТЕЙІК! */}
      <section
        id="assistant"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-[#8B6424] dark:text-[#C9A45C] mb-2">
              13. ЗЕРДЕЛІ ТАРИХИ КЕҢЕСШІ
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
              ТАРИХШЫ AI — Қазақстан тарихын бірге зерттейік!
            </h2>
          </div>

          <div className="text-xs text-[#5A5E6B] dark:text-[#C7BFA9] flex items-center gap-2">
            {aiConfigured ? (
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                <Sparkles className="w-4 h-4" />
                Тарихшы AI серверлік арнасы қосулы
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-[#E2BE74] font-medium">
                <BookOpen className="w-4 h-4" />
                Тексерілген тарихи білім қоры режимі (жиі қойылатын сұрақтар базасы)
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Сұхбат аймағы */}
          <div className="lg:col-span-8 rounded-2xl overflow-hidden bg-white dark:bg-[#0E1525] border border-[#8B6424]/25 dark:border-[#C9A45C]/30 flex flex-col">
            <div className="px-5 py-3.5 border-b border-[#8B6424]/15 dark:border-[#C9A45C]/20 flex items-center justify-between gap-4 bg-[#FAF7F0] dark:bg-[#121A2D]">
              <div className="text-xs font-medium text-[#4A4E5A] dark:text-[#C7BFA9]">
                Тарихи фактілер мен аңыздарды ажырататын ғылыми сұхбат
              </div>
              <button
                type="button"
                onClick={() =>
                  setMessages((prev) => prev.slice(0, 1))
                }
                className="inline-flex items-center gap-1.5 text-xs text-[#8B6424] dark:text-[#E2BE74] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Сұхбатты тазалау
              </button>
            </div>

            <div className="p-5 space-y-5 max-h-[540px] overflow-y-auto">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[92%] sm:max-w-[85%] rounded-2xl p-4 sm:p-5 ${
                      msg.role === 'user'
                        ? 'bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18]'
                        : 'bg-[#FAF7F0] dark:bg-[#141E33] text-[#171923] dark:text-[#F4EFE6] border border-[#8B6424]/15 dark:border-[#C9A45C]/20'
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>

                    {msg.role === 'assistant' && msg.visual && (
                      <div className="mt-4 h-40 rounded-xl overflow-hidden border border-[#C9A45C]/25">
                        <MuseumVisual
                          assetKey={msg.visual}
                          alt="Тарихи иллюстрация"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {msg.role === 'assistant' && (msg.dates?.length || msg.keyFigures?.length) ? (
                      <div className="mt-3 pt-3 border-t border-[#8B6424]/15 dark:border-[#C9A45C]/15 text-xs space-y-1.5">
                        {msg.dates && msg.dates.length > 0 && (
                          <p>
                            <strong className="text-[#8B6424] dark:text-[#E2BE74]">Даталар:</strong>{' '}
                            <span className="font-mono-num">{msg.dates.join(' · ')}</span>
                          </p>
                        )}
                        {msg.keyFigures && msg.keyFigures.length > 0 && (
                          <p>
                            <strong className="text-[#8B6424] dark:text-[#E2BE74]">Тұлғалар:</strong>{' '}
                            {msg.keyFigures.join(' · ')}
                          </p>
                        )}
                      </div>
                    ) : null}

                    {msg.role === 'assistant' && msg.verificationNote && (
                      <div className="mt-3 p-2.5 rounded-lg bg-black/5 dark:bg-black/25 text-[11px] text-[#4A4E5A] dark:text-[#C7BFA9] flex items-start gap-2">
                        <ShieldAlert className="w-3.5 h-3.5 text-[#8B6424] dark:text-[#E2BE74] shrink-0 mt-0.5" />
                        <span>{msg.verificationNote}</span>
                      </div>
                    )}

                    {msg.role === 'assistant' && msg.sources && msg.sources.length > 0 && (
                      <p className="mt-2 text-[11px] text-[#6B6F7B] dark:text-[#A89F8A]">
                        Дереккөздер: {msg.sources.join(' · ')}
                      </p>
                    )}

                    {msg.role === 'assistant' && msg.relatedTopics && msg.relatedTopics.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {msg.relatedTopics.map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => handleAsk(topic)}
                            className="text-left text-[11px] px-2.5 py-1 rounded bg-white dark:bg-[#0B111E] border border-[#C9A45C]/30 hover:border-[#C9A45C] text-[#8B6424] dark:text-[#E2BE74] cursor-pointer"
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              {loadingAi && (
                <div className="text-xs text-[#8B6424] dark:text-[#E2BE74] px-2">
                  Тарихи дереккөздер зерделенуде...
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAsk();
              }}
              className="p-4 border-t border-[#8B6424]/15 dark:border-[#C9A45C]/20 flex gap-2 bg-[#FAF7F0] dark:bg-[#121A2D]"
            >
              <input
                type="text"
                value={questionInput}
                onChange={(e) => setQuestionInput(e.target.value)}
                placeholder="Қазақстан тарихы туралы сұрақ жазыңыз..."
                aria-label="Тарихшы AI-ға сұрақ қою"
                className="flex-1 px-4 py-2.5 text-sm rounded-lg bg-white dark:bg-[#080D18] border border-[#8B6424]/25 dark:border-[#C9A45C]/30 focus:outline-none focus:border-[#C9A45C]"
              />
              <button
                type="submit"
                disabled={loadingAi || !questionInput.trim()}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#8B6424] text-white dark:bg-[#C9A45C] dark:text-[#080D18] disabled:opacity-45 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                Сұрау
              </button>
            </form>
          </div>

          {/* Ұсынылатын сұрақтар мен ізделетін білім қоры */}
          <div className="lg:col-span-4 p-5 rounded-2xl bg-[#FAF7F0] dark:bg-[#101829] border border-[#8B6424]/20 dark:border-[#C9A45C]/25 space-y-4">
            <h3 className="font-display text-xl font-semibold text-[#171923] dark:text-[#F4EFE6]">
              Тексерілген сұрақтар қоры
            </h3>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#6B6F7B]" />
              <input
                type="text"
                value={kbFilter}
                onChange={(e) => setKbFilter(e.target.value)}
                placeholder="Сұрақ бойынша іздеу..."
                aria-label="Білім қорынан іздеу"
                className="w-full pl-9 pr-3 py-2 text-xs rounded-lg bg-white dark:bg-[#080D18] border border-[#8B6424]/25 dark:border-[#C9A45C]/30 focus:outline-none focus:border-[#C9A45C]"
              />
            </div>

            <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
              {(kbFilter.trim() ? filteredKnowledgeTopics : VERIFIED_KNOWLEDGE_BASE).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleAsk(item.question)}
                  className="w-full text-left p-3 rounded-lg bg-white dark:bg-[#141E33] border border-[#8B6424]/15 dark:border-[#C9A45C]/20 hover:border-[#C9A45C] text-xs font-medium text-[#171923] dark:text-[#F4EFE6] transition-colors cursor-pointer"
                >
                  {item.question}
                </button>
              ))}
              {filteredKnowledgeTopics.length === 0 && (
                <p className="text-xs text-[#6B6F7B] dark:text-[#A89F8A]">
                  Сәйкес сұрақ табылмады.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
