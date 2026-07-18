export type NavigationItem = {
  label: string;
  href: string;
};

export type LandingPage = {
  slug: string;
  title: string;
  description: string;
  eyebrow?: string;
  sections: ContentSection[];
  actions?: ContentLink[];
};

export type ContentLink = {
  label: string;
  href: string;
};

export type ContentItem = {
  id?: string;
  title: string;
  description: string;
  meta?: string;
  href?: string;
  linkLabel?: string;
};

export type ContentSection = {
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  paragraphs?: string[];
  items?: ContentItem[];
  layout?: 'cards' | 'steps' | 'faq' | 'stats' | 'list';
  actions?: ContentLink[];
};

export type NewsItem = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  date: string;
  topics: string[];
};

export type EventItem = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  day: string;
  monthYear: string;
  starts: string;
  ends: string;
  location: string;
  format: string;
  status: string;
  programme?: string;
  capacity?: string;
  actions?: ContentLink[];
};

export type Member = {
  slug: string;
  name: string;
  excerpt: string;
  body: string;
  type: string;
  region: string;
  services: string;
  membership: string;
  website?: string;
};

export type DocumentItem = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  type: string;
  date: string;
  language: string;
};

export type Committee = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  topic: string;
  date: string;
};

export type Person = {
  slug: string;
  name: string;
  excerpt: string;
  position: string;
  role: string;
  date: string;
};
