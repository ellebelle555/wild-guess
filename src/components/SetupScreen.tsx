import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, ArrowRight } from "lucide-react";
import { Player, DEFAULT_EMOJIS, Difficulty, avatarStyle } from "@/hooks/useGameState";

const TIME_OPTIONS = [10, 20, 30, 45, 60];
import EmojiPicker from "./EmojiPicker";

interface SetupScreenProps {
  players: Player[];
  questionCount: number;
  country: string;
  difficulty: Difficulty;
  timePerQuestion: number;
  onAddPlayer: (name: string, emoji?: string) => void;
  onRemovePlayer: (id: string) => void;
  onUpdateEmoji: (id: string, emoji: string) => void;
  onSetQuestionCount: (count: number) => void;
  onSetCountry: (country: string) => void;
  onSetDifficulty: (difficulty: Difficulty) => void;
  onSetTimePerQuestion: (seconds: number) => void;
  onContinue: () => void;
}

const COUNTRIES = [
  { code: "AU", flag: "🇦🇺", name: "Australia" },
  { code: "AT", flag: "🇦🇹", name: "Austria" },
  { code: "BE", flag: "🇧🇪", name: "Belgium" },
  { code: "BR", flag: "🇧🇷", name: "Brazil" },
  { code: "CA", flag: "🇨🇦", name: "Canada" },
  { code: "CN", flag: "🇨🇳", name: "China" },
  { code: "DK", flag: "🇩🇰", name: "Denmark" },
  { code: "FI", flag: "🇫🇮", name: "Finland" },
  { code: "FR", flag: "🇫🇷", name: "France" },
  { code: "DE", flag: "🇩🇪", name: "Germany" },
  { code: "GR", flag: "🇬🇷", name: "Greece" },
  { code: "IN", flag: "🇮🇳", name: "India" },
  { code: "IE", flag: "🇮🇪", name: "Ireland" },
  { code: "IT", flag: "🇮🇹", name: "Italy" },
  { code: "JP", flag: "🇯🇵", name: "Japan" },
  { code: "MX", flag: "🇲🇽", name: "Mexico" },
  { code: "NL", flag: "🇳🇱", name: "Netherlands" },
  { code: "NZ", flag: "🇳🇿", name: "New Zealand" },
  { code: "NO", flag: "🇳🇴", name: "Norway" },
  { code: "PL", flag: "🇵🇱", name: "Poland" },
  { code: "PT", flag: "🇵🇹", name: "Portugal" },
  { code: "ZA", flag: "🇿🇦", name: "South Africa" },
  { code: "ES", flag: "🇪🇸", name: "Spain" },
  { code: "SE", flag: "🇸🇪", name: "Sweden" },
  { code: "CH", flag: "🇨🇭", name: "Switzerland" },
  { code: "GB", flag: "🇬🇧", name: "United Kingdom" },
  { code: "US", flag: "🇺🇸", name: "United States" },
];

const DIFFICULTIES: { value: Difficulty; label: string; desc: string }[] = [
  { value: "easy",     label: "Easy",     desc: "Obvious comparisons — same category, big gap" },
  { value: "moderate", label: "Moderate", desc: "Cross-category — food vs transport, less obvious" },
  { value: "hard",     label: "Hard",     desc: "Nuanced — cross-industry, counterintuitive results" },
];

export default function SetupScreen({
  players,
  questionCount,
  country,
  difficulty,
  timePerQuestion,
  onAddPlayer,
  onRemovePlayer,
  onUpdateEmoji,
  onSetQuestionCount,
  onSetCountry,
  onSetDifficulty,
  onSetTimePerQuestion,
  onContinue,
}: SetupScreenProps) {
  const [name, setName] = useState("");
  const [selectedEmoji, setSelectedEmoji] = useState(DEFAULT_EMOJIS[0]);

  const handleAdd = () => {
    if (name.trim() && players.length < 10) {
      onAddPlayer(name.trim(), selectedEmoji);
      setName("");
      setSelectedEmoji(DEFAULT_EMOJIS[players.length + 1] || "🌍");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-md space-y-8"
      >

        {/* ── Players ── */}
        <div>
          <h2 className="font-display text-3xl font-extrabold md:text-4xl" style={{ letterSpacing: "-1px" }}>
            Who's playing?
          </h2>
          <p className="mt-1 font-body text-sm text-muted-foreground">Up to 10 players</p>

          <div className="mt-4 space-y-2 max-h-[280px] overflow-y-auto">
            <AnimatePresence>
              {players.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3"
                >
                  <EmojiPicker
                    selected={p.emoji}
                    onSelect={(emoji) => onUpdateEmoji(p.id, emoji)}
                    colorIndex={p.colorIndex}
                  />
                  <span className="font-body font-medium flex-1">{p.name}</span>
                  <button
                    onClick={() => onRemovePlayer(p.id)}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <X size={16} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {players.length < 10 && (
            <div className="mt-3 flex gap-2">
              <EmojiPicker
                selected={selectedEmoji}
                onSelect={setSelectedEmoji}
                colorIndex={players.length}
              />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAdd()}
                placeholder="Enter name"
                className="flex-1 rounded-md border border-border bg-secondary px-4 py-3 font-body text-foreground placeholder:text-muted-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/20 focus:outline-none min-h-[48px]"
                maxLength={15}
              />
              <button
                onClick={handleAdd}
                disabled={!name.trim()}
                className="rounded-md border border-border bg-card p-3 text-foreground transition-colors hover:border-primary/40 hover:text-primary disabled:opacity-30 min-h-[48px] min-w-[48px]"
              >
                <Plus size={20} />
              </button>
            </div>
          )}
        </div>

        {/* ── Where are you based? ── */}
        <div>
          <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Where are you based?
          </p>
          <div className="relative">
            <select
              value={country}
              onChange={(e) => onSetCountry(e.target.value)}
              className="w-full appearance-none rounded-md border border-border bg-secondary px-4 py-3 font-body text-foreground focus:border-primary/60 focus:ring-2 focus:ring-primary/20 focus:outline-none min-h-[48px] cursor-pointer pr-10"
            >
              <option value="">Select your country…</option>
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.name}
                </option>
              ))}
            </select>
            {/* Chevron */}
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
              ▾
            </span>
          </div>
        </div>

        {/* ── Difficulty ── */}
        <div>
          <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Difficulty
          </p>
          <div className="flex flex-col gap-2">
            {DIFFICULTIES.map((d) => (
              <button
                key={d.value}
                onClick={() => onSetDifficulty(d.value)}
                className={`rounded-xl border px-4 py-3 text-left transition-all flex items-center justify-between gap-4 ${
                  difficulty === d.value
                    ? "border-primary/60 bg-primary/10 shadow-glow-green"
                    : "border-border bg-card hover:border-border/80"
                }`}
              >
                <span className={`font-body text-sm font-bold ${difficulty === d.value ? "text-primary" : "text-foreground"}`}>
                  {d.label}
                </span>
                <span className="font-body text-xs text-muted-foreground text-right">
                  {d.desc}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Time per question ── */}
        <div>
          <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Time per question
          </p>
          <div className="flex gap-2 flex-wrap">
            {TIME_OPTIONS.map((s) => (
              <button
                key={s}
                onClick={() => onSetTimePerQuestion(s)}
                className={`rounded-sm border px-4 py-2 font-body text-sm font-medium transition-all ${
                  timePerQuestion === s
                    ? "border-primary/60 bg-primary/10 text-primary shadow-glow-green"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {s}s
              </button>
            ))}
          </div>
        </div>

        {/* ── Questions ── */}
        <div>
          <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Questions
          </p>
          <div className="flex gap-2 flex-wrap">
            {[5, 10, 15, 20].map((n) => (
              <button
                key={n}
                onClick={() => onSetQuestionCount(n)}
                className={`rounded-sm border px-5 py-2 font-body text-sm font-medium transition-all ${
                  questionCount === n
                    ? "border-primary/60 bg-primary/10 text-primary shadow-glow-green"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* ── Continue ── */}
        <button
          onClick={onContinue}
          disabled={players.length < 2}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cc-green to-cc-lime px-6 py-4 font-body font-bold text-primary-foreground transition-all hover:opacity-90 disabled:opacity-30 shadow-glow-green min-h-[52px]"
        >
          Continue <ArrowRight size={18} />
        </button>
      </motion.div>
    </div>
  );
}
