import { chromium } from 'playwright';

const baseUrl = process.env.UI_AUDIT_URL ?? 'http://127.0.0.1:3100';
const zoomViewports = [
  { zoom: 80, width: 1800, height: 1125 },
  { zoom: 100, width: 1440, height: 900 },
  { zoom: 125, width: 1152, height: 720 },
  { zoom: 150, width: 960, height: 600 },
];
const responsiveViewports = [
  { label: 'desktop', width: 1440, height: 900 },
  { label: 'tablet', width: 768, height: 1024 },
  { label: 'mobile', width: 390, height: 844 },
];

const failures = [];
let checks = 0;

function check(condition, message) {
  checks += 1;
  if (!condition) failures.push(message);
}

async function inspectHome(browser, viewport, label) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const consoleMessages = [];
  page.on('console', (message) => consoleMessages.push(message.text()));

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  const before = await page.locator('.marquee-track').evaluate((element) => ({
    transform: getComputedStyle(element).transform,
  }));
  await page.waitForTimeout(400);
  const result = await page.evaluate(() => {
    const root = document.documentElement;
    const container = document.querySelector('.activity-marquee-section > .container-wide');
    const viewport = document.querySelector('.activity-marquee');
    const track = document.querySelector('.marquee-track');
    const groups = [...document.querySelectorAll('.marquee-group')];
    const containerRect = container?.getBoundingClientRect();
    const viewportRect = viewport?.getBoundingClientRect();
    const viewportStyle = viewport ? getComputedStyle(viewport) : null;
    const trackStyle = track ? getComputedStyle(track) : null;

    return {
      pageOverflow: root.scrollWidth - root.clientWidth,
      containerLeft: containerRect?.left ?? -1,
      containerWidth: containerRect?.width ?? -1,
      viewportLeft: viewportRect?.left ?? -2,
      viewportWidth: viewportRect?.width ?? -2,
      viewportOverflow: viewportStyle?.overflowX ?? '',
      trackWidth: track?.scrollWidth ?? 0,
      trackAnimation: trackStyle?.animationName ?? '',
      trackTransform: trackStyle?.transform ?? '',
      groupWidths: groups.map((group) => group.getBoundingClientRect().width),
    };
  });

  check(result.pageOverflow <= 1, `${label}: home has no horizontal page overflow`);
  check(
    Math.abs(result.containerLeft - result.viewportLeft) <= 1 &&
      Math.abs(result.containerWidth - result.viewportWidth) <= 1,
    `${label}: marquee viewport matches the content container`,
  );
  check(
    result.viewportOverflow === 'hidden' || result.viewportOverflow === 'clip',
    `${label}: marquee viewport clips its track`,
  );
  check(
    result.trackWidth > result.viewportWidth,
    `${label}: marquee track remains wider than its viewport`,
  );
  check(result.trackAnimation === 'marquee', `${label}: marquee animation remains enabled`);
  check(before.transform !== result.trackTransform, `${label}: marquee moves smoothly`);
  check(
    result.groupWidths.length === 2 && Math.abs(result.groupWidths[0] - result.groupWidths[1]) <= 1,
    `${label}: duplicated marquee groups have equal widths`,
  );
  check(
    !consoleMessages.some((message) =>
      /quality|Largest Contentful Paint|scroll-behavior/i.test(message),
    ),
    `${label}: no targeted Next.js image or smooth-scroll warnings`,
  );

  await context.close();
}

async function inspectGovernance(browser, viewport, label) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  await page.goto(`${baseUrl}/governance`, { waitUntil: 'networkidle' });

  const result = await page.evaluate(() => {
    const root = document.documentElement;
    const image = document.querySelector('main > header img');
    const sectionImages = document.querySelectorAll('main > section > .container > figure img');
    const structureImage = sectionImages[0];
    const workingGroupsImage = sectionImages[1];
    const imageStyle = image ? getComputedStyle(image) : null;

    return {
      pageOverflow: root.scrollWidth - root.clientWidth,
      src: image?.getAttribute('src') ?? '',
      currentSrc: image?.currentSrc ?? '',
      alt: image?.getAttribute('alt') ?? '',
      loading: image?.getAttribute('loading') ?? '',
      objectPosition: imageStyle?.objectPosition ?? '',
      naturalWidth: image?.naturalWidth ?? 0,
      naturalHeight: image?.naturalHeight ?? 0,
      structureImageSrc: structureImage?.getAttribute('src') ?? '',
      workingGroupsImageSrc: workingGroupsImage?.getAttribute('src') ?? '',
      workingGroupsImageAlt: workingGroupsImage?.getAttribute('alt') ?? '',
    };
  });

  check(result.pageOverflow <= 1, `${label}: Governance has no horizontal page overflow`);
  check(
    result.src.includes('cross-sector-collaboration.webp') ||
      result.currentSrc.includes('cross-sector-collaboration.webp'),
    `${label}: Governance uses the new collaboration photo`,
  );
  check(
    result.alt.includes('Представники бізнесу, громад і експертного середовища'),
    `${label}: Governance photo has a descriptive alt`,
  );
  check(result.loading === 'eager', `${label}: Governance LCP image loads eagerly`);
  check(result.objectPosition === '50% 50%', `${label}: Governance crop stays centered`);
  check(
    result.naturalWidth > 0 && result.naturalHeight > 0,
    `${label}: Governance photo loads successfully`,
  );
  check(
    result.structureImageSrc.includes('working-group.jpg'),
    `${label}: Governance structure section keeps its working-group image`,
  );
  check(
    result.workingGroupsImageSrc.includes('governance-esdd.webp'),
    `${label}: Governance working-groups section uses the requested ES DD image`,
  );
  check(
    result.workingGroupsImageAlt.includes('екологічної та соціальної перевірки ES DD'),
    `${label}: Governance working-groups image has a descriptive alt`,
  );

  await context.close();
}

const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of zoomViewports) {
    await inspectHome(browser, viewport, `zoom ${viewport.zoom}%`);
  }

  for (const viewport of responsiveViewports) {
    await inspectHome(browser, viewport, viewport.label);
    await inspectGovernance(browser, viewport, viewport.label);
  }
} finally {
  await browser.close();
}

console.log(`UWMA fix verification: ${checks - failures.length}/${checks} checks passed.`);
if (failures.length > 0) {
  console.error('Failures:');
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
}
