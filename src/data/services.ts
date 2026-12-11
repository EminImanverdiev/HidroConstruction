import type { ServiceItem } from '../types';

export const SERVICES: ServiceItem[] = [
  {
    id: 'hydrotechnical',
    slug: 'hidrotexniki-qurgular',
    number: '01',
    icon: 'Waves',
    image: '/images/hero-hydro.jpg',
    title: {
      az: 'Hidrotexniki Qurğular və Su Anbarları',
      en: 'Hydrotechnical Structures & Reservoirs',
      ru: 'Гидротехнические сооружения и водохранилища',
    },
    shortDesc: {
      az: 'Su bəndləri, su anbarları, seldən mühafizə bəndləri, suqəbuledici qurğular və meliorasiya kanallarının tikintisi.',
      en: 'Construction of dams, water reservoirs, flood-protection embankments, water intakes, and irrigation canals.',
      ru: 'Строительство плотин, водохранилищ, селезащитных дамб, водозаборных узлов и мелиоративных каналов.',
    },
    fullDesc: {
      az: 'Hidro Construction yüksək hidroloji yüklərə davamlı bəndlər, beton və torpaq su anbarları, sahilbərkitmə və seldən mühafizə sistemlərini ən müasir geodeziya və mühəndis texnologiyaları ilə inşa edir.',
      en: 'Hidro Construction designs and constructs high-load dams, concrete reservoirs, coastal defenses, and flood protection systems using modern geotechnical and hydrological engineering.',
      ru: 'Hidro Construction возводит плотины, бетонные резервуары, берегоукрепительные и селезащитные сооружения с применением современных геотехнических решений.',
    },
    highlights: {
      az: [
        'Su anbarları və təmizləyici hovuzların tikintisi',
        'Seldən mühafizə və sahilbərkitmə işləri',
        'Suqəbuledici və suötürücü hidrotexniki qurğular',
        'Meliorasiya və suvarma kanallarının qurulması',
      ],
      en: [
        'Water reservoirs and treatment basin construction',
        'Flood defense and shoreline reinforcement',
        'Intake, spillway, and hydraulic control structures',
        'Irrigation and drainage canal networks',
      ],
      ru: [
        'Строительство водохранилищ и очистных бассейнов',
        'Берегоукрепление и защита от паводков',
        'Водозаборные и водосбросные гидроузлы',
        'Устройство оросительных и дренажных каналов',
      ],
    },
  },
  {
    id: 'design-engineering',
    slug: 'layihelendirme',
    number: '02',
    icon: 'Compass',
    image: '/images/about-engineering.jpg',
    title: {
      az: 'Layihələndirmə və Mühəndislik',
      en: 'Design & Structural Engineering',
      ru: 'Проектирование и инжиниринг',
    },
    shortDesc: {
      az: 'Obyektlərin funksionallıq, seysmik davamlılıq və enerji səmərəliliyi üzrə BIM əsaslı layihələndirilməsi.',
      en: 'BIM-based architectural, structural, and hydraulic design engineered for seismic safety and energy efficiency.',
      ru: 'BIM-проектирование объектов с учётом сейсмостойкости, функциональности и энергоэффективности.',
    },
    fullDesc: {
      az: 'İlkin geoloji və hidroloji tədqiqatlardan başlayaraq memarlıq planları, konstruktiv hesablamalar, 3D perspektiv modellər və işçi layihə sənədlərinin dövlət ekspertizasına qədər tam hazırlanması.',
      en: 'End-to-end engineering from geotechnical and hydrological surveys to architectural layouts, structural analysis, 3D BIM models, and full permitting documentation.',
      ru: 'Полный цикл проектирования от инженерно-геологических изысканий до конструктивных расчётов, 3D BIM-моделей и прохождения госэкспертизы.',
    },
    highlights: {
      az: [
        'BIM 3D modelləşdirmə və mühəndis hesablamaları',
        'Memarlıq, konstruksiya və fasad layihələri',
        'Hidroloji və geodeziya qiymətləndirməsi',
        'Smeta və texniki nəzarət sənədləşməsi',
      ],
      en: [
        '3D BIM modeling and structural calculations',
        'Architectural, structural, and facade blueprints',
        'Hydrological and geodetic site assessments',
        'Cost estimation and technical supervision docs',
      ],
      ru: [
        '3D BIM-моделирование и прочностные расчёты',
        'Архитектурные, конструктивные и фасадные проекты',
        'Гидрологические и геодезические изыскания',
        'Сметная документация и авторский надзор',
      ],
    },
  },
  {
    id: 'concrete-structures',
    slug: 'demir-beton-konstruksiya',
    number: '03',
    icon: 'Layers',
    image: '/images/project-bridge.jpg',
    title: {
      az: 'Dəmir-Beton Konstruksiya İşləri',
      en: 'Reinforced Concrete Structures',
      ru: 'Железобетонные конструкции',
    },
    shortDesc: {
      az: 'Monolit özüllər, svay işləri, sütunlar, rigellər, istinad divarları, körpü dayaqları və lift şaxtaları.',
      en: 'Monolithic foundations, piling, columns, beams, retaining walls, bridge piers, and seismic shear cores.',
      ru: 'Монолитные фундаменты, свайные поля, колонны, ригели, подпорные стены, опоры мостов и ядра жёсткости.',
    },
    fullDesc: {
      az: 'Yüksək markalı hidrotexniki və konstruktiv beton növlərindən istifadə edərək sənaye, mülki və infrastruktur obyektlərinin daşıyıcı karkaslarının yüksək seysmik davamlılıqla qurulması.',
      en: 'High-strength structural and hydraulic-grade concrete execution for residential, industrial, and transport infrastructure with strict laboratory testing.',
      ru: 'Возведение несущих каркасов гражданских, промышленных и инфраструктурных объектов из высокопрочного и гидротехнического бетона.',
    },
    highlights: {
      az: [
        'Monolit özül, svay və istinad divarları',
        'Yüksək seysmik davamlılıqlı karkas tikintisi',
        'Hidrotexniki və sulfata davamlı beton işləri',
        'Körpü, tunel və yeraltı qurğu konstruksiyaları',
      ],
      en: [
        'Monolithic foundations, deep piles, and retaining walls',
        'High-seismic structural frame construction',
        'Sulfate-resistant & waterproof hydraulic concrete',
        'Bridges, culverts, and subterranean structures',
      ],
      ru: [
        'Монолитные фундаменты, сваи и подпорные стены',
        'Сейсмостойкие монолитные каркасы',
        'Сульфатостойкий и гидротехнический бетон',
        'Мостовые опоры, тоннели и подземные сооружения',
      ],
    },
  },
  {
    id: 'water-utilities',
    slug: 'kommunikasiya-ve-su-sistemleri',
    number: '04',
    icon: 'Droplets',
    image: '/images/project-pipeline.jpg',
    title: {
      az: 'Su-Kanalizasiya və Mühəndis Kommunikasiyaları',
      en: 'Water, Sewage & Utility Networks',
      ru: 'Водоснабжение, канализация и коммуникации',
    },
    shortDesc: {
      az: 'Magistral su kəmərləri, nasos stansiyaları, yağış sularının kənarlaşdırılması, elektrik və qaz xətləri.',
      en: 'Transmission water mains, pumping stations, stormwater drainage, power, gas, and telecom utilities.',
      ru: 'Магистральные водоводы, насосные станции, ливневая канализация, электроснабжение и газопроводы.',
    },
    fullDesc: {
      az: 'Şəhər, qəsəbə və sənaye zonaları üçün içməli su, kanalizasiya kollektorları, drenaj, nasos stansiyaları, habelə bütün yeraltı mühəndis-kommunikasiya xətlərinin açar təhvili qurulması.',
      en: 'Turnkey installation of potable water pipelines, sewer collectors, pumping stations, stormwater systems, and underground MEP infrastructure for cities and industrial zones.',
      ru: 'Строительство под ключ магистральных водопроводов, канализационных коллекторов, насосных станций и инженерных сетей.',
    },
    highlights: {
      az: [
        'Böyük diametrli polad və HDPE su kəmərləri',
        'Nasos stansiyaları və təmizləyici qurğular',
        'Yağış və qrunt sularının drenaj sistemləri',
        'Elektrik, rabitə və qaz kommunikasiya xətləri',
      ],
      en: [
        'Large-diameter steel & HDPE water transmission mains',
        'Booster pumping stations and treatment plants',
        'Stormwater and groundwater drainage systems',
        'Electrical, telecom, and gas utility lines',
      ],
      ru: [
        'Стальные и ПЭ магистральные водоводы большого диаметра',
        'Насосные станции и очистные сооружения',
        'Ливневые и глубинные дренажные системы',
        'Сети электроснабжения, связи и газоснабжения',
      ],
    },
  },
  {
    id: 'waterproofing-facade',
    slug: 'fasad-ve-hidroizolyasiya',
    number: '05',
    icon: 'ShieldCheck',
    image: '/images/project-waterplant.jpg',
    title: {
      az: 'Fasad, Termo və Hidroizolyasiya İşləri',
      en: 'Facade, Thermal & Waterproofing Systems',
      ru: 'Фасадные работы и гидроизоляция',
    },
    shortDesc: {
      az: 'Sənaye və mülki obyektlərin yüksək təzyiqli hidroizolyasiyası, daş yunu termoizolyasiya və müasir fasad üzlənməsi.',
      en: 'High-pressure structural waterproofing, rockwool thermal insulation, and stone, glass, or aluminum facades.',
      ru: 'Высоконапорная гидроизоляция, теплоизоляция минеральной ватой и облицовка современными фасадами.',
    },
    fullDesc: {
      az: 'Özüllərin, tunellərin, su anbarlarının və damların peşəkar membran/inyeksiya hidroizolyasiyası, eləcə də binaların travertin, keramoqranit, alkapon və şüşə fasadlarla üzlənməsi.',
      en: 'Specialized membrane and crystalline waterproofing for foundations, reservoirs, and roofs, alongside architectural facades in travertine, porcelain stoneware, aluminum composite, and glazing.',
      ru: 'Мембранная и проникающая гидроизоляция фундаментов, резервуаров и кровель, а также фасады из травертина, керамогранита, алюкобонда и стекла.',
    },
    highlights: {
      az: [
        'Membran, bitum və kristal hidroizolyasiya sistemləri',
        'Daş yunu ilə enerji səmərəli termoizolyasiya',
        'Aqlay, travertin, keramoqranit və şüşə fasadlar',
        'Hovuz, zirzəmi və yeraltı qaraj izolyasiyası',
      ],
      en: [
        'Membrane, bituminous, and crystalline waterproofing',
        'Energy-efficient rockwool thermal cladding',
        'Travertine, porcelain stoneware, and curtain-wall glass',
        'Basements, pools, and underground parking sealing',
      ],
      ru: [
        'Мембранная, битумная и инъекционная гидроизоляция',
        'Энергоэффективное утепление каменной ватой',
        'Облицовка травертином, керамогранитом и стеклом',
        'Гидроизоляция подвалов, бассейнов и паркингов',
      ],
    },
  },
  {
    id: 'interior-finishing',
    slug: 'interyer-ve-daxili-bezek',
    number: '06',
    icon: 'Building2',
    image: '/images/project-residence.jpg',
    title: {
      az: 'Hörgü, Suvaq və İnteryer Bəzək İşləri',
      en: 'Masonry, Fit-Out & Interior Finishing',
      ru: 'Кладка, отделка и интерьерные работы',
    },
    shortDesc: {
      az: 'Yaşayış, ofis və ictimai binaların yüksək standartlı daxili planlaşdırma, təmir və açar təhvili fit-out işləri.',
      en: 'Turnkey masonry, plastering, flooring, acoustic ceilings, and executive interior fit-out for commercial and residential buildings.',
      ru: 'Каменная кладка, штукатурка, полы, потолочные системы и внутренняя отделка под ключ для жилых и коммерческих зданий.',
    },
    fullDesc: {
      az: 'Kərpic və blok hörgü, mexaniki suvaq, özünühamarlayan döşəmələr, asma tavanlar, santexnika, işıqlandırma və yüksək estetikaya malik korporativ interyerlərin tam icrası.',
      en: 'Complete interior execution including brickwork, mechanized plastering, leveled screed flooring, suspended ceilings, lighting, doors, and bespoke corporate finishes.',
      ru: 'Выполнение кладочных и штукатурных работ, стяжки полов, монтажа потолков, дверей, сантехники и премиальной внутренней отделки.',
    },
    highlights: {
      az: [
        'Hörgü, suvaq və yüksək dəqiqlikli döşəmə işləri',
        'Ofis, şourum və yaşayış kompleksi fit-out işləri',
        'Mühəndis akustik tavan və arakəsmə sistemləri',
        'Açar təhvili daxili bəzək və təchizat',
      ],
      en: [
        'Precision masonry, plastering, and screed flooring',
        'Turnkey offices, showrooms, and residential fit-outs',
        'Acoustic ceiling and modular partition systems',
        'Full architectural finishing and fixture installation',
      ],
      ru: [
        'Кладка, механизированная штукатурка и стяжка полов',
        'Отделка офисов, шоурумов и жилых комплексов',
        'Акустические потолки и перегородки',
        'Полная чистовая отделка под ключ',
      ],
    },
  },
  {
    id: 'landscaping',
    slug: 'abadliq-ve-infrastruktur',
    number: '07',
    icon: 'Trees',
    image: '/images/project-bridge.jpg',
    title: {
      az: 'Abadlıq, Yol və Sahil İnfrastrukturu',
      en: 'Landscaping, Roads & Coastal Infrastructure',
      ru: 'Благоустройство, дороги и набережные',
    },
    shortDesc: {
      az: 'Ərazilərin asfaltlanması, bulvar və parkların salınması, suvarma sistemləri, xarici işıqlandırma və istirahət zonaları.',
      en: 'Asphalt paving, waterfront promenades, automated irrigation, outdoor architectural lighting, and public parks.',
      ru: 'Асфальтирование, обустройство набережных и парков, автополив, наружное освещение и зоны отдыха.',
    },
    fullDesc: {
      az: 'Tikinti obyektlərinin ətraf mühitinin tam abadlaşdırılması: yol və piyada səkiləri, sahilyanı bulvarlar, avtomatik suvarma, fəvvarə kompleksləri və müasir yaşıllıq zonalarının salınması.',
      en: 'Comprehensive site development including roads, stone walkways, coastal promenades, smart irrigation, decorative fountains, playgrounds, and urban landscaping.',
      ru: 'Комплексное благоустройство территорий: дороги, тротуары, прибрежные бульвары, фонтанные комплексы, автополив и озеленение.',
    },
    highlights: {
      az: [
        'Asfalt-beton yollar və qranit piyada səkiləri',
        'Sahilyanı bulvar, park və fəvvarə kompleksləri',
        'Avtomatik damlama və çiləmə suvarma sistemləri',
        'Xarici memarlıq işıqlandırması və uşaq meydançaları',
      ],
      en: [
        'Asphalt roadways and granite pedestrian pavements',
        'Waterfront promenades, parks, and fountain plazas',
        'Automated drip and sprinkler irrigation networks',
        'Exterior architectural lighting and playgrounds',
      ],
      ru: [
        'Асфальтовые дороги и гранитные тротуары',
        'Набережные, парки и фонтанные комплексы',
        'Автоматические системы капельного и дождевого полива',
        'Наружное освещение и детские площадки',
      ],
    },
  },
];
