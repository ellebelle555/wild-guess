import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

export default function PlayerController() {
  const { gameId } = useParams<{ gameId: string }>();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm text-center"
      >
        <h1 className="font-display text-3xl font-bold">
          Wild <span className="text-primary">Guess</span>
        </h1>
        <p className="mt-2 font-body text-muted-foreground">
          Game: <span className="font-semibold text-foreground">{gameId}</span>
        </p>

        <div className="mt-8 rounded-xl border border-border bg-card p-6 shadow-md">
          <p className="font-body text-sm text-muted-foreground mb-4">
            Phone controller coming soon! For now, answers are submitted on the main screen.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <button
              disabled
              className="rounded-xl bg-primary/10 border border-primary/30 p-8 font-display text-2xl font-bold text-primary opacity-50"
            >
              A
            </button>
            <button
              disabled
              className="rounded-xl bg-primary/10 border border-primary/30 p-8 font-display text-2xl font-bold text-primary opacity-50"
            >
              B
            </button>
          </div>
        </div>

        <p className="mt-6 font-body text-xs text-muted-foreground">
          Real-time sync requires a backend — coming with multiplayer update
        </p>
      </motion.div>
    </div>
  );
}
