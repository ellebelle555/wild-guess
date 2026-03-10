import { motion } from "framer-motion";

interface HomeScreenProps {
  onSelectMode: (mode: "family" | "teacher") => void;
}

export default function HomeScreen({ onSelectMode }: HomeScreenProps) {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-6"
      style={{ background: "radial-gradient(ellipse at 50% -10%, rgba(45,255,143,0.10) 0%, transparent 55%)" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <div className="mb-6 text-8xl animate-float md:text-9xl">🌍</div>
        <h1 className="font-display font-extrabold text-center" style={{ letterSpacing: "-1px" }}>
          <span className="block text-2xl font-bold text-foreground md:text-3xl" style={{ letterSpacing: "0px" }}>
            Take a
          </span>
          <span className="block text-5xl md:text-7xl" style={{ letterSpacing: "-2px" }}>
            Wild Guess
          </span>
        </h1>
        <p className="font-body mt-4 text-base text-muted-foreground md:text-lg max-w-md mx-auto leading-relaxed">
          A quiz game about carbon footprints, wildlife, and the surprising impact of everyday choices.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-14 flex flex-col gap-4 sm:flex-row"
      >
        <button
          onClick={() => onSelectMode("family")}
          className="group relative overflow-hidden rounded-xl border border-border bg-card px-10 py-6 font-body text-lg font-semibold text-foreground transition-all hover:border-primary/50 hover:shadow-glow-green"
        >
          <span className="relative z-10 block">Family</span>
          <span className="mt-1 block text-sm font-normal text-muted-foreground">
            Up to 10 players
          </span>
        </button>
        <button
          onClick={() => onSelectMode("teacher")}
          className="group relative overflow-hidden rounded-xl border border-border bg-card px-10 py-6 font-body text-lg font-semibold text-foreground transition-all hover:border-primary/50 hover:shadow-glow-green"
        >
          <span className="relative z-10 block">Teacher</span>
          <span className="mt-1 block text-sm font-normal text-muted-foreground">
            Create a lesson
          </span>
        </button>
      </motion.div>
    </div>
  );
}
