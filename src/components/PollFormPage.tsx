import { useState } from 'react';
import { CheckCircle2, Container } from 'lucide-react';
import { POLL_OPTIONS, recordVote } from '../data/pollStore';

export function PollFormPage() {
  const [name, setName] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId) return;
    recordVote(selectedId, name);
    setSubmitted(true);
  };

  return (
    <div className="h-screen overflow-y-auto bg-[#060b19] px-4 py-10 text-slate-100 flex items-start justify-center">
      <div className="glass-panel my-auto w-full max-w-lg rounded-2xl p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2496ED]/20 text-[#2496ED]">
            <Container className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-sky-300">
              CNCF Community Session
            </div>
            <h1 className="font-display text-xl font-bold text-white">
              Where are you on your Docker journey?
            </h1>
          </div>
        </div>

        {submitted ? (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
            <h2 className="mt-3 font-display text-lg font-bold text-white">
              Response Recorded!
            </h2>
            <p className="mt-1 text-sm text-slate-300">
              Your answer has been sent to the live presentation slide.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <label className="block text-xs font-medium text-slate-300">
              Your Name (optional)
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                className="mt-1 w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-[#2496ED] focus:outline-none"
              />
            </label>
            {POLL_OPTIONS.map((opt) => {
              const isSelected = selectedId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedId(opt.id)}
                  className={`w-full rounded-xl border p-4 text-left transition ${
                    isSelected
                      ? 'border-[#2496ED] bg-[#2496ED]/15 ring-1 ring-[#2496ED]/50'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-600'
                  }`}
                >
                  <div className="font-display text-base font-bold text-white">
                    {opt.label}
                  </div>
                  <div className="mt-1 text-xs text-slate-400">
                    {opt.description}
                  </div>
                </button>
              );
            })}

            <button
              type="submit"
              disabled={!selectedId}
              className="mt-4 w-full rounded-xl bg-[#2496ED] py-3 text-sm font-semibold text-white transition hover:bg-[#2496ED]/90 disabled:opacity-40"
            >
              Submit Response
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
