/**
 * Demo layihələr — bütün layihə məlumatlarını və şəkil yollarını buradan yeniləyin.
 * Qeyd: Real sifarişçi adları və müqavilə məbləğləri demo məlumatlara daxil edilməyib.
 */

export type ProjectCategory = 'Yeni tikinti' | 'Yenidənqurma' | 'Abadlıq';

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: ProjectCategory;
  sampleLocation: string;
  year: string;
  status: string;
  featured: boolean;
  isDemo: boolean;
  coverImage: string;
  coverAlt: string;
  overview: string;
  scopeOfWork: string[];
  gallery: {
    src: string;
    alt: string;
    caption: string;
  }[];
}

export const PROJECT_FILTERS: readonly ('Hamısı' | ProjectCategory)[] = [
  'Hamısı',
  'Yeni tikinti',
  'Yenidənqurma',
  'Abadlıq',
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tedris-korpusu',
    slug: 'tedris-korpusu',
    title: 'Tədris korpusu',
    category: 'Yeni tikinti',
    sampleLocation: 'Bakı şəhəri (nümunə)',
    year: '2025',
    status: 'Demo layihə',
    featured: true,
    isDemo: true,
    coverImage: '/images/project-tedris-korpusu.jpg',
    coverAlt: 'Açıq rəngli daş fasadlı və geniş pəncərəli müasir tədris korpusu binası',
    overview:
      'Müasir tədris standartlarına uyğun planlaşdırılmış, təbii işıqlanmaya və rahat daxili hərəkət sxeminə malik yeni tədris korpusunun tikintisi üzrə nümunəvi layihə.',
    scopeOfWork: [
      'Monolit dəmir-beton özül və karkas işləri',
      'İstilik izolyasiyalı daş və vitraj fasad sistemləri',
      'Sinif otaqları, laboratoriya və dəhlizlərin daxili təmiri',
      'Mərkəzi havalandırma, elektrik və yanğın təhlükəsizliyi xətləri',
    ],
    gallery: [
      {
        src: '/images/project-tedris-korpusu.jpg',
        alt: 'Tədris korpusunun əsas fasad görünüşü',
        caption: 'Əsas fasad və giriş hissəsi',
      },
      {
        src: '/images/project-heyet-abadliq.jpg',
        alt: 'Tədris binasının ətraf həyət və piyada sahəsi',
        caption: 'Həyətyanı sahə və piyada əlaqələri',
      },
      {
        src: '/images/about-process.jpg',
        alt: 'Konstruksiya və tikinti mərhələsi',
        caption: 'Tikinti-quraşdırma mərhələsi',
      },
    ],
  },
  {
    id: 'inzibati-bina',
    slug: 'inzibati-bina',
    title: 'İnzibati bina',
    category: 'Yeni tikinti',
    sampleLocation: 'Sumqayıt şəhəri (nümunə)',
    year: '2025',
    status: 'Demo layihə',
    featured: true,
    isDemo: true,
    coverImage: '/images/project-inzibati-bina.jpg',
    coverAlt: 'İsti bej daş üzlük və şaquli memarlıq elementləri olan müasir inzibati bina',
    overview:
      'Funksional iş otaqları, qəbul zonası və iclas zalları ilə təchiz olunmuş müasir inzibati binanın açar təhvili tikintisi üzrə nümunəvi layihə.',
    scopeOfWork: [
      'Daşıyıcı dəmir-beton karkas və arakəsmə işləri',
      'Təbii daş üzlük və enerji səmərəli fasad şüşələnməsi',
      'Mühəndis-kommunikasiya və zəif axın sistemlərinin qurulması',
      'Ofis və ictimai zonaların daxili bəzək işləri',
    ],
    gallery: [
      {
        src: '/images/project-inzibati-bina.jpg',
        alt: 'İnzibati binanın küçədən ümumi görünüşü',
        caption: 'Fasad və əsas giriş meydançası',
      },
      {
        src: '/images/hero-architecture.jpg',
        alt: 'İnzibati kompleksin giriş perspektivi',
        caption: 'Memarlıq həlli və ön sahə',
      },
    ],
  },
  {
    id: 'idman-zali',
    slug: 'idman-zali',
    title: 'İdman zalı',
    category: 'Yeni tikinti',
    sampleLocation: 'Abşeron rayonu (nümunə)',
    year: '2024',
    status: 'Demo layihə',
    featured: false,
    isDemo: true,
    coverImage: '/images/project-idman-zali.jpg',
    coverAlt: 'Geniş aşırımlı beton və isti metal panelli müasir idman zalı binası',
    overview:
      'Gənclər və tədris müəssisələri üçün geniş aşırımlı əsas oyun meydançası, soyunub-geyinmə otaqları və köməkçi sahələri əhatə edən qapalı idman zalı layihəsi.',
    scopeOfWork: [
      'Geniş aşırımlı metal və dəmir-beton örtük konstruksiyası',
      'Akustik divar üzlənməsi və idman döşəmə örtüyü',
      'İstilik, havalandırma və su-kanalizasiya sistemləri',
      'Ətraf ərazinin səliqəli piyada örtüyü və işıqlandırılması',
    ],
    gallery: [
      {
        src: '/images/project-idman-zali.jpg',
        alt: 'İdman zalının müasir fasad görünüşü',
        caption: 'Əsas bina və şüşəli giriş',
      },
      {
        src: '/images/project-ictimai-mekan.jpg',
        alt: 'İdman zalı ətrafında açıq istirahət zonası',
        caption: 'Ön meydança və ətraf abadlıq',
      },
    ],
  },
  {
    id: 'ictimai-mekanin-abadlasdirilmasi',
    slug: 'ictimai-mekanin-abadlasdirilmasi',
    title: 'İctimai məkanın abadlaşdırılması',
    category: 'Abadlıq',
    sampleLocation: 'Bakı şəhəri (nümunə)',
    year: '2025',
    status: 'Demo layihə',
    featured: true,
    isDemo: true,
    coverImage: '/images/project-ictimai-mekan.jpg',
    coverAlt: 'Təbii daş döşəməli, ağaclı və oturacaqlı abadlaşdırılmış şəhər ictimai məkanı',
    overview:
      'Sakinlərin rahat istirahəti üçün piyada yolları, kölgəlik zonaları, yaşıllıq zolaqları və müasir işıqlandırma elementlərini birləşdirən ictimai məkan abadlaşdırılması.',
    scopeOfWork: [
      'Təbii daş və tamet örtüklü piyada yollarının salınması',
      'Yağış sularının kənarlaşdırılması və drenaj şəbəkəsi',
      'Yaşıllaşdırma, avtomatik suvarma və ağac əkimi',
      'Xarici işıqlandırma dirəkləri və şəhər mebellərinin quraşdırılması',
    ],
    gallery: [
      {
        src: '/images/project-ictimai-mekan.jpg',
        alt: 'Abadlaşdırılmış ictimai meydan və piyada zolağı',
        caption: 'Piyada meydanı və oturacaq zonaları',
      },
      {
        src: '/images/project-heyet-abadliq.jpg',
        alt: 'Yaşıllaşdırılmış istirahət və gəzinti sahəsi',
        caption: 'Yaşıllıq zolağı və işıqlandırma',
      },
    ],
  },
  {
    id: 'mekteb-binasinin-esasli-temiri',
    slug: 'mekteb-binasinin-esasli-temiri',
    title: 'Məktəb binasının əsaslı təmiri',
    category: 'Yenidənqurma',
    sampleLocation: 'Gəncə şəhəri (nümunə)',
    year: '2024',
    status: 'Demo layihə',
    featured: false,
    isDemo: true,
    coverImage: '/images/project-mekteb-temiri.jpg',
    coverAlt: 'Əsaslı təmir olunmuş açıq rəngli fasadlı və səliqəli girişli məktəb binası',
    overview:
      'Mövcud məktəb binasının dam örtüyünün, fasadının, daxili mühəndis xətlərinin və tədris otaqlarının müasir tələblərə uyğun kompleks əsaslı təmiri.',
    scopeOfWork: [
      'Dam örtüyünün yenilənməsi və hidroizolyasiya işləri',
      'Fasadın istilik izolyasiyası, suvaq və boya işləri',
      'İstilik, elektrik və sanitar qovşaqların tam yenidən qurulması',
      'Sinif otaqları, pilləkən qəfəsləri və giriş pillələrinin təmiri',
    ],
    gallery: [
      {
        src: '/images/project-mekteb-temiri.jpg',
        alt: 'Təmirdən sonra yenilənmiş məktəb binasının fasadı',
        caption: 'Yenilənmiş fasad və əsas giriş',
      },
      {
        src: '/images/project-tedris-korpusu.jpg',
        alt: 'Yenilənmiş tədris korpusu görünüşü',
        caption: 'Tədris blokunun xarici görünüşü',
      },
    ],
  },
  {
    id: 'tedris-kompleksinin-heyeti',
    slug: 'tedris-kompleksinin-heyeti',
    title: 'Tədris kompleksinin həyəti',
    category: 'Abadlıq',
    sampleLocation: 'Bakı şəhəri (nümunə)',
    year: '2025',
    status: 'Demo layihə',
    featured: false,
    isDemo: true,
    coverImage: '/images/project-heyet-abadliq.jpg',
    coverAlt: 'Tədris kompleksinin daş cığırları, yaşıllıq və oturacaqları olan abad həyəti',
    overview:
      'Tədris kompleksinin daxili həyətinin təhlükəsiz piyada yolları, istirahət meydançaları, yaşıllıq və açıq tədbir sahəsi ilə yenidən planlaşdırılması.',
    scopeOfWork: [
      'Həyətyanı sahənin şaquli planlaşdırılması və əsasın hazırlanması',
      'Sürüşməyə davamlı daş cığırlar və bordür işləri',
      'Çəmənlik, dekorativ ağaclar və suvarma xətlərinin qurulması',
      'Oturacaqlar, zibil qutuları və gecə işıqlandırması',
    ],
    gallery: [
      {
        src: '/images/project-heyet-abadliq.jpg',
        alt: 'Tədris kompleksinin abadlaşdırılmış həyəti',
        caption: 'Mərkəzi həyət və piyada yolları',
      },
      {
        src: '/images/project-ictimai-mekan.jpg',
        alt: 'İstirahət skamyaları və yaşıllıq zonası',
        caption: 'İstirahət zonası və landşaft həlli',
      },
    ],
  },
];
