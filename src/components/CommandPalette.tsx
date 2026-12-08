import React, { useEffect, useState } from 'react';
import { Search, ArrowUpRight, X, Sparkles, Compass } from 'lucide-react';
import { FLAGSHIP_SYSTEMS, PROFILE } from '../data/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: string) => void;
  onToggleMotion: () => void;
  reducedMotion: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  onNavigate,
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
    { id: 'hero', label: '00 · Overview & Dossier' },
    { id: 'systems', label: '01 · Selected Systems' },
    { id: 'capabilities', label: '02 · Expertise & Shell' },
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
      className="fixed inset-0 z-[110] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D0E12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
          <Search className="h-4 w-4 text-[#E5C07B]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, system, or link..."
            className="w-full bg-transparent text-xs text-[#F5F2EB] placeholder:text-[#6B6B76] focus:outline-none"
          />
          <button
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded p-1 text-[#A1A1AA] hover:text-[#F5F2EB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[420px] space-y-4 overflow-y-auto p-4">
          {sections.length > 0 && (
            <div>
              <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6B6B76]">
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
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs text-[#F5F2EB] transition-colors hover:bg-white/[0.05] hover:text-[#E5C07B]"
                  >
                    <span className="flex items-center gap-2">
                      <Compass className="h-3.5 w-3.5 text-[#E5C07B]" />
                      {s.label}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#6B6B76]">JUMP</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <div>
              <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6B6B76]">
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
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-[#F5F2EB] transition-colors hover:bg-white/[0.05] hover:text-[#E5C07B]"
                  >
                    <span>
                      {p.name} <span className="text-[#A1A1AA]">— {p.tagline}</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#6B6B76]" />
                  </a>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="mb-2 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#6B6B76]">
              Quick Actions
            </div>
            <div className="space-y-1">
              <button
                onClick={() => {
                  onToggleMotion();
                  onClose();
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs text-[#F5F2EB] transition-colors hover:bg-white/[0.05]"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[#7DD3FC]" />
                  {reducedMotion ? 'Enable WebGL Shaders & Motion' : 'Switch to Reduced Motion'}
                </span>
              </button>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                onClick={onClose}
                className="flex items-center justify-between rounded-lg px-3 py-2 text-xs text-[#F5F2EB] transition-colors hover:bg-white/[0.05] hover:text-[#E5C07B]"
              >
                <span>Open LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
