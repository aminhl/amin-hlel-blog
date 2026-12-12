export interface SocialLink {
  label: string;
  href: string;
  /** ng-icons name, must be registered in the component that renders it */
  icon: string;
}

export interface Profile {
  name: string;
  shortName: string;
  title: string;
  interests: string;
  tagline: string;
  location: string;
  email: string;
  /** Optional link to a CV / resume PDF (e.g. 'cv.pdf' in /public) */
  resumeUrl?: string;
  about: string[];
  socials: SocialLink[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface TechItem {
  name: string;
  icon: string;
}
