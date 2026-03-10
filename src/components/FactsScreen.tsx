import { motion } from "framer-motion";
import { QuizQuestion } from "@/data/questions";

interface FactsScreenProps {
  question: QuizQuestion;
  onContinue: () => void;
}

function parseBold(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1
      ? <strong key={i} className="font-bold text-foreground">{part}</strong>
      : part
  );
}

export default function FactsScreen({ question, onContinue }: FactsScreenProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-lg"
      >
        {/* Fact card — neutral, not amber */}
        <div className="rounded-2xl bg-card border border-border px-6 py-5 mb-8">
          {/* Lightbulb header */}
          <div className="flex items-center gap-2 mb-5">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2 }}
              className="text-2xl"
            >
              💡
            </motion.span>
            <p className="font-body text-xs font-bold uppercase tracking-widest text-primary">
              Did You Know?
            </p>
          </div>

          <ul className="space-y-4">
            {question.facts.map((fact, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.15 }}
                className="font-body text-base text-muted-foreground leading-relaxed"
              >
                {parseBold(fact)}
              </motion.li>
            ))}
          </ul>
        </div>

        <button
          onClick={onContinue}
          className="w-full rounded-lg bg-gradient-to-r from-cc-green to-cc-lime px-6 py-4 font-body font-bold text-primary-foreground transition-all hover:opacity-90 shadow-glow-green min-h-[52px]"
        >
          Next →
        </button>
      </motion.div>
    </div>
  );
}
