import type { NewsItem } from '../types';

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: 'n-1',
    slug: 'yeni-hidrotexniki-layihe-basladi',
    date: '2026-11-18',
    category: {
      az: 'Layihə Yeniliyi',
      en: 'Project Update',
      ru: 'Новости проектов',
    },
    image: '/images/hero-hydro.jpg',
    title: {
      az: 'Hidro Construction yeni dağ su anbarı layihəsinin əsas betonlama mərhələsinə başladı',
      en: 'Hidro Construction launches main concreting phase of mountain reservoir complex',
      ru: 'Hidro Construction приступила к основному этапу бетонирования горного водохранилища',
    },
    excerpt: {
      az: 'Müasir geodeziya nəzarəti və sulfata davamlı xüsusi beton texnologiyası ilə bənd gövdəsinin tikintisi qrafikdən önə keçib.',
      en: 'Dam body construction progresses ahead of schedule with automated geodetic monitoring and sulfate-resistant concrete technology.',
      ru: 'Строительство тела плотины с применением сульфатостойкого бетона и геодезического мониторинга опережает график.',
    },
    content: {
      az: [
        'Hidro Construction MMC tərəfindən icra olunan strateji dağ su anbarı və hidroqovşaq layihəsində özül gücləndirmə və svay işləri uğurla yekunlaşdırılaraq bənd gövdəsinin əsas betonlama mərhələsinə start verilib.',
        'Layihə ərazisində quraşdırılmış mobil beton zavodu və akkreditə olunmuş sınaq laboratoriyası hər partiya betonun sukeçirməzlik (W10) və şaxtaya davamlılıq göstəricilərini fasiləsiz yoxlayır.',
        'Kompleks istismara verildikdən sonra ətraf rayonların 45 mindən çox sakini fasiləsiz içməli su ilə, 12 min hektar kənd təsərrüfatı sahəsi isə müasir suvarma sistemi ilə təmin olunacaq.',
      ],
      en: [
        'Following the successful completion of deep foundation piling and geotechnical grouting, Hidro Construction LLC has officially initiated the primary concreting phase of the mountain reservoir dam.',
        'An on-site batching plant and certified materials laboratory continuously verify W10 waterproofing and freeze-thaw durability across every concrete pour.',
        'Upon commissioning, the facility will provide reliable potable water to over 45,000 residents and modern irrigation across 12,000 hectares of agricultural land.',
      ],
      ru: [
        'После успешного завершения свайных и геотехнических работ ООО «Hidro Construction» приступило к основному этапу бетонирования тела горной плотины.',
        'Собственный мобильный бетонный завод и сертифицированная лаборатория на объекте контролируют водонепроницаемость (W10) и морозостойкость каждой партии бетона.',
        'После ввода в эксплуатацию комплекс обеспечит бесперебойной питьевой водой более 45 тысяч жителей и орошением 12 тысяч гектаров сельхозугодий.',
      ],
    },
  },
  {
    id: 'n-2',
    slug: 'iso-sertifikatlarinin-yenilenmesi',
    date: '2026-10-05',
    category: {
      az: 'Keyfiyyət & SƏTƏM',
      en: 'Quality & HSE',
      ru: 'Качество и ОТ/ТБ',
    },
    image: '/images/project-waterplant.jpg',
    title: {
      az: 'Şirkətimiz ISO 9001, ISO 14001 və ISO 45001 beynəlxalq auditindən uğurla keçdi',
      en: 'Hidro Construction successfully passes ISO 9001, 14001 & 45001 international audit',
      ru: 'Компания успешно прошла международный аудит ISO 9001, 14001 и 45001',
    },
    excerpt: {
      az: 'Müstəqil beynəlxalq auditorlar tikinti sahələrimizdə keyfiyyət nəzarəti, ekoloji təhlükəsizlik və əməyin mühafizəsi standartlarını yüksək qiymətləndirdi.',
      en: 'Independent auditors commended our site quality assurance, environmental stewardship, and zero-incident safety systems.',
      ru: 'Независимые аудиторы высоко оценили систему контроля качества, экологической безопасности и охраны труда на наших объектах.',
    },
    content: {
      az: [
        'Hidro Construction MMC beynəlxalq sertifikatlaşdırma qurumu tərəfindən keçirilən illik nəzarət auditini heç bir uyğunsuzluq olmadan başa vuraraq ISO 9001:2015, ISO 14001:2015 və ISO 45001:2018 sertifikatlarının etibarlılığını təsdiqləyib.',
        'Audit zamanı xüsusilə hidrotexniki tikinti sahələrində rəqəmsal keyfiyyət jurnallarının tətbiqi, işçilərin fərdi mühafizə təminatı və su hövzələrinin qorunması üzrə tədbirlər müsbət qeyd edilib.',
      ],
      en: [
        'Hidro Construction LLC completed its annual surveillance audit with zero non-conformities, reaffirming compliance with ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018.',
        'Auditors highlighted our digital field inspection logs, strict personal protective equipment protocols, and watershed environmental safeguards.',
      ],
      ru: [
        'ООО «Hidro Construction» успешно прошло ежегодный надзорный аудит без замечаний, подтвердив соответствие стандартам ISO 9001:2015, ISO 14001:2015 и ISO 45001:2018.',
        'Аудиторы особо отметили цифровые журналы контроля качества, обеспечение СИЗ и природоохранные меры вблизи водных объектов.',
      ],
    },
  },
  {
    id: 'n-3',
    slug: 'yeni-agir-texnika-parki',
    date: '2026-08-22',
    category: {
      az: 'Texnologiya',
      en: 'Technology',
      ru: 'Технологии',
    },
    image: '/images/project-pipeline.jpg',
    title: {
      az: 'Ağır texnika parkımız yeni nəsil ekskavator və qazma qurğuları ilə genişləndirildi',
      en: 'Heavy machinery fleet expanded with next-generation excavators and piling rigs',
      ru: 'Парк спецтехники пополнился экскаваторами и буровыми установками нового поколения',
    },
    excerpt: {
      az: 'Yeni GPS idarəetməli torpaq işləri texnikası infrastruktur və boru kəməri layihələrində məhsuldarlığı 30% artırıb.',
      en: 'GPS-guided earthmoving equipment boosts productivity by 30% across pipeline and heavy civil sites.',
      ru: 'Техника с GPS-наведением повысила производительность земляных и трубопроводных работ на 30%.',
    },
    content: {
      az: [
        'Layihələrimizin icra sürətini və mühəndis dəqiqliyini artırmaq məqsədilə Hidro Construction MMC öz texnika parkına 12 ədəd yeni nəsil hidravlik ekskavator, svay qazma qurğusu və beton nasosu əlavə edib.',
        '3D GPS nişanlama sistemləri ilə təchiz olunmuş yeni texnika xüsusilə magistral su kəmərlərinin və kanalların qazıntısında milimetrik dəqiqlik və yanacaq qənaəti təmin edir.',
      ],
      en: [
        'To accelerate delivery and improve precision, Hidro Construction LLC added 12 next-generation hydraulic excavators, rotary piling rigs, and concrete boom pumps to its in-house fleet.',
        'Equipped with 3D GPS grade control, the new fleet delivers millimeter accuracy and reduced emissions on pipeline trenches and canal excavations.',
      ],
      ru: [
        'Для ускорения сроков и повышения точности работ ООО «Hidro Construction» пополнило собственный автопарк 12 единицами новых гидравлических экскаваторов, буровых установок и бетононасосов.',
        'Системы 3D GPS-наведения обеспечивают высокую точность разработки траншей и снижение расхода топлива.',
      ],
    },
  },
];
