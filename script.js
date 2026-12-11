/* ==========================================================================
   Hidro Construction MMC — Mərkəzi Məlumatlar və Çoxsəhifəli Funksionallıq
   ========================================================================== */

/**
 * 1. Şirkətin əlaqə, media (şəkil/video) və statistika ayarları.
 * Öz real telefon, ünvan, WhatsApp və video fayllarınızı birbaşa buradan dəyişə bilərsiniz.
 */
const siteConfig = {
  companyName: 'Hidro Construction MMC',
  phone: '+994 12 409 55 55',
  email: 'info@hidroconstruction.az',
  address: 'Bakı şəhəri, Heydər Əliyev prospekti 152, AZ1029',
  openingHours: 'B.e – Cümə: 09:00 – 18:00 | Şənbə: 09:00 – 13:00',
  whatsappNumber: '994504095555', // Beynəlxalq formatda ("+", boşluq, tire olmadan)
  whatsappDefaultMessage:
    'Salam, Hidro Construction ilə əməkdaşlıq barədə məlumat almaq istəyirəm.',
  media: {
    /**
     * Öz MP4 videolarınızı assets/videos/ qovluğuna əlavə edib yolu aşağıda yazın:
     * Məsələn: heroVideo: 'assets/videos/hero.mp4'
     *          showreelVideo: 'assets/videos/showreel.mp4'
     */
    heroVideo: '',
    showreelVideo: '',
    showreelPoster: 'assets/about.jpg',
  },
  socials: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    youtube: 'https://youtube.com',
  },
  stats: [
    { value: '10+', label: 'İllik tikinti və mühəndislik təcrübəsi' },
    { value: '60+', label: 'Təhvil verilmiş obyekt və layihə' },
    { value: 'ISO', label: 'Keyfiyyət və SƏTƏM standartları' },
    { value: '100%', label: 'Müqavilə qrafikinə uyğun təhvil' },
  ],
};

/**
 * Real memarlıq və tikinti fotoları xəritəsi:
 * Əvvəlcə yerli assets/*.jpg faylını yoxlayır; əgər fayl hələ assets/ qovluğuna
 * yüklənməyibsə, avtomatik uyğun real yüksək keyfiyyətli tikinti fotosunu açır.
 */
const PHOTO_FALLBACK_MAP = {
  'assets/hero.jpg':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=82',
  'assets/about.jpg':
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=82',
  'assets/project-tedris-korpusu.jpg':
    'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=1400&q=80',
  'assets/project-inzibati-bina.jpg':
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80',
  'assets/project-idman-zali.jpg':
    'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80',
  'assets/project-ictimai-mekan.jpg':
    'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80',
  'assets/project-mekteb-temiri.jpg':
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=80',
  'assets/project-heyet-abadliq.jpg':
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80',
  'assets/banner-contact.jpg':
    'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1600&q=80',
};

const DEFAULT_ARCH_PHOTO =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80';

/**
 * 2. Layihələr portfeli — hər layihəyə öz şəkillərinizi və ya assets/videos/*.mp4
 * videonuzu əlavə edə bilərsiniz.
 */
const projects = [
  {
    id: 'tedris-korpusu',
    title: 'Tədris korpusu',
    category: 'Yeni tikinti',
    location: 'Bakı, Nərimanov rayonu',
    year: '2025',
    status: 'Tamamlanıb',
    featured: true,
    video: '', // Məsələn: 'assets/videos/tedris-korpusu.mp4'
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
        src: 'assets/project-tedris-korpusu.jpg',
        alt: 'Açıq rəngli daş fasadlı müasir tədris korpusu binası',
        caption: 'Əsas fasad və giriş hissəsi',
      },
      {
        src: 'assets/project-heyet-abadliq.jpg',
        alt: 'Tədris korpusunun layihə və konstruksiya mərhələsi',
        caption: 'Layihələndirmə və texniki nəzarət',
      },
      {
        src: 'assets/about.jpg',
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
        src: 'assets/project-inzibati-bina.jpg',
        alt: 'Şüşə və daş fasadlı müasir inzibati bina',
        caption: 'Fasad və əsas giriş meydançası',
      },
      {
        src: 'assets/project-idman-zali.jpg',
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
        src: 'assets/project-idman-zali.jpg',
        alt: 'İşıqlı və müasir dizaynlı daxili kompleks',
        caption: 'Daxili memarlıq və işıqlandırma',
      },
      {
        src: 'assets/project-ictimai-mekan.jpg',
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
        src: 'assets/project-ictimai-mekan.jpg',
        alt: 'Şəhər infrastruktur və ərazi abadlaşdırılması işləri',
        caption: 'Ərazi hazırlığı və abadlıq işləri',
      },
      {
        src: 'assets/project-mekteb-temiri.jpg',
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
        src: 'assets/project-mekteb-temiri.jpg',
        alt: 'Yenilənmiş bina fasadı və ətraf ərazi',
        caption: 'Yenilənmiş fasad və əsas giriş',
      },
      {
        src: 'assets/project-tedris-korpusu.jpg',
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
        src: 'assets/project-heyet-abadliq.jpg',
        alt: 'Mühəndis layihə planı və sahə planlaşdırması',
        caption: 'Mühəndis planlaşdırma və infrastruktur',
      },
      {
        src: 'assets/about.jpg',
        alt: 'Tikinti meydançasında icra mərhələsi',
        caption: 'Sahə işlərinin icrası',
      },
    ],
  },
];

const tenders = [
  {
    code: 'HC-TND-2026-01',
    status: 'open',
    statusLabel: 'Açıq',
    category: 'Tikinti materialları',
    deadline: '28 Dekabr 2026',
    title: 'Hidroizolyasiya membranları və beton qatqılarının satın alınması',
    description:
      'Özül, dam və su anbarı tikintisi üçün sertifikatlı hidroizolyasiya materiallarının və sulfata davamlı beton qatqılarının təchizatı üzrə qiymət təklifləri qəbul edilir.',
  },
  {
    code: 'HC-TND-2026-02',
    status: 'open',
    statusLabel: 'Açıq',
    category: 'Mühəndis sistemləri',
    deadline: '30 Dekabr 2026',
    title: 'Su-kanalizasiya boruları və armatur fitinqlərinin təchizatı',
    description:
      'İnfrastruktur və bina daxili kommunikasiya xətləri üçün müxtəlif diametrli polad və HDPE boruların çatdırılması üzrə açıq müsabiqə.',
  },
  {
    code: 'HC-TND-2026-03',
    status: 'closed',
    statusLabel: 'Yekunlaşıb',
    category: 'Subpodrat işləri',
    deadline: '15 Noyabr 2026',
    title: 'Abadlıq layihələri üzrə geodeziya ölçmə və torpaq analizi xidmətləri',
    description:
      'Layihə ərazilərində mühəndis-geodeziya çəkilişləri və laboratoriya sınaqları üzrə müsabiqə yekunlaşmışdır.',
  },
];

const vacancies = [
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

const newsItems = [
  {
    id: 'news-1',
    date: '18 Noyabr 2026',
    title: 'Tikinti meydançalarında keyfiyyət və təhlükəsizlik nəzarəti gücləndirilib',
    excerpt:
      'Bütün icra olunan obyektlərdə laboratoriya sınaqları və SƏTƏM üzrə mütəmadi daxili yoxlamalar həyata keçirilir.',
    image: 'assets/about.jpg',
    alt: 'Tikinti meydançasında mühəndislərin keyfiyyət yoxlaması',
    paragraphs: [
      'Hidro Construction MMC bütün tikinti və yenidənqurma obyektlərində beton, armatur və hidroizolyasiya materiallarının giriş keyfiyyət nəzarətini vahid standart üzrə aparır.',
      'Mühəndis heyətimiz hər mərhələnin sonunda texniki aktların tərtib edilməsinə və tikinti meydançasında əməyin mühafizəsi qaydalarına tam əməl olunmasına nəzarət edir.',
    ],
  },
  {
    id: 'news-2',
    date: '04 Oktyabr 2026',
    title: 'İctimai məkanların abadlaşdırılmasında dayanıqlı materiallardan istifadə',
    excerpt:
      'Piyada yolları, drenaj xətləri və açıq istirahət zonalarının inşasında uzunömürlü təbii daş örtüklərə üstünlük verilir.',
    image: 'assets/project-ictimai-mekan.jpg',
    alt: 'İnfrastruktur və abadlıq işləri',
    paragraphs: [
      'Ərazi abadlaşdırılması layihələrində şaxtaya və yağış sularına davamlı təbii daş örtüklər, düzgün mailliklə qurulmuş drenaj xətləri və enerji səmərəli işıqlandırma sistemləri tətbiq olunur.',
      'Bu yanaşma istismar xərclərini azaldır və ərazilərin uzun illər səliqəli görünüşünü qorumasına imkan yaradır.',
    ],
  },
  {
    id: 'news-3',
    date: '21 Sentyabr 2026',
    title: 'Tədris və inzibati binalarda enerji səmərəli fasad həlləri',
    excerpt:
      'Müasir istilik izolyasiyası və keyfiyyətli fasad materialları binaların istismar səmərəliliyini əhəmiyyətli dərəcədə artırır.',
    image: 'assets/project-tedris-korpusu.jpg',
    alt: 'Müasir daş üzlük və şüşə fasadlı bina',
    paragraphs: [
      'Yeni tikinti və əsaslı təmir layihələrində daş yunu istilik izolyasiyası, ventilyasiyalı fasad sistemləri və ikiqat enerji səmərəli şüşə paketlərin tətbiqi əsas texniki prioritetlərdəndir.',
      'Düzgün layihələndirilmiş fasad və hidroizolyasiya həlləri binaları iqlim təsirlərindən qoruyur və daxili komfortu təmin edir.',
    ],
  },
];

/* ==========================================================================
   Köməkçi funksiyalar (Yerli şəkil -> Real memarlıq fotosu avtomatik keçidi)
   ========================================================================== */

function attachSmartPhotoFallback(img, originalPath) {
  const key = originalPath || img.getAttribute('src') || '';
  img.addEventListener('error', function () {
    if (img.getAttribute('data-tried-remote') !== '1') {
      img.setAttribute('data-tried-remote', '1');
      img.src = PHOTO_FALLBACK_MAP[key] || DEFAULT_ARCH_PHOTO;
    }
  });
  if (img.complete && img.naturalWidth === 0 && img.getAttribute('data-tried-remote') !== '1') {
    img.setAttribute('data-tried-remote', '1');
    img.src = PHOTO_FALLBACK_MAP[key] || DEFAULT_ARCH_PHOTO;
  }
}

function sanitizeWhatsAppNumber(raw) {
  return String(raw || '').replace(/[^\d]/g, '');
}

function buildWhatsAppUrl(projectTitle) {
  const digits = sanitizeWhatsAppNumber(siteConfig.whatsappNumber);
  if (digits.length < 10) return null;
  const baseMessage = siteConfig.whatsappDefaultMessage;
  const fullMessage = projectTitle
    ? baseMessage + ' Layihə: ' + projectTitle + '.'
    : baseMessage;
  return 'https://wa.me/' + digits + '?text=' + encodeURIComponent(fullMessage);
}

function sanitizeTelHref(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return null;
  const cleaned = trimmed.replace(/[^\d+]/g, '');
  return cleaned ? 'tel:' + cleaned : null;
}

function sanitizeMailtoHref(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed || trimmed.indexOf('@') === -1) return null;
  return 'mailto:' + trimmed;
}

/* ==========================================================================
   Vahid Header və Footer (bütün 9 səhifədə eyni səliqəli görünüş)
   ========================================================================== */

const NAV_ITEMS = [
  { key: 'home', href: 'index.html', label: 'ANA SƏHİFƏ' },
  { key: 'about', href: 'haqqimizda.html', label: 'HAQQIMIZDA' },
  { key: 'services', href: 'xidmetler.html', label: 'XİDMƏTLƏR' },
  { key: 'projects', href: 'layiheler.html', label: 'LAYİHƏLƏR' },
  { key: 'tenders', href: 'musabiqeler.html', label: 'MÜSABİQƏLƏR' },
  { key: 'vacancies', href: 'vakansiyalar.html', label: 'VAKANSİYALAR' },
  { key: 'news', href: 'yenilikler.html', label: 'YENİLİKLƏR' },
  { key: 'contact', href: 'elaqe.html', label: 'ƏLAQƏ' },
];

function renderHeaderAndFooter() {
  const activePage = document.body.getAttribute('data-page') || 'home';
  const headerMount = document.getElementById('site-header-mount');
  const footerMount = document.getElementById('site-footer-mount');

  const phoneHref = sanitizeTelHref(siteConfig.phone);
  const emailHref = sanitizeMailtoHref(siteConfig.email);
  const emailText = siteConfig.email.trim() || 'info@hidroconstruction.az';
  const phoneText = siteConfig.phone.trim() || '+994 12 409 55 55';

  if (headerMount) {
    const navLinksHtml = NAV_ITEMS.map(function (item) {
      const activeClass = item.key === activePage ? ' is-active' : '';
      return (
        '<li><a href="' +
        item.href +
        '" class="nav-link' +
        activeClass +
        '"' +
        (activeClass ? ' aria-current="page"' : '') +
        '>' +
        item.label +
        '</a></li>'
      );
    }).join('');

    const mobileLinksHtml = NAV_ITEMS.map(function (item) {
      const activeClass = item.key === activePage ? ' is-active' : '';
      return (
        '<a href="' +
        item.href +
        '" class="mobile-link' +
        activeClass +
        '">' +
        item.label +
        '</a>'
      );
    }).join('');

    headerMount.innerHTML =
      '<header class="site-header">' +
      '  <div class="container header-wrap">' +
      '    <a href="index.html" class="brand" aria-label="Hidro Construction MMC — Ana səhifə">' +
      '      <img src="assets/logo.png" alt="Hidro Construction MMC loqosu" class="brand-logo" width="52" height="52" data-logo-img>' +
      '      <span class="brand-wordmark">' +
      '        <span class="brand-name-top">HIDRO</span>' +
      '        <span class="brand-name-bottom">CONSTRUCTION</span>' +
      '      </span>' +
      '    </a>' +
      '    <div class="header-right">' +
      '      <div class="header-utility">' +
      '        <a href="' + (emailHref || 'elaqe.html') + '" class="utility-item">' +
      '          <svg class="utility-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/></svg>' +
      '          <span>' + emailText + '</span></a>' +
      '        <span class="utility-sep" aria-hidden="true"></span>' +
      '        <a href="' + (phoneHref || 'elaqe.html') + '" class="utility-item">' +
      '          <svg class="utility-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>' +
      '          <span>' + phoneText + '</span></a>' +
      '        <span class="utility-sep" aria-hidden="true"></span>' +
      '        <div class="lang-dropdown">' +
      '          <button type="button" class="lang-btn" id="lang-btn" aria-expanded="false" aria-controls="lang-menu">' +
      '            <span id="lang-current">Azərbaycan</span>' +
      '            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>' +
      '          </button>' +
      '          <div class="lang-menu" id="lang-menu" hidden>' +
      '            <button type="button" class="lang-option is-selected" data-lang-choice="Azərbaycan">Azərbaycan</button>' +
      '            <button type="button" class="lang-option" data-lang-choice="English">English</button>' +
      '            <button type="button" class="lang-option" data-lang-choice="Русский">Русский</button>' +
      '          </div>' +
      '        </div>' +
      '      </div>' +
      '      <div class="header-nav-row">' +
      '        <nav aria-label="Əsas menyu"><ul class="nav-list">' +
      navLinksHtml +
      '</ul></nav>' +
      '        <div class="header-socials" aria-label="Sosial şəbəkələr">' +
      '          <a href="' + siteConfig.socials.facebook + '" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg></a>' +
      '          <a href="' + siteConfig.socials.instagram + '" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.584.012 4.85.07 1.17.054 1.97.24 2.43.418.61.238 1.046.522 1.504.98.458.458.742.894.98 1.504.178.46.364 1.26.418 2.43.058 1.266.07 1.65.07 4.85s-.012 3.584-.07 4.85c-.054 1.17-.24 1.97-.418 2.43-.238.61-.522 1.046-.98 1.504-.458.458-.894.742-1.504.98-.46.178-1.26.364-2.43.418-1.266.058-1.65.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.054-1.97-.24-2.43-.418a4.08 4.08 0 0 1-1.504-.98 4.08 4.08 0 0 1-.98-1.504c-.178-.46-.364-1.26-.418-2.43C2.212 15.584 2.2 15.2 2.2 12s.012-3.584.07-4.85c.054-1.17.24-1.97.418-2.43.238-.61.522-1.046.98-1.504a4.08 4.08 0 0 1 1.504-.98c.46-.178 1.26-.364 2.43-.418C8.416 2.212 8.8 2.2 12 2.2zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z"/></svg></a>' +
      '          <a href="' + siteConfig.socials.linkedin + '" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z"/></svg></a>' +
      '          <a href="' + siteConfig.socials.youtube + '" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.12C19.54 3.6 12 3.6 12 3.6s-7.54 0-9.4.48A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.12c1.86.48 9.4.48 9.4.48s7.54 0 9.4-.48a3 3 0 0 0 2.1-2.12A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg></a>' +
      '        </div>' +
      '      </div>' +
      '    </div>' +
      '    <button type="button" class="menu-toggle" id="menu-toggle" aria-expanded="false" aria-controls="mobile-menu" aria-label="Menyunu aç"><span class="menu-bars" aria-hidden="true"></span></button>' +
      '  </div>' +
      '  <div class="mobile-menu" id="mobile-menu" hidden>' +
      '    <nav aria-label="Mobil menyu" class="container mobile-nav">' +
      mobileLinksHtml +
      '      <div class="mobile-meta">' +
      '        <span>' + emailText + '</span>' +
      '        <span>' + phoneText + '</span>' +
      '      </div>' +
      '    </nav>' +
      '  </div>' +
      '</header>';

    const toggleBtn = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    toggleBtn.addEventListener('click', function () {
      const open = !mobileMenu.hidden;
      mobileMenu.hidden = open;
      toggleBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });

    const langBtn = document.getElementById('lang-btn');
    const langMenu = document.getElementById('lang-menu');
    const langCurrent = document.getElementById('lang-current');

    langBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const open = !langMenu.hidden;
      langMenu.hidden = open;
      langBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
    });

    langMenu.querySelectorAll('.lang-option').forEach(function (opt) {
      opt.addEventListener('click', function () {
        langCurrent.textContent = opt.getAttribute('data-lang-choice');
        langMenu.querySelectorAll('.lang-option').forEach(function (o) {
          o.classList.toggle('is-selected', o === opt);
        });
        langMenu.hidden = true;
        langBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', function () {
      if (!langMenu.hidden) {
        langMenu.hidden = true;
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (footerMount) {
    const contactLines = [];
    if (phoneHref) contactLines.push('<a href="' + phoneHref + '">' + siteConfig.phone.trim() + '</a>');
    if (emailHref) contactLines.push('<a href="' + emailHref + '">' + siteConfig.email.trim() + '</a>');
    if (siteConfig.address.trim()) contactLines.push('<p>' + siteConfig.address.trim() + '</p>');
    if (siteConfig.openingHours.trim()) contactLines.push('<p>' + siteConfig.openingHours.trim() + '</p>');

    footerMount.innerHTML =
      '<footer class="site-footer">' +
      '  <div class="container">' +
      '    <div class="footer-grid">' +
      '      <div>' +
      '        <a href="index.html" class="footer-brand">' +
      '          <span class="footer-logo-plate"><img src="assets/logo.png" alt="Hidro Construction MMC loqosu" class="footer-logo-img" width="44" height="44" data-logo-img></span>' +
      '          <span class="footer-brand-name">HIDRO CONSTRUCTION MMC</span>' +
      '        </a>' +
      '        <p class="footer-about">Mülki, inzibati və hidrotexniki tikinti, əsaslı təmir və abadlıq layihələrinin peşəkar icrası.</p>' +
      '      </div>' +
      '      <div>' +
      '        <h2 class="footer-title">Səhifələr</h2>' +
      '        <ul class="footer-links">' +
      '          <li><a href="index.html">Ana səhifə</a></li>' +
      '          <li><a href="haqqimizda.html">Haqqımızda</a></li>' +
      '          <li><a href="xidmetler.html">Xidmətlər</a></li>' +
      '          <li><a href="layiheler.html">Layihələr</a></li>' +
      '          <li><a href="musabiqeler.html">Müsabiqələr</a></li>' +
      '          <li><a href="vakansiyalar.html">Vakansiyalar</a></li>' +
      '          <li><a href="yenilikler.html">Yeniliklər</a></li>' +
      '          <li><a href="elaqe.html">Əlaqə</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div>' +
      '        <h2 class="footer-title">Xidmətlər</h2>' +
      '        <ul class="footer-links">' +
      '          <li><a href="xidmetler.html">Yeni tikinti</a></li>' +
      '          <li><a href="xidmetler.html">Hidrotexniki qurğular</a></li>' +
      '          <li><a href="xidmetler.html">Əsaslı təmir və yenidənqurma</a></li>' +
      '          <li><a href="xidmetler.html">Fasad və hidroizolyasiya</a></li>' +
      '          <li><a href="xidmetler.html">Ərazi abadlaşdırılması</a></li>' +
      '        </ul>' +
      '      </div>' +
      '      <div>' +
      '        <h2 class="footer-title">Əlaqə</h2>' +
      '        <div class="footer-contact">' + contactLines.join('') + '</div>' +
      '      </div>' +
      '    </div>' +
      '    <div class="footer-bottom">' +
      '      <p>© ' + new Date().getFullYear() + ' Hidro Construction MMC. Bütün hüquqlar qorunur.</p>' +
      '      <p>hidroconstruction.az</p>' +
      '    </div>' +
      '  </div>' +
      '</footer>';
  }
}

/* ==========================================================================
   Şəkil və Loqo Yüklənməsi
   ========================================================================== */

function setupImageFallbacks() {
  document.querySelectorAll('[data-logo-img]').forEach(function (img) {
    function fallbackLogo() {
      if (img.getAttribute('data-logo-tried-svg') !== '1') {
        img.setAttribute('data-logo-tried-svg', '1');
        img.src = 'assets/logo.svg';
        return;
      }
      img.classList.add('is-hidden');
    }
    img.addEventListener('error', fallbackLogo);
    if (img.complete && img.naturalWidth === 0) fallbackLogo();
  });

  document.querySelectorAll('img[data-fallback-img], img.page-banner-bg, img.video-band-bg').forEach(function (img) {
    attachSmartPhotoFallback(img, img.getAttribute('src'));
  });
}

/* ==========================================================================
   Ana Səhifə Hero Slayderi (Video dəstəyi ilə), Video Modalı və Scroll Effekti
   ========================================================================== */

const HERO_SLIDES_COPY = [
  {
    kicker: 'Hidro Construction MMC',
    title: 'Tikinti və abadlıq layihələri',
    subtitle:
      'Mülki, inzibati və hidrotexniki obyektlərin müasir mühəndis standartlarına uyğun etibarlı icrası.',
  },
  {
    kicker: 'Mühəndislik və Keyfiyyət',
    title: 'Dəmir-beton və yeni tikinti həlləri',
    subtitle:
      'Layihələndirmədən təhvilə qədər bütün tikinti mərhələlərində dəqiq texniki nəzarət və etibarlılıq.',
  },
  {
    kicker: 'İnfrastruktur və Abadlıq',
    title: 'Müasir ictimai məkanlar qururuq',
    subtitle:
      'Dayanıqlı materiallar, abad həyətlər və uzunömürlü mühəndis-kommunikasiya sistemləri.',
  },
];

function initHeroSlider() {
  const slider = document.getElementById('hero-slider');
  if (!slider) return;

  // Əgər yerli hero videosu qeyd olunubsa, avtomatik arxa fon videosu kimi işləyir
  if (siteConfig.media && siteConfig.media.heroVideo) {
    const slidesWrap = document.getElementById('hero-slides');
    if (slidesWrap) {
      const video = document.createElement('video');
      video.className = 'hero-bg-video';
      video.src = siteConfig.media.heroVideo;
      video.autoplay = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      slidesWrap.innerHTML = '';
      slidesWrap.appendChild(video);
    }
    return;
  }

  const slides = slider.querySelectorAll('.hero-slide');
  const dots = slider.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');
  const inner = slider.querySelector('.hero-inner');
  const kickerEl = document.getElementById('hero-kicker');
  const titleEl = document.getElementById('hero-heading');
  const subtitleEl = document.getElementById('hero-subtitle');

  if (slides.length < 2) return;

  let current = 0;
  let timer = null;

  function goTo(index) {
    const nextIdx = (index + slides.length) % slides.length;
    if (nextIdx === current) return;

    slides[current].classList.remove('is-active');
    dots[current].classList.remove('is-active');

    current = nextIdx;
    slides[current].classList.add('is-active');
    dots[current].classList.add('is-active');

    const fill = dots[current].querySelector('.hero-dot-fill');
    if (fill) {
      fill.style.animation = 'none';
      void fill.offsetWidth;
      fill.style.animation = '';
    }

    const copy = HERO_SLIDES_COPY[current];
    if (inner && copy) {
      inner.classList.add('is-switching');
      window.setTimeout(function () {
        if (kickerEl) kickerEl.textContent = copy.kicker;
        if (titleEl) titleEl.textContent = copy.title;
        if (subtitleEl) subtitleEl.textContent = copy.subtitle;
        inner.classList.remove('is-switching');
      }, 220);
    }

    restartTimer();
  }

  function restartTimer() {
    if (timer) window.clearInterval(timer);
    timer = window.setInterval(function () {
      goTo(current + 1);
    }, 5600);
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); });

  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      const idx = parseInt(dot.getAttribute('data-slide-to'), 10);
      if (!isNaN(idx)) goTo(idx);
    });
  });

  slider.addEventListener('mouseenter', function () {
    if (timer) window.clearInterval(timer);
  });
  slider.addEventListener('mouseleave', restartTimer);

  restartTimer();
}

function initShowreelTrigger() {
  const btn = document.getElementById('showreel-play-btn');
  if (!btn) return;
  btn.addEventListener('click', function () {
    openVideoModal(
      'Hidro Construction — Tikinti prosesindən video icmal',
      siteConfig.media.showreelVideo,
      siteConfig.media.showreelPoster
    );
  });
}

function initScrollEffects() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  window.addEventListener(
    'scroll',
    function () {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
      bar.style.width = Math.min(100, Math.max(0, pct)) + '%';
    },
    { passive: true }
  );

  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length === 0) return;

  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach(function (el) { observer.observe(el); });
}

function animateCounterValue(el, rawText) {
  const match = String(rawText).match(/^(\d+)(.*)$/);
  if (!match) {
    el.textContent = rawText;
    return;
  }
  const target = parseInt(match[1], 10);
  const suffix = match[2] || '';
  const duration = 950;
  const start = performance.now();

  function tick(now) {
    const p = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ==========================================================================
   Layihə Kartları və Layihə Detal Səhifəsi (Video dəstəyi ilə)
   ========================================================================== */

function buildProjectCard(project) {
  const article = document.createElement('article');
  article.className = 'portfolio-item';

  const detailHref = 'layihe.html?id=' + encodeURIComponent(project.id);

  const photoLink = document.createElement('a');
  photoLink.href = detailHref;
  photoLink.className = 'portfolio-photo-link';

  const statusTag = document.createElement('span');
  statusTag.className = 'demo-tag';
  statusTag.textContent = project.status;
  photoLink.appendChild(statusTag);

  const img = document.createElement('img');
  img.className = 'portfolio-photo';
  img.src = project.images[0].src;
  img.alt = project.images[0].alt;
  img.loading = 'lazy';
  img.decoding = 'async';
  attachSmartPhotoFallback(img, project.images[0].src);
  photoLink.appendChild(img);

  const meta = document.createElement('div');
  meta.className = 'portfolio-meta';

  const cat = document.createElement('span');
  cat.className = 'portfolio-cat';
  cat.textContent = project.category;

  const loc = document.createElement('span');
  loc.textContent = project.location + ' • ' + project.year;

  meta.appendChild(cat);
  meta.appendChild(loc);

  const title = document.createElement('h3');
  title.className = 'portfolio-title';
  const titleA = document.createElement('a');
  titleA.href = detailHref;
  titleA.textContent = project.title;
  title.appendChild(titleA);

  const desc = document.createElement('p');
  desc.className = 'portfolio-desc';
  desc.textContent = project.description;

  const more = document.createElement('a');
  more.href = detailHref;
  more.className = 'portfolio-more';
  more.textContent = 'Ətraflı bax';

  article.appendChild(photoLink);
  article.appendChild(meta);
  article.appendChild(title);
  article.appendChild(desc);
  article.appendChild(more);
  return article;
}

function initProjectsGrids() {
  const featuredGrid = document.getElementById('featured-projects-grid');
  if (featuredGrid) {
    projects
      .filter(function (p) { return p.featured; })
      .slice(0, 3)
      .forEach(function (p) { featuredGrid.appendChild(buildProjectCard(p)); });
  }

  const allGrid = document.getElementById('projects-grid');
  const filterBar = document.getElementById('project-filters');
  if (!allGrid) return;

  let active = 'Hamısı';

  function renderList(cat) {
    allGrid.innerHTML = '';
    const filtered =
      cat === 'Hamısı'
        ? projects
        : projects.filter(function (p) { return p.category === cat; });
    filtered.forEach(function (p) { allGrid.appendChild(buildProjectCard(p)); });
  }

  renderList(active);

  if (filterBar) {
    const btns = filterBar.querySelectorAll('.filter-tab');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const next = btn.getAttribute('data-filter');
        if (!next || next === active) return;
        active = next;
        btns.forEach(function (b) {
          const isCur = b === btn;
          b.classList.toggle('is-active', isCur);
          b.setAttribute('aria-pressed', isCur ? 'true' : 'false');
        });
        renderList(active);
      });
    });
  }
}

function initProjectDetailPage() {
  const root = document.getElementById('project-detail-root');
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const project = projects.find(function (p) { return p.id === id; }) || projects[0];

  document.title = project.title + ' | Hidro Construction MMC';

  document.getElementById('detail-breadcrumb-title').textContent = project.title;
  document.getElementById('detail-title').textContent = project.title;
  document.getElementById('detail-subtitle').textContent = project.description;

  const heroWrap = document.getElementById('detail-hero-wrap');
  const heroImg = document.createElement('img');
  heroImg.src = project.images[0].src;
  heroImg.alt = project.images[0].alt;
  attachSmartPhotoFallback(heroImg, project.images[0].src);
  heroWrap.appendChild(heroImg);
  document.getElementById('detail-hero-caption').textContent = project.images[0].caption;

  document.getElementById('detail-overview').textContent = project.description;
  document.getElementById('spec-category').textContent = project.category;
  document.getElementById('spec-location').textContent = project.location;
  document.getElementById('spec-year').textContent = project.year;
  document.getElementById('spec-status').textContent = project.status;

  const scopeEl = document.getElementById('detail-scope');
  project.scope.forEach(function (line) {
    const li = document.createElement('li');
    li.textContent = line;
    scopeEl.appendChild(li);
  });

  // Layihə videosu varsa göstər
  const videoSlot = document.getElementById('detail-video-slot');
  if (videoSlot && project.video) {
    videoSlot.hidden = false;
    videoSlot.innerHTML =
      '<h2 class="detail-subhead">Layihədən video</h2>' +
      '<video class="project-video-player" controls preload="metadata" playsinline src="' +
      project.video +
      '"></video>';
  }

  const waBtn = document.getElementById('detail-whatsapp-btn');
  const waUrl = buildWhatsAppUrl(project.title);
  if (waUrl) {
    waBtn.href = waUrl;
    waBtn.target = '_blank';
    waBtn.rel = 'noopener noreferrer';
  } else {
    waBtn.href = 'elaqe.html#whatsapp';
  }

  const galleryGrid = document.getElementById('detail-gallery-grid');
  project.images.forEach(function (imgObj) {
    const fig = document.createElement('figure');
    fig.className = 'gallery-figure';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'gallery-thumb-btn';
    btn.setAttribute('aria-label', imgObj.caption);

    const gImg = document.createElement('img');
    gImg.src = imgObj.src;
    gImg.alt = imgObj.alt;
    gImg.loading = 'lazy';
    attachSmartPhotoFallback(gImg, imgObj.src);
    btn.appendChild(gImg);
    btn.addEventListener('click', function () {
      openGenericModal(imgObj.caption, project.title, gImg.src, []);
    });

    const cap = document.createElement('figcaption');
    cap.className = 'detail-figcaption';
    cap.innerHTML = '<span>' + imgObj.caption + '</span>';

    fig.appendChild(btn);
    fig.appendChild(cap);
    galleryGrid.appendChild(fig);
  });
}

function initStats() {
  const el = document.getElementById('company-stats');
  if (!el) return;

  const valueEls = [];
  siteConfig.stats.forEach(function (s) {
    const div = document.createElement('div');
    div.className = 'stat-item';

    const val = document.createElement('div');
    val.className = 'stat-value';
    val.textContent = s.value;
    val.setAttribute('data-stat-target', s.value);

    const lbl = document.createElement('div');
    lbl.className = 'stat-label';
    lbl.textContent = s.label;

    div.appendChild(val);
    div.appendChild(lbl);
    el.appendChild(div);
    valueEls.push(val);
  });

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          valueEls.forEach(function (vEl) {
            animateCounterValue(vEl, vEl.getAttribute('data-stat-target'));
          });
          obs.disconnect();
        });
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
  }
}

function initTenders() {
  const el = document.getElementById('tenders-list');
  if (!el) return;

  tenders.forEach(function (t) {
    const row = document.createElement('article');
    row.className = 'record-row';

    const isOpen = t.status === 'open';
    const badgeClass = isOpen ? 'status-open' : 'status-closed';

    const info = document.createElement('div');
    info.innerHTML =
      '<div class="record-meta">' +
      '<span class="record-code">' + t.code + '</span>' +
      '<span class="status-badge ' + badgeClass + '">' + t.statusLabel + '</span>' +
      '<span>' + t.category + '</span>' +
      '<span>Son tarix: ' + t.deadline + '</span>' +
      '</div>' +
      '<h2 class="record-title">' + t.title + '</h2>' +
      '<p class="record-desc">' + t.description + '</p>';

    const action = document.createElement('div');
    if (isOpen) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-primary btn-sm';
      btn.textContent = 'Təklif göndər';
      btn.addEventListener('click', function () {
        openApplyModal('Müsabiqə müraciəti', t.code + ' — ' + t.title);
      });
      action.appendChild(btn);
    }

    row.appendChild(info);
    row.appendChild(action);
    el.appendChild(row);
  });
}

function initVacancies() {
  const el = document.getElementById('vacancies-list');
  if (!el) return;

  vacancies.forEach(function (v) {
    const row = document.createElement('article');
    row.className = 'record-row';

    const reqHtml = v.requirements.map(function (r) { return '<li>' + r + '</li>'; }).join('');

    const info = document.createElement('div');
    info.innerHTML =
      '<div class="record-meta">' +
      '<span class="status-badge status-open">' + v.type + '</span>' +
      '<span>' + v.department + '</span>' +
      '<span>' + v.location + '</span>' +
      '<span>Son tarix: ' + v.deadline + '</span>' +
      '</div>' +
      '<h2 class="record-title">' + v.title + '</h2>' +
      '<ul class="record-reqs">' + reqHtml + '</ul>';

    const action = document.createElement('div');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-primary btn-sm';
    btn.textContent = 'Müraciət et';
    btn.addEventListener('click', function () {
      openApplyModal('Vakansiya müraciəti', v.title);
    });
    action.appendChild(btn);

    row.appendChild(info);
    row.appendChild(action);
    el.appendChild(row);
  });
}

function initNews() {
  const grid = document.getElementById('news-grid');
  if (!grid) return;

  newsItems.forEach(function (item) {
    const article = document.createElement('article');
    article.className = 'news-item';

    const photoBtn = document.createElement('button');
    photoBtn.type = 'button';
    photoBtn.className = 'news-photo-btn';
    photoBtn.setAttribute('aria-label', item.title);

    const img = document.createElement('img');
    img.className = 'news-photo';
    img.src = item.image;
    img.alt = item.alt;
    img.loading = 'lazy';
    attachSmartPhotoFallback(img, item.image);
    photoBtn.appendChild(img);
    photoBtn.addEventListener('click', function () {
      openGenericModal(item.title, item.date, img.src, item.paragraphs);
    });

    const date = document.createElement('span');
    date.className = 'news-date';
    date.textContent = item.date;

    const title = document.createElement('h3');
    title.className = 'news-title';
    const titleBtn = document.createElement('button');
    titleBtn.type = 'button';
    titleBtn.textContent = item.title;
    titleBtn.addEventListener('click', function () {
      openGenericModal(item.title, item.date, img.src, item.paragraphs);
    });
    title.appendChild(titleBtn);

    const excerpt = document.createElement('p');
    excerpt.className = 'news-excerpt';
    excerpt.textContent = item.excerpt;

    article.appendChild(photoBtn);
    article.appendChild(date);
    article.appendChild(title);
    article.appendChild(excerpt);
    grid.appendChild(article);
  });
}

function initContactPage() {
  const phoneEl = document.getElementById('contact-phone');
  if (!phoneEl) return;

  const emailEl = document.getElementById('contact-email');
  const addressEl = document.getElementById('contact-address');
  const hoursEl = document.getElementById('contact-hours');

  const phoneHref = sanitizeTelHref(siteConfig.phone);
  const emailHref = sanitizeMailtoHref(siteConfig.email);
  const address = siteConfig.address.trim();
  const hours = siteConfig.openingHours.trim();

  phoneEl.innerHTML = '';
  if (phoneHref) {
    const a = document.createElement('a');
    a.href = phoneHref;
    a.textContent = siteConfig.phone.trim();
    phoneEl.appendChild(a);
  }

  emailEl.innerHTML = '';
  if (emailHref) {
    const a = document.createElement('a');
    a.href = emailHref;
    a.textContent = siteConfig.email.trim();
    emailEl.appendChild(a);
  }

  addressEl.textContent = address;
  hoursEl.textContent = hours;

  const waUrl = buildWhatsAppUrl();
  const waStatus = document.getElementById('whatsapp-status');
  const waSlot = document.getElementById('whatsapp-action-slot');
  if (waStatus && waSlot && waUrl) {
    waStatus.textContent = 'Sürətli əlaqə üçün birbaşa WhatsApp vasitəsilə yaza bilərsiniz.';
    waSlot.innerHTML = '';
    const a = document.createElement('a');
    a.href = waUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.className = 'btn btn-primary';
    a.textContent = 'WhatsApp-da yaz';
    waSlot.appendChild(a);
  }

  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (form && feedback) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const name = document.getElementById('field-name').value.trim();
      const phone = document.getElementById('field-phone').value.trim();
      const email = document.getElementById('field-email').value.trim();
      const msg = document.getElementById('field-message').value.trim();

      if (!name || !phone || !email || !msg) {
        feedback.textContent = 'Zəhmət olmasa bütün vacib sahələri doldurun.';
        feedback.classList.add('is-error');
        return;
      }

      feedback.classList.remove('is-error');
      feedback.textContent =
        'Müraciətiniz qəbul edildi. Komandamız ən qısa zamanda sizinlə əlaqə saxlayacaq.';
      form.reset();
    });
  }
}

/* ==========================================================================
   Ümumi Modal (Xəbər, Şəkil, Video, Müraciət)
   ========================================================================== */

let sharedModal = null;

function ensureSharedModal() {
  if (sharedModal) return sharedModal;

  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.setAttribute('role', 'dialog');
  backdrop.setAttribute('aria-modal', 'true');
  backdrop.hidden = true;

  backdrop.innerHTML =
    '<div class="modal-dialog">' +
    '  <div class="modal-header">' +
    '    <div>' +
    '      <span class="modal-meta-kicker" id="shared-modal-kicker"></span>' +
    '      <h2 class="modal-title" id="shared-modal-title"></h2>' +
    '    </div>' +
    '    <button type="button" class="modal-close" id="shared-modal-close" aria-label="Bağla">×</button>' +
    '  </div>' +
    '  <div class="modal-body" id="shared-modal-body"></div>' +
    '</div>';

  document.body.appendChild(backdrop);

  function closeModal() {
    backdrop.hidden = true;
    document.body.style.overflow = '';
    const v = backdrop.querySelector('video');
    if (v) v.pause();
  }

  backdrop.querySelector('#shared-modal-close').addEventListener('click', closeModal);
  backdrop.addEventListener('click', function (e) {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !backdrop.hidden) closeModal();
  });

  sharedModal = { backdrop: backdrop, close: closeModal };
  return sharedModal;
}

function openGenericModal(title, kicker, imageSrc, paragraphs) {
  const modal = ensureSharedModal();
  document.getElementById('shared-modal-kicker').textContent = kicker || '';
  document.getElementById('shared-modal-title').textContent = title || '';

  const body = document.getElementById('shared-modal-body');
  body.innerHTML = '';

  if (imageSrc) {
    const imgWrap = document.createElement('div');
    imgWrap.className = 'modal-img-wrap';
    const img = document.createElement('img');
    img.src = imageSrc;
    img.alt = title;
    attachSmartPhotoFallback(img, imageSrc);
    imgWrap.appendChild(img);
    body.appendChild(imgWrap);
  }

  if (paragraphs && paragraphs.length > 0) {
    const textWrap = document.createElement('div');
    textWrap.className = 'modal-article-text';
    paragraphs.forEach(function (pText) {
      const p = document.createElement('p');
      p.textContent = pText;
      textWrap.appendChild(p);
    });
    body.appendChild(textWrap);
  }

  modal.backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('shared-modal-close').focus();
}

function openVideoModal(title, videoSrc, posterPath) {
  const modal = ensureSharedModal();
  document.getElementById('shared-modal-kicker').textContent = 'Video təqdimat';
  document.getElementById('shared-modal-title').textContent = title;

  const body = document.getElementById('shared-modal-body');
  body.innerHTML = '';

  if (videoSrc) {
    const video = document.createElement('video');
    video.className = 'modal-video-player';
    video.src = videoSrc;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    body.appendChild(video);
  } else {
    const imgWrap = document.createElement('div');
    imgWrap.className = 'modal-img-wrap';
    const img = document.createElement('img');
    img.src = posterPath || 'assets/about.jpg';
    img.alt = title;
    attachSmartPhotoFallback(img, posterPath || 'assets/about.jpg');
    imgWrap.appendChild(img);
    body.appendChild(imgWrap);

    const p = document.createElement('p');
    p.className = 'body-paragraph';
    p.textContent =
      'Şirkətin real MP4 videosunu assets/videos/showreel.mp4 ünvanına yerləşdirib script.js faylında showreelVideo sahəsinə yazdıqda video burada birbaşa oynadılacaq.';
    body.appendChild(p);
  }

  modal.backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('shared-modal-close').focus();
}

function openApplyModal(kicker, subjectTitle) {
  const modal = ensureSharedModal();
  document.getElementById('shared-modal-kicker').textContent = kicker;
  document.getElementById('shared-modal-title').textContent = subjectTitle;

  const body = document.getElementById('shared-modal-body');
  body.innerHTML =
    '<form class="contact-form" id="modal-apply-form">' +
    '  <div class="form-group"><label for="apply-name">Ad və Soyad *</label><input type="text" id="apply-name" required></div>' +
    '  <div class="form-row">' +
    '    <div class="form-group"><label for="apply-phone">Telefon *</label><input type="tel" id="apply-phone" required placeholder="+994 __ ___ __ __"></div>' +
    '    <div class="form-group"><label for="apply-email">E-poçt *</label><input type="email" id="apply-email" required></div>' +
    '  </div>' +
    '  <div class="form-group"><label for="apply-note">Qeyd / Təklif *</label><textarea id="apply-note" rows="4" required></textarea></div>' +
    '  <div class="form-footer"><button type="submit" class="btn btn-primary">Göndər</button><p class="form-feedback" id="apply-feedback"></p></div>' +
    '</form>';

  const form = document.getElementById('modal-apply-form');
  const fb = document.getElementById('apply-feedback');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    fb.textContent = 'Müraciətiniz qəbul edildi. Ən qısa zamanda geri dönüş ediləcək.';
    form.reset();
  });

  modal.backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('apply-name').focus();
}

/* ==========================================================================
   Başlatma
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  renderHeaderAndFooter();
  setupImageFallbacks();
  initHeroSlider();
  initShowreelTrigger();
  initScrollEffects();
  initStats();
  initProjectsGrids();
  initProjectDetailPage();
  initTenders();
  initVacancies();
  initNews();
  initContactPage();
});
