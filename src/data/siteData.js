/* ==========================================================================
   Hidro Construction MMC — Mərkəzi Məlumatlar və Köməkçi Funksiyalar
   ========================================================================== */

export const siteConfig = {
  companyName: 'Hidro Construction MMC',
  phone: '+994 12 409 55 55',
  email: 'info@hidroconstruction.az',
  address: 'Bakı şəhəri, Heydər Əliyev prospekti 152, AZ1029',
  openingHours: 'B.e – Cümə: 09:00 – 18:00 | Şənbə: 09:00 – 13:00',
  whatsappNumber: '994504095555',
  whatsappDefaultMessage:
    'Salam, Hidro Construction ilə əməkdaşlıq barədə məlumat almaq istəyirəm.',
  media: {
    /**
     * Öz MP4 videolarınızı assets/videos/ qovluğuna əlavə edib yolu aşağıda yazın:
     * Məsələn: heroVideo: '/assets/videos/hero.mp4'
     *          showreelVideo: '/assets/videos/showreel.mp4'
     */
    heroVideo: '',
    showreelVideo: '',
    showreelPoster: '/assets/about.jpg',
  },
  forms: {
    /**
     * Google Sheets (Apps Script) Web App URL-ni bura yapışdırın.
     * Quraşdırma faylı: google-apps-script.gs
     * Məsələn: 'https://script.google.com/macros/s/AKfycb.../exec'
     */
    googleSheetsWebhookUrl:
      'https://script.google.com/macros/s/AKfycbyrOY2KrYtzaLOFn0lgr1-7W2_Lzy0T4c30fyFQFKClfcFDKx6BF6vme5kcOKmq9WxxWA/exec',
  },
  stats: [
    { value: '10+', label: 'İllik tikinti və mühəndislik təcrübəsi' },
    { value: '60+', label: 'Təhvil verilmiş obyekt və layihə' },
    { value: 'ISO', label: 'Keyfiyyət və SƏTƏM standartları' },
    { value: '100%', label: 'Müqavilə qrafikinə uyğun təhvil' },
  ],
};

export const PHOTO_FALLBACK_MAP = {
  '/assets/hero.jpg':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=82',
  '/assets/about.jpg':
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=82',
  '/assets/project-tedris-korpusu.jpg':
    'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=80',
  '/assets/project-inzibati-bina.jpg':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
  '/assets/project-idman-zali.jpg':
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80',
  '/assets/project-ictimai-mekan.jpg':
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80',
  '/assets/project-mekteb-temiri.jpg':
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80',
  '/assets/project-heyet-abadliq.jpg':
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80',
  '/assets/banner-contact.jpg':
    'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1600&q=80',
};

export const DEFAULT_ARCH_PHOTO =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80';

export const NAV_ITEMS = [
  { key: 'home', to: '/', label: 'ANA SƏHİFƏ' },
  { key: 'about', to: '/haqqimizda', label: 'HAQQIMIZDA' },
  { key: 'services', to: '/xidmetler', label: 'XİDMƏTLƏR' },
  { key: 'projects', to: '/layiheler', label: 'LAYİHƏLƏR' },
  { key: 'vacancies', to: '/vakansiyalar', label: 'VAKANSİYALAR' },
  { key: 'contact', to: '/elaqe', label: 'ƏLAQƏ' },
];

export const HERO_SLIDES = [
  {
    image: '/assets/hero.jpg',
    alt: 'Hidro Construction MMC tərəfindən inşa edilmiş müasir bina kompleksi',
    kicker: 'Hidro Construction MMC',
    title: 'Tikinti və abadlıq layihələri',
    subtitle:
      'Mülki, inzibati və hidrotexniki obyektlərin müasir mühəndis standartlarına uyğun etibarlı icrası.',
  },
  {
    image: '/assets/about.jpg',
    alt: 'Müasir tikinti meydançasında mühəndislik və dəmir-beton işləri',
    kicker: 'Mühəndislik və Keyfiyyət',
    title: 'Dəmir-beton və yeni tikinti həlləri',
    subtitle:
      'Layihələndirmədən təhvilə qədər bütün tikinti mərhələlərində dəqiq texniki nəzarət və etibarlılıq.',
  },
  {
    image: '/assets/project-ictimai-mekan.jpg',
    alt: 'Müasir ictimai məkan və abadlaşdırılmış memarlıq ərazisi',
    kicker: 'İnfrastruktur və Abadlıq',
    title: 'Müasir ictimai məkanlar qururuq',
    subtitle:
      'Dayanıqlı materiallar, abad həyətlər və uzunömürlü mühəndis-kommunikasiya sistemləri.',
  },
];

export const HOME_SERVICES_PREVIEW = [
  {
    num: '01',
    title: 'Yeni tikinti və dəmir-beton konstruksiyalar',
    desc: 'Tədris, inzibati və ictimai binaların özüldən tam təhvilə qədər inşası.',
  },
  {
    num: '02',
    title: 'Hidrotexniki qurğular və su sistemləri',
    desc: 'Su anbarları, nasos stansiyaları, drenaj və magistral boru xətləri.',
  },
  {
    num: '03',
    title: 'Əsaslı təmir və yenidənqurma',
    desc: 'Mövcud binaların konstruktiv bərpası, dam, fasad və daxili təmiri.',
  },
  {
    num: '04',
    title: 'Ərazi abadlaşdırılması',
    desc: 'Həyətlər, piyada yolları, yaşıllıq zonaları və xarici işıqlandırma.',
  },
];

export const ALL_SERVICES = [
  {
    num: '01',
    title: 'Yeni tikinti və dəmir-beton konstruksiyalar',
    desc: 'Tədris, inzibati, ictimai və sənaye binalarının özül işlərindən başlayaraq tam təhvilə qədər tikintisi.',
    bullets: [
      'Monolit özül, svay və istinad divarları',
      'Dəmir-beton sütun, rigel, örtük və lift şaxtaları',
      'Hörgü, suvaq və daxili bəzək işləri',
    ],
  },
  {
    num: '02',
    title: 'Hidrotexniki qurğular və su-kanalizasiya sistemləri',
    desc: 'Su təsərrüfatı və infrastruktur obyektlərinin yüksək hidroloji davamlılıqla qurulması.',
    bullets: [
      'Su anbarları, bəndlər və nasos stansiyaları',
      'İçməli su, kanalizasiya və yağış drenaj xətləri',
      'Sahilbərkitmə və seldən mühafizə qurğuları',
    ],
  },
  {
    num: '03',
    title: 'Əsaslı təmir və yenidənqurma',
    desc: 'Mövcud məktəb, inzibati və ictimai binaların müasir tələblərə uyğun kompleks yenilənməsi.',
    bullets: [
      'Konstruktiv gücləndirmə və dam örtüyünün dəyişdirilməsi',
      'Elektrik, istilik və sanitar sistemlərin yenilənməsi',
      'Daxili otaqların tam təmiri',
    ],
  },
  {
    num: '04',
    title: 'Layihələndirmə və texniki nəzarət',
    desc: 'Obyektlərin funksionallıq, seysmik təhlükəsizlik və səmərəlilik baxımından layihələndirilməsi.',
    bullets: [
      'Memarlıq planları və işçi layihə sənədləri',
      'Konstruktiv hesablamalar və smeta hazırlanması',
      'Tikinti sahəsində mühəndis və keyfiyyət nəzarəti',
    ],
  },
  {
    num: '05',
    title: 'Fasad və hidroizolyasiya işləri',
    desc: 'Binaların iqlim və rütubət təsirlərindən qorunması və memarlıq görünüşünün tamamlanması.',
    bullets: [
      'Özül, zirzəmi, hovuz və dam hidroizolyasiyası',
      'Daş yunu ilə istilik izolyasiyası',
      'Təbii daş, travertin, keramoqranit və şüşə fasadlar',
    ],
  },
  {
    num: '06',
    title: 'Ərazi abadlaşdırılması',
    desc: 'Bina ətrafı həyətlərin və ictimai məkanların rahat istifadə üçün abadlaşdırılması.',
    bullets: [
      'Asfalt, təbii daş və tamet piyada yolları',
      'Yaşıllaşdırma və avtomatik suvarma sistemləri',
      'Xarici işıqlandırma və istirahət sahələri',
    ],
  },
];

export const projects = [
  {
    id: 'tedris-korpusu',
    title: 'Tədris korpusu',
    category: 'Yeni tikinti',
    location: 'Bakı, Nərimanov rayonu',
    year: '2025',
    status: 'Tamamlanıb',
    featured: true,
    video: '',
    description:
      'Müasir tədris standartlarına uyğun planlaşdırılmış, təbii işıqlanmaya və rahat daxili planlaşdırmaya malik yeni tədris korpusu.',
    scope: [
      'Monolit dəmir-beton özül və daşıyıcı karkas işləri',
      'İstilik izolyasiyalı təbii daş fasad və vitraj pəncərələr',
      'Sinif otaqları, laboratoriya və dəhlizlərin daxili təmiri',
      'Elektrik, havalandırma və yanğın təhlükəsizliyi xətləri',
    ],
    images: [
      {
        src: '/assets/project-tedris-korpusu.jpg',
        alt: 'Açıq rəngli daş fasadlı müasir tədris korpusu binası',
        caption: 'Əsas fasad və giriş hissəsi',
      },
      {
        src: '/assets/project-heyet-abadliq.jpg',
        alt: 'Tədris korpusunun layihə və konstruksiya mərhələsi',
        caption: 'Layihələndirmə və texniki nəzarət',
      },
      {
        src: '/assets/about.jpg',
        alt: 'Konstruksiya və tikinti prosesi',
        caption: 'Tikinti-quraşdırma mərhələsi',
      },
    ],
  },
  {
    id: 'inzibati-bina',
    title: 'İnzibati bina',
    category: 'Yeni tikinti',
    location: 'Sumqayıt şəhəri',
    year: '2025',
    status: 'Tamamlanıb',
    featured: true,
    video: '',
    description:
      'İş otaqları, qəbul zonası və iclas zalları ilə layihələndirilmiş müasir inzibati binanın açar təhvili tikintisi.',
    scope: [
      'Daşıyıcı dəmir-beton konstruksiya və arakəsmə işləri',
      'Travertin daş üzlük və enerji səmərəli fasad şüşələnməsi',
      'Mühəndis-kommunikasiya və zəif axın şəbəkələrinin qurulması',
      'Ofis və ictimai sahələrin daxili bəzək işləri',
    ],
    images: [
      {
        src: '/assets/project-inzibati-bina.jpg',
        alt: 'Şüşə və daş fasadlı müasir inzibati bina',
        caption: 'Fasad və əsas giriş meydançası',
      },
      {
        src: '/assets/project-idman-zali.jpg',
        alt: 'İnzibati binanın daxili interyer həlli',
        caption: 'Daxili interyer və qəbul sahəsi',
      },
    ],
  },
  {
    id: 'idman-zali',
    title: 'İdman zalı və təlim kompleksi',
    category: 'Yeni tikinti',
    location: 'Abşeron rayonu',
    year: '2024',
    status: 'Tamamlanıb',
    featured: false,
    video: '',
    description:
      'Geniş aşırımlı əsas oyun meydançası, soyunub-geyinmə otaqları və köməkçi sahələri əhatə edən qapalı idman kompleksi.',
    scope: [
      'Geniş aşırımlı örtük konstruksiyası və daşıyıcı karkas',
      'Akustik divar üzlənməsi və idman döşəmə örtüyü',
      'İstilik, havalandırma və su-kanalizasiya sistemləri',
      'Ətraf piyada örtüyü və xarici işıqlandırma',
    ],
    images: [
      {
        src: '/assets/project-idman-zali.jpg',
        alt: 'İşıqlı və müasir dizaynlı daxili kompleks',
        caption: 'Daxili memarlıq və işıqlandırma',
      },
      {
        src: '/assets/project-ictimai-mekan.jpg',
        alt: 'Kompleks ətrafında tikinti və abadlıq işləri',
        caption: 'Ətraf infrastruktur işləri',
      },
    ],
  },
  {
    id: 'ictimai-mekanin-abadlasdirilmasi',
    title: 'İctimai məkanın abadlaşdırılması',
    category: 'Abadlıq',
    location: 'Bakı, Xətai rayonu',
    year: '2026',
    status: 'Davam edir',
    featured: true,
    video: '',
    description:
      'Piyada yolları, istirahət zonaları, drenaj xətləri, yaşıllıq zolaqları və müasir işıqlandırma elementlərini birləşdirən şəhər sahəsi.',
    scope: [
      'Təbii daş və tamet örtüklü piyada yollarının salınması',
      'Yağış sularının kənarlaşdırılması və drenaj şəbəkəsi',
      'Yaşıllaşdırma, ağac əkimi və avtomatik suvarma sistemi',
      'Xarici işıqlandırma dirəkləri və oturacaqlar',
    ],
    images: [
      {
        src: '/assets/project-ictimai-mekan.jpg',
        alt: 'Şəhər infrastruktur və ərazi abadlaşdırılması işləri',
        caption: 'Ərazi hazırlığı və abadlıq işləri',
      },
      {
        src: '/assets/project-mekteb-temiri.jpg',
        alt: 'Abadlaşdırılmış yaşayış və ictimai ərazi',
        caption: 'Ətraf ərazinin ümumi görünüşü',
      },
    ],
  },
  {
    id: 'mekteb-binasinin-esasli-temiri',
    title: 'Məktəb binasının əsaslı təmiri',
    category: 'Yenidənqurma',
    location: 'Gəncə şəhəri',
    year: '2024',
    status: 'Tamamlanıb',
    featured: false,
    video: '',
    description:
      'Mövcud məktəb binasının dam örtüyü, fasadı, daxili mühəndis xətləri və tədris otaqlarının kompleks əsaslı təmiri.',
    scope: [
      'Dam örtüyünün yenilənməsi və hidroizolyasiya işləri',
      'Fasadın istilik izolyasiyası, suvaq və boya işləri',
      'İstilik, elektrik və sanitar qovşaqların tam yenilənməsi',
      'Sinif otaqları, pilləkən qəfəsləri və giriş pillələrinin təmiri',
    ],
    images: [
      {
        src: '/assets/project-mekteb-temiri.jpg',
        alt: 'Yenilənmiş bina fasadı və ətraf ərazi',
        caption: 'Yenilənmiş fasad və əsas giriş',
      },
      {
        src: '/assets/project-tedris-korpusu.jpg',
        alt: 'Yenilənmiş tədris korpusunun xarici görünüşü',
        caption: 'Tədris blokunun xarici görünüşü',
      },
    ],
  },
  {
    id: 'tedris-kompleksinin-heyeti',
    title: 'Su-kanalizasiya və drenaj infrastrukturu',
    category: 'Abadlıq',
    location: 'Bakı, Yasamal rayonu',
    year: '2026',
    status: 'Davam edir',
    featured: false,
    video: '',
    description:
      'Kompleks ərazisinin yeraltı su-kanalizasiya, yağış drenaj şəbəkəsi, piyada cığırları və yaşıllıq zonası ilə yenidən qurulması.',
    scope: [
      'Ərazinin şaquli planlaşdırılması və yeraltı kommunikasiya xətləri',
      'Sürüşməyə davamlı daş cığırlar və bordür işləri',
      'Çəmənlik, dekorativ ağaclar və avtomatik suvarma xətləri',
      'Oturacaqlar və gecə işıqlandırması',
    ],
    images: [
      {
        src: '/assets/project-heyet-abadliq.jpg',
        alt: 'Mühəndis layihə planı və sahə planlaşdırması',
        caption: 'Mühəndis planlaşdırma və infrastruktur',
      },
      {
        src: '/assets/about.jpg',
        alt: 'Tikinti meydançasında icra mərhələsi',
        caption: 'Sahə işlərinin icrası',
      },
    ],
  },
];

export const vacancies = [
  {
    id: 'vac-1',
    department: 'Tikinti İcraat Şöbəsi',
    location: 'Bakı şəhəri',
    type: 'Tam ştat',
    deadline: '30 Dekabr 2026',
    title: 'İnşaat mühəndisi / Sahə rəisi',
    requirements: [
      'İnşaat mühəndisliyi üzrə ali təhsil',
      'Mülki və ya sənaye tikintisində minimum 3 il iş təcrübəsi',
      'Tikinti normativləri, iş qrafiki və SƏTƏM qaydaları üzrə biliklər',
    ],
  },
  {
    id: 'vac-2',
    department: 'Mühəndislik və Layihələndirmə',
    location: 'Bakı şəhəri',
    type: 'Tam ştat',
    deadline: '29 Dekabr 2026',
    title: 'Hidrotexnik mühəndis',
    requirements: [
      'Hidrotexniki qurğular və ya su təsərrüfatı mühəndisliyi üzrə ali təhsil',
      'Su-kanalizasiya, drenaj və hidrotexniki layihələrdə təcrübə',
      'AutoCAD / Civil 3D proqramlarında sərbəst işləmə bacarığı',
    ],
  },
  {
    id: 'vac-3',
    department: 'Keyfiyyət və Təhlükəsizlik',
    location: 'Bakı / Regional layihələr',
    type: 'Tam ştat',
    deadline: '27 Dekabr 2026',
    title: 'SƏTƏM (HSE) mütəxəssisi',
    requirements: [
      'Tikinti meydançalarında əməyin mühafizəsi və təhlükəsizlik üzrə təcrübə',
      'Risklərin qiymətləndirilməsi və sahə təlimlərinin aparılması',
      'Müvafiq SƏTƏM sertifikatlarının olması üstünlükdür',
    ],
  },
];

export const faqItems = [
  {
    id: 'faq-1',
    question: 'Layihə üçün qiymət təklifini və smetanı necə əldə edə bilərəm?',
    answer:
      'Əlaqə formu, telefon və ya WhatsApp vasitəsilə layihə barədə qısa məlumat göndərməyiniz kifayətdir. Mühəndis heyətimiz əraziyə texniki baxış keçirir, layihə sənədlərini təhlil edir və şəffaf iş həcmi əsasında rəsmi qiymət təklifi hazırlayır.',
  },
  {
    id: 'faq-2',
    question: 'Hansı tikinti və mühəndislik sahələrində xidmət göstərirsiniz?',
    answer:
      'Hidro Construction MMC mülki, inzibati və tədris binalarının yeni tikintisi, hidrotexniki qurğular və su-kanalizasiya sistemləri, mövcud obyektlərin əsaslı təmiri, fasad-hidroizolyasiya işləri və ərazi abadlaşdırılması üzrə tam dövriyyəli xidmətlər icra edir.',
  },
  {
    id: 'faq-3',
    question: 'Yalnız Bakıda, yoxsa Azərbaycanın digər bölgələrində də işləyirsiniz?',
    answer:
      'Layihələrimiz təkcə Bakı və Abşeronla məhdudlaşmır — Sumqayıt, Gəncə və respublikanın digər regionlarında da obyektlərin tikinti, yenidənqurma və infrastruktur işlərini həyata keçiririk.',
  },
  {
    id: 'faq-4',
    question: 'Tikinti işlərini layihələndirmədən açar təhvilinə qədər icra edirsinizmi?',
    answer:
      'Bəli. İstəkdən asılı olaraq həm hazır layihə əsasında tikinti-quraşdırma işlərini, həm də memarlıq-konstruktiv layihələndirmə, smeta hazırlanması, texniki nəzarət və açar təhvilinə qədər bütün mərhələləri vahid müqavilə çərçivəsində icra edirik.',
  },
  {
    id: 'faq-5',
    question: 'İcra olunan işlərin keyfiyyətinə və müddətinə necə zəmanət verilir?',
    answer:
      'Bütün işlər rəsmi müqavilə, təsdiqlənmiş iş qrafiki, tikinti normativləri və SƏTƏM standartları əsasında aparılır. İstifadə olunan materiallar sertifikatlıdır, hər mərhələ texniki aktlarla təsdiqlənir və təhvil verilmiş obyektlərə müqavilə üzrə zəmanət tətbiq olunur.',
  },
  {
    id: 'faq-6',
    question: 'Müraciət etdikdən sonra nə qədər müddətə geri dönüş edilir?',
    answer:
      'İş günləri ərzində daxil olan bütün sorğulara adətən 1 iş günü ərzində cavab verilir. Təcili layihə sorğuları üçün birbaşa telefon və ya WhatsApp xəttimizlə əlaqə saxlaya bilərsiniz.',
  },
];

export function sanitizeWhatsAppNumber(raw) {
  return String(raw || '').replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(projectTitle) {
  const digits = sanitizeWhatsAppNumber(siteConfig.whatsappNumber);
  if (digits.length < 10) return null;
  const baseMessage = siteConfig.whatsappDefaultMessage;
  const fullMessage = projectTitle
    ? `${baseMessage} Layihə: ${projectTitle}.`
    : baseMessage;
  return `https://wa.me/${digits}?text=${encodeURIComponent(fullMessage)}`;
}

export function sanitizeTelHref(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;
  const cleaned = trimmed.replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
}

export function sanitizeMailtoHref(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed || trimmed.indexOf('@') === -1) return null;
  return `mailto:${trimmed}`;
}

export function getFallbackPhoto(originalPath) {
  const normalized = originalPath?.startsWith('/') ? originalPath : `/${originalPath || ''}`;
  return PHOTO_FALLBACK_MAP[normalized] || DEFAULT_ARCH_PHOTO;
}
