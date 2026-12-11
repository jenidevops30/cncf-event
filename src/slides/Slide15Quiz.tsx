import { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, QrCode, RotateCcw, Users, XCircle } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { SlideShell } from '../components/SlideShell';
import {
  QUIZ_QUESTIONS,
  clearQuizSubmissions,
  loadQuizSubmissions,
  subscribeQuizSubmissions,
  type QuizSubmission,
} from '../data/quizStore';

export function Slide15Quiz() {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [submissions, setSubmissions] = useState<QuizSubmission[]>(() =>
    loadQuizSubmissions()
  );

  useEffect(() => {
    return subscribeQuizSubmissions(setSubmissions);
  }, []);

  const quizUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?quiz=1`
      : '?quiz=1';

  const q = QUIZ_QUESTIONS[qIndex];
  const isAnswered = selected !== null;

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelected(idx);
    if (idx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (qIndex < QUIZ_QUESTIONS.length - 1) {
      setQIndex((i) => i + 1);
      setSelected(null);
    } else {
      setQIndex(0);
      setSelected(null);
      setScore(0);
    }
  };

  return (
    <SlideShell
      section="closing"
      sectionLabel="Closing · Interactive Quiz"
      title="Quick Knowledge Check"
      subtitle={`Question ${qIndex + 1} of ${QUIZ_QUESTIONS.length} · Score: ${score}/${QUIZ_QUESTIONS.length}`}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 glass-panel rounded-2xl p-6">
          <h3 className="font-display text-2xl font-semibold text-white">{q.prompt}</h3>

          <div className="mt-5 space-y-3">
            {q.options.map((opt, idx) => {
              const isCorrect = idx === q.correctIndex;
              const isPicked = idx === selected;

              let style =
                'border-slate-700/80 bg-slate-900/70 hover:border-[#2496ED]/60 text-slate-200';
              if (isAnswered) {
                if (isCorrect) {
                  style = 'border-emerald-500 bg-emerald-500/15 text-emerald-200';
                } else if (isPicked) {
                  style = 'border-red-500 bg-red-500/15 text-red-200';
                } else {
                  style = 'border-slate-800 bg-slate-900/40 text-slate-500';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`flex w-full items-center justify-between rounded-xl border px-5 py-3.5 text-left text-base font-medium transition ${style}`}
                >
                  <span>
                    <strong className="mr-2.5 font-mono text-sky-400">
                      {String.fromCharCode(65 + idx)}.
                    </strong>
                    {opt}
                  </span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
                  )}
                  {isAnswered && isPicked && !isCorrect && (
                    <XCircle className="h-5 w-5 shrink-0 text-red-400" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-xl border border-slate-700/70 bg-slate-950/70 p-4">
              <p className="text-sm text-slate-300">{q.explanation}</p>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2496ED] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2496ED]/90"
              >
                {qIndex < QUIZ_QUESTIONS.length - 1 ? (
                  'Next Question'
                ) : (
                  <>
                    <RotateCcw className="h-4 w-4" />
                    Restart Quiz
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* QR Code + Audience Submissions */}
        <div className="lg:col-span-4 space-y-4">
          <div className="glass-panel flex flex-col items-center rounded-2xl p-5 text-center">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-medium text-sky-300">
              <QrCode className="h-4 w-4 text-[#2496ED]" />
              <span>Scan to Answer with Your Name</span>
            </div>
            <div className="rounded-xl bg-white p-2.5">
              <QRCodeSVG value={quizUrl} size={132} level="M" />
            </div>
            <a
              href={quizUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2496ED] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#2496ED]/90"
            >
              <span>Open Quiz Form</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="glass-panel rounded-2xl p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                <Users className="h-3.5 w-3.5 text-cyan-400" />
                <span>Audience Scores ({submissions.length})</span>
              </div>
              {submissions.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSubmissions(clearQuizSubmissions())}
                  className="text-[11px] text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>
            {submissions.length === 0 ? (
              <p className="text-xs text-slate-500">
                Waiting for audience submissions...
              </p>
            ) : (
              <ul className="max-h-36 space-y-1.5 overflow-y-auto pr-1">
                {submissions.map((sub) => (
                  <li
                    key={sub.id}
                    className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-1.5 text-xs"
                  >
                    <span className="font-medium text-white truncate">{sub.name}</span>
                    <span className="font-mono text-cyan-300 shrink-0 ml-2">
                      {sub.score}/{sub.total}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
