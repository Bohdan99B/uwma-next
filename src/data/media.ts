export type SiteImage = {
  src: string;
  alt: string;
  objectPosition?: string;
};

export const media = {
  ecoInfinity: {
    src: '/images/home/eco-infinity.webp',
    alt: 'Eco-tech композиція із символом циркулярної економіки, містом і зеленими насадженнями',
    objectPosition: 'center',
  },
  association: {
    src: '/images/editorial/association-partnership.webp',
    alt: 'Представники бізнесу й експерти обговорюють план циркулярної економіки на сортувальному підприємстві',
    objectPosition: 'center',
  },
  recycling: {
    src: '/images/editorial/recycling-facility.webp',
    alt: 'Інженерка контролює автоматизовану лінію сортування вторинної сировини',
    objectPosition: 'center',
  },
  epr: {
    src: '/images/editorial/epr-packaging-cycle.webp',
    alt: 'Паковання зі скла, металу, паперу й пластику в моделі замкненого циклу',
    objectPosition: 'center',
  },
  esg: {
    src: '/images/editorial/esg-sustainable-facility.webp',
    alt: 'Фахівці аналізують показники сталого підприємства з переробки відходів',
    objectPosition: 'center',
  },
  policy: {
    src: '/images/editorial/policy-analytics.webp',
    alt: 'Аналітичні матеріали, зразки вторинної сировини та дані про циркулярну економіку',
    objectPosition: 'center',
  },
  forum: {
    src: '/images/editorial/industry-forum.webp',
    alt: 'Панельна дискусія фахівців галузі управління відходами на професійному форумі',
    objectPosition: 'center',
  },
  collaboration: {
    src: '/images/editorial/cross-sector-collaboration.webp',
    alt: 'Представники бізнесу, громад і експертного середовища працюють над регіональним планом управління відходами',
    objectPosition: 'center',
  },
  governanceEsdd: {
    src: '/images/editorial/governance-esdd.webp',
    alt: 'Ілюстрація екологічної та соціальної перевірки ES DD зі спеціалістом і символом сталого розвитку',
    objectPosition: 'center',
  },
  workingGroup: {
    src: '/images/mock/about/working-group.jpg',
    alt: 'Фахівці працюють у тематичній групі над галузевими рішеннями',
    objectPosition: 'center',
  },
  sortingFacility: {
    src: '/images/mock/activities/sorting-facility.jpg',
    alt: 'Змішаний потік матеріалів перед сортуванням на переробному підприємстві',
    objectPosition: 'center',
  },
  materialRecovery: {
    src: '/images/mock/activities/material-recovery.jpg',
    alt: 'Потоки відсортованих матеріалів на комплексі відновлення ресурсів',
    objectPosition: 'center',
  },
  recyclingTechnology: {
    src: '/images/mock/activities/recycling-technology.jpg',
    alt: 'Технологічне обладнання комплексу сортування та переробки відходів',
    objectPosition: 'center',
  },
  packagingGuidelines: {
    src: '/images/mock/activities/packaging-guidelines.jpg',
    alt: 'Приклади маркування паковання для правильного сортування і переробки',
    objectPosition: 'center',
  },
  petBales: {
    src: '/images/mock/activities/pet-bales.jpg',
    alt: 'Спресовані ПЕТ-пляшки, підготовлені до подальшої переробки',
    objectPosition: 'center',
  },
  collectionBins: {
    src: '/images/mock/activities/collection-bins.jpg',
    alt: 'Контейнери для роздільного збирання різних фракцій відходів',
    objectPosition: 'center',
  },
  wasteCollection: {
    src: '/images/mock/activities/waste-collection.jpg',
    alt: 'Спеціалізований транспорт під час збирання відсортованих відходів',
    objectPosition: 'center',
  },
  sustainableIndustry: {
    src: '/images/mock/projects/sustainable-industry.jpg',
    alt: 'Професійний візит фахівців на об’єкт сталої енергетичної інфраструктури',
    objectPosition: 'center',
  },
  communityCleanup: {
    src: '/images/mock/projects/community-cleanup.jpg',
    alt: 'Волонтери разом проводять громадську екологічну акцію',
    objectPosition: 'center',
  },
  environmentalWorkshop: {
    src: '/images/mock/projects/environmental-workshop.jpg',
    alt: 'Учасники освітнього воркшопу з охорони довкілля',
    objectPosition: 'center',
  },
  environmentPanel: {
    src: '/images/mock/news/environment-panel.jpg',
    alt: 'Експерти після професійного заходу з екологічної політики та сталого розвитку',
    objectPosition: 'center',
  },
} satisfies Record<string, SiteImage>;

const landingHeroMedia: Record<string, SiteImage> = {
  about: media.workingGroup,
  governance: media.collaboration,
  directions: media.sortingFacility,
  legislation: media.policy,
  epr: media.packagingGuidelines,
  esg: media.sustainableIndustry,
  'analytical-center': media.petBales,
  join: media.communityCleanup,
  forum: media.forum,
  contact: media.environmentalWorkshop,
  faq: media.collectionBins,
};

const landingSectionMedia: Record<string, SiteImage[]> = {
  about: [media.association, media.collaboration, media.recyclingTechnology],
  governance: [media.workingGroup, media.governanceEsdd],
  directions: [media.materialRecovery],
  legislation: [media.environmentPanel],
  epr: [media.epr],
  esg: [media.esg],
  'analytical-center': [media.recyclingTechnology, media.policy],
  join: [media.association, media.environmentalWorkshop, media.collectionBins],
  forum: [media.environmentPanel, media.collaboration, media.recycling],
  contact: [media.collaboration, media.policy],
  faq: [media.environmentalWorkshop],
};

export function getLandingHeroMedia(slug: string): SiteImage {
  return landingHeroMedia[slug] ?? media.ecoInfinity;
}

export function getLandingSectionMedia(slug: string, index: number): SiteImage {
  const images = landingSectionMedia[slug];
  return images?.[index % images.length] ?? getLandingHeroMedia(slug);
}

export function getTopicMedia(title: string): SiteImage {
  const normalized = title.toLocaleLowerCase('uk');

  if (normalized.includes('esg') || normalized.includes('стал')) {
    return media.sustainableIndustry;
  }

  if (normalized.includes('epr') || normalized.includes('відповідальн')) {
    return media.packagingGuidelines;
  }

  if (normalized.includes('професійні стандарт')) {
    return media.collectionBins;
  }

  if (
    normalized.includes('закон') ||
    normalized.includes('аналіт') ||
    normalized.includes('документ') ||
    normalized.includes('стандарт')
  ) {
    return media.policy;
  }

  if (normalized.includes('європ') || normalized.includes('інтеграц')) {
    return media.environmentalWorkshop;
  }

  if (
    normalized.includes('форум') ||
    normalized.includes('поді') ||
    normalized.includes('ecoinvest')
  ) {
    return media.forum;
  }

  if (
    normalized.includes('груп') ||
    normalized.includes('учас') ||
    normalized.includes('правлін') ||
    normalized.includes('секретар')
  ) {
    return media.workingGroup;
  }

  if (
    normalized.includes('рин') ||
    normalized.includes('відход') ||
    normalized.includes('перероб') ||
    normalized.includes('інтеграц')
  ) {
    return normalized.includes('рин') ? media.petBales : media.recyclingTechnology;
  }

  return media.association;
}

export function getEventMedia(slug: string): SiteImage {
  return slug.includes('ecoinvestforum') ? media.forum : media.packagingGuidelines;
}
