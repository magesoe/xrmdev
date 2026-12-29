// Run after build.sh. This test uses a loopback origin, not a Dataverse session.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { chromium } from 'playwright-core';

test('the open inspection stays on v1 until the waiting worker activates', async t => {
  let version = 1;
  let offline = false;
  const server = createServer(async (req, res) => {
    if (!offline && req.url === "/check") return res.writeHead(200, {"Content-Type":"text/html"}).end("<!doctype html>");
    if (offline || !['/inspection.html', '/worker.js'].includes(req.url)) {
      res.writeHead(404).end();
      return;
    }
    const content = await readFile(new URL(`./dist/v${version}${req.url}`, import.meta.url));
    res.setHeader('Content-Type', req.url.endsWith('js') ? 'text/jscript' : 'text/html');
    res.end(content);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const url = `http://127.0.0.1:${server.address().port}/inspection.html`;
  const context = await chromium.launchPersistentContext('', {
    executablePath: process.env.CHROMIUM,
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    geolocation: { latitude: 55.6761, longitude: 12.5683 }, permissions: ['geolocation'],
  });

  t.after(() => context.close());
  const browser = await context.browser().newBrowserCDPSession();
  const manifest = { manifestId: url };

  async function open(expected, install = false) {
    let page;
    if (install) {
      page = await context.newPage();
      await page.goto(url);
    } else {
      const next = context.waitForEvent('page');
      await browser.send('PWA.launch', manifest);
      page = await next;
    }
    await page.waitForSelector('#cache');
    if (offline) {
      assert(await page.evaluate(() => performance.getEntriesByType('navigation')[0].workerStart > 0));
    }
    await page.waitForFunction(() => document.querySelector('#cache').textContent === 'Offline copy ready');
    assert.match(await page.locator('aside').innerText(), new RegExp(`V${expected}`));
    const button = await page.locator('#capture').boundingBox();
    const centre = button.x + button.width / 2;
    assert(expected === 1 ? centre > 240 : Math.abs(centre - 195) < 1);
    assert.equal(await page.locator('#network').textContent(), offline ? 'Offline' : 'Online');
    await page.waitForFunction(() => document.querySelector('#location').textContent.includes('55.67610'));
    if (process.env.SHOTS && offline === (expected === 1)) {
      const name = offline ? 'offline' : 'updated';
      await page.screenshot({ path: `${process.env.SHOTS}/${name}.png` });
    }
    return page;
  }

  const first = await open(1, true);
  const tab = await context.newCDPSession(first);
  await tab.send('PWA.install', manifest);
  await first.locator('#zoom').click();
  await first.locator('dialog button').click();
  await first.close();
  offline = true;
  await context.setOffline(true);
  version = 2;
  const oldPage = await open(1);
  offline = false;
  await context.setOffline(false);

  // Observe the app's own online handler. Do not trigger the update from the test.
  for (let i = 0; i < 100; i++) {
    if (await oldPage.evaluate(async () => !!(await navigator.serviceWorker.ready).waiting)) break;
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  assert.equal(await oldPage.evaluate(async () => (await navigator.serviceWorker.ready).waiting?.state), 'installed');
  assert.match(await oldPage.locator('aside').innerText(), /V1/);
  const oldCache = await oldPage.evaluate(async () => (await caches.keys()).find(name => name.startsWith('field-lens-v1.')));
  assert.ok(oldCache);
  await oldPage.close();
  const check = await context.newPage();
  await check.goto(new URL('/check', url).href);
  // An activated worker can still be V1. V2 deletes the old cache during activation.
  await check.waitForFunction(async name => {
    const registration = await navigator.serviceWorker.ready;
    return !await caches.has(name) && registration.active?.state === 'activated';
  }, oldCache);
  await check.close();
  const updated = await open(2);
  const chooser = updated.waitForEvent('filechooser');
  await updated.locator('#capture').click();
  const fixture = process.env.FIXTURE || {
    name: 'sample.png', mimeType: 'image/png', buffer: await updated.screenshot(),
  };
  await (await chooser).setFiles(fixture);
  await updated.locator('#preview img').waitFor();
  assert.equal(await updated.locator('#action').textContent(), 'Retake');
  if (process.env.FIXTURE && process.env.SHOTS) {
    await updated.screenshot({ path: `${process.env.SHOTS}/preview.png` });
  }
  await updated.locator('#zoom').click();
  await updated.locator('dialog img').waitFor();
  await updated.keyboard.press('Escape');
  await updated.locator("#preview img").waitFor();
  await updated.locator("#swap").click();
  assert(await updated.locator("#address").isVisible());
  assert(await updated.locator("#preview img").isHidden());
  await updated.locator("#swap").click();
  await updated.locator('#preview img').waitFor();
  await updated.close();
  offline = true;
  await context.setOffline(true);
  await (await open(2)).close();
  await browser.send('PWA.uninstall', manifest);
});
