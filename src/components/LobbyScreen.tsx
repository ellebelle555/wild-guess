import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import { Player, PlayStyle, avatarStyle } from "@/hooks/useGameState";

interface LobbyScreenProps {
  gameId: string;
  players: Player[];
  playStyle?: PlayStyle;
  mode?: "family" | "teacher";
  onStart: () => void;
}

export default function LobbyScreen({ gameId, players, playStyle, mode, onStart }: LobbyScreenProps) {
  const styleParam = playStyle ? `?style=${playStyle}` : "";
  const joinUrl = `${window.location.origin}/play/${gameId}${styleParam}`;

  const scanLabel =
    mode === "teacher"
      ? playStyle === "teams"
        ? "Team captains: scan to register"
        : "Students: scan to register"
      : "Scan to join";

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground">
          {scanLabel}
        </p>

        {/* QR code card */}
        <div className="mx-auto mt-4 flex h-52 w-52 items-center justify-center rounded-2xl border-2 border-border bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.22)]">
          <QRCodeSVG
            value={joinUrl}
            size={176}
            bgColor="#ffffff"
            fgColor="#0c1610"
            level="M"
          />
        </div>

        <p className="mt-3 font-body text-xs text-muted-foreground">
          or go to{" "}
          <span className="font-medium text-foreground">
            {window.location.host}/play/{gameId}
          </span>
        </p>

        <h2
          className="font-display mt-6 text-4xl font-extrabold tracking-widest text-primary md:text-5xl"
          style={{ textShadow: "0 0 28px rgba(45,255,143,0.30)" }}
        >
          {gameId}
        </h2>

        <div className="mt-8">
          <p className="font-body text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">
            {mode === "teacher" && playStyle === "teams" ? "Teams registered" : "Players joined"}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {players.map((p) => (
              <motion.div
                key={p.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex flex-col items-center gap-2"
              >
                <div
                  style={avatarStyle(p.colorIndex)}
                  className="flex h-14 w-14 items-center justify-center rounded-full"
                >
                  <span className="text-2xl">{p.emoji}</span>
                </div>
                <span className="font-body text-sm text-foreground">{p.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <button
          onClick={onStart}
          className="mt-10 rounded-lg bg-gradient-to-r from-cc-green to-cc-lime px-10 py-4 font-body font-bold text-primary-foreground transition-all hover:opacity-90 shadow-glow-green min-h-[52px]"
        >
          Everyone's in — let's go
        </button>
      </motion.div>
    </div>
  );
}
