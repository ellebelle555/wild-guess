import { useState, useCallback } from "react";
import { questions, QuizQuestion } from "@/data/questions";

export interface Player {
  id: string;
  name: string;
  colorIndex: number;
  emoji: string;
  score: number;
  currentAnswer: "A" | "B" | null;
  answered: boolean;
}

export type Difficulty = "easy" | "moderate" | "hard";
export type PlayStyle = "individual" | "teams";

export type GamePhase =
  | "home"
  | "setup"
  | "teacher-config"
  | "lesson-plan"
  | "lobby"
  | "countdown"
  | "question"
  | "reveal"
  | "facts"
  | "scores"
  | "final";

export const PLAYER_COLORS = [
  "terracotta",
  "ocean",
  "ochre",
  "forest",
  "plum",
  "coral",
  "teal",
  "amber",
  "indigo",
  "rose",
] as const;

// Style-guide avatar colours: aurora1 → aurora2 → aurora3 → ember → bloom, repeated
export const PLAYER_ACCENT_COLORS = [
  "#2dff8f", // aurora1
  "#3dd9f5", // aurora2
  "#b8f050", // aurora3
  "#ffb347", // ember
  "#ff7eb3", // bloom
  "#2dff8f",
  "#3dd9f5",
  "#b8f050",
  "#ffb347",
  "#ff7eb3",
] as const;

export function avatarStyle(colorIndex: number): { background: string; border: string } {
  const hex = PLAYER_ACCENT_COLORS[colorIndex] ?? "#2dff8f";
  return {
    background: `${hex}22`,
    border: `2px solid ${hex}99`,
  };
}

export const DEFAULT_EMOJIS = [
  "🦊", "🐸", "🦉", "🐝", "🐙", "🦋", "🐢", "🦁", "🐧", "🌵",
];

export function useGameState() {
  const [phase, setPhase] = useState<GamePhase>("home");
  const [mode, setMode] = useState<"family" | "teacher">("family");
  const [players, setPlayers] = useState<Player[]>([]);
  const [questionCount, setQuestionCount] = useState(10);
  const [country, setCountry] = useState("");
  const [difficulty, setDifficulty] = useState<Difficulty>("moderate");
  const [timePerQuestion, setTimePerQuestion] = useState(20);
  const [playStyle, setPlayStyle] = useState<PlayStyle>("individual");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [gameQuestions, setGameQuestions] = useState<QuizQuestion[]>([]);
  const [gameId] = useState(() => Math.random().toString(36).substring(2, 8).toUpperCase());

  const addPlayer = useCallback((name: string, emoji?: string) => {
    if (players.length >= 10) return;
    setPlayers((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).substring(2, 8),
        name,
        colorIndex: prev.length,
        emoji: emoji || DEFAULT_EMOJIS[prev.length] || "🌍",
        score: 0,
        currentAnswer: null,
        answered: false,
      },
    ]);
  }, [players.length]);

  const removePlayer = useCallback((id: string) => {
    setPlayers((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const updatePlayerEmoji = useCallback((id: string, emoji: string) => {
    setPlayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, emoji } : p))
    );
  }, []);

  const startGame = useCallback(() => {
    const pool = questions.filter((q) => q.difficulty === difficulty);
    const source = pool.length >= questionCount ? pool : questions;
    const shuffled = [...source].sort(() => Math.random() - 0.5);
    setGameQuestions(shuffled.slice(0, Math.min(questionCount, shuffled.length)));
    setCurrentQuestionIndex(0);
    setPhase("countdown");
  }, [questionCount, difficulty]);

  // Teacher flow: generate lesson plan without starting the game
  const generateLessonPlan = useCallback(() => {
    const pool = questions.filter((q) => q.difficulty === difficulty);
    const source = pool.length >= questionCount ? pool : questions;
    const shuffled = [...source].sort(() => Math.random() - 0.5);
    setGameQuestions(shuffled.slice(0, Math.min(questionCount, shuffled.length)));
    setCurrentQuestionIndex(0);
    setPhase("lesson-plan");
  }, [questionCount, difficulty]);

  // Teacher flow: launch game from lesson plan (questions already set)
  const launchFromLessonPlan = useCallback(() => {
    setCurrentQuestionIndex(0);
    setPhase("lobby");
  }, []);

  const submitAnswer = useCallback((playerId: string, answer: "A" | "B") => {
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId ? { ...p, currentAnswer: answer, answered: true } : p
      )
    );
  }, []);

  const revealAnswer = useCallback(() => {
    const current = gameQuestions[currentQuestionIndex];
    if (!current) return;
    setPlayers((prev) =>
      prev.map((p) => ({
        ...p,
        score: p.currentAnswer === current.correct ? p.score + 1 : p.score,
      }))
    );
    setPhase("reveal");
  }, [gameQuestions, currentQuestionIndex]);

  const showFacts = useCallback(() => setPhase("facts"), []);

  const nextQuestion = useCallback(() => {
    const next = currentQuestionIndex + 1;
    if (next >= gameQuestions.length) {
      setPhase("final");
    } else {
      setCurrentQuestionIndex(next);
      setPlayers((prev) =>
        prev.map((p) => ({ ...p, currentAnswer: null, answered: false }))
      );
      setPhase("scores");
    }
  }, [currentQuestionIndex, gameQuestions.length]);

  const proceedFromScores = useCallback(() => {
    setPhase("question");
  }, []);

  const resetGame = useCallback(() => {
    setPlayers((prev) => prev.map((p) => ({ ...p, score: 0, currentAnswer: null, answered: false })));
    setCurrentQuestionIndex(0);
    setGameQuestions([]);
    setPhase("home");
  }, []);

  const currentQuestion = gameQuestions[currentQuestionIndex] || null;
  const allAnswered = players.length > 0 && players.every((p) => p.answered);

  return {
    phase, setPhase, mode, setMode,
    players, addPlayer, removePlayer, updatePlayerEmoji,
    questionCount, setQuestionCount,
    country, setCountry,
    difficulty, setDifficulty,
    timePerQuestion, setTimePerQuestion,
    playStyle, setPlayStyle,
    currentQuestionIndex, currentQuestion, gameQuestions,
    gameId, startGame, generateLessonPlan, launchFromLessonPlan,
    submitAnswer, revealAnswer, showFacts,
    nextQuestion, proceedFromScores, resetGame, allAnswered,
  };
}
