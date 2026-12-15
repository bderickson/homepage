/** A profile link. `href: ""` means "not set yet", and the link is not rendered. */
export interface ProfileLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  description: string;
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface Content {
  /** While true, the page carries noindex so placeholder copy isn't indexed. */
  draft: boolean;
  name: string;
  tagline: string;
  /** One entry per paragraph. */
  about: string[];
  /** LinkedIn, Resume, GitHub, Email. */
  links: ProfileLink[];
  projects: Project[];
}
