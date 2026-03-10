import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CountdownScreenProps {
  onComplete: () => void;
}

export default function CountdownScreen({ onComplete }: CountdownScreenProps) {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count === 0) {
      onComplete();
      return;
    }
    const timer = setTimeout(() => setCount((c) => c - 1), 900);
    return () => clearTimeout(timer);
  }, [count, onComplete]);

  return (
    <div
      className="flex min-h-screen items-center justify-center"
      style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(45,255,143,0.08) 0%, transparent 60%)" }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={count}
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="font-display text-9xl font-extrabold text-primary"
          style={{ textShadow: "0 0 60px rgba(45,255,143,0.40)" }}
        >
          {count || "Go!"}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
