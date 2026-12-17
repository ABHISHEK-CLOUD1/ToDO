export type GenerationCohort = "Gen Z" | "Millennial" | "Gen X" | "Boomer";

export interface GenerationMeta {
  label: GenerationCohort;
  color: string;
  emoji: string;
  bgTint: string;
  borderTint: string;
  textTint: string;
}

export const GENERATION_CONFIG: Record<GenerationCohort, GenerationMeta> = {
  "Gen Z": {
    label: "Gen Z",
    color: "#06B6D4",
    emoji: "⚡",
    bgTint: "bg-cyan-500/10",
    borderTint: "border-cyan-500/40",
    textTint: "text-cyan-300",
  },
  Millennial: {
    label: "Millennial",
    color: "#10B981",
    emoji: "🌿",
    bgTint: "bg-emerald-500/10",
    borderTint: "border-emerald-500/40",
    textTint: "text-emerald-300",
  },
  "Gen X": {
    label: "Gen X",
    color: "#F59E0B",
    emoji: "🔥",
    bgTint: "bg-amber-500/10",
    borderTint: "border-amber-500/40",
    textTint: "text-amber-300",
  },
  Boomer: {
    label: "Boomer",
    color: "#8B5CF6",
    emoji: "🦉",
    bgTint: "bg-violet-500/10",
    borderTint: "border-violet-500/40",
    textTint: "text-violet-300",
  },
};

export interface ThreadComment {
  id: string;
  pseudonym: string;
  generation: GenerationCohort;
  verifiedHuman: boolean;
  timestamp: string;
  body: string;
  upvotes: number;
  replies?: ThreadComment[];
}

export interface SuDOThreadResponse {
  urlHash: string;
  threadUrl: string;
  participantCount: number;
  topicSummary: string;
  isMockFallback: boolean;
  comments: ThreadComment[];
}
