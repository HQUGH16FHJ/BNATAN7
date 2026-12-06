import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';

const root = process.cwd();
const port = 4174;
const targets = [
  { name: 'landing', path: '/landing.html' },
  { name: 'developers', path: '/developers.html' },
  { name: 'releases', path: '/releases.html' }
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
await mkdir('artifacts/accessibility', { recursive: true });

const browser = await chromium.launch({ headless: true });
const summary = [];
let blockingIssues = 0;

for (const target of targets) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 }
  });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${port}${target.path}`, {
    waitUntil: 'networkidle',
    timeout: 30000
  });

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();
  const blocking = results.violations.filter(
    (item) => item.impact === 'critical' || item.impact === 'serious'
  );
  blockingIssues += blocking.length;

  await writeFile(
    `artifacts/accessibility/${target.name}.json`,
    JSON.stringify(results, null, 2)
  );
  summary.push({
    page: target.name,
    violations: results.violations.length,
    blocking: blocking.length
  });
  await context.close();
}

await browser.close();
await new Promise((resolve) => server.close(resolve));

await writeFile(
  'artifacts/accessibility/summary.json',
  JSON.stringify(summary, null, 2)
);
console.log(JSON.stringify(summary, null, 2));

if (blockingIssues > 0) process.exitCode = 1;

