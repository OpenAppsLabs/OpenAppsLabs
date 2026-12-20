import fs from 'node:fs';
import path from 'node:path';

const URL = 'https://dlstats.izzyondroid.org/iod-stats-collector/stats/basic/yearly/rolling.json';
const OUT_FILE = path.resolve('public/izzy-stats.json');

const FALLBACK = {
  'com.openappslabs.fiveg': 22200,
  'com.openappslabs.jotter': 14500,
  'com.openappslabs.coffee': 13700,
};

async function main() {
  let result = { ...FALLBACK, updatedAt: new Date().toISOString() };

  try {
    const res = await fetch(URL);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    let updated = 0;

    for (const pkg of Object.keys(FALLBACK)) {
      const val = Number(data?.[pkg]);
      if (Number.isFinite(val) && val > 0) {
        result[pkg] = val;
        updated++;
      }
    }
    console.log(`Fetched IzzyOnDroid stats (${updated}/3 packages updated).`);
  } catch (err) {
    console.warn(`Could not fetch IzzyOnDroid stats (${err.message}); using fallback values.`);
  }

  fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });
  fs.writeFileSync(OUT_FILE, JSON.stringify(result, null, 2) + '\n', 'utf8');
}

main();
