import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Icon from './Icon';
import { SUPPORT_LINKS } from '../data/apps';

export default function Layout({ children }) {
  const { pathname } = useLocation();
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('oal-theme-craft') || 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    localStorage.setItem('oal-theme-craft', theme);
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text-primary)]">
      {/* Subtle sticky top bar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
          <Link to="/" className="text-sm font-semibold tracking-tight text-[var(--text-primary)]">
            Open Apps Labs
          </Link>

          <nav className="flex items-center gap-6 text-xs text-[var(--text-secondary)]">
            <Link to="/#projects" className="transition hover:text-[var(--text-primary)]">
              Projects
            </Link>
            <Link to="/about/" className="transition hover:text-[var(--text-primary)]">
              About
            </Link>
            <a
              href="https://github.com/OpenAppsLabs"
              target="_blank"
              rel="noreferrer"
              className="hidden transition hover:text-[var(--text-primary)] sm:inline"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Icon name={theme === 'dark' ? 'Sun' : 'Moon'} className="h-3.5 w-3.5" />
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6">{children}</main>

      <footer className="mt-0 border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-5xl flex-col justify-between gap-4 px-6 py-8 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>Open Apps Labs &copy; 2026</span>
          <div className="flex flex-wrap items-center gap-5">
            {SUPPORT_LINKS.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)]">
                {s.name}
              </a>
            ))}
            <a href="mailto:openappslabs@gmail.com" className="hover:text-[var(--text-primary)]">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
