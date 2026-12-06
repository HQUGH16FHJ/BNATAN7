import { existsSync } from 'node:fs';
import { mkdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright';

const root = process.cwd();
const port = 4173;
const pages = [
  { name: 'landing', path: '/landing.html' },
  { name: 'developers', path: '/developers.html' },
  { name: 'releases', path: '/releases.html' },
  { name: 'about', path: '/about.html' }
];
const viewports = [
  { name: 'desktop', width: 1440, height: 1000 },
  { name: 'mobile', width: 390, height: 844 }
];
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8'
};

const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const target = path.resolve(root, `.${pathname === '/' ? '/landing.html' : pathname}`);
    if (!target.startsWith(root) || !existsSync(target)) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }
    const data = await readFile(target);
    response.writeHead(200, {
      'cache-control': 'no-store',
      'content-type': contentTypes[path.extname(target)] || 'application/octet-stream'
    });
    response.end(data);
  } catch {
    response.writeHead(500);
    response.end('Server error');
  }
});

await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));
await mkdir('artifacts/visual', { recursive: true });

const browser = await chromium.launch({ headless: true });
const failures = [];

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height }
  });

  for (const pageInfo of pages) {
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));

    await page.goto(`http://127.0.0.1:${port}${pageInfo.path}`, {
      waitUntil: 'networkidle',
      timeout: 30000
    });
    await page.waitForTimeout(700);

    const metrics = await page.evaluate(() => ({
      clientWidth: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      title: document.title
    }));

    await page.screenshot({
      path: `artifacts/visual/${viewport.name}-${pageInfo.name}.png`,
      fullPage: true
    });

    if (!metrics.title) failures.push(`${viewport.name}/${pageInfo.name}: 标题为空`);
    if (metrics.scrollWidth > metrics.clientWidth + 1) {
      failures.push(
        `${viewport.name}/${pageInfo.name}: 横向溢出 ${metrics.scrollWidth}/${metrics.clientWidth}`
      );
    }
    if (pageErrors.length) {
      failures.push(`${viewport.name}/${pageInfo.name}: ${pageErrors.join(' | ')}`);
    }

    await page.close();
  }

  await context.close();
}

await browser.close();
await new Promise((resolve) => server.close(resolve));

if (failures.length) {
  console.error(failures.join('\n'));
  process.exitCode = 1;
} else {
  console.log('视觉冒烟检查通过：桌面与手机页面无横向溢出、无脚本异常。');
}

