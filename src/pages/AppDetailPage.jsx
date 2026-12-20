import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import useIzzyStats, { formatDownloads } from '../hooks/useIzzyStats';
import useGithubStats from '../hooks/useGithubStats';

const PKG_BY_ID = {
  '5g': 'com.openappslabs.fiveg',
  jotter: 'com.openappslabs.jotter',
  coffee: 'com.openappslabs.coffee',
};

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[var(--text-primary)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="font-mono-lab rounded bg-[var(--surface-elevated)] px-1.5 py-0.5 text-[12px] text-[var(--text-primary)]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={i}
          href={linkMatch[2]}
          target="_blank"
          rel="noreferrer"
          className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--text-primary)]"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return part;
  });
}

function ChangelogMarkdown({ text }) {
  const lines = text.trim().split(/\r?\n/);
  const blocks = [];
  let listItems = [];

  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`ul-${blocks.length}`} className="list-disc space-y-1.5 pl-5 text-sm text-[var(--text-secondary)]">
          {listItems.map((item, i) => (
            <li key={i}>{renderInline(item)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushList();
      continue;
    }
    if (line.startsWith('### ')) {
      flushList();
      blocks.push(
        <h4 key={`h4-${blocks.length}`} className="pt-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
          {renderInline(line.slice(4))}
        </h4>
      );
    } else if (line.startsWith('## ') || line.startsWith('# ')) {
      flushList();
      blocks.push(
        <h3 key={`h3-${blocks.length}`} className="pt-2 text-sm font-semibold text-[var(--text-primary)]">
          {renderInline(line.replace(/^#+\s+/, ''))}
        </h3>
      );
    } else if (/^[-*]\s+/.test(line)) {
      listItems.push(line.replace(/^[-*]\s+/, ''));
    } else {
      flushList();
      blocks.push(
        <p key={`p-${blocks.length}`} className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {renderInline(line)}
        </p>
      );
    }
  }
  flushList();

  return <div className="space-y-2.5">{blocks}</div>;
}

export default function AppDetailPage({ app }) {
  const { counts: izzyCounts } = useIzzyStats();
  const { counts: ghCounts, latestReleases, stars } = useGithubStats();
  const pkg = PKG_BY_ID[app.id];
  const izzy = pkg ? izzyCounts[pkg] : undefined;
  const gh = ghCounts[app.id];
  const starCount = stars[app.id];
  const latestRelease = latestReleases[app.id];
  const galleryRef = useRef(null);
  const dragState = useRef({ down: false, startX: 0, scrollLeft: 0 });

  const onDragStart = (e) => {
    const el = galleryRef.current;
    if (!el) return;
    dragState.current = { down: true, startX: e.pageX - el.offsetLeft, scrollLeft: el.scrollLeft };
  };
  const onDragEnd = () => {
    dragState.current.down = false;
  };
  const onDragMove = (e) => {
    if (!dragState.current.down || !galleryRef.current) return;
    e.preventDefault();
    const x = e.pageX - galleryRef.current.offsetLeft;
    galleryRef.current.scrollLeft = dragState.current.scrollLeft - (x - dragState.current.startX) * 1.2;
  };

  return (
    <div className="py-12 sm:py-16">
      {/* 2-Column Hero */}
      <section className="grid grid-cols-1 items-end gap-8 py-8 sm:py-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="flex items-center gap-4">
            {app.appIcon ? (
              <img
                src={app.appIcon}
                alt={`${app.name} icon`}
                className="h-14 w-14 shrink-0 rounded-2xl object-contain sm:h-16 sm:w-16"
              />
            ) : (
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] sm:h-16 sm:w-16">
                <Icon name={app.icon} className="h-7 w-7" />
              </div>
            )}
            <h1 className="font-display text-5xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-6xl">
              {app.name}
            </h1>
          </div>
        </div>

        <div className="md:col-span-5">
          <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">{app.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            {app.apkUrl && (
              <a
                href={app.apkUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-2.5 text-xs font-medium text-[var(--bg)] transition hover:opacity-90"
              >
                <Icon name="Download" className="h-4 w-4" />
                Direct APK
              </a>
            )}
            <a
              href={app.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-2.5 text-xs font-medium text-[var(--text-primary)] transition hover:bg-[var(--surface-elevated)]"
            >
              <Icon name="Github" className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Live Downloads + Stars */}
      {(izzy !== undefined || gh !== undefined || starCount !== undefined) && (
        <section className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {izzy !== undefined && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-5">
              <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">IzzyOnDroid Downloads</div>
              <div className="font-display mt-1 text-3xl font-semibold text-[var(--text-primary)]">
                {formatDownloads(izzy)}
              </div>
            </div>
          )}
          {gh !== undefined && (
            <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-5">
              <div className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">GitHub Downloads</div>
              <div className="font-display mt-1 text-3xl font-semibold text-[var(--text-primary)]">
                {formatDownloads(gh)}
              </div>
            </div>
          )}
          {starCount !== undefined && (
            <a
              href={app.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-5 transition hover:border-[var(--border-strong)]"
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                <span>GitHub Stars</span>
                <Icon
                  name="ArrowUpRight"
                  className="h-3.5 w-3.5 transition group-hover:text-[var(--text-primary)]"
                />
              </div>
              <div className="font-display mt-1 text-3xl font-semibold text-[var(--text-primary)]">
                {formatDownloads(starCount)}
              </div>
            </a>
          )}
        </section>
      )}

      {/* Screenshots Gallery */}
      {app.screenshots?.length > 0 && (
        <section className="mt-12 border-t border-[var(--border)] pt-12">
          <p className="mb-6 text-xs uppercase tracking-widest text-[var(--text-muted)]">Screenshots</p>
          <div
            ref={galleryRef}
            onMouseDown={onDragStart}
            onMouseUp={onDragEnd}
            onMouseLeave={onDragEnd}
            onMouseMove={onDragMove}
            className="no-scrollbar flex cursor-grab select-none gap-4 overflow-x-auto pb-2 active:cursor-grabbing"
          >
            {app.screenshots.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt={`${app.name} screenshot ${idx + 1}`}
                loading="lazy"
                draggable={false}
                className="h-[420px] w-auto shrink-0 object-contain drop-shadow-xl"
              />
            ))}
          </div>
        </section>
      )}

      {/* Features */}
      <section className="mt-16 border-t border-[var(--border)] pt-12">
        <p className="mb-6 text-xs uppercase tracking-widest text-[var(--text-muted)]">Features</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {app.features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div>
                <div className="flex items-center gap-2">
                  <Icon name={feature.icon} className="h-4 w-4 text-[var(--text-secondary)]" />
                  <h2 className="text-sm font-medium text-[var(--text-primary)]">{feature.title}</h2>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">{feature.description}</p>
              </div>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {feature.pills.map((pill) => (
                  <span
                    key={pill}
                    className="font-mono-lab rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] text-[var(--text-muted)]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* What's New (latest GitHub release) */}
      {latestRelease?.body && (
        <section className="mt-16 border-t border-[var(--border)] pt-12">
          <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
              What&apos;s New &middot; {latestRelease.tag}
            </p>
            {latestRelease.publishedAt && (
              <span className="font-mono-lab text-[11px] text-[var(--text-muted)]">
                {new Date(latestRelease.publishedAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </span>
            )}
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <ChangelogMarkdown text={latestRelease.body} />
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              {latestRelease.url ? (
                <a
                  href={latestRelease.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--text-primary)]"
                >
                  View full release
                  <Icon name="ArrowUpRight" className="h-3.5 w-3.5" />
                </a>
              ) : (
                <span />
              )}
              <span className="text-xs text-[var(--text-muted)]">
                Enjoying {app.name}? Consider starring the repo or sharing it with a friend.
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Specifications */}
      <section className="mt-16 border-t border-[var(--border)] pt-12">
        <p className="mb-6 text-xs uppercase tracking-widest text-[var(--text-muted)]">Specifications</p>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 lg:col-span-8">
            <p className="text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">{app.specSummary}</p>
            <p className="mt-4 text-xs text-[var(--text-muted)]">{app.specSubtitle}</p>
          </div>

          <div className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-2 text-xs lg:col-span-4">
            <div className="flex items-center justify-between py-3">
              <span className="text-[var(--text-muted)]">Category</span>
              <span className="text-[var(--text-primary)]">{app.category}</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-[var(--text-muted)]">License</span>
              <span className="text-[var(--text-primary)]">Open Source</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-[var(--text-muted)]">Source</span>
              <a
                href={app.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--text-primary)]"
              >
                GitHub
              </a>
            </div>
            {app.privacyRoute && (
              <div className="flex items-center justify-between py-3">
                <span className="text-[var(--text-muted)]">Privacy</span>
                <Link
                  to={app.privacyRoute}
                  className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--text-primary)]"
                >
                  View Policy
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
