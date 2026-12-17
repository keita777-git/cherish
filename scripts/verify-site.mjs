import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const expectedRoutes = ['/', '/cast/', '/system/', '/menu/', '/mood/', '/shop/', '/recruit/'];
const rawBase = process.env.SITE_BASE || '/';
const basePrefix = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

function routeToFile(route) {
  if (route === '/') return path.join(distDir, 'index.html');
  const trimmed = route.replace(/^\/|\/$/g, '');
  return path.join(distDir, trimmed, 'index.html');
}

let failures = 0;
function fail(msg) {
  console.error(`[FAIL] ${msg}`);
  failures += 1;
}

if (!fs.existsSync(distDir)) {
  console.error('[FAIL] dist/ directory does not exist. Run npm.cmd run build first.');
  process.exit(1);
}

const existingPages = new Set();
for (const route of expectedRoutes) {
  const filePath = routeToFile(route);
  if (!fs.existsSync(filePath)) {
    fail(`Missing built page: ${route} (${filePath})`);
  } else {
    existingPages.add(route);
  }
}

for (const route of existingPages) {
  const filePath = routeToFile(route);
  const html = fs.readFileSync(filePath, 'utf8');

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    fail(`${route}: missing or empty <title>`);
  }

  if (!/<meta\s+name="description"\s+content="[^"]+"/i.test(html)) {
    fail(`${route}: missing <meta name="description">`);
  }

  if (!/<meta\s+name="viewport"\s+content="[^"]+"/i.test(html)) {
    fail(`${route}: missing viewport meta tag`);
  }

  const h1Matches = html.match(/<h1[\s>]/gi) || [];
  if (h1Matches.length !== 1) {
    fail(`${route}: expected exactly 1 <h1>, found ${h1Matches.length}`);
  }

  const hrefRegex = /href="([^"]+)"/g;
  for (const match of html.matchAll(hrefRegex)) {
    const href = match[1];
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('tel:') ||
      href.startsWith('mailto:') ||
      href.startsWith('#')
    ) {
      continue;
    }

    const [cleanPath] = href.split('#');
    if (basePrefix && !cleanPath.startsWith(basePrefix)) {
      fail(`${route}: missing base prefix "${basePrefix}" in href ${href}`);
      continue;
    }
    const relPath = basePrefix ? cleanPath.slice(basePrefix.length) || '/' : cleanPath;

    if (relPath.startsWith('/_astro/') || relPath.startsWith('/images/')) {
      const assetPath = path.join(distDir, relPath.replace(/^\//, ''));
      if (!fs.existsSync(assetPath)) {
        fail(`${route}: broken asset link ${href}`);
      }
      continue;
    }

    const normalized = relPath.endsWith('/') ? relPath : `${relPath}/`;
    if (!expectedRoutes.includes(normalized)) {
      fail(`${route}: broken internal link ${href}`);
    }
  }

  const srcRegex = /src="([^"]+)"/g;
  for (const match of html.matchAll(srcRegex)) {
    const src = match[1];
    if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
      continue;
    }
    if (basePrefix && !src.startsWith(basePrefix)) {
      fail(`${route}: missing base prefix "${basePrefix}" in src ${src}`);
      continue;
    }
    const relSrc = basePrefix ? src.slice(basePrefix.length) || '/' : src;
    const assetPath = path.join(distDir, relSrc.replace(/^\//, ''));
    if (!fs.existsSync(assetPath)) {
      fail(`${route}: missing image/script asset ${src}`);
    }
  }
}

if (failures > 0) {
  console.error(`\nVerification failed with ${failures} issue(s).`);
  process.exit(1);
}

console.log(`[OK] Verified ${existingPages.size} pages, internal links, assets, and HTML metadata (base="${basePrefix || '/'}").`);
