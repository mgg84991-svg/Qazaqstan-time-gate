export type EraId =
  | 'ancient'
  | 'turkic'
  | 'khanate'
  | 'struggle'
  | 'century20'
  | 'independent';

export type VisualAssetKey =
  | 'hero_steppe'
  | 'golden_man'
  | 'turkic_stones'
  | 'turkistan_mausoleum'
  | 'alash_archive'
  | 'modern_astana'
  | 'painting_khans'
  | 'painting_syrym'
  | 'painting_anyrakai'
  | 'painting_uprising'
  | 'svg_saka_deer'
  | 'svg_orkhon_runes'
  | 'svg_otyrar_coin'
  | 'svg_taraz_pattern'
  | 'svg_khanate_tamga'
  | 'svg_alash_press'
  | 'svg_tenge_emblem'
  | 'svg_hero_portrait'
  | 'svg_otyrar_city'
  | 'svg_almaty_verny';

export interface HistoricalEvent {
  id: string;
  eraId: EraId;
  title: string;
  date: string;
  visual: VisualAssetKey;
  visualCaption: string;
  summary: string;
  significance: string;
  figures: string[];
  evidenceNote: string;
  source: string;
}

export interface HistoricalChapter {
  id: EraId;
  indexLabel: string;
  centuryRange: string;
  title: string;
  subtitle: string;
  atmosphereColor: string;
  heroVisual: VisualAssetKey;
  heroCaption: string;
  intro: string;
  audioScript: string;
  keyStats: { label: string; value: string }[];
  events: HistoricalEvent[];
}

export interface GalleryItem {
  id: string;
  galleryId: string;
  title: string;
  date: string;
  visual: VisualAssetKey;
  caption: string;
  source: string;
}

export interface GalleryCollection {
  id: string;
  title: string;
  subtitle: string;
  items: GalleryItem[];
}

export interface MuseumExhibit {
  id: string;
  accessionNo: string;
  title: string;
  eraId: EraId;
  category: string;
  date: string;
  location: string;
  material: string;
  visual: VisualAssetKey;
  description: string;
  evidenceStatus: string;
  source: string;
}

export interface MapLocation {
  id: string;
  name: string;
  region: string;
  period: string;
  x: number;
  y: number;
  type: 'city' | 'monument' | 'discovery' | 'capital';
  visual: VisualAssetKey;
  summary: string;
  events: string[];
  discoveries: string;
  source: string;
}

export interface DetectiveLevel {
  id: string;
  levelNumber: number;
  title: string;
  eraLabel: string;
  briefing: string;
  clues: {
    id: string;
    label: string;
    detail: string;
    visual: VisualAssetKey;
  }[];
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export interface ThenVsNowItem {
  id: string;
  city: string;
  historicalTitle: string;
  historicalPeriod: string;
  historicalVisual: VisualAssetKey;
  historicalDesc: string;
  modernTitle: string;
  modernPeriod: string;
  modernVisual: VisualAssetKey;
  modernDesc: string;
  source: string;
}

export interface HistoricalMission {
  id: string;
  title: string;
  year: string;
  context: string;
  dilemma: string;
  visual: VisualAssetKey;
  choices: {
    label: string;
    isHistoricalChoice: boolean;
    outcome: string;
  }[];
  historicalLesson: string;
  source: string;
}

export interface ArchiveDocument {
  id: string;
  code: string;
  title: string;
  date: string;
  docType: 'Қолжазба' | 'Карта' | 'Құжат' | 'Фотоархив';
  visual: VisualAssetKey;
  description: string;
  excerpt: string;
  source: string;
}

export interface DictionaryTerm {
  term: string;
  era: string;
  definition: string;
  etymology: string;
  example: string;
  source: string;
}

export interface GenealogyNode {
  id: string;
  name: string;
  reign: string;
  title: string;
  parentId?: string;
  branch: string;
  summary: string;
  source: string;
}

export interface QuizQuestion {
  id: string;
  eraId: EraId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  source: string;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  requirementKey: string;
}

export interface KnowledgeEntry {
  id: string;
  keywords: string[];
  question: string;
  answer: string;
  dates: string[];
  keyFigures: string[];
  relatedTopics: string[];
  sources: string[];
  verificationNote: string;
  suggestedVisual: 'steppe' | 'golden_man' | 'turkic' | 'turkistan' | 'alash' | 'astana';
}

export interface SearchableItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  targetSection: string;
  keywords: string;
}

export interface BattleChronicleItem {
  id: string;
  name: string;
  year: string;
  location: string;
  commanders: string;
  opponents: string;
  visual: VisualAssetKey;
  summary: string;
  outcome: string;
  significance: string;
  source: string;
}

export interface UprisingItem {
  id: string;
  title: string;
  period: string;
  region: string;
  leaders: string;
  visual: VisualAssetKey;
  summary: string;
  causes: string;
  outcome: string;
  significance: string;
  source: string;
}


