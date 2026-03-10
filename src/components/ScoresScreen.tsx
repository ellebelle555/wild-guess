import { motion } from "framer-motion";
import { Player, avatarStyle } from "@/hooks/useGameState";

interface ScoresScreenProps {
  players: Player[];
  questionIndex: number;
  totalQuestions: number;
  onContinue: () => void;
}

export default function ScoresScreen({
  players,
  questionIndex,
  totalQuestions,
  onContinue,
}: ScoresScreenProps) {
  const sorted = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-md text-center"
      >
        <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground">
          After {questionIndex + 1} of {totalQuestions}
        </p>
        <h2 className="font-display mt-2 text-3xl font-extrabold" style={{ letterSpacing: "-1px" }}>
          Scores
        </h2>

        <div className="mt-10 space-y-3">
          {sorted.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`flex items-center gap-4 rounded-xl px-5 py-4 ${
                i === 0
                  ? "border-2 border-primary bg-primary/10 shadow-winner"
                  : "border border-border bg-card"
              }`}
            >
              <div
                style={avatarStyle(p.colorIndex)}
                className="flex h-10 w-10 items-center justify-center rounded-full"
              >
                <span className="text-xl">{p.emoji}</span>
              </div>
              <span className="font-body flex-1 text-left font-medium text-foreground">
                {p.name}
              </span>
              <span className={`font-display text-2xl font-extrabold ${i === 0 ? "text-primary" : "text-foreground"}`}>
                {p.score}
              </span>
            </motion.div>
          ))}
        </div>

        <button
          onClick={onContinue}
          className="mt-10 rounded-lg bg-gradient-to-r from-cc-green to-cc-lime px-10 py-4 font-body font-bold text-primary-foreground transition-all hover:opacity-90 shadow-glow-green min-h-[52px]"
        >
          Next question
        </button>
      </motion.div>
    </div>
  );
}
