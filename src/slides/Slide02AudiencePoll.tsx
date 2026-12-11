import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, ExternalLink, QrCode, RotateCcw, Users } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SlideShell } from '../components/SlideShell';
import {
  POLL_OPTIONS,
  loadVotes,
  recordVote,
  resetVotes,
  subscribeVotes,
  type PollVotes,
} from '../data/pollStore';

export function Slide02AudiencePoll() {
  const [votes, setVotes] = useState<PollVotes>(() => loadVotes());

  useEffect(() => {
    return subscribeVotes(setVotes);
  }, []);

  const pollUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?poll=1`
      : '?poll=1';

  const totalVotes = Object.values(votes).reduce((sum, v) => sum + v, 0);

  const handleVote = (id: string) => {
    setVotes(recordVote(id));
  };

  const handleReset = () => {
    setVotes(resetVotes());
  };

  return (
    <SlideShell
      section="intro"
      sectionLabel="Introduction · Audience Poll"
      title="Where are you on your Docker journey?"
      subtitle="Scan the QR code, open the poll form, or click any card to record a live vote."
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {POLL_OPTIONS.map((opt) => {
            const count = votes[opt.id] ?? 0;
            const pct = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleVote(opt.id)}
                className="glass-panel group relative overflow-hidden rounded-2xl p-5 text-left transition hover:border-[#2496ED]/50 hover:bg-slate-900/80"
              >
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                      {opt.label}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">{opt.description}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-2xl font-bold text-white">{pct}%</div>
                    <div className="text-xs font-mono text-slate-400">{count} votes</div>
                  </div>
                </div>

                <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                  <motion.div
                    className={`h-full rounded-full ${opt.color}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* QR Code & Open Poll Form Panel */}
        <div className="lg:col-span-4 glass-panel flex flex-col items-center rounded-2xl p-6 text-center">
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-sky-300">
            <QrCode className="h-4 w-4 text-[#2496ED]" />
            <span>Audience Poll Form</span>
          </div>

          <div className="rounded-xl bg-white p-3">
            <QRCodeSVG value={pollUrl} size={156} level="M" />
          </div>

          <p className="mt-3 break-all font-mono text-[11px] text-slate-400">
            {pollUrl}
          </p>

          <a
            href={pollUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2496ED] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2496ED]/90"
          >
            <span>Open Poll Form</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/50 px-5 py-3">
        <div className="flex items-center gap-3 text-sm text-slate-300">
          <Users className="h-4 w-4 text-[#2496ED]" />
          <span>
            Total responses: <strong className="text-white">{totalVotes}</strong>
          </span>
          <span className="hidden sm:inline text-slate-500">·</span>
          <span className="hidden sm:inline text-slate-400 flex items-center gap-1.5">
            <BarChart3 className="h-3.5 w-3.5 text-cyan-400" />
            Syncs live with the poll form tab
          </span>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Poll
        </button>
      </div>
    </SlideShell>
  );
}
