import type { IconName } from "@components/ui/icons";

export interface ProfileHero {
  name: string;
  tagline: string;
  ctaLabel: string;
  ctaHref?: string;
}

export interface ProfileAbout {
  title: string;
  subtitle: string;
  paragraphs: string[];
  details: ProfileDetail[];
}

export interface ProfileDetail {
  label: string;
  value: string;
}

export interface ProfileInterest {
  name: string;
  description?: string;
  icon?: IconName;
  url?: string;
}

export interface ProfileFact {
  icon: IconName;
  value: string | number;
  label: string;
}
