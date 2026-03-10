import { motion } from "framer-motion";

interface ScaleAnimationProps {
  valueA: number;
  valueB: number;
  labelA: string;
  labelB: string;
  unit: string;
  correct: "A" | "B";
  emojiA?: string;
  emojiB?: string;
}

export default function ScaleAnimation({
  valueA,
  valueB,
  labelA,
  labelB,
  unit,
  correct,
  emojiA,
  emojiB,
}: ScaleAnimationProps) {
  const rotationDeg = valueA > valueB ? -8 : valueA < valueB ? 8 : 0;

  // Heavier side gets larger emoji
  const sizeA = valueA >= valueB ? "text-5xl" : "text-2xl";
  const sizeB = valueB >= valueA ? "text-5xl" : "text-2xl";

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative flex items-center justify-center" style={{ width: 420, height: 220 }}>
        {/* Fulcrum */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
          <div className="h-16 w-1 bg-muted-foreground/40" />
          <div className="mx-auto -mt-px h-2 w-8 rounded-t bg-muted-foreground/40" />
        </div>

        {/* Beam */}
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: rotationDeg }}
          transition={{ duration: 1.2, ease: [0.34, 1.56, 0.64, 1], delay: 0.3 }}
          className="absolute bottom-14 flex w-full items-end justify-between"
          style={{ transformOrigin: "center bottom" }}
        >
          {/* Beam line */}
          <div className="absolute bottom-0 left-10 right-10 h-0.5 bg-muted-foreground/40" />

          {/* Left pan (A) */}
          <div className="flex flex-col items-center relative">
            {emojiA && (
              <motion.span
                initial={{ y: -60, opacity: 0, scale: 0.5 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, type: "spring", stiffness: 280, damping: 14 }}
                className={`${sizeA} mb-2 block`}
                style={correct === "A" ? { filter: "drop-shadow(0 4px 16px rgba(45,255,143,0.35))" } : { opacity: 0.6 }}
              >
                {emojiA}
              </motion.span>
            )}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className={`rounded-lg px-4 py-2 text-center ${
                correct === "A" ? "bg-primary/15 border border-primary/30" : "bg-secondary"
              }`}
            >
              <p className="font-body text-2xl font-bold tabular-nums md:text-3xl">
                <span className={correct === "A" ? "text-primary" : "text-muted-foreground"}>
                  {valueA.toLocaleString()}
                </span>
              </p>
              <p className="font-body text-xs text-muted-foreground">{unit}</p>
            </motion.div>
            <p className={`mt-2 font-body text-sm font-medium ${
              correct === "A" ? "text-primary" : "text-muted-foreground"
            }`}>
              {labelA}
            </p>
          </div>

          {/* Right pan (B) */}
          <div className="flex flex-col items-center relative">
            {emojiB && (
              <motion.span
                initial={{ y: -60, opacity: 0, scale: 0.5 }}
                animate={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ delay: 1.4, type: "spring", stiffness: 280, damping: 14 }}
                className={`${sizeB} mb-2 block`}
                style={correct === "B" ? { filter: "drop-shadow(0 4px 16px rgba(45,255,143,0.35))" } : { opacity: 0.6 }}
              >
                {emojiB}
              </motion.span>
            )}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className={`rounded-lg px-4 py-2 text-center ${
                correct === "B" ? "bg-primary/15 border border-primary/30" : "bg-secondary"
              }`}
            >
              <p className="font-body text-2xl font-bold tabular-nums md:text-3xl">
                <span className={correct === "B" ? "text-primary" : "text-muted-foreground"}>
                  {valueB.toLocaleString()}
                </span>
              </p>
              <p className="font-body text-xs text-muted-foreground">{unit}</p>
            </motion.div>
            <p className={`mt-2 font-body text-sm font-medium ${
              correct === "B" ? "text-primary" : "text-muted-foreground"
            }`}>
              {labelB}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
