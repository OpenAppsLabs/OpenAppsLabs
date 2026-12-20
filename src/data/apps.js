const BASE = import.meta.env.BASE_URL;

export const APPS = [
  {
    id: 'jotter',
    index: '01',
    name: 'Jotter',
    route: '/Jotter/',
    privacyRoute: '/Jotter/privacy/',
    icon: 'BookOpen',
    status: 'LIVE',
    statusTone: 'live',
    tagline: 'Not Just Another Notes App.',
    shortDescription: 'Offline-first, Material You note-taking with local Room DB, note locking, and zero tracking.',
    heroHeadline: 'Jotter — Notes App',
    heroDescription: 'A modern, not just another notes app. Built for speed, simplicity, and privacy. Free, beautiful, and yours.',
    accentHighlight: 'not',
    pills: ['OFFLINE', 'MARKDOWN', 'MATERIAL 3'],
    githubUrl: 'https://github.com/OpenAppsLabs/Jotter',
    apkUrl: 'https://github.com/OpenAppsLabs/Jotter/releases/latest/download/app-release.apk',
    heroImage: `${BASE}screenshots/jotter/hero-image.png`,
    appIcon: `${BASE}screenshots/jotter/icon.png`,
    screenshots: [
      `${BASE}screenshots/jotter/1.png`,
      `${BASE}screenshots/jotter/2.png`,
      `${BASE}screenshots/jotter/3.png`,
      `${BASE}screenshots/jotter/4.png`,
      `${BASE}screenshots/jotter/5.png`,
      `${BASE}screenshots/jotter/6.png`,
      `${BASE}screenshots/jotter/7.png`,
      `${BASE}screenshots/jotter/8.png`,
    ],
    category: 'Android App',
    specSubtitle: 'Built for Minimalists',
    specSummary:
      'Jotter is built for an offline-first experience with a clean, dynamic UI. Backup and restore your notes easily without ever touching a cloud server.',
    features: [
      {
        icon: 'PencilLine',
        title: 'Rich Notes',
        description: 'Material You theming with dynamic colors, multiple view modes (List & Grid), and crisp haptic feedback.',
        pills: ['MATERIAL 3', 'DYNAMIC'],
      },
      {
        icon: 'Lock',
        title: 'Secure',
        description: 'Lock individual notes with a PIN or pattern. Includes Trash & Archive to keep your workspace organized.',
        pills: ['LOCK', 'TRASH'],
      },
      {
        icon: 'WifiOff',
        title: 'Offline First',
        description: 'All data stays locally in a Room database on your device. No cloud sync, no tracking. Your data is yours.',
        pills: ['LOCAL DB', 'BACKUP'],
      },
    ],
    privacy: {
      effective: 'Effective: January 15, 2026',
      tldr: 'Your notes are yours. Jotter is an offline-first app. I do not have access to your notes, passwords, or any content you create within the app.',
      sections: [
        {
          title: '01. Data Storage',
          body: 'Jotter operates on an "Offline First" principle.',
          items: [
            {
              label: 'Local Database',
              detail: 'All notes and categories are stored in a local database (Room) on your device.',
            },
            {
              label: 'No Cloud Sync (For Now)',
              detail: 'This app does not sync data to any cloud server. If you uninstall without backing up, your data is removed by the Android OS.',
            },
          ],
        },
        {
          title: '02. Permissions',
          body: 'The app requests minimal permissions to function:',
          items: [
            {
              label: 'BIOMETRIC_ID',
              detail: 'Used solely to unlock secured notes. Biometric data is handled by the Android System and never accessed by the app directly.',
            },
            {
              label: 'READ / WRITE STORAGE',
              detail: 'Required only if you use the Backup & Restore feature to save a copy of your notes.',
            },
          ],
        },
        {
          title: '03. Analytics',
          body: 'I do not use Google Analytics, Firebase, or any other tracking software. I do not know how many notes you have or what you write.',
        },
        {
          title: '04. Contact',
          body: 'Questions? Email openappslabs@gmail.com',
          isContact: true,
        },
      ],
    },
  },
  {
    id: '5g',
    index: '02',
    name: '5G',
    route: '/5g/',
    privacyRoute: '/5g/privacy/',
    icon: 'ArrowDownUp',
    status: 'LIVE',
    statusTone: 'live',
    tagline: 'Network Mode Switcher & Force NR Only.',
    shortDescription: 'Lock your phone onto NR-Only or NR/LTE modes via hidden Android system settings.',
    heroHeadline: '5G — Network Switcher',
    heroDescription: 'Modern network switching tool built to lock on NR-Only or NR/LTE with zero root required.',
    accentHighlight: 'NR-Only',
    pills: ['NETWORK', 'UTILITY', 'NR-ONLY'],
    githubUrl: 'https://github.com/OpenAppsLabs/5G',
    apkUrl: 'https://github.com/OpenAppsLabs/5G/releases/latest/download/app-release.apk',
    heroImage: `${BASE}screenshots/5g/hero-image.png`,
    appIcon: `${BASE}screenshots/5g/icon.png`,
    screenshots: [
      `${BASE}screenshots/5g/1.png`,
      `${BASE}screenshots/5g/2.png`,
      `${BASE}screenshots/5g/3.png`,
      `${BASE}screenshots/5g/4.png`,
    ],
    category: 'Android Utility',
    specSubtitle: 'Built for Power Users',
    specSummary:
      '5G is designed to give you full control over your network hardware. Force NR Only, check VoLTE status, and access hidden Android radio settings without root access.',
    features: [
      {
        icon: 'Activity',
        title: 'Lock on 5G',
        description: "Set your phone's network mode to NR-Only or NR/LTE with just a tap.",
        pills: ['LTE', 'NR', 'SIGNAL'],
      },
      {
        icon: 'Shield',
        title: 'Privacy',
        description: '100% privacy-focused. No ads, no trackers, and no unnecessary permissions.',
        pills: ['NO ADS', 'NO TRACKING'],
      },
      {
        icon: 'TriangleAlert',
        title: 'Compatibility',
        description: 'Hidden radio info may not work on carrier-locked devices, Samsung Knox, or MIUI.',
        pills: ['DISCLAIMER'],
      },
    ],
    privacy: {
      effective: 'Last Updated: January 15, 2026',
      tldr: 'No data collection. No ads. No tracking. Works offline.',
      sections: [
        {
          title: '01. Data Collection',
          body: 'I, the developer behind Open Apps Labs, built the "5G" app as a free utility. I do not collect, transmit, or store any Personal Identifiable Information (PII). There are no third-party analytics tracking you.',
        },
        {
          title: '02. Permissions',
          body: 'The app requests no permissions to display data locally:',
          items: [
            {
              label: 'Zero Permissions',
              detail: "5G doesn't require any permissions.",
            },
          ],
        },
        {
          title: '03. Third-Party Services',
          body: 'There are no advertisements and no tracking SDKs. The app does not communicate with external servers.',
        },
        {
          title: '04. Security',
          body: "Since no data is collected, there is no data to steal. Your settings stay on your device using Android's internal storage.",
        },
        {
          title: '05. Contact',
          body: 'Questions? Email openappslabs@gmail.com',
          isContact: true,
        },
      ],
    },
  },
  {
    id: 'coffee',
    index: '03',
    name: 'Coffee',
    route: '/Coffee/',
    privacyRoute: '/Coffee/privacy/',
    icon: 'Coffee',
    status: 'LIVE',
    statusTone: 'live',
    tagline: 'Keep Your Screen Awake.',
    shortDescription: 'Quick Settings tile and customizable home screen widgets built with Jetpack Compose.',
    heroHeadline: 'Coffee — Keep Screen Awake',
    heroDescription: 'Prevent screen dimming. A modern Widget and Quick Settings Tile built with Jetpack Compose.',
    accentHighlight: 'Widget',
    pills: ['QS TILE', 'WIDGET', 'OFFLINE'],
    githubUrl: 'https://github.com/OpenAppsLabs/Coffee',
    apkUrl: 'https://github.com/OpenAppsLabs/Coffee/releases/latest/download/app-release.apk',
    heroImage: `${BASE}screenshots/coffee/hero-image.png`,
    appIcon: `${BASE}screenshots/coffee/icon.png`,
    screenshots: [
      `${BASE}screenshots/coffee/1.png`,
      `${BASE}screenshots/coffee/2.png`,
      `${BASE}screenshots/coffee/3.png`,
      `${BASE}screenshots/coffee/4.png`,
    ],
    category: 'Android Utility',
    specSubtitle: 'Built for Readers & Developers',
    specSummary:
      'Coffee is a minimal utility designed for focus. Whether reading long articles, navigating, or debugging, keep your screen awake without touching it. Supports Material You dynamic theming.',
    features: [
      {
        icon: 'SlidersHorizontal',
        title: 'Quick Tile',
        description: 'One-tap toggle from your status bar. Custom timers (1–60 min) or Indefinite mode.',
        pills: ['QS TILE', 'TIMER', 'INFINITE'],
      },
      {
        icon: 'Shield',
        title: 'Privacy',
        description: '100% offline and privacy-focused. No ads, no trackers, minimal permissions.',
        pills: ['NO ADS', 'OFFLINE'],
      },
      {
        icon: 'Shapes',
        title: 'Widgets',
        description: 'Toggle right from your home screen with customizable sizes and 20+ shapes.',
        pills: ['20+ SHAPES', 'RESIZABLE'],
      },
    ],
    privacy: {
      effective: 'Effective: January 8, 2026',
      tldr: 'Coffee does not collect data. It only uses system permissions to keep your screen awake when toggled.',
      sections: [
        {
          title: '01. Permissions',
          body: 'This app interacts with Android System settings solely to prevent the screen from sleeping.',
          items: [
            {
              label: 'WAKE_LOCK',
              detail: 'Allows the app to signal the OS to keep the screen active.',
            },
            {
              label: 'FOREGROUND_SERVICE',
              detail: 'Required to show the active notification while the timer is running.',
            },
          ],
        },
        {
          title: '02. Data Collection',
          body: 'I do not track when you turn the screen on or off. The app operates 100% locally on your device.',
        },
        {
          title: '03. Contact',
          body: 'Questions? Email openappslabs@gmail.com',
          isContact: true,
        },
      ],
    },
  },
  /*
  {
    id: 'now-playing',
    index: '04',
    name: 'Now Playing',
    route: '/now-playing/',
    privacyRoute: null,
    icon: 'AudioWaveform',
    status: 'SOON',
    statusTone: 'aurora',
    featured: true,
    tagline: 'Music Recognition, Simplified.',
    shortDescription: 'Minimal music recognition crafted with zero clutter. Currently in active development.',
    heroHeadline: 'Now Playing — Music Recognition',
    heroDescription: 'Music recognition, simplified. Clean, fast, and open source. Stay tuned for the first release.',
    accentHighlight: 'simplified',
    pills: ['COMING SOON', 'AUDIO', 'STAY TUNED'],
    githubUrl: 'https://github.com/OpenAppsLabs/NowPlaying',
    apkUrl: null,
    heroImage: `${BASE}screenshots/now-playing/hero-image.png`,
    appIcon: `${BASE}screenshots/now-playing/icon.png`,
    screenshots: [
      `${BASE}screenshots/now-playing/1.png`,
      `${BASE}screenshots/now-playing/2.png`,
      `${BASE}screenshots/now-playing/3.png`,
      `${BASE}screenshots/now-playing/4.png`,
    ],
    category: 'Android App',
    specSubtitle: 'Work in Progress',
    specSummary:
      'Now Playing is currently in development at Open Apps Labs. Star or watch the GitHub repository to follow updates and early builds.',
    features: [
      {
        icon: 'AudioWaveform',
        title: 'Instant Recognition',
        description: 'Identify tracks around you with a minimal, distraction-free interface.',
        pills: ['FAST', 'SIMPLE'],
      },
      {
        icon: 'ShieldCheck',
        title: 'Privacy Respecting',
        description: 'No ads, no bloat, no background tracking SDKs.',
        pills: ['NO ADS', 'OPEN'],
      },
      {
        icon: 'Sparkles',
        title: 'Coming Soon',
        description: 'Releases and APK downloads will appear here as soon as the first build is ready.',
        pills: ['WIP'],
      },
    ],
  },
  */
  {
    id: 'open-tab',
    index: '05',
    name: 'New Tab',
    route: '/open-tab/',
    privacyRoute: null,
    icon: 'LayoutGrid',
    status: 'OPEN',
    statusTone: 'neutral',
    tagline: 'Open Tab - Minimal Replacement For Your Browsers New Tab',
    shortDescription: 'A calm, clutter-free browser new tab page built for speed and focus.',
    heroHeadline: 'Open Tab — New Tab Page',
    heroDescription: 'A minimal replacement for your browser new tab. Open source, fast, and distraction-free.',
    accentHighlight: 'minimal',
    pills: ['BROWSER', 'WEB', 'MINIMAL'],
    githubUrl: 'https://github.com/OpenAppsLabs/New-Tab',
    apkUrl: null,
    screenshots: [`${BASE}screenshots/open-tab/open-tab.png`],
    category: 'Browser Extension',
    specSubtitle: 'Built for Focus',
    specSummary:
      'Open Tab strips away noisy feeds and sponsored tiles from your browser new tab, leaving a clean, lightweight start page that loads instantly.',
    features: [
      {
        icon: 'Zap',
        title: 'Instant Load',
        description: 'Zero bloat and zero external trackers so every new tab opens instantaneously.',
        pills: ['FAST', 'LIGHT'],
      },
      {
        icon: 'LayoutGrid',
        title: 'Minimal Layout',
        description: 'Clean visual hierarchy designed to keep you focused on what you came to do.',
        pills: ['CLEAN', 'SIMPLE'],
      },
      {
        icon: 'PackageOpen',
        title: 'Open Source',
        description: 'Inspect, customize, or fork the source code freely on GitHub.',
        pills: ['MIT', 'GITHUB'],
      },
    ],
  },
];

export const VALUES = [
  {
    icon: 'PackageOpen',
    title: 'Open Source',
    description: 'Transparency is my core principle. Every line of code I write is public and open for anyone to audit, learn from, or improve.',
    pill: 'TRANSPARENT',
  },
  {
    icon: 'ShieldCheck',
    title: 'Privacy First',
    description: "I don't track you, and I don't collect your data. These apps respect your digital rights and work exactly as promised.",
    pill: 'SECURE',
  },
  {
    icon: 'Terminal',
    title: 'Solo Built',
    description: 'Focused on utility and simplicity over profit. Built out of necessity, kept free from ads and subscriptions forever.',
    pill: 'FOREVER FREE',
  },
];

export const SUPPORT_LINKS = [
  {
    name: 'Buy Me a Coffee',
    href: 'https://buymeacoffee.com/openappslabs',
    note: 'One-time support',
  },
  {
    name: 'Ko-fi',
    href: 'https://ko-fi.com/openappslabs',
    note: 'Quick tip',
  },
  {
    name: 'Liberapay',
    href: 'https://liberapay.com/openappslabs/',
    note: 'Recurring support',
  },
];
