import { motion } from "framer-motion";
import { QuizQuestion } from "@/data/questions";
import ScaleAnimation from "./ScaleAnimation";

interface RevealScreenProps {
  question: QuizQuestion;
  onContinue: () => void;
}

export default function RevealScreen({ question, onContinue }: RevealScreenProps) {
  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center px-6"
      style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(45,255,143,0.09) 0%, transparent 55%)" }}
    >
      {/* Winner banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <span className="inline-flex items-center rounded-full bg-primary/15 border border-primary/40 px-4 py-1.5 font-body text-xs font-bold uppercase tracking-widest text-primary">
          Higher footprint: {question.correct}
        </span>
        <h2
          className="font-display mt-4 text-3xl font-extrabold text-primary md:text-5xl"
          style={{ letterSpacing: "-1px", textShadow: "0 0 40px rgba(45,255,143,0.30)" }}
        >
          {question.correct === "A" ? question.optionA : question.optionB}
        </h2>
      </motion.div>

      {/* Scale */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-10"
      >
        <ScaleAnimation
          valueA={question.co2A}
          valueB={question.co2B}
          labelA={question.optionA}
          labelB={question.optionB}
          unit={question.unit}
          correct={question.correct}
          emojiA={question.emojiA}
          emojiB={question.emojiB}
        />
      </motion.div>

      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        onClick={onContinue}
        className="mt-12 rounded-lg bg-gradient-to-r from-cc-green to-cc-lime px-8 py-3 font-body font-bold text-primary-foreground transition-all hover:opacity-90 shadow-glow-green"
      >
        See the facts →
      </motion.button>
    </div>
  );
}
