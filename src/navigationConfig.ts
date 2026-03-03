export type FeatureId =
  | "home"
  | "search"
  | "news"
  | "me"
  | "assistant"
  | "insight"
  | "advisor"
  | "health"
  | "planning"
  | "education";

export interface FeatureConfig {
  id: FeatureId;
  label: string;
  icon: string;
  path: string;
}

export const FEATURE_CONFIG: Record<FeatureId, FeatureConfig> = {
  home: {
    id: "home",
    label: "首页",
    icon: "🏠",
    path: "/",
  },
  search: {
    id: "search",
    label: "查产品",
    icon: "🔍",
    path: "/search",
  },
  news: {
    id: "news",
    label: "资讯",
    icon: "📰",
    path: "/news",
  },
  me: {
    id: "me",
    label: "我的",
    icon: "👤",
    path: "/me",
  },
  assistant: {
    id: "assistant",
    label: "智能助手",
    icon: "💬",
    path: "/assistant",
  },
  insight: {
    id: "insight",
    label: "智能解读",
    icon: "📄",
    path: "/insight",
  },
  advisor: {
    id: "advisor",
    label: "AI顾问",
    icon: "🤖",
    path: "/advisor",
  },
  health: {
    id: "health",
    label: "财务健康",
    icon: "💡",
    path: "/health",
  },
  planning: {
    id: "planning",
    label: "规划",
    icon: "📋",
    path: "/planning",
  },
  education: {
    id: "education",
    label: "投教",
    icon: "📚",
    path: "/education",
  },
};

export const DEFAULT_TAB_FEATURES: FeatureId[] = ["search", "news", "me"];

export const DEFAULT_QUICK_FEATURES: FeatureId[] = [
  "assistant",
  "insight",
  "advisor",
  "health",
  "planning",
  "education",
];

