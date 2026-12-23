export interface EducationEntry {
  institution: string;
  degree: string;
  detail?: string;
  timeline: string;
  logo?: string;
}

export interface AcademicMetric {
  label: string;
  value: string;
}

export interface ExperienceStat {
  value: string;
  label: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  accent: 'emerald' | 'aqua';
  logo: string;
  /** 'mark' renders the logo directly (transparent artwork); 'chip' places it on a white card */
  logoStyle: 'mark' | 'chip' | 'wordmark';
  highlights: string[];
  stats: ExperienceStat[];
}

export interface Publication {
  title: string;
  role: string;
  venue: string;
  /** Where the paper was presented, shown as an extra badge */
  presented?: string;
  /** Logo of the event where it was presented, shown inside that badge */
  presentedLogo?: string;
  contributions: string[];
  /** Featured banner image shown at the top of the publication card */
  image?: string;
}

export interface Project {
  id: string;
  title: string;
  tag: string;
  tools: string[];
  description: string;
  metric?: string;
  accent: 'emerald' | 'aqua';
  /** Path to a full report/deck PDF served from /public */
  pdf?: string;
  /** First-page preview image of the report, shown on the card */
  thumb?: string;
  /** Live deployed app URL — renders a "Launch App" action and LIVE badge */
  app?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  accent: 'emerald' | 'aqua';
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  /** Small preview image of the certificate */
  image: string;
  /** Full certificate PDF */
  pdf: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}
