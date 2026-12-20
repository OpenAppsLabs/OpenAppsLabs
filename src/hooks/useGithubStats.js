import { useEffect, useState } from 'react';

const REPOS = {
  '5g': 'OpenAppsLabs/5G',
  jotter: 'OpenAppsLabs/Jotter',
  coffee: 'OpenAppsLabs/Coffee',
};

const CACHE_KEY = 'oal-gh-stats-v3';
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours (daily)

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
  const [latestReleases, setLatestReleases] = useState(() => cached?.latestReleases || {});
  const [stars, setStars] = useState(() => cached?.stars || {});

  useEffect(() => {
    const fresh = cached && Date.now() - (cached.timestamp || 0) < CACHE_TTL_MS;
    if (fresh && Object.keys(cached.counts || {}).length > 0) return;

    let active = true;

    Promise.all(
      Object.entries(REPOS).map(async ([id, repo]) => {
        try {
          const [relRes, repoRes] = await Promise.all([
            fetch(`https://api.github.com/repos/${repo}/releases`),
            fetch(`https://api.github.com/repos/${repo}`),
          ]);
          const releases = relRes.ok ? await relRes.json() : null;
          const repoData = repoRes.ok ? await repoRes.json() : null;
          const sum = Array.isArray(releases)
            ? releases.reduce(
                (acc, rel) => acc + (rel.assets || []).reduce((s, a) => s + (a.download_count || 0), 0),
                0
              )
            : null;
          const first = Array.isArray(releases) ? releases[0] : null;
          const tag = first?.tag_name || null;
          const release = first
            ? {
                tag: first.tag_name,
                body: first.body || '',
                publishedAt: first.published_at || '',
                url: first.html_url || '',
              }
            : null;
          const starCount = typeof repoData?.stargazers_count === 'number' ? repoData.stargazers_count : null;
          return [id, sum, tag, release, starCount];
        } catch {
          return [id, null, null, null, null];
        }
      })
    ).then((entries) => {
      if (!active) return;
      const nextCounts = { ...(cached?.counts || {}) };
      const nextTags = { ...(cached?.latestTags || {}) };
      const nextReleases = { ...(cached?.latestReleases || {}) };
      const nextStars = { ...(cached?.stars || {}) };
      let updated = false;
      for (const [id, sum, tag, release, starCount] of entries) {
        if (sum !== null) {
          nextCounts[id] = sum;
          updated = true;
        }
        if (tag) nextTags[id] = tag;
        if (release) nextReleases[id] = release;
        if (starCount !== null) nextStars[id] = starCount;
      }
      if (updated) {
        setCounts(nextCounts);
        setLatestTags(nextTags);
        setLatestReleases(nextReleases);
        setStars(nextStars);
        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({
              counts: nextCounts,
              latestTags: nextTags,
              latestReleases: nextReleases,
              stars: nextStars,
              timestamp: Date.now(),
            })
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

  return { counts, latestTags, latestReleases, stars, total, hasAny };
}
