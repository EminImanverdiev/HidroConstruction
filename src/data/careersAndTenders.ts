import type { TenderItem, VacancyItem } from '../types';

export const VACANCIES: VacancyItem[] = [
  {
    id: 'v-1',
    title: {
      az: 'Baş Hidrotexnik Mühəndis',
      en: 'Senior Hydrotechnical Engineer',
      ru: 'Главный инженер-гидротехник',
    },
    department: {
      az: 'Mühəndislik və Layihələndirmə',
      en: 'Engineering & Design',
      ru: 'Инжиниринг и проектирование',
    },
    location: {
      az: 'Bakı / Regional layihələr',
      en: 'Baku / Regional Sites',
      ru: 'Баку / Региональные объекты',
    },
    type: {
      az: 'Tam ştat',
      en: 'Full-time',
      ru: 'Полная занятость',
    },
    deadline: '30.12.2026',
    requirements: {
      az: [
        'Hidrotexniki tikinti və ya inşaat mühəndisliyi üzrə ali təhsil',
        'Su anbarı, bənd və ya magistral su kəmərlərində minimum 5 il təcrübə',
        'AutoCAD, Civil 3D və hidroloji hesablama proqramları bilikləri',
      ],
      en: [
        'Degree in Hydrotechnical or Civil Engineering',
        'Minimum 5 years of experience in dams, reservoirs, or water mains',
        'Proficiency in AutoCAD, Civil 3D, and hydraulic modeling tools',
      ],
      ru: [
        'Высшее образование в области гидротехнического или гражданского строительства',
        'Опыт работы от 5 лет на объектах плотин, водохранилищ или водоводов',
        'Уверенное владение AutoCAD, Civil 3D и расчётными программами',
      ],
    },
  },
  {
    id: 'v-2',
    title: {
      az: 'Sahə Rəisi (İnşaat Mühəndisi)',
      en: 'Site Manager (Civil Construction)',
      ru: 'Начальник участка (Инженер-строитель)',
    },
    department: {
      az: 'Tikinti İcraat Şöbəsi',
      en: 'Construction Operations',
      ru: 'Отдел строительства',
    },
    location: {
      az: 'Bakı, Azərbaycan',
      en: 'Baku, Azerbaijan',
      ru: 'Баку, Азербайджан',
    },
    type: {
      az: 'Tam ştat',
      en: 'Full-time',
      ru: 'Полная занятость',
    },
    deadline: '28.12.2026',
    requirements: {
      az: [
        'Dəmir-beton və mülki tikinti sahəsində minimum 4 il sahə rəisi təcrübəsi',
        'SƏTƏM qaydaları və tikinti normativlərini mükəmməl bilmək',
        'Komanda idarəetməsi və iş qrafikinə nəzarət bacarığı',
      ],
      en: [
        '4+ years managing concrete and civil construction sites',
        'Strong knowledge of HSE regulations and building codes',
        'Proven leadership in schedule control and subcontractor coordination',
      ],
      ru: [
        'Опыт работы начальником участка в монолитном и гражданском строительстве от 4 лет',
        'Отличное знание норм ОТ/ТБ и строительных стандартов',
        'Навыки управления бригадами и контроля графика работ',
      ],
    },
  },
  {
    id: 'v-3',
    title: {
      az: 'SƏTƏM (HSE) Mütəxəssisi',
      en: 'HSE Specialist',
      ru: 'Специалист по ОТ и ТБ (HSE)',
    },
    department: {
      az: 'Keyfiyyət və Təhlükəsizlik',
      en: 'Quality & Safety',
      ru: 'Качество и безопасность',
    },
    location: {
      az: 'Mingəçevir / Ezamiyyət',
      en: 'Mingachevir / Field Site',
      ru: 'Мингячевир / Командировки',
    },
    type: {
      az: 'Tam ştat',
      en: 'Full-time',
      ru: 'Полная занятость',
    },
    deadline: '25.12.2026',
    requirements: {
      az: [
        'NEBOSH / IOSH və ya ISO 45001 sertifikatının olması üstünlükdür',
        'Tikinti meydançalarında risk qiymətləndirməsi və təlim təcrübəsi',
        'Azərbaycan, rus və ya ingilis dillərində hesabat hazırlama bacarığı',
      ],
      en: [
        'NEBOSH / IOSH or ISO 45001 certification preferred',
        'Hands-on construction site risk assessment and safety induction experience',
        'Strong reporting skills in Azerbaijani and English/Russian',
      ],
      ru: [
        'Наличие сертификатов NEBOSH / IOSH или ISO 45001 приветствуется',
        'Опыт оценки рисков и проведения инструктажей на стройплощадках',
        'Навыки ведения отчётности на азербайджанском и русском/английском языках',
      ],
    },
  },
];

export const TENDERS: TenderItem[] = [
  {
    id: 't-1',
    code: 'HC-TND-2026-014',
    status: 'open',
    title: {
      az: 'Yüksək təzyiqli DN800–DN1000 polad boru və fitinqlərin satın alınması',
      en: 'Procurement of High-Pressure DN800–DN1000 Steel Pipes & Fittings',
      ru: 'Закупка напорных стальных труб DN800–DN1000 и фасонных частей',
    },
    category: {
      az: 'Təchizat / Boru Sistemləri',
      en: 'Supply / Piping Systems',
      ru: 'Поставка / Трубопроводы',
    },
    deadline: '29.12.2026',
    description: {
      az: 'İSO sertifikatlı, antikorroziv örtüklü yüksək təzyiqli polad su boruları, flanşlar və siyirtmələrin layihə sahəsinə çatdırılması üzrə açıq qiymət sorğusu.',
      en: 'Open RFP for supply and site delivery of ISO-certified anti-corrosion coated steel water pipes, flanges, and industrial gate valves.',
      ru: 'Открытый запрос предложений на поставку и доставку сертифицированных стальных труб с антикоррозийным покрытием, фланцев и задвижек.',
    },
  },
  {
    id: 't-2',
    code: 'HC-TND-2026-015',
    status: 'open',
    title: {
      az: 'Hidroizolyasiya membranları və sulfata davamlı beton qatqılarının təchizatı',
      en: 'Supply of Waterproofing Membranes & Sulfate-Resistant Concrete Admixtures',
      ru: 'Поставка гидроизоляционных мембран и добавок для гидротехнического бетона',
    },
    category: {
      az: 'Tikinti Kimyası',
      en: 'Construction Chemicals',
      ru: 'Строительная химия',
    },
    deadline: '26.12.2026',
    description: {
      az: 'Su anbarı və yeraltı qurğular üçün PVC/TPO membran sistemləri, su tutucu lentlər (waterstop) və kristal hidroizolyasiya materiallarının illik çərçivə müqaviləsi.',
      en: 'Annual framework tender for PVC/TPO waterproofing membranes, waterstops, and crystalline concrete admixtures for hydraulic structures.',
      ru: 'Годовой рамочный тендер на поставку ПВХ/ТПО мембран, гидрошпонок и кристаллических добавок для гидротехнических объектов.',
    },
  },
  {
    id: 't-3',
    code: 'HC-TND-2026-011',
    status: 'closed',
    title: {
      az: 'Mingəçevir sahilbərkitmə layihəsi üzrə geodeziya və svay sınaq xidmətləri',
      en: 'Geotechnical Survey & Pile Load Testing — Mingachevir Embankment',
      ru: 'Геодезические и испытания свай — проект берегоукрепления в Мингячевире',
    },
    category: {
      az: 'Subpodrat Xidməti',
      en: 'Subcontracting',
      ru: 'Субподряд',
    },
    deadline: '15.11.2026',
    description: {
      az: 'Dərin svayların statik və dinamik yük sınaqları və geodeziya nəzarəti üzrə tender yekunlaşmışdır.',
      en: 'Tender for static and dynamic pile load testing and geodetic supervision has been completed.',
      ru: 'Тендер на статические и динамические испытания свай и геодезический контроль завершён.',
    },
  },
];
