export type CommunitySlug = "zhusen" | "wennei";

export type AudienceType = "all" | "family" | "student" | "senior";

export interface FactItem {
  label: string;
  value: string;
}

export interface QuizPrompt {
  question: string;
  hint: string;
  answer: string;
}

export interface StopBadge {
  id: string;
  name: string;
  emoji: string;
  color: string;
}

export interface GuideStop {
  id: string;
  community: CommunitySlug;
  order: number;
  title: string;
  subtitle: string;
  englishTag: string;
  themeCategory: string;
  recommendedMinutes: string;
  audioFile: string;
  voiceActor: string;
  coreStory: string;
  detailParagraphs: string[];
  culturalContext: string;
  spokenScript: string;
  factSheet: FactItem[];
  interactions: QuizPrompt[];
  guideFeature: string;
  safetyNotices: string[];
  audiences: AudienceType[];
  audienceTip: {
    family: string;
    student: string;
    senior: string;
  };
  mapPos: {
    x: number;
    y: number;
  };
  mapsQuery: string;
  iconKey:
    | "cat"
    | "bridge"
    | "totoro"
    | "ancestral"
    | "kudzu"
    | "turmeric"
    | "alley"
    | "wetland"
    | "mangrove"
    | "crab"
    | "butterfly"
    | "temple"
    | "mural"
    | "forest";
  accentHex: string;
  badge: StopBadge;
}

export interface CommunityInfo {
  slug: CommunitySlug;
  name: string;
  shortName: string;
  regionLabel: string;
  tagline: string;
  positionQuote: string;
  storyArc: string[];
  description: string;
  totalDuration: string;
  bannerImage: string;
  primaryColor: string;
  secondaryColor: string;
  voiceLabel: string;
  audienceTips: Record<
    Exclude<AudienceType, "all">,
    { title: string; summary: string; highlights: string[] }
  >;
  stops: GuideStop[];
}

export interface AudioCue {
  startSec: number;
  endSec: number;
  text: string;
}

export type AudioCuesMap = Record<string, AudioCue[]>;
