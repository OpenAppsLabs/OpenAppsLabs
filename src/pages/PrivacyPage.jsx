import { Link } from 'react-router-dom';

export default function PrivacyPage({ app }) {
  const { privacy } = app;

  return (
    <div className="mx-auto max-w-3xl py-12 sm:py-16">
      <header className="border-b border-[var(--border)] pb-8">
        <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="font-mono-lab mt-2 text-xs text-[var(--text-muted)]">{privacy.effective}</p>
      </header>

      <div className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-6 py-5 text-sm leading-relaxed text-[var(--text-primary)]">
        <strong className="mr-2 text-xs uppercase tracking-wider text-[var(--text-muted)]">TL;DR</strong>
        {privacy.tldr}
      </div>

      <div className="mt-10 divide-y divide-[var(--border)]">
        {privacy.sections.map((section) => (
          <section key={section.title} className="py-8">
            <h2 className="font-mono-lab mb-2.5 text-xs font-medium uppercase tracking-wider text-[var(--text-primary)]">
              {section.title}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              {section.isContact ? (
                <>
                  Questions?{' '}
                  <a
                    href="mailto:openappslabs@gmail.com"
                    className="text-[var(--text-primary)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--text-primary)]"
                  >
                    openappslabs@gmail.com
                  </a>
                </>
              ) : (
                section.body
              )}
            </p>

            {section.items && (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {section.items.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                  >
                    <h3 className="font-mono-lab text-xs font-medium text-[var(--text-primary)]">{item.label}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{item.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
