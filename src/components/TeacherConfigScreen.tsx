import { motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Users, User } from "lucide-react";
import { Difficulty, PlayStyle } from "@/hooks/useGameState";

interface TeacherConfigScreenProps {
  difficulty: Difficulty;
  timePerQuestion: number;
  questionCount: number;
  country: string;
  playStyle: PlayStyle;
  onSetDifficulty: (d: Difficulty) => void;
  onSetTimePerQuestion: (s: number) => void;
  onSetQuestionCount: (n: number) => void;
  onSetCountry: (c: string) => void;
  onSetPlayStyle: (s: PlayStyle) => void;
  onGenerateLessonPlan: () => void;
  onBack: () => void;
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
  { value: "easy",     label: "Easy",     desc: "Same category, obvious gap" },
  { value: "moderate", label: "Moderate", desc: "Cross-category, less obvious" },
  { value: "hard",     label: "Hard",     desc: "Cross-industry, counterintuitive" },
];

const TIME_OPTIONS = [10, 20, 30, 45, 60];

const PLAY_STYLES: { value: PlayStyle; icon: React.ReactNode; label: string; desc: string }[] = [
  {
    value: "individual",
    icon: <User size={22} />,
    label: "Individual",
    desc: "Each student scans the QR code and registers their own name on their phone.",
  },
  {
    value: "teams",
    icon: <Users size={22} />,
    label: "Teams",
    desc: "One student per group scans the QR code and registers their team name and member names.",
  },
];

export default function TeacherConfigScreen({
  difficulty,
  timePerQuestion,
  questionCount,
  country,
  playStyle,
  onSetDifficulty,
  onSetTimePerQuestion,
  onSetQuestionCount,
  onSetCountry,
  onSetPlayStyle,
  onGenerateLessonPlan,
  onBack,
}: TeacherConfigScreenProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6 py-12">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full max-w-lg space-y-8"
      >
        {/* Header */}
        <div>
          <button
            onClick={onBack}
            className="mb-6 flex items-center gap-1.5 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <p className="font-body text-xs font-bold uppercase tracking-widest text-primary mb-1">
            Teacher mode
          </p>
          <h2 className="font-display text-3xl font-extrabold" style={{ letterSpacing: "-1px" }}>
            Configure your lesson
          </h2>
          <p className="mt-1 font-body text-sm text-muted-foreground">
            Build your lesson plan, preview questions and answers, then launch when ready.
          </p>
        </div>

        {/* ── Play style ── */}
        <div>
          <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            How will students play?
          </p>
          <div className="flex flex-col gap-3">
            {PLAY_STYLES.map((s) => (
              <button
                key={s.value}
                onClick={() => onSetPlayStyle(s.value)}
                className={`rounded-xl border px-5 py-4 text-left transition-all flex items-start gap-4 ${
                  playStyle === s.value
                    ? "border-primary/60 bg-primary/10 shadow-glow-green"
                    : "border-border bg-card hover:border-border/80"
                }`}
              >
                <span className={`mt-0.5 shrink-0 ${playStyle === s.value ? "text-primary" : "text-muted-foreground"}`}>
                  {s.icon}
                </span>
                <div>
                  <span className={`block font-body text-sm font-bold ${playStyle === s.value ? "text-primary" : "text-foreground"}`}>
                    {s.label}
                  </span>
                  <span className="block font-body text-xs text-muted-foreground mt-0.5 leading-relaxed">
                    {s.desc}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ── Difficulty ── */}
        <div>
          <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Question difficulty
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

        {/* ── Number of questions ── */}
        <div>
          <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground mb-3">
            Number of questions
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

        {/* ── Country ── */}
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
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">▾</span>
          </div>
        </div>

        {/* ── CTA ── */}
        <button
          onClick={onGenerateLessonPlan}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cc-green to-cc-lime px-6 py-4 font-body font-bold text-primary-foreground transition-all hover:opacity-90 shadow-glow-green min-h-[52px]"
        >
          Preview lesson plan <ArrowRight size={18} />
        </button>
      </motion.div>
    </div>
  );
}
