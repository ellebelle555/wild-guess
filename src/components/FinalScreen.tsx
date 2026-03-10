import { motion } from "framer-motion";
import { Player, avatarStyle } from "@/hooks/useGameState";

interface FinalScreenProps {
  players: Player[];
  totalQuestions: number;
  onPlayAgain: () => void;
}

export default function FinalScreen({ players, totalQuestions, onPlayAgain }: FinalScreenProps) {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const winner = sorted[0];

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-6"
      style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(45,255,143,0.10) 0%, transparent 55%)" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground">
          Game over
        </p>

        {/* Winner highlight */}
        <div className="mt-6 rounded-2xl border-2 border-primary bg-primary/10 shadow-winner px-8 py-6 inline-block">
          <div className="text-6xl">{winner.emoji}</div>
          <h2
            className="font-display mt-3 text-4xl font-extrabold text-primary md:text-6xl"
            style={{ letterSpacing: "-1px", textShadow: "0 0 40px rgba(45,255,143,0.30)" }}
          >
            {winner.name} wins
          </h2>
          <p className="mt-2 font-body text-base text-muted-foreground">
            {winner.score} out of {totalQuestions}
          </p>
        </div>

        {/* Full leaderboard */}
        <div className="mt-10 space-y-3 w-full max-w-sm mx-auto">
          {sorted.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-4"
            >
              <span className="font-body text-sm text-muted-foreground w-5">{i + 1}</span>
              <div
                style={avatarStyle(p.colorIndex)}
                className="flex h-8 w-8 items-center justify-center rounded-full"
              >
                <span className="text-lg">{p.emoji}</span>
              </div>
              <span className="font-body flex-1 text-left font-medium">{p.name}</span>
              <span className="font-display text-xl font-extrabold">{p.score}</span>
            </motion.div>
          ))}
        </div>

        <button
          onClick={onPlayAgain}
          className="mt-12 rounded-lg bg-gradient-to-r from-cc-green to-cc-lime px-10 py-4 font-body font-bold text-primary-foreground transition-all hover:opacity-90 shadow-glow-green min-h-[52px]"
        >
          Play again
        </button>
      </motion.div>
    </div>
  );
}
