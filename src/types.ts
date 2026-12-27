/** A profile link. An empty `href` hides the link without deleting it. */
export interface ProfileLink {
  label: string;
  href: string;
}

export interface Project {
  name: string;
  description: string;
  liveUrl?: string;
  repoUrl?: string;
  /** Extra named links, such as the open-source project something is built on. */
  links?: ProfileLink[];
  /** Optional 16:9 photo; src is a path under public/. `wide` fills the text column. */
  image?: { src: string; alt: string; wide?: boolean };
}

/** A short work story; one string per paragraph. */
export interface Story {
  title: string;
  body: string[];
}

/** A pull quote from a recommendation or review. `by` is the attribution, e.g. "Matt, former manager (2020)". */
export interface Quote {
  text: string;
  by: string;
}

/** The second page, served at /work/. */
export interface WorkPage {
  /** Text of the link at the end of the homepage's About section. */
  linkLabel: string;
  title: string;
  /** Search-result and link-preview summary for /work/. */
  description: string;
  /** One entry per paragraph. The section is left out when empty. */
  intro: string[];
  stories: Story[];
  /** The quotes section is left out when empty. */
  quotes: Quote[];
}

export interface Content {
  name: string;
  /** Search-result summary (meta description). Not shown on the page. */
  description: string;
  /** Production origin, no trailing slash. Link previews need absolute URLs. */
  siteUrl: string;
  /** 1200x630 card shown when the site is shared; src is a path under public/. */
  previewImage: { src: string };
  /** Optional header photo; src is a path under public/. Decorative (empty alt): the name sits beside it. */
  photo?: { src: string };
  /** One entry per paragraph. */
  about: string[];
  /** LinkedIn, Resume, GitHub, Email. */
  links: ProfileLink[];
  projects: Project[];
  /** Shown in a separate section after `projects`; the section is left out when empty. */
  otherProjects: Project[];
  work: WorkPage;
  /** The page Vercel serves for unknown paths. */
  notFound: { title: string; text: string };
}
