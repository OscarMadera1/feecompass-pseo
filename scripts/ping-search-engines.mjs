import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const KEY_FILE = path.join(ROOT, 'data/indexnow-key.txt');

// Persist a single IndexNow verification key so it stays identical across builds
let indexNowKey = '';
if (fs.existsSync(KEY_FILE)) {
  indexNowKey = fs.readFileSync(KEY_FILE, 'utf8').trim();
} else {
  indexNowKey = crypto.randomBytes(16).toString('hex');
  fs.writeFileSync(KEY_FILE, indexNowKey, 'utf8');
}

// Write key verification file into dist/ so https://feecompass.netlify.app/<key>.txt is publicly verifiable
if (fs.existsSync(DIST)) {
  fs.writeFileSync(path.join(DIST, `${indexNowKey}.txt`), indexNowKey, 'utf8');
}

const sitemapPath = path.join(DIST, 'sitemap.xml');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const urls = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);

const payload = JSON.stringify({
  host: 'feecompass.netlify.app',
  key: indexNowKey,
  keyLocation: `https://feecompass.netlify.app/${indexNowKey}.txt`,
  urlList: urls
});

function postIndexNow() {
  return new Promise((resolve) => {
    const req = https.request(
      {
        hostname: 'api.indexnow.org',
        path: '/IndexNow',
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Length': Buffer.byteLength(payload)
        }
      },
      (res) => {
        let body = '';
        res.on('data', chunk => (body += chunk));
        res.on('end', () => {
          console.log(`📡 IndexNow ping status: HTTP ${res.statusCode} (${urls.length} URLs submitted)`);
          resolve({ statusCode: res.statusCode, body });
        });
      }
    );
    req.on('error', (err) => {
      console.log(`⚠️ IndexNow network notice: ${err.message}`);
      resolve({ statusCode: 0 });
    });
    req.write(payload);
    req.end();
  });
}

if (process.argv.includes('--ping')) {
  await postIndexNow();
} else {
  console.log(`🔑 IndexNow verification file created: dist/${indexNowKey}.txt (${urls.length} URLs ready)`);
}
