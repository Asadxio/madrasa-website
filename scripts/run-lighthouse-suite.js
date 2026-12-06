const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { exec } = require('child_process');
const { promisify } = require('util');
const execAsync = promisify(exec);
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml',
  '.txt': 'text/plain'
};

const COMPRESSIBLE = /\.(html|js|css|json|svg|xml|txt)$/i;

const server = http.createServer((req, res) => {
  const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(DIST, reqPath === '/' ? 'index.html' : reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!filePath.startsWith(DIST) || !fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(fs.readFileSync(path.join(DIST, '404.html')));
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME[ext] || 'application/octet-stream';
  const ae = req.headers['accept-encoding'] || '';
  const headers = {
    'Content-Type': contentType,
    'Cache-Control': ext === '.html' ? 'public, max-age=0, must-revalidate' : 'public, max-age=31536000, immutable'
  };

  if (COMPRESSIBLE.test(filePath)) {
    if (ae.includes('br')) {
      headers['Content-Encoding'] = 'br';
      res.writeHead(200, headers);
      fs.createReadStream(filePath).pipe(zlib.createBrotliCompress()).pipe(res);
      return;
    }
    if (ae.includes('gzip')) {
      headers['Content-Encoding'] = 'gzip';
      res.writeHead(200, headers);
      fs.createReadStream(filePath).pipe(zlib.createGzip()).pipe(res);
      return;
    }
  }
  res.writeHead(200, headers);
  fs.createReadStream(filePath).pipe(res);
});

(async () => {
  await new Promise(resolve => server.listen(4175, '127.0.0.1', resolve));
  const routes = ['/', '/courses/', '/hajj-umrah-guide.html'];
  const outPrefix = process.argv[2] || 'lh-check';
  const summary = [];
  try {
    const chromePath = chromium.executablePath();
    for (const r of routes) {
      console.log('Running Lighthouse on', r);
      const slug = r === '/' ? 'home' : r.replace(/[^a-z0-9]/gi, '-').replace(/^-|-$/g, '');
      const outPath = path.join(ROOT, `${outPrefix}-${slug}.json`);
      await execAsync(
        `npx --no-install lighthouse http://127.0.0.1:4175${r} --chrome-path="${chromePath}" --output=json --output-path="${outPath}" --chrome-flags="--headless=new --no-sandbox" --only-categories=performance,accessibility,best-practices,seo --quiet`,
        { maxBuffer: 20 * 1024 * 1024 }
      );
      const report = JSON.parse(fs.readFileSync(outPath, 'utf8'));
      const cats = report.categories;
      const audits = report.audits;
      summary.push({
        route: r,
        perf: Math.round((cats.performance?.score || 0) * 100),
        a11y: Math.round((cats.accessibility?.score || 0) * 100),
        bp: Math.round((cats['best-practices']?.score || 0) * 100),
        seo: Math.round((cats.seo?.score || 0) * 100),
        fcp: audits['first-contentful-paint']?.displayValue || '',
        lcp: audits['largest-contentful-paint']?.displayValue || '',
        tbt: audits['total-blocking-time']?.displayValue || '',
        cls: audits['cumulative-layout-shift']?.displayValue || ''
      });
      fs.unlinkSync(outPath);
    }
    console.table(summary);
  } finally {
    server.close();
  }
})();
