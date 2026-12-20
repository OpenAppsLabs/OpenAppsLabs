import { useEffect, useState } from 'react';

const REPOS = {
  '5g': 'OpenAppsLabs/5G',
  jotter: 'OpenAppsLabs/Jotter',
  coffee: 'OpenAppsLabs/Coffee',
};

const CACHE_KEY = 'oal-gh-stats-v1';
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export default function useGithubStats() {
  const cached = readCache();
  const [counts, setCounts] = useState(() => cached?.counts || {});
  const [latestTags, setLatestTags] = useState(() => cached?.latestTags || {});

  useEffect(() => {
    const fresh = cached && Date.now() - (cached.timestamp || 0) < CACHE_TTL_MS;
    if (fresh && Object.keys(cached.counts || {}).length > 0) return;

    let active = true;

    Promise.all(
      Object.entries(REPOS).map(async ([id, repo]) => {
        try {
          const res = await fetch(`https://api.github.com/repos/${repo}/releases`);
          if (!res.ok) return [id, null, null];
          const releases = await res.json();
          if (!Array.isArray(releases)) return [id, null, null];
          const sum = releases.reduce(
            (acc, rel) => acc + (rel.assets || []).reduce((s, a) => s + (a.download_count || 0), 0),
            0
          );
          const tag = releases[0]?.tag_name || null;
          return [id, sum, tag];
        } catch {
          return [id, null, null];
        }
      })
    ).then((entries) => {
      if (!active) return;
      const nextCounts = { ...(cached?.counts || {}) };
      const nextTags = { ...(cached?.latestTags || {}) };
      let updated = false;
      for (const [id, sum, tag] of entries) {
        if (sum !== null) {
          nextCounts[id] = sum;
          updated = true;
        }
        if (tag) nextTags[id] = tag;
      }
      if (updated) {
        setCounts(nextCounts);
        setLatestTags(nextTags);
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ counts: nextCounts, latestTags: nextTags, timestamp: Date.now() })
          );
        } catch {
          // ignore storage errors
        }
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const hasAny = Object.keys(counts).length > 0;

  return { counts, latestTags, total, hasAny };
}
