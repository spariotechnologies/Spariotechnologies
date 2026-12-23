import { expect, test } from '@playwright/test';

const pages = ['/', '/work/', '/services/', '/about/', '/contact/'];

for (const path of pages) {
  test(`${path} loads clean and fits every screen`, async ({ page }) => {
    const problems = [];
    page.on('console', (m) => ['error', 'warning'].includes(m.type()) && problems.push(m.text()));
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('response', (r) => r.status() >= 400 && problems.push(`${r.status()} ${r.url()}`));
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `overflow at ${width}`).toBeLessThanOrEqual(width);
    }
    expect(problems).toEqual([]);
  });
}

test('every page is readable without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  for (const path of pages) {
    await page.goto(path);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('main p').first()).toBeVisible();
  }
  await context.close();
});

test('navigation updates the address, title and focus, and Back restores scroll', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => window.scrollTo(0, 1500));
  await page.waitForTimeout(200);
  const before = await page.evaluate(() => window.scrollY);
  // A raw mouse click: locator.click() scrolls the page itself before clicking.
  const box = await page.locator('header').getByRole('link', { name: 'Services' }).boundingBox();
  await page.mouse.click(box.x + 9, box.y + 9);
  await expect(page).toHaveURL('/services/');
  await expect(page).toHaveTitle(/automation/);
  await expect(page.locator('h1')).toBeFocused();
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
  await page.waitForTimeout(700);
  await page.goBack();
  await expect(page).toHaveTitle(/Websites, apps/);
  expect(Math.abs(await page.evaluate(() => window.scrollY) - before)).toBeLessThan(5);
  await page.goForward();
  await expect(page).toHaveURL('/services/');
});

test('rapid clicks end on the last page chosen', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => { document.querySelector('a[href="/work/"]').click(); document.querySelector('a[href="/about/"]').click(); });
  await expect(page).toHaveURL('/about/');
  await expect(page.locator('h1')).toContainText('behind Spario');
  await expect(page.locator('.curtain')).toBeHidden();
});

test('old addresses reach the right page', async ({ page }) => {
  for (const [from, to] of [['/#/team', '/about/'], ['/#/projects/recruitment-and-hr-platform', '/work/'], ['/#/contact', '/contact/']]) {
    await page.goto('about:blank');
    await page.goto(from);
    await expect(page).toHaveURL(to);
  }
});

test('the hero scene assembles, and is complete with reduced motion or without JavaScript', async ({ browser }) => {
  for (const options of [{}, { reducedMotion: 'reduce' }, { javaScriptEnabled: false }]) {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    await page.goto('/');
    await page.waitForTimeout(Object.keys(options).length ? 300 : 4500);
    for (const name of ['emblem', 'website', 'phone', 'chart', 'status']) await expect(page.locator(`.scene .${name}`)).toBeVisible();
    for (const art of await page.locator('.piece > svg').all()) await expect(art).toHaveCSS('opacity', '1');
    await context.close();
  }
});

test('the phone menu opens, closes with Escape and closes after a choice', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const toggle = page.locator('.toggle');
  await toggle.click();
  await expect(page.locator('#nav')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#nav')).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await page.locator('#nav').getByRole('link', { name: 'Work' }).click();
  await expect(page).toHaveURL('/work/');
  await expect(page.locator('#nav')).toBeHidden();
});

test('the contact form blocks bad input and always leaves a usable copy', async ({ page }) => {
  await page.goto('/contact/');
  await page.waitForLoadState('networkidle');
  const send = page.locator('form button[type=submit]');
  await send.click();
  await expect(page.locator('.result')).toHaveCount(0);
  await page.fill('#name', 'Ada & Co');
  await page.fill('#email', 'ada@example.com');
  await page.fill('#details', 'A shop <b>with</b> 20 products?');
  await send.click();
  await expect(page.locator('.result pre')).toContainText('A shop <b>with</b> 20 products?');
});

test('animations finish: no drawing stays blank after scrolling', async ({ page }) => {
  for (const path of ['/', '/work/']) {
    await page.goto(path);
    await page.waitForLoadState('networkidle');
    const height = await page.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < height; y += 500) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(80); }
    await page.waitForTimeout(2200);
    const blank = await page.evaluate(() => [...document.querySelectorAll('[data-draw] *, [data-line]')]
      .filter((el) => /^0(px)?[ ,]/.test(getComputedStyle(el).strokeDasharray)).length);
    expect(blank).toBe(0);
  }
  const moved = await page.evaluate(() => document.querySelector('.moving').offsetLeft + new DOMMatrix(getComputedStyle(document.querySelector('.moving')).transform).e
    - document.querySelector('.lane:nth-child(4)').offsetLeft);
  expect(moved).toBeGreaterThan(0);
});

test('MartHire is on the work page with its waitlist link, and not on the home page', async ({ page }) => {
  await page.goto('/work/');
  const link = page.getByRole('link', { name: /See the MartHire waitlist/ });
  await expect(link).toHaveAttribute('href', 'https://www.marthire.com/');
  await expect(link).toHaveAttribute('target', '_blank');
  await page.goto('/');
  await expect(page.getByRole('main')).not.toContainText('MartHire');
});

test('the home page shows all four kinds of organization, with finished drawings', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  for (const name of ['Businesses', 'Enterprises', 'NGOs', 'Government institutions']) {
    const card = page.locator('.sectors li').filter({ has: page.getByRole('heading', { name, exact: true }) });
    await card.locator('svg').scrollIntoViewIfNeeded();
    for (const part of await card.locator('[data-pop]').all()) await expect(part).toHaveCSS('opacity', '1');
  }
});

test('the moving strategy line runs, can be paused, and stands still with reduced motion', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.locator('.marquee').scrollIntoViewIfNeeded();
  const x = () => page.evaluate(() => new DOMMatrix(getComputedStyle(document.querySelector('.run')).transform).e);
  const first = await x();
  await page.waitForTimeout(500);
  expect(await x()).toBeLessThan(first);
  await page.getByRole('button', { name: 'Pause moving text' }).click();
  await page.waitForTimeout(1200);
  const stopped = await x();
  await page.waitForTimeout(400);
  expect(await x()).toBe(stopped);
  await expect(page.getByRole('button', { name: 'Play moving text' })).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await page.waitForTimeout(300);
  const still = await x();
  await page.waitForTimeout(400);
  expect(await x()).toBe(still);
});

test('the process line is fully drawn by the end of the section', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => { const r = document.querySelector('.journey').getBoundingClientRect(); window.scrollTo(0, r.bottom + window.scrollY - 300); });
  await page.waitForTimeout(1500);
  const [drawn, total] = await page.evaluate(() => { const l = document.querySelector('.path .line'); return [parseFloat(getComputedStyle(l).strokeDasharray) || l.getTotalLength(), l.getTotalLength()]; });
  expect(drawn).toBeGreaterThan(total * 0.99);
});

test('all six stages come alive as the line reaches them, and are complete without motion', async ({ browser }) => {
  for (const options of [{ viewport: { width: 1280, height: 800 } }, { viewport: { width: 390, height: 844 } }, { viewport: { width: 760, height: 800 } }]) {
    const context = await browser.newContext(options);
    const page = await context.newPage();
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('.stage.on')).toHaveCount(0);
    await page.evaluate(() => { const r = document.querySelector('.journey').getBoundingClientRect(); window.scrollTo(0, r.bottom + window.scrollY - 300); });
    await expect(page.locator('.stage.on')).toHaveCount(6);
    // Every drawing comes to rest within a few seconds.
    await expect.poll(() => page.evaluate(() => document.querySelector('.stages').getAnimations({ subtree: true }).filter((a) => a.playState === 'running').length), { timeout: 8000 }).toBe(0);
    await context.close();
  }
  const still = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 1280, height: 800 } });
  const page = await still.newPage();
  await page.goto('/');
  await expect(page.locator('.path .line')).toHaveCSS('stroke-dasharray', 'none');
  await expect(page.locator('.stage .object')).toHaveCount(6);
  await still.close();
});

test('every page shows the company registration and a link to verify it', async ({ page }) => {
  for (const path of ['/', '/work/', '/services/', '/about/', '/contact/']) {
    await page.goto(path);
    const footer = page.getByRole('contentinfo');
    await expect(footer.getByText('RC - 10049757')).toBeVisible();
    await expect(footer.getByRole('link', { name: /Verify us/ })).toHaveAttribute('href', 'https://search.cac.gov.ng/');
  }
});
