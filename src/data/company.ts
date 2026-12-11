import type { CertificateItem, PartnerItem } from '../types';

/**
 * Şirkət məlumatları — bütün əlaqə, video və statistika məlumatlarını
 * birbaşa bu fayldan yeniləyə bilərsiniz (backend tələb olunmur).
 */
export const COMPANY = {
  name: 'Hidro Construction',
  legalName: 'Hidro Construction MMC',
  foundedYear: 2016,
  domain: 'hidroconstruction.az',
  email: 'info@hidroconstruction.az',
  phone: '+994 12 000 00 00',
  whatsapp: '+994 50 000 00 00',
  whatsappDigits: '994500000000',
  address: {
    az: 'Bakı şəhəri, Heydər Əliyev prospekti, AZ1029, Azərbaycan',
    en: 'Heydar Aliyev Avenue, AZ1029 Baku, Azerbaijan',
    ru: 'г. Баку, проспект Гейдара Алиева, AZ1029, Азербайджан',
  },
  workingHours: {
    az: 'B.e – Cümə: 09:00 – 18:00 | Şənbə: 09:00 – 13:00',
    en: 'Mon – Fri: 09:00 – 18:00 | Sat: 09:00 – 13:00',
    ru: 'Пн – Пт: 09:00 – 18:00 | Сб: 09:00 – 13:00',
  },
  socials: {
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },
  /**
   * Video fayllarını public/videos/ qovluğuna atdıqdan sonra
   * yolunu aşağıda göstərin (məs: "/videos/hero.mp4").
   * Boş ("") saxlandıqda yüksək keyfiyyətli poster şəkil avtomatik göstərilir.
   */
  media: {
    heroVideoUrl: '', // Məsələn: '/videos/hero.mp4'
    heroPosterImage: '/images/hero-hydro.jpg',
    showreelVideoUrl: '', // Məsələn: '/videos/showreel.mp4'
    showreelPosterImage: '/images/about-engineering.jpg',
  },
};

export const COMPANY_STATS = [
  {
    value: 10,
    suffix: '+',
    label: {
      az: 'İllik Mühəndislik Təcrübəsi',
      en: 'Years of Engineering Excellence',
      ru: 'Лет инженерного опыта',
    },
  },
  {
    value: 65,
    suffix: '+',
    label: {
      az: 'Təhvil Verilmiş Layihə',
      en: 'Delivered Projects',
      ru: 'Сданных проектов',
    },
  },
  {
    value: 420,
    suffix: 'K m²',
    label: {
      az: 'Ümumi Tikinti Sahəsi',
      en: 'Total Built Area',
      ru: 'Общая площадь застройки',
    },
  },
  {
    value: 350,
    suffix: '+',
    label: {
      az: 'Peşəkar Mütəxəssis',
      en: 'Qualified Specialists',
      ru: 'Квалифицированных специалистов',
    },
  },
];

export const COMPANY_PILLARS = [
  {
    code: '01',
    title: {
      az: 'Keyfiyyət və Beynəlxalq Standartlar',
      en: 'Quality & International Standards',
      ru: 'Качество и международные стандарты',
    },
    desc: {
      az: 'Bütün tikinti və hidrotexniki işlər ISO 9001, Avrokodlar və yerli SNiP/AzDTN normativlərinə tam uyğun laboratoriya nəzarəti altında icra edilir.',
      en: 'All civil and hydrotechnical works are executed under strict laboratory supervision compliant with ISO 9001, Eurocodes, and national regulations.',
      ru: 'Все строительные и гидротехнические работы выполняются под лабораторным контролем в соответствии с ISO 9001 и национальными нормативами.',
    },
  },
  {
    code: '02',
    title: {
      az: 'SƏTƏM və Ekoloji Məsuliyyət',
      en: 'HSE & Environmental Responsibility',
      ru: 'ОТ, ТБ и экологическая ответственность',
    },
    desc: {
      az: 'Tikinti meydançalarında sıfır qəza siyasəti, su hövzələrinin mühafizəsi və ətraf mühitə minimal təsir əsas prioritetimizdir.',
      en: 'Zero-incident site safety culture, watershed protection, and minimal environmental footprint are central to every project.',
      ru: 'Политика нулевого травматизма, охрана водных ресурсов и минимальное воздействие на окружающую среду — наш главный приоритет.',
    },
  },
  {
    code: '03',
    title: {
      az: 'Operativ Planlaşdırma və Vaxtında Təhvil',
      en: 'Precision Planning & On-Time Delivery',
      ru: 'Точное планирование и сдача в срок',
    },
    desc: {
      az: 'BIM modelləşdirmə, öz ağır texnika parkımız və peşəkar layihə idarəetməsi sayəsində mürəkkəb obyektləri qrafikə uyğun təhvil veririk.',
      en: 'With BIM modeling, our in-house machinery fleet, and agile project controls, we deliver complex infrastructure on schedule.',
      ru: 'Благодаря BIM-моделированию, собственному парку техники и чёткому управлению мы сдаём сложные объекты строго по графику.',
    },
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'iso-9001',
    code: 'ISO 9001:2015',
    title: {
      az: 'Keyfiyyəti İdarəetmə Sistemi',
      en: 'Quality Management System',
      ru: 'Система менеджмента качества',
    },
    issuer: 'Bureau Veritas / TÜV',
    validUntil: '2028',
  },
  {
    id: 'iso-14001',
    code: 'ISO 14001:2015',
    title: {
      az: 'Ətraf Mühiti İdarəetmə Sistemi',
      en: 'Environmental Management System',
      ru: 'Система экологического менеджмента',
    },
    issuer: 'Bureau Veritas / TÜV',
    validUntil: '2028',
  },
  {
    id: 'iso-45001',
    code: 'ISO 45001:2018',
    title: {
      az: 'Əməyin Mühafizəsi və Təhlükəsizlik (SƏTƏM)',
      en: 'Occupational Health & Safety (HSE)',
      ru: 'Охрана труда и промышленная безопасность',
    },
    issuer: 'Bureau Veritas / TÜV',
    validUntil: '2028',
  },
  {
    id: 'license-az',
    code: 'AZ-TİKİNTİ-I',
    title: {
      az: 'I və II Məsuliyyət Səviyyəli Tikinti Lisenziyası',
      en: 'Class I & II Construction State License',
      ru: 'Государственная лицензия на строительство I–II уровня',
    },
    issuer: 'AR İqtisadiyyat Nazirliyi',
    validUntil: 'Müddətsiz',
  },
];

export const PARTNERS: PartnerItem[] = [
  {
    id: 'p1',
    name: 'AZƏRSU İNFRASTRUKTUR',
    sector: { az: 'Su Təchizatı', en: 'Water Supply', ru: 'Водоснабжение' },
  },
  {
    id: 'p2',
    name: 'CASPIAN ENGINEERING',
    sector: { az: 'Layihələndirmə', en: 'Engineering', ru: 'Проектирование' },
  },
  {
    id: 'p3',
    name: 'HOLCIM / BETON GROUP',
    sector: { az: 'İstehsalat', en: 'Concrete Supply', ru: 'Производство' },
  },
  {
    id: 'p4',
    name: 'QARABAĞ BƏRPA PROYEKTLƏRİ',
    sector: { az: 'Dövlət Sifarişi', en: 'Public Infrastructure', ru: 'Госпроекты' },
  },
  {
    id: 'p5',
    name: 'BAKU DEVELOPMENT GROUP',
    sector: { az: 'Özəl İnkişaf', en: 'Real Estate', ru: 'Девелопмент' },
  },
  {
    id: 'p6',
    name: 'SIKA / MAPEI SYSTEMS',
    sector: { az: 'Hidroizolyasiya', en: 'Waterproofing', ru: 'Гидроизоляция' },
  },
];
