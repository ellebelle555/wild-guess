import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { QuizQuestion } from "@/data/questions";
import { Player, avatarStyle } from "@/hooks/useGameState";

interface QuestionScreenProps {
  question: QuizQuestion;
  questionIndex: number;
  totalQuestions: number;
  players: Player[];
  timePerQuestion: number;
  onSubmitAnswer: (playerId: string, answer: "A" | "B") => void;
  onTimerEnd: () => void;
  allAnswered: boolean;
}

export default function QuestionScreen({
  question,
  questionIndex,
  totalQuestions,
  players,
  timePerQuestion,
  onSubmitAnswer,
  onTimerEnd,
  allAnswered,
}: QuestionScreenProps) {
  const timerStart = timePerQuestion;
  const [timer, setTimer] = useState(timerStart);
  const [selectedPlayer, setSelectedPlayer] = useState<string | null>(null);

  useEffect(() => {
    if (allAnswered) {
      const t = setTimeout(onTimerEnd, 500);
      return () => clearTimeout(t);
    }
  }, [allAnswered, onTimerEnd]);

  useEffect(() => {
    if (timer <= 0) {
      onTimerEnd();
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, onTimerEnd]);

  const handlePlayerClick = useCallback((playerId: string) => {
    const p = players.find((pl) => pl.id === playerId);
    if (p && !p.answered) {
      setSelectedPlayer(playerId);
    }
  }, [players]);

  const handleAnswer = useCallback((answer: "A" | "B") => {
    if (selectedPlayer) {
      onSubmitAnswer(selectedPlayer, answer);
      setSelectedPlayer(null);
    }
  }, [selectedPlayer, onSubmitAnswer]);

  const timerPct = (timer / 15) * 100;
  const timerColor = timer > timerStart * 0.5 ? "from-cc-green to-cc-lime" : timer > timerStart * 0.25 ? "from-cc-lime to-cc-ember" : "from-cc-ember to-red-500";

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4">
        <span className="font-body text-sm text-muted-foreground tracking-wide">
          {questionIndex + 1} / {totalQuestions}
        </span>
        <div className="flex items-center gap-2 flex-wrap justify-center">
          {players.map((p) => (
            <button
              key={p.id}
              onClick={() => handlePlayerClick(p.id)}
              disabled={p.answered}
              style={avatarStyle(p.colorIndex)}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${
                p.answered ? "opacity-25" : "opacity-100 hover:ring-2 hover:ring-primary/50"
              } ${
                selectedPlayer === p.id ? "ring-2 ring-primary shadow-glow-green scale-110" : ""
              }`}
            >
              <span className="text-lg">{p.emoji}</span>
            </button>
          ))}
        </div>
        <span
          className="font-display text-2xl font-extrabold tabular-nums text-cc-blue"
          style={{ textShadow: "0 0 14px rgba(61,217,245,0.40)" }}
        >
          {timer}
        </span>
      </div>

      {/* Timer bar */}
      <div className="h-1 w-full bg-secondary">
        <motion.div
          className={`h-full bg-gradient-to-r ${timerColor}`}
          initial={{ width: "100%" }}
          animate={{ width: "0%" }}
          transition={{ duration: timerStart, ease: "linear" }}
        />
      </div>

      {/* Question */}
      <div className="flex flex-1 flex-col items-center justify-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-center text-2xl font-extrabold leading-snug max-w-xl mx-auto md:text-3xl"
          style={{ letterSpacing: "-0.5px" }}
        >
          {question.question}
        </motion.h2>

        <div className="mt-12 grid w-full max-w-3xl gap-4 md:grid-cols-2">
          {(["A", "B"] as const).map((option) => (
            <motion.button
              key={option}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: option === "A" ? 0.2 : 0.3 }}
              onClick={() => handleAnswer(option)}
              disabled={!selectedPlayer}
              className={`rounded-2xl border border-border bg-card p-8 text-left transition-all ${
                selectedPlayer
                  ? "hover:border-primary/50 hover:shadow-glow-green cursor-pointer"
                  : "opacity-60"
              }`}
            >
              <span className="font-display text-2xl font-extrabold text-muted-foreground">
                {option}
              </span>
              <p className="mt-3 font-body text-xl font-semibold text-foreground md:text-2xl leading-snug">
                {option === "A" ? question.optionA : question.optionB}
              </p>
            </motion.button>
          ))}
        </div>

        {selectedPlayer && (
          <p className="mt-6 font-body text-sm text-primary animate-pulse">
            Tap an answer for {players.find((p) => p.id === selectedPlayer)?.name}
          </p>
        )}
        {!selectedPlayer && (
          <p className="mt-6 font-body text-sm text-muted-foreground">
            Tap a player avatar above, then choose an answer
          </p>
        )}
      </div>
    </div>
  );
}
