import { useMemo, useState } from 'react';

type Weight = { biz: number; tech: number };
interface Option {
  label: string;
  weight: Weight;
}
interface Question {
  id: string;
  prompt: string;
  options: Option[];
}

const QUESTIONS: Question[] = [
  {
    id: 'own',
    prompt: 'On a project, what would you rather own?',
    options: [
      { label: "The recommendation: what the client should do, and why.", weight: { biz: 2, tech: 0 } },
      { label: 'The build: the model, dashboard, or system that makes it real.', weight: { biz: 0, tech: 2 } },
    ],
  },
  {
    id: 'tools',
    prompt: 'Which toolkit would you happily spend a week in?',
    options: [
      { label: 'Excel, PowerPoint, and a sharp framework.', weight: { biz: 2, tech: 0 } },
      { label: 'SQL, Python, the cloud console, and an LLM API.', weight: { biz: 0, tech: 2 } },
    ],
  },
  {
    id: 'problem',
    prompt: 'Pick the problem you would rather be handed.',
    options: [
      { label: 'An open, ambiguous question with no obvious answer.', weight: { biz: 2, tech: 0 } },
      { label: 'A concrete technical problem with something to build at the end.', weight: { biz: 0, tech: 2 } },
    ],
  },
  {
    id: 'thinking',
    prompt: 'Where do you do your best work?',
    options: [
      { label: 'Structuring messy information and bringing people along.', weight: { biz: 2, tech: 0 } },
      { label: 'Going deep on technical detail until it actually works.', weight: { biz: 0, tech: 2 } },
    ],
  },
  {
    id: 'coding',
    prompt: 'How much do you want to keep coding day to day?',
    options: [
      { label: 'Rarely. I would rather lead and communicate.', weight: { biz: 2, tech: 0 } },
      { label: 'A lot. Hands-on is where I am happiest.', weight: { biz: 0, tech: 2 } },
      { label: 'A genuine balance of both.', weight: { biz: 1, tech: 1 } },
    ],
  },
  {
    id: 'win',
    prompt: 'Which win would feel better?',
    options: [
      { label: "A recommendation that changes the client's strategy.", weight: { biz: 2, tech: 0 } },
      { label: "Shipping something the client's team uses every day.", weight: { biz: 0, tech: 2 } },
    ],
  },
];

export default function PathQuiz() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResult, setShowResult] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const progress = Math.round((answeredCount / QUESTIONS.length) * 100);

  const score = useMemo<Weight>(() => {
    return QUESTIONS.reduce<Weight>(
      (acc, q) => {
        const idx = answers[q.id];
        if (idx === undefined) return acc;
        const w = q.options[idx].weight;
        return { biz: acc.biz + w.biz, tech: acc.tech + w.tech };
      },
      { biz: 0, tech: 0 },
    );
  }, [answers]);

  const select = (qid: string, idx: number) => {
    setAnswers((prev) => ({ ...prev, [qid]: idx }));
  };

  const reset = () => {
    setAnswers({});
    setShowResult(false);
  };

  const total = score.biz + score.tech || 1;
  const bizPct = Math.round((score.biz / total) * 100);
  const techPct = 100 - bizPct;
  const lean: 'biz' | 'tech' | 'balanced' =
    Math.abs(bizPct - techPct) <= 16 ? 'balanced' : bizPct > techPct ? 'biz' : 'tech';

  if (showResult) {
    return (
      <div className="quiz quiz--result">
        <p className="quiz__eyebrow">Your result</p>
        {lean === 'balanced' ? (
          <h3 className="quiz__headline">You lean both ways, and that is a real edge.</h3>
        ) : lean === 'biz' ? (
          <h3 className="quiz__headline">
            You lean <span className="biz">Business Consulting</span>.
          </h3>
        ) : (
          <h3 className="quiz__headline">
            You lean <span className="tech">Technical Consulting</span>.
          </h3>
        )}

        <div className="quiz__meter" role="img" aria-label={`Business ${bizPct} percent, Technical ${techPct} percent`}>
          <div className="quiz__meter-biz" style={{ width: `${bizPct}%` }}>
            <span>Business {bizPct}%</span>
          </div>
          <div className="quiz__meter-tech" style={{ width: `${techPct}%` }}>
            <span>Technical {techPct}%</span>
          </div>
        </div>

        <p className="quiz__note">
          {lean === 'balanced'
            ? 'Read both roadmaps. Many CS grads start technical and grow into business-facing roles, and the person who can do both is rare and well paid.'
            : lean === 'biz'
              ? 'Start with the business roadmap, but keep your technical edge. It is what sets you apart from non-CS peers.'
              : 'Start with the technical roadmap, then skim the business one too. Client communication is what turns a good engineer into a great consultant.'}
        </p>

        <div className="quiz__actions">
          <a className="btn btn--biz" href="/business">
            Business roadmap →
          </a>
          <a className="btn btn--tech" href="/technical">
            Technical roadmap →
          </a>
          <button className="btn btn--ghost" onClick={reset} type="button">
            Retake
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz">
      <div className="quiz__top">
        <p className="quiz__eyebrow">Path-chooser · 60 seconds</p>
        <span className="quiz__count">
          {answeredCount}/{QUESTIONS.length}
        </span>
      </div>
      <div className="quiz__progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>

      <div className="quiz__questions">
        {QUESTIONS.map((q, i) => (
          <fieldset className="quiz__q" key={q.id}>
            <legend>
              <span className="quiz__qnum">{i + 1}</span>
              {q.prompt}
            </legend>
            <div className="quiz__opts">
              {q.options.map((opt, idx) => {
                const active = answers[q.id] === idx;
                return (
                  <button
                    type="button"
                    key={idx}
                    className={`quiz__opt${active ? ' is-active' : ''}`}
                    aria-pressed={active}
                    onClick={() => select(q.id, idx)}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <button
        type="button"
        className="btn btn--primary quiz__submit"
        disabled={answeredCount < QUESTIONS.length}
        onClick={() => setShowResult(true)}
      >
        {answeredCount < QUESTIONS.length
          ? `Answer ${QUESTIONS.length - answeredCount} more`
          : 'See my path →'}
      </button>

      <style>{`
        .quiz {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 30px;
        }
        .quiz__top { display: flex; justify-content: space-between; align-items: center; }
        .quiz__eyebrow {
          font-size: 0.78rem; font-weight: 700; letter-spacing: 0.12em;
          text-transform: uppercase; color: var(--text-faint); margin: 0;
        }
        .quiz__count { font-size: 0.85rem; color: var(--text-faint); font-variant-numeric: tabular-nums; }
        .quiz__progress {
          height: 6px; border-radius: 999px; background: var(--surface-2);
          overflow: hidden; margin: 12px 0 22px;
        }
        .quiz__progress > span {
          display: block; height: 100%;
          background: linear-gradient(90deg, var(--biz), var(--tech));
          transition: width 0.25s ease;
        }
        .quiz__questions { display: grid; gap: 22px; }
        .quiz__q { border: 0; padding: 0; margin: 0; }
        .quiz__q legend {
          display: flex; gap: 0.6em; align-items: baseline;
          font-weight: 600; color: var(--text); padding: 0; margin-bottom: 12px;
          font-size: 1.02rem;
        }
        .quiz__qnum {
          flex: 0 0 auto; width: 24px; height: 24px; border-radius: 50%;
          display: inline-grid; place-items: center; font-size: 0.74rem;
          font-family: var(--mono);
          background: var(--surface-2); color: var(--text-dim); border: 1px solid var(--border);
        }
        .quiz__opts { display: grid; gap: 10px; }
        .quiz__opt {
          text-align: left; cursor: pointer;
          padding: 0.85em 1em; border-radius: var(--radius-sm);
          border: 1px solid var(--border); background: var(--surface-2);
          color: var(--text-dim); font-size: 0.95rem; font-family: inherit;
          transition: border-color 0.12s ease, color 0.12s ease, background 0.12s ease;
        }
        .quiz__opt:hover { color: var(--text); border-color: var(--text-faint); }
        .quiz__opt.is-active {
          color: var(--text); border-color: var(--text); background: var(--surface);
          box-shadow: inset 0 0 0 1px var(--text);
        }
        .quiz__submit { margin-top: 24px; width: 100%; justify-content: center; }
        .quiz__submit:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }

        .quiz--result { text-align: left; }
        .quiz__headline { color: var(--text); margin: 0.4rem 0 1.2rem; }
        .quiz__headline .biz { color: var(--biz); }
        .quiz__headline .tech { color: var(--tech); }
        .quiz__meter {
          display: flex; height: 46px; border-radius: var(--radius-sm);
          overflow: hidden; border: 1px solid var(--border); margin-bottom: 1.2rem;
        }
        .quiz__meter-biz, .quiz__meter-tech {
          display: grid; place-items: center; font-size: 0.82rem; font-weight: 700;
          white-space: nowrap; transition: width 0.4s ease; min-width: 0; overflow: hidden;
        }
        .quiz__meter-biz { background: var(--biz); color: var(--biz-ink); }
        .quiz__meter-tech { background: var(--tech); color: var(--tech-ink); }
        .quiz__note { color: var(--text-dim); }
        .quiz__actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 1.4rem; }
      `}</style>
    </div>
  );
}
