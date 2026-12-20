import { useEffect, useState } from 'react';

const IZZY_YEARLY_URL =
  'https://dlstats.izzyondroid.org/iod-stats-collector/stats/basic/yearly/rolling.json';

const FALLBACK_COUNTS = {
  'com.openappslabs.fiveg': 22200,
  'com.openappslabs.jotter': 14500,
  'com.openappslabs.coffee': 13700,
};

export function formatDownloads(n) {
  if (n >= 1000) {
    return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(n);
}

export default function useIzzyStats() {
  const [counts, setCounts] = useState(FALLBACK_COUNTS);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(IZZY_YEARLY_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (!active || !data || typeof data !== 'object') return;
        const next = { ...FALLBACK_COUNTS };
        let updated = false;
        for (const pkg of Object.keys(FALLBACK_COUNTS)) {
          const val = Number(data[pkg]);
          if (Number.isFinite(val) && val > 0) {
            next[pkg] = val;
            updated = true;
          }
        }
        if (updated) {
          setCounts(next);
          setIsLive(true);
        }
      })
      .catch(() => {
        // Keep fallback counts silently if CORS or network blocks fetch
      });
    return () => {
      active = false;
    };
  }, []);

  const total =
    counts['com.openappslabs.fiveg'] +
    counts['com.openappslabs.jotter'] +
    counts['com.openappslabs.coffee'];

  return { counts, total, isLive };
}
