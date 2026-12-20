import { useEffect, useState } from 'react';
import Icon from './Icon';

function JotterPreview() {
  const [locked, setLocked] = useState(false);
  const [pinned, setPinned] = useState(true);

  return (
    <div className="w-full max-w-xs rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-5 shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="font-mono-lab text-[10px] tracking-widest text-[var(--text-muted)]">ROOM DB &middot; LOCAL</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setPinned((p) => !p);
            }}
            className={`cursor-pointer rounded-md px-2 py-0.5 text-[10px] transition ${
              pinned ? 'bg-[var(--accent-soft)] text-[var(--accent)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
            }`}
          >
            {pinned ? 'PINNED' : 'PIN'}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setLocked((l) => !l);
            }}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
            aria-label="Toggle note lock"
          >
            <Icon name="Lock" className="h-3 w-3" />
          </button>
        </div>
      </div>

      <h4 className="font-display mt-4 text-lg font-semibold text-[var(--text-primary)]">Weekend ideas</h4>
      {locked ? (
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)]/60 px-3 py-4 text-xs text-[var(--text-muted)]">
          <Icon name="Lock" className="h-3.5 w-3.5 text-[var(--accent)]" />
          Note locked locally
        </div>
      ) : (
        <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            Ship Jotter v2 backup export
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]" />
            Try Material You dynamic colors
          </li>
          <li className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-strong)]" />
            Zero cloud, zero trackers
          </li>
        </ul>
      )}
    </div>
  );
}

function FiveGPreview() {
  const [mode, setMode] = useState('NR-ONLY');

  return (
    <div className="w-full max-w-xs rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-5 shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="font-mono-lab text-[10px] tracking-widest text-[var(--text-muted)]">RADIO INFO</span>
        <span className="flex items-end gap-0.5" aria-hidden="true">
          <span className="h-2 w-1 rounded-sm bg-emerald-400" />
          <span className="h-3 w-1 rounded-sm bg-emerald-400" />
          <span className="h-4 w-1 rounded-sm bg-emerald-400" />
          <span className={`h-5 w-1 rounded-sm ${mode === 'NR-ONLY' ? 'bg-emerald-400' : 'bg-[var(--border-strong)]'}`} />
        </span>
      </div>

      <div className="mt-4">
        <div className="font-mono-lab text-2xl font-bold text-[var(--text-primary)]">{mode}</div>
        <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
          {mode === 'NR-ONLY' ? 'Locked to 5G Standalone / NR' : 'Auto switching NR & LTE'}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2">
        {['NR-ONLY', 'NR / LTE'].map((m) => (
          <button
            key={m}
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setMode(m);
            }}
            className={`font-mono-lab cursor-pointer rounded-lg border py-2 text-[10px] font-semibold tracking-wider transition ${
              mode === m
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--bg)]'
                : 'border-[var(--border)] bg-[var(--bg)]/50 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {m}
          </button>
        ))}
      </div>
    </div>
  );
}

function CoffeePreview() {
  const [awake, setAwake] = useState(true);
  const [timer, setTimer] = useState('15m');

  return (
    <div className="w-full max-w-xs rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-5 shadow-2xl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div
            className={`flex h-9 w-9 items-center justify-center rounded-xl transition ${
              awake ? 'bg-amber-500/20 text-amber-400' : 'bg-[var(--bg)] text-[var(--text-muted)]'
            }`}
          >
            <Icon name="Coffee" className="h-4 w-4" />
          </div>
          <div>
            <div className="text-xs font-semibold text-[var(--text-primary)]">
              {awake ? 'Screen Awake' : 'Normal Timeout'}
            </div>
            <div className="font-mono-lab text-[10px] text-[var(--text-muted)]">
              {awake ? `Active · ${timer}` : 'Tap to wake'}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            setAwake((a) => !a);
          }}
          aria-label="Toggle keep awake"
          className={`relative h-6 w-11 cursor-pointer rounded-full transition-colors ${
            awake ? 'bg-amber-500' : 'bg-[var(--border-strong)]'
          }`}
        >
          <span
            className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
              awake ? 'left-5.5' : 'left-0.5'
            }`}
          />
        </button>
      </div>

      <div className="mt-5 flex gap-1.5">
        {['5m', '15m', '30m', '∞'].map((t) => (
          <button
            key={t}
            type="button"
            onClick={(e) => {
              e.preventDefault();
              setTimer(t);
              setAwake(true);
            }}
            className={`font-mono-lab flex-1 cursor-pointer rounded-lg border py-1.5 text-[11px] transition ${
              timer === t && awake
                ? 'border-amber-500/50 bg-amber-500/15 text-amber-400'
                : 'border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

function NowPlayingPreview() {
  const heights = [40, 75, 55, 95, 65, 85, 45, 90, 60, 70, 50, 80];
  return (
    <div className="w-full max-w-xs rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-5 shadow-2xl">
      <div className="flex items-center justify-between">
        <span className="font-mono-lab text-[10px] tracking-widest text-[var(--text-muted)]">LISTENING</span>
        <span className="font-mono-lab text-[10px] text-[var(--accent)]">WIP</span>
      </div>
      <div className="my-6 flex h-12 items-end justify-between gap-1.5 px-1">
        {heights.map((h, i) => (
          <span
            key={i}
            className="wave-bar w-1.5 rounded-full bg-gradient-to-t from-[var(--accent)] to-purple-400"
            style={{
              height: `${h}%`,
              animationDelay: `${i * 0.09}s`,
            }}
          />
        ))}
      </div>
      <div className="text-xs font-medium text-[var(--text-primary)]">Music Recognition, Simplified.</div>
      <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">Coming soon on GitHub</div>
    </div>
  );
}

function OpenTabPreview() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex w-full max-w-xs flex-col items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-7 text-center shadow-2xl">
      <span className="font-mono-lab text-[10px] tracking-widest text-[var(--text-muted)]">NEW TAB</span>
      <div className="font-display mt-3 text-4xl font-bold tracking-tight text-[var(--text-primary)]">{time}</div>
      <div className="mt-4 w-full rounded-full border border-[var(--border)] bg-[var(--bg)]/60 px-4 py-2 text-left text-[11px] text-[var(--text-muted)]">
        Search or type a URL...
      </div>
    </div>
  );
}

export default function AppPreview({ id }) {
  switch (id) {
    case 'jotter':
      return <JotterPreview />;
    case '5g':
      return <FiveGPreview />;
    case 'coffee':
      return <CoffeePreview />;
    case 'now-playing':
      return <NowPlayingPreview />;
    case 'open-tab':
      return <OpenTabPreview />;
    default:
      return null;
  }
}
