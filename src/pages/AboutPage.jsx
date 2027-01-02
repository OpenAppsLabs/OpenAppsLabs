import { Link } from 'react-router-dom';
import Icon from '../components/Icon';
import { SUPPORT_LINKS, VALUES } from '../data/apps';

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <section className="max-w-3xl">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-6xl">
          Building the apps I wanted to see in the world.
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
          Simple. Secure. Open. And forever free.
        </p>
        <div className="mt-8">
          <a
            href="https://github.com/OpenAppsLabs"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-2.5 text-xs font-medium text-[var(--bg)] transition hover:opacity-90"
          >
            <Icon name="Github" className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </section>

      <section className="mt-16 border-t border-[var(--border)] pt-12">
        <p className="mb-6 text-xs uppercase tracking-widest text-[var(--text-muted)]">Values</p>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {VALUES.map((val) => (
            <div key={val.title}>
              <div className="flex items-center gap-2">
                <Icon name={val.icon} className="h-4 w-4 text-[var(--text-secondary)]" />
                <h2 className="text-sm font-medium text-[var(--text-primary)]">{val.title}</h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{val.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16 border-t border-[var(--border)] pt-12">
        <p className="mb-6 text-xs uppercase tracking-widest text-[var(--text-muted)]">About Me</p>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <p className="max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            I started building stuff because apps out there are so fugly, full of ads and trackers, and I don&apos;t
            want to pay for shi*. I build random stuff whenever something annoys me enough and I can&apos;t find
            anything I actually like using, so I end up making something that solves my daily issues.
          </p>
        </div>
      </section>

      <section className="mt-16 border-t border-[var(--border)] pt-12">
        <p className="mb-6 text-xs uppercase tracking-widest text-[var(--text-muted)]">Support</p>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {SUPPORT_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 transition hover:border-[var(--border-strong)]"
            >
              <div>
                <h3 className="text-sm font-medium text-[var(--text-primary)]">{link.name}</h3>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{link.note}</p>
              </div>
              <Icon
                name="ExternalLink"
                className="h-4 w-4 text-[var(--text-muted)] transition group-hover:text-[var(--text-primary)]"
              />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
