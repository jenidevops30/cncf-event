import { useState } from 'react';
import { CheckCircle2, Container, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS, saveQuizSubmission } from '../data/quizStore';

export function QuizFormPage() {
  const [name, setName] = useState('');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submittedScore, setSubmittedScore] = useState<number | null>(null);

  const allAnswered =
    name.trim().length > 0 &&
    QUIZ_QUESTIONS.every((_, idx) => answers[idx] !== undefined);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    const score = QUIZ_QUESTIONS.reduce(
      (sum, q, idx) => (answers[idx] === q.correctIndex ? sum + 1 : sum),
      0
    );
    saveQuizSubmission(name, score, QUIZ_QUESTIONS.length);
    setSubmittedScore(score);
  };

  return (
    <div className="h-screen overflow-y-auto bg-[#060b19] px-4 py-8 text-slate-100 flex items-start justify-center">
      <div className="glass-panel my-auto w-full max-w-2xl rounded-2xl p-6 sm:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2496ED]/20 text-[#2496ED]">
            <Container className="h-5 w-5" />
          </div>
          <div>
            <div className="text-xs font-medium text-sky-300">CNCF Community Session</div>
            <h1 className="font-display text-xl font-semibold text-white">
              Docker Knowledge Check
            </h1>
          </div>
        </div>

        {submittedScore !== null ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
              <h2 className="mt-3 font-display text-xl font-semibold text-white">
                Thanks, {name.trim()}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                Your score:{' '}
                <strong className="text-emerald-300">
                  {submittedScore} / {QUIZ_QUESTIONS.length}
                </strong>
              </p>
            </div>

            <div className="space-y-3">
              {QUIZ_QUESTIONS.map((q, qIdx) => {
                const userIdx = answers[qIdx];
                const isCorrect = userIdx === q.correctIndex;
                return (
                  <div
                    key={q.prompt}
                    className={`rounded-xl border p-4 text-xs sm:text-sm ${
                      isCorrect
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-red-500/30 bg-red-500/5'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 font-medium text-white">
                      <span>
                        {qIdx + 1}. {q.prompt}
                      </span>
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
                      )}
                    </div>
                    <div className="mt-2 text-slate-300">
                      Your answer:{' '}
                      <strong className={isCorrect ? 'text-emerald-300' : 'text-red-300'}>
                        {String.fromCharCode(65 + userIdx)}. {q.options[userIdx]}
                      </strong>
                    </div>
                    {!isCorrect && (
                      <div className="mt-1 text-emerald-300">
                        Correct answer:{' '}
                        <strong>
                          {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                        </strong>
                      </div>
                    )}
                    <p className="mt-1.5 text-xs text-slate-400">{q.explanation}</p>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block text-sm font-medium text-slate-200">
              Your Name
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name..."
                className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#2496ED] focus:outline-none"
              />
            </label>

            {QUIZ_QUESTIONS.map((q, qIdx) => (
              <div key={q.prompt} className="space-y-2">
                <div className="text-sm font-medium text-white">
                  {qIdx + 1}. {q.prompt}
                </div>
                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const isPicked = answers[qIdx] === oIdx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`w-full rounded-xl border px-4 py-2.5 text-left text-xs sm:text-sm transition ${
                          isPicked
                            ? 'border-[#2496ED] bg-[#2496ED]/15 text-white'
                            : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        <strong className="mr-2 font-mono text-sky-400">
                          {String.fromCharCode(65 + oIdx)}.
                        </strong>
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <button
              type="submit"
              disabled={!allAnswered}
              className="w-full rounded-xl bg-[#2496ED] py-3 text-sm font-semibold text-white transition hover:bg-[#2496ED]/90 disabled:opacity-40"
            >
              Submit Quiz Answers
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
