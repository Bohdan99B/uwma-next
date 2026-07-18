import { chromium } from 'playwright';

const baseUrl = process.env.UI_AUDIT_URL ?? 'http://127.0.0.1:3100';
const routes = [
  '/',
  '/about',
  '/governance',
  '/directions',
  '/legislation',
  '/epr',
  '/esg',
  '/analytical-center',
  '/join',
  '/forum',
  '/contact',
  '/faq',
  '/members',
  '/events',
  '/events/working-group-on-epr-implementation',
  '/events/ecoinvestforum-26',
  '/news',
  '/documents',
  '/committees',
  '/committees/epr-working-group',
  '/committees/esg-working-group',
  '/committees/legislation-working-group',
  '/people',
];
const targetViewports = [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1280, height: 800 },
  { width: 1024, height: 768 },
  { width: 768, height: 1024 },
  { width: 430, height: 932 },
  { width: 390, height: 844 },
  { width: 375, height: 812 },
  { width: 360, height: 800 },
  { width: 320, height: 568 },
];

const failures = [];
const checks = [];

function check(condition, message) {
  checks.push(message);
  if (!condition) failures.push(message);
}

async function inspectPage(page, route, viewportLabel, loadLazyImages = false) {
  const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' });
  check(response?.ok(), `${viewportLabel} ${route}: HTTP response is successful`);

  if (loadLazyImages) {
    await page.evaluate(async () => {
      for (
        let position = 0;
        position < document.documentElement.scrollHeight;
        position += innerHeight
      ) {
        window.scrollTo(0, position);
        await new Promise((resolve) => window.setTimeout(resolve, 40));
      }
      window.scrollTo(0, document.documentElement.scrollHeight);
    });
    await page.waitForLoadState('networkidle');
  }

  const result = await page.evaluate(() => {
    const images = [...document.images];
    const breadcrumbs = [...document.querySelectorAll('nav')].filter(
      (element) =>
        element.getAttribute('aria-label')?.toLocaleLowerCase('uk').includes('хлібні') ||
        element.textContent?.includes('Головна /'),
    );

    return {
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      brokenImages: images
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.currentSrc || image.src),
      breadcrumbs: breadcrumbs.length,
    };
  });

  check(result.overflow <= 1, `${viewportLabel} ${route}: no horizontal overflow`);
  check(result.brokenImages.length === 0, `${viewportLabel} ${route}: no broken images`);
  check(result.breadcrumbs === 0, `${viewportLabel} ${route}: no visual breadcrumbs`);
}

async function testMenu(browser, viewport) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  const label = `${viewport.width}x${viewport.height}`;
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.evaluate(() => window.scrollTo(0, 700));
  const initialScroll = await page.evaluate(() => window.scrollY);
  const toggle = page.getByRole('button', { name: 'Відкрити меню' });
  await toggle.click();
  await page.waitForTimeout(350);

  const panel = page.locator('#primary-navigation');
  const geometry = await page.evaluate(() => {
    const header = document.querySelector('[data-site-header]')?.getBoundingClientRect();
    const menu = document.querySelector('#primary-navigation')?.getBoundingClientRect();
    return {
      headerBottom: header?.bottom ?? -1,
      menuTop: menu?.top ?? -2,
      menuBottom: menu?.bottom ?? -2,
      bodyOverflow: document.body.style.overflow,
      bodyPosition: document.body.style.position,
    };
  });

  check(
    Math.abs(geometry.menuTop - geometry.headerBottom) <= 2,
    `${label}: menu starts at actual header bottom`,
  );
  check(geometry.menuBottom <= viewport.height + 1, `${label}: menu stays inside viewport`);
  check(
    geometry.bodyOverflow === 'hidden' && geometry.bodyPosition === 'fixed',
    `${label}: page scroll is locked`,
  );

  await panel.click({ position: { x: 8, y: 8 } });
  check(await panel.isVisible(), `${label}: click inside menu does not close it`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(350);
  check((await panel.getAttribute('aria-hidden')) === 'true', `${label}: Escape closes the menu`);

  await toggle.click();
  await page.mouse.click(4, Math.min(viewport.height - 10, geometry.headerBottom + 30));
  await page.waitForTimeout(350);
  check(
    (await panel.getAttribute('aria-hidden')) === 'true',
    `${label}: overlay/outside click closes the menu`,
  );

  await toggle.click();
  await page.getByRole('button', { name: 'Закрити меню' }).click();
  await page.waitForTimeout(350);
  check(
    (await panel.getAttribute('aria-hidden')) === 'true',
    `${label}: repeated burger/close click closes the menu`,
  );

  const restoredScroll = await page.evaluate(() => window.scrollY);
  check(
    Math.abs(restoredScroll - initialScroll) <= 2,
    `${label}: closing menu restores scroll position`,
  );

  await toggle.click();
  await page.locator('#primary-navigation').getByRole('link', { name: 'Контакти' }).click();
  await page.waitForURL('**/contact');
  check(
    (await panel.getAttribute('aria-hidden')) === 'true',
    `${label}: navigation closes menu after route change`,
  );
  check(errors.length === 0, `${label}: no console or hydration errors during menu scenarios`);

  await context.close();
}

const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of targetViewports) {
    const context = await browser.newContext({ viewport });
    const page = await context.newPage();
    const label = `${viewport.width}x${viewport.height}`;
    const errors = [];
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`${message.type()}: ${message.text()}`);
    });
    page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
    await inspectPage(page, '/', label);
    await inspectPage(page, '/contact', label);
    check(errors.length === 0, `${label}: no console or hydration errors`);
    await context.close();
  }

  for (const viewport of targetViewports.filter(({ width }) => width <= 1024)) {
    await testMenu(browser, viewport);
  }

  const routeContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const routePage = await routeContext.newPage();
  const routeErrors = [];
  routePage.on('console', (message) => {
    if (message.type() === 'error') routeErrors.push(`${message.type()}: ${message.text()}`);
  });
  routePage.on('pageerror', (error) => routeErrors.push(`pageerror: ${error.message}`));
  for (const route of routes) {
    await inspectPage(routePage, route, 'route-audit', true);
  }
  check(routeErrors.length === 0, 'route-audit: no console or hydration errors on all routes');
  await routeContext.close();

  const marqueeContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const marqueePage = await marqueeContext.newPage();
  await marqueePage.goto(baseUrl, { waitUntil: 'networkidle' });
  const marqueeBefore = await marqueePage.locator('.marquee-track').evaluate((element) => ({
    animationName: getComputedStyle(element).animationName,
    animationDuration: getComputedStyle(element).animationDuration,
    transform: getComputedStyle(element).transform,
  }));
  await marqueePage.waitForTimeout(350);
  const marqueeAfter = await marqueePage
    .locator('.marquee-track')
    .evaluate((element) => getComputedStyle(element).transform);
  check(marqueeBefore.animationName === 'marquee', 'mobile marquee animation is enabled');
  check(marqueeBefore.animationDuration === '58s', 'mobile marquee uses slower 58s duration');
  check(marqueeBefore.transform !== marqueeAfter, 'mobile marquee transform changes over time');

  await marqueePage.goto(`${baseUrl}/directions`, { waitUntil: 'networkidle' });
  const directionSources = await marqueePage
    .locator('section .surface-card img')
    .evaluateAll((images) => images.slice(0, 6).map((image) => image.currentSrc));
  check(
    new Set(directionSources).size === directionSources.length,
    'strategic direction cards use unique images',
  );

  await marqueePage.goto(`${baseUrl}/contact`, { waitUntil: 'networkidle' });
  const links = await marqueePage.locator('a').evaluateAll((anchors) =>
    anchors.map((anchor) => ({
      href: anchor.getAttribute('href'),
      target: anchor.getAttribute('target'),
      rel: anchor.getAttribute('rel'),
    })),
  );
  for (const href of [
    'tel:+380671732532',
    'mailto:bozheikoo@gmail.com',
    'https://t.me/+380671732532',
    'https://wa.me/380671732532',
  ]) {
    check(
      links.some((link) => link.href === href),
      `contact link exists: ${href}`,
    );
  }
  for (const href of ['https://t.me/+380671732532', 'https://wa.me/380671732532']) {
    check(
      links.some(
        (link) =>
          link.href === href &&
          link.target === '_blank' &&
          link.rel?.includes('noopener') &&
          link.rel?.includes('noreferrer'),
      ),
      `external contact link is safely configured: ${href}`,
    );
  }
  await marqueeContext.close();

  const reducedContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: 'reduce',
  });
  const reducedPage = await reducedContext.newPage();
  await reducedPage.goto(baseUrl, { waitUntil: 'networkidle' });
  const reducedMarquee = await reducedPage.evaluate(() => {
    const track = document.querySelector('.marquee-track');
    const marquee = document.querySelector('.activity-marquee');
    return {
      animation: track ? getComputedStyle(track).animationName : '',
      overflowX: marquee ? getComputedStyle(marquee).overflowX : '',
    };
  });
  check(reducedMarquee.animation === 'none', 'reduced motion disables automatic marquee');
  check(
    reducedMarquee.overflowX === 'auto',
    'reduced motion provides a horizontally scrollable marquee list',
  );
  await reducedContext.close();
} finally {
  await browser.close();
}

console.log(`UI audit: ${checks.length - failures.length}/${checks.length} checks passed.`);
if (failures.length > 0) {
  console.error('Failures:');
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exitCode = 1;
}
