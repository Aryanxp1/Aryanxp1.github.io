import React, { useEffect, useState } from 'react';
import { Search, ArrowUpRight, X, Sparkles, Compass, Sun, Moon } from 'lucide-react';
import { FLAGSHIP_SYSTEMS, PROFILE } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  theme: 'light' | 'dark';
  onClose: () => void;
  onNavigate: (id: string) => void;
  onToggleTheme: () => void;
  onToggleMotion: () => void;
  reducedMotion: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  theme,
  onClose,
  onNavigate,
  onToggleTheme,
  onToggleMotion,
  reducedMotion,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) setQuery('');
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const sections = [
    { id: 'hero', label: '00 · Overview & 3D Core' },
    { id: 'systems', label: '01 · Selected Systems' },
    { id: 'capabilities', label: '02 · Expertise, 3D Sphere & Shell' },
    { id: 'archive', label: '03 · Extended Archive' },
    { id: 'milestones', label: '04 · Track Record' },
    { id: 'contact', label: '05 · Contact' },
  ].filter((s) => s.label.toLowerCase().includes(q));

  const projects = FLAGSHIP_SYSTEMS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-[110] flex items-start justify-center bg-black/55 px-4 pt-20 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border-2 border-[var(--border-line)] bg-[var(--bg-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[var(--border-line)] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#33C09E]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, system, or toggle theme..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[420px] space-y-4 overflow-y-auto p-4">
          {sections.length > 0 && (
            <div>
              <div className="mb-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Navigation
              </div>
              <div className="space-y-1">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      onNavigate(s.id);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-strong)]"
                  >
                    <span className="flex items-center gap-2">
                      <Compass className="h-4 w-4 text-[#33C09E]" />
                      {s.label}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[var(--text-muted)]">JUMP</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div>
              <div className="mb-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Flagship Repositories
              </div>
              <div className="space-y-1">
                {projects.map((p) => (
                  <a
                    key={p.id}
                    href={p.liveUrl || p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={onClose}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-strong)]"
                  >
                    <span>
                      {p.name} <span className="text-[var(--text-muted)]">— {p.tagline}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="mb-2 font-mono-tech text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--text-muted)]">
              Preferences &amp; Links
            </div>
            <div className="space-y-1">
              <button
                onClick={() => {
                  onToggleTheme();
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <span className="flex items-center gap-2">
                  {theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-[#33C09E]" />
                  ) : (
                    <Moon className="h-4 w-4 text-[#047857]" />
                  )}
                  {theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                </span>
              </button>
              <button
                onClick={() => {
                  onToggleMotion();
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)]"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#33C09E]" />
                  {reducedMotion ? 'Enable 3D & Shaders' : 'Switch to Reduced Motion'}
                </span>
              </button>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--accent-strong)]"
              >
                <span>Open LinkedIn Profile</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
