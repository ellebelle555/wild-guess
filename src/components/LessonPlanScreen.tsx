import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Save, Check } from "lucide-react";
import { QuizQuestion } from "@/data/questions";

function parseBold(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i} className="text-foreground font-bold">{part}</strong> : part
  );
}

interface LessonPlanScreenProps {
  questions: QuizQuestion[];
  questionCount: number;
  difficulty: string;
  timePerQuestion: number;
  playStyle: "individual" | "teams";
  onLaunch: () => void;
  onBack: () => void;
}

const DIFFICULTY_BADGE: Record<string, string> = {
  easy: "bg-cc-green/20 text-cc-green border border-cc-green/30",
  moderate: "bg-cc-blue/20 text-cc-blue border border-cc-blue/30",
  hard: "bg-cc-ember/20 text-cc-ember border border-cc-ember/30",
};

export default function LessonPlanScreen({
  questions,
  questionCount,
  difficulty,
  timePerQuestion,
  playStyle,
  onLaunch,
  onBack,
}: LessonPlanScreenProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    const plan = {
      savedAt: new Date().toISOString(),
      difficulty,
      timePerQuestion,
      playStyle,
      questions: questions.map((q) => ({
        id: q.id,
        question: q.question,
        optionA: q.optionA,
        optionB: q.optionB,
        correct: q.correct,
        co2A: q.co2A,
        co2B: q.co2B,
        unit: q.unit,
        difficulty: q.difficulty,
      })),
    };
    localStorage.setItem("wildguess_lesson_plan", JSON.stringify(plan));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="flex min-h-screen flex-col items-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-2xl space-y-6"
      >
        {/* Header */}
        <div>
          <button
            onClick={onBack}
            className="mb-6 flex items-center gap-1.5 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <p className="font-body text-xs font-bold uppercase tracking-widest text-primary mb-1">
            Lesson plan
          </p>
          <h2 className="font-display text-3xl font-extrabold" style={{ letterSpacing: "-1px" }}>
            {questions.length} questions ready
          </h2>
          <p className="mt-1 font-body text-sm text-muted-foreground">
            {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} difficulty ·{" "}
            {timePerQuestion}s per question ·{" "}
            {playStyle === "individual" ? "Individual play" : "Team play"}
          </p>
        </div>

        {/* Question list */}
        <div className="space-y-3">
          {questions.map((q, i) => (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className="rounded-xl border border-border bg-card p-4"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 font-display text-sm font-extrabold text-muted-foreground w-5">
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span
                      className={`rounded-full px-2 py-0.5 font-body text-[10px] font-bold uppercase tracking-wider ${
                        DIFFICULTY_BADGE[q.difficulty]
                      }`}
                    >
                      {q.difficulty}
                    </span>
                  </div>
                  <p className="font-body text-sm font-semibold text-foreground leading-snug">
                    {q.question}
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {(["A", "B"] as const).map((opt) => {
                      const isCorrect = q.correct === opt;
                      const label = opt === "A" ? q.optionA : q.optionB;
                      const co2 = opt === "A" ? q.co2A : q.co2B;
                      return (
                        <div
                          key={opt}
                          className={`rounded-lg px-3 py-2 text-left ${
                            isCorrect
                              ? "bg-primary/10 border border-primary/40"
                              : "bg-secondary border border-border"
                          }`}
                        >
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`font-display text-xs font-extrabold ${
                                isCorrect ? "text-primary" : "text-muted-foreground"
                              }`}
                            >
                              {opt}
                            </span>
                            {isCorrect && (
                              <Check size={11} className="text-primary" strokeWidth={3} />
                            )}
                          </div>
                          <p
                            className={`font-body text-xs mt-0.5 leading-snug ${
                              isCorrect ? "text-foreground font-medium" : "text-muted-foreground"
                            }`}
                          >
                            {label}
                          </p>
                          <p className="font-body text-[10px] text-muted-foreground mt-1">
                            {co2.toLocaleString()} {q.unit}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Facts */}
                  {q.facts.length > 0 && (
                    <div className="mt-3 space-y-1.5">
                      <p className="font-body text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                        💡 Did you know?
                      </p>
                      {q.facts.map((fact, fi) => (
                        <p key={fi} className="font-body text-xs text-muted-foreground leading-relaxed">
                          {parseBold(fact)}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2 pb-8">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 rounded-lg border px-5 py-3 font-body text-sm font-bold transition-all ${
              saved
                ? "border-primary/60 bg-primary/10 text-primary"
                : "border-border bg-card text-foreground hover:border-primary/40"
            }`}
          >
            {saved ? <Check size={16} /> : <Save size={16} />}
            {saved ? "Saved!" : "Save plan"}
          </button>

          <button
            onClick={onLaunch}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cc-green to-cc-lime px-6 py-3 font-body font-bold text-primary-foreground transition-all hover:opacity-90 shadow-glow-green"
          >
            Launch game <ArrowRight size={18} />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
