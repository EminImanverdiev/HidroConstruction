/**
 * Mərkəzləşdirilmiş konfiqurasiya faylı — Hidro Construction MMC.
 * Loqo faylını, əlaqə məlumatlarını, WhatsApp nömrəsini, rəngləri və
 * şirkət haqqında təsdiqlənmiş göstəriciləri birbaşa buradan yeniləyin.
 */

export interface VerifiedMetric {
  value: string;
  label: string;
}

export interface VerifiedTimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface VerifiedCertificate {
  code: string;
  title: string;
}

export const SITE_CONFIG = {
  companyName: 'Hidro Construction',
  legalName: 'Hidro Construction MMC',
  domain: 'hidroconstruction.az',

  brand: {
    /**
     * Rəsmi loqo faylı (ağ fon üzərində göstərilir).
     * Daha yüksək keyfiyyətli rəsmi fayl əlavə etdikdə public/images/ qovluğuna atıb
     * yolu burada dəyişin (məsələn: '/images/logo-official.png' və ya '/images/logo.svg').
     */
    logoPath: '/images/logo.jpg',
    logoAlt: 'Hidro Construction MMC loqosu',
    colors: {
      white: '#FFFFFF',
      warmOffWhite: '#FAF7F0',
      goldAccent: '#C79A35',
      goldLight: '#E9C567',
      goldDeep: '#765019',
      mainText: '#222222',
    },
  },

  media: {
    heroImage: '/images/hero-architecture.jpg',
    heroAlt: 'Hidro Construction MMC tərəfindən inşa edilmiş müasir ictimai bina və abadlaşdırılmış giriş sahəsi',
    aboutProcessImage: '/images/about-process.jpg',
    aboutProcessAlt: 'Müasir tikinti meydançasında mühəndislərin iş prosesi və dəmir-beton konstruksiya işləri',
  },

  /**
   * Real əlaqə məlumatlarını təsdiqləndikdən sonra aşağıdakı sahələrə daxil edin.
   * Boş ("") olduqda sayt avtomatik olaraq "əlavə olunacaq" mətnlərini göstərir
   * və tel: / mailto: / wa.me keçidlərini aktivləşdirmir.
   */
  contact: {
    phone: '', // Məsələn: '+994 12 000 00 00'
    email: '', // Məsələn: 'info@hidroconstruction.az'
    address: '', // Məsələn: 'Bakı şəhəri, ...'
    workingHours: '', // Məsələn: 'B.e – Cümə: 09:00 – 18:00'
    /**
     * Beynəlxalq formatda, "+", boşluq və tire olmadan (məsələn: '994501234567').
     */
    whatsappNumber: '',
    whatsappDefaultMessage:
      'Salam, Hidro Construction ilə əməkdaşlıq barədə məlumat almaq istəyirəm.',
  },

  placeholders: {
    phone: 'Telefon əlavə olunacaq',
    email: 'E-poçt əlavə olunacaq',
    address: 'Ünvan əlavə olunacaq',
    workingHours: 'İş saatları əlavə olunacaq',
    whatsapp: 'WhatsApp nömrəsi əlavə olunacaq',
  },

  /**
   * Fəaliyyət istiqamətləri (Ana səhifə üçün yığcam 3 istiqamət)
   */
  serviceAreas: [
    {
      number: '01',
      title: 'Yeni tikinti',
      description:
        'Tədris, inzibati və ictimai təyinatlı binaların layihə tələblərinə uyğun olaraq özüldən tam təhvilə qədər inşası.',
    },
    {
      number: '02',
      title: 'Əsaslı təmir və yenidənqurma',
      description:
        'Mövcud binaların konstruktiv gücləndirilməsi, mühəndis kommunikasiyalarının yenilənməsi, fasad və daxili təmiri.',
    },
    {
      number: '03',
      title: 'Ərazi abadlaşdırılması',
      description:
        'Həyətlərin, piyada yollarının, yaşıllıq zonalarının, işıqlandırma və ictimai istirahət sahələrinin kompleks qurulması.',
    },
  ],

  /**
   * Haqqımızda — İşə yanaşmamız
   */
  approachSteps: [
    {
      step: '01',
      title: 'Planlaşdırma',
      description:
        'İşə başlamazdan əvvəl sahəyə baxış keçirilir, texniki sənədlər yoxlanılır, iş qrafiki və material tələbatı dəqiqləşdirilir.',
    },
    {
      step: '02',
      title: 'İcra',
      description:
        'Tikinti və təmir mərhələləri normativlərə, təhlükəsizlik qaydalarına və keyfiyyət nəzarətinə uyğun ardıcıllıqla yerinə yetirilir.',
    },
    {
      step: '03',
      title: 'Təhvil',
      description:
        'Tamamlanmış obyekt yekun texniki yoxlamadan keçirilir, bütün sistemlər sınaqdan çıxarılır və sifarişçiyə vaxtında təhvil verilir.',
    },
  ],

  /**
   * Gələcəkdə təsdiqlənmiş şirkət məlumatları təqdim olunduqda bu massivləri doldurun.
   * Boş qaldıqda "Haqqımızda" səhifəsində bu bloklar göstərilmir.
   */
  verifiedAboutExtras: {
    history: [] as VerifiedTimelineItem[],
    metrics: [] as VerifiedMetric[], // Məs: işçi sayı, tamamlanmış layihə sayı
    partners: [] as string[],
    certifications: [] as VerifiedCertificate[],
  },
} as const;
