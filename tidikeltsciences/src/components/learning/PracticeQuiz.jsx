import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { labels } from '@/data/labels';

function QuizQuestion({ item, index }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const isCorrect = selectedIndex === item.correctIndex;

  const handleReset = () => {
    setSelectedIndex(null);
    setSubmitted(false);
  };

  return (
    <div className="rounded-[8px] border border-hairline bg-surface p-6">
      <p className="mb-2 font-mono text-xs uppercase tracking-wider text-sage">
        Question {String(index + 1).padStart(2, '0')}
      </p>
      <p className="text-base font-medium leading-relaxed text-ink">
        {item.question}
      </p>

      <div className="mt-4 space-y-2.5" role="radiogroup" aria-label={item.question}>
        {item.options.map((option, optIdx) => {
          const isSelected = selectedIndex === optIdx;
          const isRightOption = optIdx === item.correctIndex;

          let optionStyle =
            'border-hairline bg-canvas/50 hover:border-sage text-ink';

          if (!submitted && isSelected) {
            optionStyle = 'border-forest bg-sage-tint text-forest font-medium';
          } else if (submitted && isRightOption) {
            optionStyle = 'border-forest bg-sage-tint text-forest font-medium';
          } else if (submitted && isSelected && !isRightOption) {
            optionStyle = 'border-error bg-error-tint text-error';
          }

          return (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={submitted}
              onClick={() => setSelectedIndex(optIdx)}
              className={`flex w-full items-center justify-between gap-3 rounded-[6px] border px-4 py-3 text-start text-sm transition-colors duration-150 ${optionStyle}`}
            >
              <span>{option}</span>
              {submitted && isRightOption && (
                <CheckCircle2 size={16} strokeWidth={1.75} className="shrink-0 text-forest" />
              )}
              {submitted && isSelected && !isRightOption && (
                <XCircle size={16} strokeWidth={1.75} className="shrink-0 text-error" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-5 flex items-center gap-3">
        {!submitted ? (
          <Button
            variant="primary"
            disabled={selectedIndex === null}
            onClick={() => setSubmitted(true)}
          >
            {labels.actions.checkAnswer}
          </Button>
        ) : (
          <Button variant="subtle" onClick={handleReset}>
            <RotateCcw size={14} strokeWidth={1.75} />
            Try Again
          </Button>
        )}
      </div>

      {submitted && (
        <div
          className={`mt-5 rounded-[6px] border p-4 text-sm leading-relaxed ${
            isCorrect
              ? 'border-sage/30 bg-sage-tint text-ink'
              : 'border-error/30 bg-error-tint text-ink'
          }`}
        >
          <p className={`font-semibold ${isCorrect ? 'text-forest' : 'text-error'}`}>
            {isCorrect ? 'Correct.' : 'Not quite.'}
          </p>
          <p className="mt-1 text-ink">{item.explanation}</p>
        </div>
      )}
    </div>
  );
}

export function PracticeQuiz({ questions = [] }) {
  if (!questions.length) return null;

  return (
    <section id="practice-quiz" className="mt-12 border-t border-hairline pt-10">
      <p className="mb-1 font-mono text-xs uppercase tracking-widest text-sage">
        Self-Check
      </p>
      <h2 className="mb-6 font-serif text-2xl font-semibold text-ink">
        Practice Exercise
      </h2>
      <div className="space-y-6">
        {questions.map((item, idx) => (
          <QuizQuestion key={item.id} item={item} index={idx} />
        ))}
      </div>
    </section>
  );
}
