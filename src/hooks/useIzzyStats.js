const COUNTS = {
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
  const total =
    COUNTS['com.openappslabs.fiveg'] +
    COUNTS['com.openappslabs.jotter'] +
    COUNTS['com.openappslabs.coffee'];

  return { counts: COUNTS, total, isLive: false };
}
