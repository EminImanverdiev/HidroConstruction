export type Language = 'az' | 'en' | 'ru';

export interface LocalizedText {
  az: string;
  en: string;
  ru: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  icon: string;
  image: string;
  title: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  highlights: {
    az: string[];
    en: string[];
    ru: string[];
  };
}

export type ProjectCategory = 'hydro' | 'infrastructure' | 'residential' | 'commercial';
export type ProjectStatus = 'completed' | 'ongoing';

export interface ProjectItem {
  id: string;
  slug: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured?: boolean;
  year: string;
  area: string;
  location: LocalizedText;
  client: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  description: LocalizedText;
  coverImage: string;
  gallery: string[];
  /**
   * Optional local video path inside /public/videos/ (e.g. "/videos/project-1.mp4")
   * or external MP4 URL. When provided, an interactive video player appears on the project page.
   */
  videoUrl?: string;
  scope: {
    az: string[];
    en: string[];
    ru: string[];
  };
}

export interface NewsItem {
  id: string;
  slug: string;
  date: string;
  category: LocalizedText;
  image: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: {
    az: string[];
    en: string[];
    ru: string[];
  };
}

export interface VacancyItem {
  id: string;
  title: LocalizedText;
  department: LocalizedText;
  location: LocalizedText;
  type: LocalizedText;
  deadline: string;
  requirements: {
    az: string[];
    en: string[];
    ru: string[];
  };
}

export interface TenderItem {
  id: string;
  code: string;
  status: 'open' | 'closed';
  title: LocalizedText;
  category: LocalizedText;
  deadline: string;
  description: LocalizedText;
}

export interface CertificateItem {
  id: string;
  code: string;
  title: LocalizedText;
  issuer: string;
  validUntil: string;
}

export interface PartnerItem {
  id: string;
  name: string;
  sector: LocalizedText;
}
