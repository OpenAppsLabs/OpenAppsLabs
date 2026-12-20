import { useEffect, useState } from 'react';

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

  useEffect(() => {
    let active = true;
    fetch(`${import.meta.env.BASE_URL}izzy-stats.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data || typeof data !== 'object') return;
        const next = { ...FALLBACK_COUNTS };
        for (const pkg of Object.keys(FALLBACK_COUNTS)) {
          const val = Number(data[pkg]);
          if (Number.isFinite(val) && val > 0) next[pkg] = val;
        }
        setCounts(next);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const total =
    counts['com.openappslabs.fiveg'] +
    counts['com.openappslabs.jotter'] +
    counts['com.openappslabs.coffee'];

  return { counts, total };
}
