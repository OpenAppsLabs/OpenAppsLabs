import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Icon from '../components/Icon';
import AppPreview from '../components/AppPreview';
import useIzzyStats, { formatDownloads } from '../hooks/useIzzyStats';
import useGithubStats from '../hooks/useGithubStats';
import { APPS, VALUES } from '../data/apps';

export default function HomePage() {
  const [selectedId, setSelectedId] = useState(APPS[0].id);
  const { counts: izzyCounts, total: izzyTotal } = useIzzyStats();
  const { counts: ghCounts, latestTags, total: ghTotal, hasAny: hasGh } = useGithubStats();
  const selectedApp = APPS.find((a) => a.id === selectedId) || APPS[0];

  // Subtle cursor-driven parallax for hero screenshots
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 120, damping: 20 });
  const smy = useSpring(my, { stiffness: 120, damping: 20 });
  const backLeftX = useTransform(smx, [-0.5, 0.5], [-88, -62]);
  const backLeftY = useTransform(smy, [-0.5, 0.5], [4, 28]);
  const backRightX = useTransform(smx, [-0.5, 0.5], [62, 88]);
  const backRightY = useTransform(smy, [-0.5, 0.5], [28, 4]);
  const frontX = useTransform(smx, [-0.5, 0.5], [-18, 18]);
  const frontY = useTransform(smy, [-0.5, 0.5], [-14, 14]);

  const handleHeroMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleHeroLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <div>
      {/* Craft Hero with Real App Screenshots */}
      <section className="grid min-h-[calc(100vh-3.5rem)] grid-cols-1 items-center gap-12 py-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1 className="font-display text-5xl font-semibold leading-[1.04] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl">
            Software crafted
            <br />
            <span className="text-[var(--text-secondary)]">for quiet utility.</span>
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            Open-source Android apps and lightweight tools by Rajat. Zero ads, zero tracking, zero subscriptions.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-2.5 text-xs font-medium text-[var(--bg)] transition hover:opacity-90"
            >
              Explore apps
              <Icon name="ArrowUpRight" className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/OpenAppsLabs"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:bg-[var(--surface-elevated)]"
            >
              <Icon name="Github" className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        {/* Parallax real screenshot showcase */}
        <div
          onMouseMove={handleHeroMove}
          onMouseLeave={handleHeroLeave}
          className="relative flex h-[380px] items-center justify-center sm:h-[440px] lg:col-span-6"
        >
          <motion.img
            src={`${import.meta.env.BASE_URL}screenshots/5g/1.png`}
            alt="5G screenshot"
            style={{ x: backLeftX, y: backLeftY, rotate: -9 }}
            className="absolute z-10 h-[280px] w-auto object-contain drop-shadow-2xl sm:h-[340px]"
          />
          <motion.img
            src={`${import.meta.env.BASE_URL}screenshots/coffee/1.png`}
            alt="Coffee screenshot"
            style={{ x: backRightX, y: backRightY, rotate: 9 }}
            className="absolute z-10 h-[280px] w-auto rounded-[16px] object-contain drop-shadow-2xl sm:h-[340px]"
          />
          <motion.img
            src={`${import.meta.env.BASE_URL}screenshots/jotter/1.png`}
            alt="Jotter screenshot"
            style={{ x: frontX, y: frontY }}
            className="relative z-20 h-[310px] w-auto object-contain drop-shadow-2xl sm:h-[380px]"
          />
        </div>
      </section>

      {/* Interactive Split Showcase Stage */}
      <section id="projects" className="flex min-h-[calc(100vh-3.5rem)] scroll-mt-14 flex-col justify-center py-12">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] lg:grid-cols-12">
          {/* Left: App selector list */}
          <div className="divide-y divide-[var(--border)] lg:col-span-5 lg:border-r lg:border-[var(--border)]">
            {APPS.map((app) => {
              const active = app.id === selectedId;
              return (
                <Link
                  key={app.id}
                  to={app.route}
                  onMouseEnter={() => setSelectedId(app.id)}
                  onFocus={() => setSelectedId(app.id)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left transition ${
                    active ? 'bg-[var(--surface-elevated)]' : 'hover:bg-[var(--surface-elevated)]/50'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5">
                      <Icon
                        name={app.icon}
                        className={`h-4 w-4 ${active ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'}`}
                      />
                      <span className="text-sm font-semibold text-[var(--text-primary)]">{app.name}</span>
                      {latestTags[app.id] && (
                        <span className="font-mono-lab text-[10px] text-[var(--text-muted)]">
                          {latestTags[app.id]}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 truncate text-xs text-[var(--text-secondary)]">{app.tagline}</p>
                  </div>
                  <Icon
                    name="ArrowUpRight"
                    className={`h-4 w-4 shrink-0 transition ${
                      active ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Right: Live Preview Stage */}
          <div className="flex h-[320px] flex-col border-t border-[var(--border)] sm:h-[380px] lg:col-span-7 lg:h-[400px] lg:border-t-0">
            <div className="flex h-full w-full items-center justify-center p-8 lg:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedApp.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-full w-full items-center justify-center"
                >
                  {selectedApp.heroImage || selectedApp.screenshots?.length ? (
                    <img
                      src={selectedApp.heroImage || selectedApp.screenshots[0]}
                      alt={`${selectedApp.name} preview`}
                      className="max-h-full max-w-full rounded-[8px] object-contain drop-shadow-2xl"
                    />
                  ) : (
                    <AppPreview id={selectedApp.id} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Downloads + Thank You */}
      <section className="flex min-h-[calc(100vh-3.5rem)] flex-col justify-center border-t border-[var(--border)] py-12">
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--text-muted)]">Thank you</p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--text-primary)] sm:text-5xl">
            {formatDownloads(izzyTotal + ghTotal)}+ downloads and counting.
          </h2>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
            Grateful to everyone who downloaded, shared, starred, or supported these open-source apps. If they saved
            you a minute today, a star on{' '}
            <a
              href="https://github.com/OpenAppsLabs"
              target="_blank"
              rel="noreferrer"
              className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--text-primary)]"
            >
              GitHub
            </a>{' '}
            helps others find them.
          </p>
        </div>

        {/* Totals Breakdown */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-5">
            <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">IzzyOnDroid Total</div>
            <div className="font-display mt-1.5 text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              {formatDownloads(izzyTotal)}
            </div>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-5">
            <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">GitHub Total</div>
            <div className="font-display mt-1.5 text-3xl font-semibold text-[var(--text-primary)] sm:text-4xl">
              {hasGh ? formatDownloads(ghTotal) : '—'}
            </div>
          </div>
          <div className="rounded-xl bg-[var(--text-primary)] px-6 py-5 text-[var(--bg)]">
            <div className="text-[11px] uppercase tracking-wider opacity-70">Combined Total</div>
            <div className="font-display mt-1.5 text-3xl font-bold sm:text-4xl">
              {formatDownloads(izzyTotal + ghTotal)}
            </div>
          </div>
        </div>

        {/* Per-app Breakdown */}
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { id: '5g', name: '5G', izzy: izzyCounts['com.openappslabs.fiveg'], route: '/5g/' },
            { id: 'jotter', name: 'Jotter', izzy: izzyCounts['com.openappslabs.jotter'], route: '/Jotter/' },
            { id: 'coffee', name: 'Coffee', izzy: izzyCounts['com.openappslabs.coffee'], route: '/Coffee/' },
          ].map((stat) => (
            <Link
              key={stat.name}
              to={stat.route}
              className="flex items-end justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 transition hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="text-xs text-[var(--text-muted)]">{stat.name}</div>
                <div className="font-display mt-1 text-2xl font-semibold text-[var(--text-primary)]">
                  {formatDownloads(stat.izzy)}
                </div>
                <div className="text-[10px] text-[var(--text-muted)]">IzzyOnDroid</div>
              </div>
              {ghCounts[stat.id] !== undefined && (
                <div className="text-right">
                  <div className="font-display text-lg font-medium text-[var(--text-secondary)]">
                    {formatDownloads(ghCounts[stat.id])}
                  </div>
                  <div className="text-[10px] text-[var(--text-muted)]">GitHub</div>
                </div>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* Principles */}
      <section className="border-t border-[var(--border)] py-16">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
        {VALUES.map((val) => (
          <div key={val.title}>
            <div className="flex items-center gap-2">
              <Icon name={val.icon} className="h-4 w-4 text-[var(--text-secondary)]" />
              <h3 className="text-sm font-medium text-[var(--text-primary)]">{val.title}</h3>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{val.description}</p>
          </div>
        ))}
        </div>
      </section>
    </div>
  );
}
