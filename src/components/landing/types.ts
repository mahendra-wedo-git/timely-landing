export type TModuleId =
  | "projects"
  | "time-tracking"
  | "sales-billing"
  | "chat-docs"
  | "servers-analytics";

export interface IModuleSlide {
  id: TModuleId;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  highlights: string[];
  badge: string;
  accentColor: string;
}

export interface IBentoFeature {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  shortcut?: string;
  span?: "wide" | "normal";
  tags: string[];
}

export type TDesktopOS = "macos" | "windows" | "linux";

export interface IDesktopArtifact {
  label: string;
  format: string;
  arch: string;
  size: string;
  href: string;
  primary?: boolean;
}

export interface IDesktopPlatform {
  id: TDesktopOS;
  name: string;
  tagline: string;
  requirements: string;
  runtimeNote: string;
  capabilities: string[];
  artifacts: IDesktopArtifact[];
}

export interface IFaqItem {
  id: string;
  question: string;
  answer: string;
}
