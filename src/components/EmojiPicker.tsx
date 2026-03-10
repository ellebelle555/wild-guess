import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { avatarStyle } from "@/hooks/useGameState";

const EMOJI_OPTIONS = [
  "🦊", "🐸", "🦉", "🐝", "🐙", "🦋", "🐢", "🦁", "🐧", "🌵",
  "🍄", "🌈", "⚡", "🔥", "🎯", "🚀", "🎸", "🦄", "🐳", "🌻",
  "🍕", "🎨", "🏀", "🎮", "🧩", "🦈", "🐼", "🦜", "🌊", "✨",
];

interface EmojiPickerProps {
  selected: string;
  onSelect: (emoji: string) => void;
  colorIndex?: number;
}

export default function EmojiPicker({ selected, onSelect, colorIndex = 0 }: EmojiPickerProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        style={avatarStyle(colorIndex)}
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg transition-transform hover:scale-110"
      >
        {selected}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute left-0 top-12 z-50 grid grid-cols-6 gap-1 rounded-xl border border-border bg-card p-3 shadow-lg"
            style={{ width: 240 }}
          >
            {EMOJI_OPTIONS.map((emoji) => (
              <button
                key={emoji}
                onClick={() => { onSelect(emoji); setOpen(false); }}
                className={`flex h-8 w-8 items-center justify-center rounded-lg text-lg transition-all hover:bg-secondary ${
                  selected === emoji ? "bg-primary/10 ring-1 ring-primary" : ""
                }`}
              >
                {emoji}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
