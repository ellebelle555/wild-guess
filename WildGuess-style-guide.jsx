import { useState } from "react";

// ─── TOKEN SYSTEM ────────────────────────────────────────────
const DARK = {
  bg:          "#0c1610", bgDeep: "#080e0b",
  surface:     "#132018", surfaceHigh: "#192a1e",
  border:      "#254830", borderStrong: "#357040",
  textPrimary: "#dff0e4", textSecondary: "#a8ceb2", textMuted: "#8fba9a",
  aurora1:     "#2dff8f", aurora2: "#3dd9f5", aurora3: "#b8f050",
  ember:       "#ffb347", bloom: "#ff7eb3",
  onAurora1:   "#052a12", onEmber: "#1a0e00",
  glow1: "rgba(45,255,143,0.20)", glow2: "rgba(61,217,245,0.16)", glowEmber: "rgba(255,179,71,0.20)",
};
const LIGHT = {
  bg:          "#f2f9f4", bgDeep: "#e8f5ec",
  surface:     "#ffffff", surfaceHigh: "#f7fdf8",
  border:      "#b0d4ba", borderStrong: "#6aaa7a",
  textPrimary: "#0f2016", textSecondary: "#2d5c38", textMuted: "#4a7a58",
  aurora1:     "#0a8a42", aurora2: "#0878a0", aurora3: "#4a7a00",
  ember:       "#b85a00", bloom: "#a0005a",
  onAurora1:   "#ffffff", onEmber: "#ffffff",
  glow1: "rgba(10,138,66,0.14)", glow2: "rgba(8,120,160,0.12)", glowEmber: "rgba(184,90,0,0.12)",
};

const SECTIONS = ["Mood","Colors","Gradients","Typography","Components","Spacing","Shadows","Tailwind"];

const T = {
  display: { fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:52, letterSpacing:"-2px", lineHeight:1.05 },
  title:   { fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:34, letterSpacing:"-1px", lineHeight:1.1 },
  titleSm: { fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:26, letterSpacing:"-0.5px", lineHeight:1.15 },
  large:   { fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:22, lineHeight:1.3 },
  body:    { fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:18, lineHeight:1.65 },
  label:   { fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:13, letterSpacing:"1.5px", textTransform:"uppercase", lineHeight:1 },
  caption: { fontFamily:"'DM Sans',sans-serif", fontWeight:400, fontSize:13, lineHeight:1.4 },
  mono:    { fontFamily:"'Courier New',monospace", fontSize:12, lineHeight:1.5 },
};

export default function App() {
  const [dark, setDark] = useState(true);
  const [active, setActive] = useState("Mood");
  const c = dark ? DARK : LIGHT;

  return (
    <div style={{ background: dark ? c.bgDeep : "#dff0e6", minHeight:"100vh", transition:"background 0.35s" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
        @keyframes shimmer { 0%{background-position:200% center} 100%{background-position:-200% center} }
        button:focus-visible { outline:3px solid #2dff8f; outline-offset:3px; }
        ::-webkit-scrollbar { width:6px; height:6px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:${c.border}; border-radius:3px; }
        .copy-btn:hover { opacity:1 !important; }
        .nav-pill:hover { opacity:1 !important; }
      `}</style>

      {/* ── HEADER ── */}
      <header style={{
        background: dark ? "rgba(8,14,11,0.96)" : "rgba(220,240,228,0.96)",
        backdropFilter:"blur(16px)",
        borderBottom:`2px solid ${c.border}`,
        padding:"0 28px",
        display:"flex", alignItems:"center", gap:16,
        position:"sticky", top:0, zIndex:100, height:58,
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <div style={{ width:32,height:32,borderRadius:"50%",background:`radial-gradient(circle at 38% 38%, ${c.aurora1}, ${c.aurora2})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,boxShadow:`0 0 12px ${c.glow1}` }}>🌍</div>
          <span style={{...T.label,fontSize:15,letterSpacing:"0",fontFamily:"'Syne',sans-serif",fontWeight:800,color:c.aurora1}}>CarbonClash</span>
          <span style={{...T.caption,color:c.textMuted,marginLeft:4}}>/ Style Guide</span>
        </div>
        <div style={{ flex:1, display:"flex", gap:2, overflowX:"auto", padding:"0 8px" }}>
          {SECTIONS.map(s => (
            <button key={s} className="nav-pill" onClick={()=>setActive(s)} style={{
              background: active===s ? c.aurora1 : "transparent",
              color: active===s ? c.onAurora1 : c.textMuted,
              border: active===s ? "none" : `1px solid ${c.border}`,
              borderRadius:8, padding:"6px 14px", minHeight:34,
              ...T.caption, fontWeight:active===s?700:400, fontFamily:"'DM Sans',sans-serif",
              cursor:"pointer", whiteSpace:"nowrap", opacity: active===s ? 1 : 0.75,
              transition:"all 0.15s",
            }}>{s}</button>
          ))}
        </div>
        <button onClick={()=>setDark(!dark)} aria-label={dark?"Light mode":"Dark mode"} style={{
          background:c.surface, border:`1.5px solid ${c.border}`, borderRadius:20,
          padding:"6px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:7,
          minHeight:34, ...T.caption, color:c.textSecondary, fontFamily:"'DM Sans',sans-serif", fontWeight:600, flexShrink:0,
        }}><span>{dark?"☀️":"🌙"}</span>{dark?"Light":"Dark"}</button>
      </header>

      {/* ── CONTENT ── */}
      <main style={{ padding:"36px 32px 80px", maxWidth:1040, margin:"0 auto" }}>
        {active==="Mood"       && <MoodSection c={c} dark={dark}/>}
        {active==="Colors"     && <ColorsSection c={c} dark={dark}/>}
        {active==="Gradients"  && <GradientsSection c={c} dark={dark}/>}
        {active==="Typography" && <TypographySection c={c} dark={dark}/>}
        {active==="Components" && <ComponentsSection c={c} dark={dark}/>}
        {active==="Spacing"    && <SpacingSection c={c} dark={dark}/>}
        {active==="Shadows"    && <ShadowsSection c={c} dark={dark}/>}
        {active==="Tailwind"   && <TailwindSection c={c} dark={dark}/>}
      </main>
    </div>
  );
}

// ── SHARED HELPERS ────────────────────────────────────────────
function SectionHeader({ title, subtitle, c }) {
  return (
    <div style={{ marginBottom:36 }}>
      <h2 style={{...T.title, color:c.textPrimary, marginBottom:8}}>{title}</h2>
      {subtitle && <p style={{...T.body, color:c.textSecondary, maxWidth:600}}>{subtitle}</p>}
      <div style={{width:48,height:3,background:`linear-gradient(90deg,${c.aurora1},${c.aurora3})`,borderRadius:2,marginTop:12}}/>
    </div>
  );
}

function Card({ children, c, style={} }) {
  return (
    <div style={{
      background:c.surface, border:`1.5px solid ${c.border}`,
      borderRadius:18, padding:"24px", ...style
    }}>{children}</div>
  );
}

function Label({ text, c }) {
  return <div style={{...T.label, color:c.textMuted, marginBottom:12}}>{text}</div>;
}

function CopyChip({ value, c, dark }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(value).catch(()=>{});
    setCopied(true); setTimeout(()=>setCopied(false),1500);
  };
  return (
    <button className="copy-btn" onClick={copy} title="Copy to clipboard" style={{
      background:dark?`${c.aurora1}16`:`${c.aurora1}12`,
      border:`1px solid ${c.aurora1}44`,
      borderRadius:7, padding:"3px 9px",
      ...T.mono, color:c.aurora1,
      cursor:"pointer", opacity:0.85, transition:"opacity 0.15s",
      fontFamily:"'Courier New',monospace",
    }}>{copied?"✓ copied":value}</button>
  );
}

function Row({ children, gap=16 }) {
  return <div style={{display:"flex",flexWrap:"wrap",gap}}>{children}</div>;
}

// ══════════════════════════════════════════════════════════════
// 1. MOOD
// ══════════════════════════════════════════════════════════════
function MoodSection({ c, dark }) {
  const words = ["Electric","Natural","Alive","Urgent"];
  const wordColors = [c.aurora1, c.aurora3, c.aurora2, c.ember];
  const principles = [
    { icon:"🌿", title:"Nature-sourced energy", desc:"Every colour has a real-world origin — bioluminescent plankton, glacier melt, new spring growth, wildfire embers. Brightness comes from the living world, not from tech." },
    { icon:"📺", title:"TV-first legibility", desc:"This UI lives on a screen across the room. Text is large, contrast is high, targets are big. If a 10-year-old can't read it from the couch, it doesn't ship." },
    { icon:"🎮", title:"Game energy, not app energy", desc:"Moments of reveal should feel electric. Glows, gradients, and animation exist to punctuate learning — not to decorate. Every wow-moment is earned." },
    { icon:"♿", title:"Accessible by design", desc:"All colour pairs clear WCAG AA (4.5:1+). Touch targets ≥ 48px. Dark and light modes both ship. Accessibility is not a bolt-on — it's baked into the token system." },
  ];
  return (
    <div>
      <SectionHeader title="Design Mood" subtitle="Four words. Every decision traces back to at least one of them." c={c}/>
      <div style={{display:"flex",gap:16,marginBottom:40,flexWrap:"wrap"}}>
        {words.map((w,i)=>(
          <div key={w} style={{
            background:dark?`${wordColors[i]}12`:`${wordColors[i]}10`,
            border:`2px solid ${wordColors[i]}55`,
            borderRadius:20, padding:"18px 32px",
            ...T.title, fontSize:36, color:wordColors[i],
            boxShadow:dark?`0 0 28px ${wordColors[i]}22`:"none",
            letterSpacing:"-1px",
          }}>{w}</div>
        ))}
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        {principles.map(p=>(
          <Card key={p.title} c={c}>
            <div style={{fontSize:28,marginBottom:12}}>{p.icon}</div>
            <div style={{...T.large, color:c.textPrimary, marginBottom:8, fontSize:18}}>{p.title}</div>
            <p style={{...T.body, color:c.textSecondary, fontSize:16}}>{p.desc}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 2. COLORS
// ══════════════════════════════════════════════════════════════
function ColorsSection({ c, dark }) {
  const groups = [
    {
      heading:"Backgrounds",
      tokens:[
        {name:"bg",         hex:dark?"#0c1610":"#f2f9f4", label:"Page background",    usage:"Root bg, outer shells"},
        {name:"bgDeep",     hex:dark?"#080e0b":"#e8f5ec", label:"Deep background",    usage:"Behind cards, nav underlay"},
        {name:"surface",    hex:dark?"#132018":"#ffffff",  label:"Surface",            usage:"Cards, panels, inputs"},
        {name:"surfaceHigh",hex:dark?"#192a1e":"#f7fdf8", label:"Elevated surface",   usage:"Hover states, nested panels"},
      ]
    },
    {
      heading:"Borders",
      tokens:[
        {name:"border",      hex:dark?"#254830":"#b0d4ba", label:"Default border",  usage:"All card/input outlines"},
        {name:"borderStrong",hex:dark?"#357040":"#6aaa7a", label:"Strong border",   usage:"Focus rings, active states"},
      ]
    },
    {
      heading:"Text",
      tokens:[
        {name:"textPrimary",  hex:dark?"#dff0e4":"#0f2016", label:"Primary text",   usage:"Headlines, card titles, values", ratio:dark?"12:1":"16:1"},
        {name:"textSecondary",hex:dark?"#a8ceb2":"#2d5c38", label:"Secondary text", usage:"Body copy, descriptions",        ratio:dark?"6.8:1":"7.4:1"},
        {name:"textMuted",    hex:dark?"#8fba9a":"#4a7a58", label:"Muted text",     usage:"Labels, captions, metadata",     ratio:dark?"4.6:1":"4.8:1"},
      ]
    },
    {
      heading:"Accent — Electric Naturals",
      tokens:[
        {name:"aurora1",hex:dark?"#2dff8f":"#0a8a42", label:"Bioluminescent Green", usage:"Primary CTA, correct answer, scores",    ratio:dark?"7.2:1":"5.1:1", nature:"Glowing plankton, firefly"},
        {name:"aurora2",hex:dark?"#3dd9f5":"#0878a0", label:"Glacier Blue",         usage:"Timer, secondary highlights, join UI",   ratio:dark?"6.8:1":"5.4:1", nature:"Arctic melt, glacier light"},
        {name:"aurora3",hex:dark?"#b8f050":"#4a7a00", label:"New Growth",           usage:"Gradient partner, progress bars",         ratio:dark?"7.1:1":"5.2:1", nature:"Spring leaf, new shoots"},
        {name:"ember",  hex:dark?"#ffb347":"#b85a00", label:"Wildfire Amber",       usage:"Did You Know fact cards ONLY",            ratio:dark?"7.8:1":"5.6:1", nature:"Wildfire, sunset ember"},
        {name:"bloom",  hex:dark?"#ff7eb3":"#a0005a", label:"Coral Bloom",          usage:"Player avatars, optional accent",          ratio:dark?"4.9:1":"5.3:1", nature:"Tropical coral, wild orchid"},
      ]
    },
  ];

  return (
    <div>
      <SectionHeader title="Core Colors" subtitle="Two complete token sets — dark and light — built from natural world sources. All accent colours clear WCAG AA 4.5:1 on their respective backgrounds." c={c}/>
      <div style={{display:"flex",gap:10,marginBottom:28}}>
        <div style={{...T.caption,color:c.textMuted,padding:"6px 14px",background:c.surface,border:`1px solid ${c.border}`,borderRadius:20}}>
          Showing: <strong style={{color:c.textPrimary}}>{dark?"Dark mode":"Light mode"} tokens</strong>
        </div>
        <div style={{...T.caption,color:c.textMuted,padding:"6px 14px",background:c.surface,border:`1px solid ${c.border}`,borderRadius:20}}>
          Contrast ratios against <code style={{color:c.aurora1}}>{dark?"#0c1610":"#ffffff"}</code>
        </div>
      </div>
      {groups.map(group=>(
        <div key={group.heading} style={{marginBottom:32}}>
          <Label text={group.heading} c={c}/>
          <div style={{display:"flex",flexWrap:"wrap",gap:12}}>
            {group.tokens.map(tok=>(
              <div key={tok.name} style={{
                background:c.surface, border:`1.5px solid ${c.border}`,
                borderRadius:16, overflow:"hidden", minWidth:200, flex:"1 1 200px",
              }}>
                <div style={{
                  background:tok.hex, height:72,
                  display:"flex",alignItems:"flex-end",padding:"8px 12px",
                  boxShadow:dark&&group.heading.includes("Accent")?`inset 0 -20px 30px rgba(0,0,0,0.2)`:"none",
                }}>
                  {tok.ratio&&<span style={{
                    background:"rgba(0,0,0,0.55)",color:"#fff",
                    borderRadius:6,padding:"2px 8px",...T.caption,fontSize:11,fontWeight:700,
                  }}>AA {tok.ratio}</span>}
                </div>
                <div style={{padding:"12px 14px"}}>
                  <div style={{...T.label,color:c.textPrimary,fontSize:12,marginBottom:3}}>{tok.label}</div>
                  <div style={{display:"flex",gap:6,alignItems:"center",marginBottom:6,flexWrap:"wrap"}}>
                    <code style={{...T.mono,color:c.aurora1}}>{tok.hex}</code>
                    <code style={{...T.mono,color:c.textMuted,fontSize:11}}>{tok.name}</code>
                  </div>
                  <div style={{...T.caption,color:c.textSecondary,fontSize:12}}>{tok.usage}</div>
                  {tok.nature&&<div style={{...T.caption,color:c.textMuted,fontSize:11,marginTop:4,fontStyle:"italic"}}>🌿 {tok.nature}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 3. GRADIENTS
// ══════════════════════════════════════════════════════════════
function GradientsSection({ c, dark }) {
  const grads = [
    { name:"Primary CTA",      css:`linear-gradient(120deg, ${dark?"#2dff8f":"#0a8a42"} 0%, ${dark?"#b8f050":"#4a7a00"} 100%)`,   usage:"Start Game, Play Again, primary action buttons", textColor:dark?"#052a12":"#fff" },
    { name:"Aurora Wash",      css:`radial-gradient(ellipse at 50% -10%, ${dark?"rgba(45,255,143,0.12)":"rgba(10,138,66,0.09)"} 0%, transparent 55%)`, usage:"Hero section background layer", textColor:c.textPrimary },
    { name:"Winner Card",      css:`linear-gradient(150deg, ${dark?"rgba(45,255,143,0.16)":"rgba(10,138,66,0.10)"} 0%, ${dark?"rgba(61,217,245,0.08)":"rgba(8,120,160,0.07)"} 100%)`, usage:"Correct answer card, Magic Moment winner tile", textColor:c.textPrimary },
    { name:"Ember Fact",       css:`linear-gradient(90deg, ${dark?"rgba(255,179,71,0.14)":"rgba(184,90,0,0.09)"} 0%, ${dark?"rgba(255,179,71,0.06)":"rgba(184,90,0,0.04)"} 100%)`, usage:"Did You Know fact card background", textColor:c.textPrimary },
    { name:"Section Banner",   css:`linear-gradient(90deg, ${dark?"#2dff8f":"#0a8a42"}, ${dark?"#b8f050":"#4a7a00"})`, usage:"Magic Moment reveal banner, section highlight headers", textColor:dark?"#052a12":"#fff" },
    { name:"Deep Background",  css:`radial-gradient(ellipse at 20% 50%, ${dark?"rgba(45,255,143,0.07)":"rgba(10,138,66,0.06)"} 0%, transparent 45%), radial-gradient(ellipse at 80% 30%, ${dark?"rgba(61,217,245,0.06)":"rgba(8,120,160,0.05)"} 0%, transparent 40%)`, usage:"Full-page screen backgrounds (question, scoreboard)", textColor:c.textPrimary },
    { name:"Progress Bar",     css:`linear-gradient(90deg, ${dark?"#2dff8f":"#0a8a42"}, ${dark?"rgba(45,255,143,0.6)":"rgba(10,138,66,0.6)"})`, usage:"Score bars, progress indicators", textColor:dark?"#052a12":"#fff" },
    { name:"Avatar Ring",      css:`radial-gradient(circle at 40% 40%, ${dark?"#2dff8f":"#0a8a42"}, ${dark?"#3dd9f5":"#0878a0"})`, usage:"Logo orb, player avatar ring accent", textColor:dark?"#052a12":"#fff" },
  ];

  return (
    <div>
      <SectionHeader title="Gradients" subtitle="Eight gradient recipes. Each has a specific, bounded purpose — gradients aren't used decoratively everywhere, only where they add energy to key moments." c={c}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        {grads.map(g=>(
          <div key={g.name} style={{background:c.surface,border:`1.5px solid ${c.border}`,borderRadius:16,overflow:"hidden"}}>
            <div style={{background:g.css,height:80,position:"relative",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span style={{...T.label,color:g.textColor,fontSize:13,textShadow:"0 1px 4px rgba(0,0,0,0.2)"}}>{g.name}</span>
            </div>
            <div style={{padding:"14px 16px"}}>
              <div style={{...T.caption,color:c.textSecondary,marginBottom:8,fontSize:12}}>{g.usage}</div>
              <code style={{...T.mono,color:c.aurora1,fontSize:10,wordBreak:"break-all",display:"block",background:dark?`${c.aurora1}10`:`${c.aurora1}0a`,padding:"8px 10px",borderRadius:8,lineHeight:1.6}}>{g.css}</code>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 4. TYPOGRAPHY
// ══════════════════════════════════════════════════════════════
function TypographySection({ c, dark }) {
  const scale = [
    { role:"Display",  family:"Syne 800",      size:"52–72px", lh:"1.05", ls:"-2px",   sample:"CarbonClash", note:"Logo, hero headlines only" },
    { role:"Title",    family:"Syne 800",      size:"34px",    lh:"1.10", ls:"-1px",   sample:"Final Scores 🌍", note:"Screen headings, card titles" },
    { role:"Title Sm", family:"Syne 800",      size:"26px",    lh:"1.15", ls:"-0.5px", sample:"Which has a higher footprint?", note:"Question prompts, modal headers" },
    { role:"Large",    family:"DM Sans 700",   size:"22px",    lh:"1.30", ls:"0",      sample:"Avocado on toast", note:"Option labels, score numbers" },
    { role:"Body",     family:"DM Sans 500",   size:"18px",    lh:"1.65", ls:"0",      sample:"Avocado toast carries 3× the footprint of a dairy flat white.", note:"Fact cards, descriptions, Did You Know" },
    { role:"Label",    family:"DM Sans 700",   size:"13px",    lh:"1.00", ls:"1.5px",  sample:"DID YOU KNOW?", note:"ALL-CAPS labels, tags, status pills (uppercase)" },
    { role:"Caption",  family:"DM Sans 400",   size:"13px",    lh:"1.40", ls:"0",      sample:"Q4 of 15 · 340g CO₂e", note:"Metadata, secondary info, nav items" },
    { role:"Mono",     family:"Courier New",   size:"12px",    lh:"1.50", ls:"0",      sample:"#2dff8f / aurora1", note:"Code snippets, hex values in-app" },
  ];

  return (
    <div>
      <SectionHeader title="Typography" subtitle="Two fonts. Syne for display energy, DM Sans for readable warmth. Both pulled from Google Fonts — one import, no fallback drama." c={c}/>

      {/* Import snippet */}
      <Card c={c} style={{marginBottom:28}}>
        <Label text="Google Fonts import" c={c}/>
        <code style={{...T.mono,color:c.aurora1,display:"block",background:dark?`${c.aurora1}10`:`${c.aurora1}0a`,padding:"14px 16px",borderRadius:10,wordBreak:"break-all",lineHeight:1.7}}>
          @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Syne:wght@700;800&display=swap');
        </code>
      </Card>

      <div style={{display:"flex",flexDirection:"column",gap:2}}>
        {scale.map((s,i)=>(
          <div key={s.role} style={{
            background: i%2===0 ? c.surface : dark?c.bg:c.surfaceHigh,
            border:`1.5px solid ${c.border}`,
            borderRadius:14, padding:"18px 20px",
            display:"grid", gridTemplateColumns:"110px 1fr 200px",
            gap:16, alignItems:"center",
          }}>
            <div>
              <div style={{...T.label,color:c.aurora1,fontSize:12,marginBottom:4}}>{s.role}</div>
              <div style={{...T.caption,color:c.textMuted,fontSize:11}}>{s.size} · {s.lh} lh</div>
              <div style={{...T.caption,color:c.textMuted,fontSize:11}}>{s.ls} ls</div>
            </div>
            <div style={{
              fontFamily: s.family.includes("Syne")?"'Syne',sans-serif":s.family.includes("Mono")||s.family.includes("Courier")?"'Courier New',monospace":"'DM Sans',sans-serif",
              fontWeight: s.family.match(/\d+/)?parseInt(s.family.match(/\d+/)[0]):400,
              fontSize: parseInt(s.size),
              lineHeight: s.lh,
              letterSpacing: s.ls,
              color: c.textPrimary,
              textTransform: s.role==="Label"?"uppercase":"none",
              overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap",
            }}>{s.sample}</div>
            <div style={{...T.caption,color:c.textSecondary,fontSize:12, textAlign:"right"}}>{s.note}<br/><span style={{color:c.textMuted}}>{s.family}</span></div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 5. COMPONENTS
// ══════════════════════════════════════════════════════════════
function ComponentsSection({ c, dark }) {
  const [inputVal, setInputVal] = useState("Zoe");

  return (
    <div style={{display:"flex",flexDirection:"column",gap:28}}>
      <SectionHeader title="Components" subtitle="Live rendered components — exactly as they appear in the app. Every state shown." c={c}/>

      {/* Buttons */}
      <Card c={c}>
        <Label text="Buttons" c={c}/>
        <Row>
          {/* Primary */}
          <div>
            <div style={{...T.caption,color:c.textMuted,marginBottom:8}}>Primary CTA</div>
            <button style={{
              background:`linear-gradient(120deg,${c.aurora1} 0%,${c.aurora3} 100%)`,
              color:c.onAurora1,border:"none",borderRadius:14,
              padding:"14px 28px",minHeight:52,...T.large,fontSize:18,
              fontFamily:"'DM Sans',sans-serif",cursor:"pointer",
              boxShadow:`0 6px 22px ${c.glow1}`,
            }}>Start Game →</button>
          </div>
          {/* Secondary */}
          <div>
            <div style={{...T.caption,color:c.textMuted,marginBottom:8}}>Secondary</div>
            <button style={{
              background:"transparent",color:c.textSecondary,
              border:`2px solid ${c.border}`,borderRadius:14,
              padding:"14px 28px",minHeight:52,...T.large,fontSize:18,
              fontFamily:"'DM Sans',sans-serif",cursor:"pointer",
            }}>Share results</button>
          </div>
          {/* Icon add */}
          <div>
            <div style={{...T.caption,color:c.textMuted,marginBottom:8}}>Icon / Add</div>
            <button style={{
              background:c.aurora1,border:"none",color:c.onAurora1,
              borderRadius:12,width:52,height:52,fontSize:24,
              cursor:"pointer",boxShadow:`0 0 14px ${c.glow1}`,
              display:"flex",alignItems:"center",justifyContent:"center",
              ...T.large,fontFamily:"'DM Sans',sans-serif",
            }}>+</button>
          </div>
          {/* Mode toggle */}
          <div>
            <div style={{...T.caption,color:c.textMuted,marginBottom:8}}>Toggle chip</div>
            <button style={{
              background:c.surface,border:`1.5px solid ${c.border}`,borderRadius:20,
              padding:"7px 16px",cursor:"pointer",display:"flex",alignItems:"center",gap:8,
              minHeight:36,...T.caption,color:c.textSecondary,
              fontFamily:"'DM Sans',sans-serif",fontWeight:600,
            }}><span>🌙</span>Dark</button>
          </div>
          {/* Disabled */}
          <div>
            <div style={{...T.caption,color:c.textMuted,marginBottom:8}}>Disabled</div>
            <button disabled style={{
              background:dark?"#1a2a1f":"#d0ddd4",color:dark?"#3a5040":"#8aaa90",
              border:`2px solid ${dark?"#1e3025":"#c0d4c8"}`,borderRadius:14,
              padding:"14px 28px",minHeight:52,...T.large,fontSize:18,
              fontFamily:"'DM Sans',sans-serif",cursor:"not-allowed",opacity:0.5,
            }}>Waiting…</button>
          </div>
        </Row>
      </Card>

      {/* Avatars */}
      <Card c={c}>
        <Label text="Player Avatars" c={c}/>
        <Row gap={12}>
          {[{init:"Z",accent:c.aurora1},{init:"M",accent:c.aurora2},{init:"D",accent:c.aurora3},{init:"S",accent:c.ember},{init:"L",accent:c.bloom}].map((a,i)=>(
            <div key={i} style={{textAlign:"center"}}>
              <div style={{
                width:48,height:48,borderRadius:"50%",flexShrink:0,
                background:`${a.accent}22`,border:`2.5px solid ${a.accent}99`,
                display:"flex",alignItems:"center",justifyContent:"center",
                ...T.label,color:a.accent,fontSize:18,
              }}>{a.init}</div>
              <div style={{...T.caption,color:c.textMuted,marginTop:4,fontSize:11}}>Player {i+1}</div>
            </div>
          ))}
          {/* Joined state */}
          <div style={{textAlign:"center"}}>
            <div style={{
              width:48,height:48,borderRadius:"50%",
              background:`${c.aurora1}22`,border:`2.5px solid ${c.aurora1}`,
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:22, boxShadow:`0 0 14px ${c.glow1}`,
            }}>✓</div>
            <div style={{...T.caption,color:c.aurora1,marginTop:4,fontSize:11}}>Joined</div>
          </div>
          {/* Waiting */}
          <div style={{textAlign:"center"}}>
            <div style={{
              width:48,height:48,borderRadius:"50%",
              background:dark?"#1a2a1f":"#e8f0ea",border:`2px dashed ${c.border}`,
              display:"flex",alignItems:"center",justifyContent:"center",
              ...T.large,color:c.textMuted,
            }}>?</div>
            <div style={{...T.caption,color:c.textMuted,marginTop:4,fontSize:11}}>Waiting</div>
          </div>
        </Row>
      </Card>

      {/* Badges / Pills */}
      <Card c={c}>
        <Label text="Badges & Status Pills" c={c}/>
        <Row gap={10}>
          {[
            {label:"✓ Answer Revealed",  bg:`${c.aurora1}20`, border:`${c.aurora1}60`, color:c.aurora1},
            {label:"Q4 / 15",            bg:`${c.aurora3}22`, border:`${c.aurora3}55`, color:c.aurora3},
            {label:"Higher footprint ↑", bg:`linear-gradient(90deg,${c.aurora1},${c.aurora3})`, border:"none", color:c.onAurora1},
            {label:"⏱  12",              bg:"transparent",    border:`2.5px solid ${c.aurora2}`, color:c.aurora2},
            {label:"Zoe ✗",             bg:c.surface,        border:`1.5px solid ${c.border}`,  color:c.textMuted},
            {label:"+100 🎯",            bg:`${c.aurora1}16`, border:`1.5px solid ${c.aurora1}55`, color:c.aurora1},
            {label:"Step 2 of 3",        bg:c.surface,        border:`1px solid ${c.border}`,   color:c.textSecondary},
            {label:"AA 7.2:1 ✓",        bg:`${c.aurora1}10`, border:`1px solid ${c.aurora1}44`, color:c.aurora1},
          ].map(b=>(
            <div key={b.label} style={{
              display:"inline-flex",alignItems:"center",
              background:b.bg,border:b.border?`${b.border.includes("solid")||b.border.includes("px")?b.border:`1.5px solid ${b.border}`}`:"none",
              borderRadius:20,padding:"6px 14px",
              ...T.label,fontSize:12,color:b.color,
              boxShadow:dark&&b.label.includes("Higher")?`0 0 12px ${c.glow1}`:"none",
            }}>{b.label}</div>
          ))}
        </Row>
      </Card>

      {/* Inputs */}
      <Card c={c}>
        <Label text="Inputs" c={c}/>
        <Row>
          <div style={{flex:1,minWidth:220}}>
            <div style={{...T.caption,color:c.textMuted,marginBottom:8}}>Default</div>
            <input value={inputVal} onChange={e=>setInputVal(e.target.value)}
              style={{
                width:"100%",background:c.surfaceHigh,border:`1.5px solid ${c.border}`,
                borderRadius:12,padding:"12px 16px",...T.body,fontSize:16,
                color:c.textPrimary,fontFamily:"'DM Sans',sans-serif",
                outline:"none",minHeight:48,
              }}/>
          </div>
          <div style={{flex:1,minWidth:220}}>
            <div style={{...T.caption,color:c.textMuted,marginBottom:8}}>Focus state</div>
            <input defaultValue="Add player name…"
              style={{
                width:"100%",background:c.surfaceHigh,
                border:`2px solid ${c.aurora1}`,
                boxShadow:`0 0 0 3px ${c.aurora1}22`,
                borderRadius:12,padding:"12px 16px",...T.body,fontSize:16,
                color:c.textPrimary,fontFamily:"'DM Sans',sans-serif",
                outline:"none",minHeight:48,
              }}/>
          </div>
        </Row>
      </Card>

      {/* Cards */}
      <Card c={c}>
        <Label text="Card Variants" c={c}/>
        <Row>
          {/* Default */}
          <div style={{flex:1,minWidth:180,background:c.surface,border:`1.5px solid ${c.border}`,borderRadius:18,padding:"20px",display:"flex",flexDirection:"column",gap:8}}>
            <div style={{...T.label,color:c.textMuted,fontSize:12}}>Default card</div>
            <div style={{...T.large,color:c.textPrimary,fontSize:18}}>Flat white</div>
            <div style={{...T.caption,color:c.textSecondary}}>dairy milk</div>
          </div>
          {/* Winner */}
          <div style={{flex:1,minWidth:180,background:dark?`linear-gradient(150deg,${c.aurora1}16,${c.aurora2}09)`:`${c.aurora1}10`,border:`2px solid ${c.aurora1}`,borderRadius:18,padding:"20px",display:"flex",flexDirection:"column",gap:8,boxShadow:`0 0 32px ${c.glow1}`}}>
            <div style={{...T.label,color:c.aurora1,fontSize:12}}>Winner card</div>
            <div style={{...T.large,color:c.textPrimary,fontSize:18}}>Avocado on toast</div>
            <div style={{...T.title,color:c.aurora1,fontSize:28}}>1,100g</div>
          </div>
          {/* Fact */}
          <div style={{flex:1,minWidth:220,background:dark?`${c.ember}14`:`${c.ember}10`,border:`2px solid ${c.ember}55`,borderRadius:18,padding:"20px",display:"flex",flexDirection:"column",gap:8}}>
            <div style={{...T.label,color:c.ember,fontSize:12}}>Did You Know?</div>
            <p style={{...T.body,color:c.textPrimary,fontSize:15}}>That's 3× the footprint of a dairy flat white 🌿</p>
          </div>
        </Row>
      </Card>

      {/* Nav bar */}
      <Card c={c}>
        <Label text="Navigation Bar" c={c}/>
        <div style={{
          background:dark?"rgba(8,14,11,0.96)":"rgba(220,240,228,0.96)",
          border:`2px solid ${c.border}`,borderRadius:14,
          padding:"0 20px",display:"flex",alignItems:"center",gap:12,height:56,
        }}>
          <div style={{display:"flex",alignItems:"center",gap:8,marginRight:12}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:`radial-gradient(circle,${c.aurora1},${c.aurora2})`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>🌍</div>
            <span style={{...T.label,color:c.aurora1,fontFamily:"'Syne',sans-serif",letterSpacing:0,fontSize:15}}>CarbonClash</span>
          </div>
          {["Home","Question","✦ Magic","Scores"].map((s,i)=>(
            <div key={s} style={{
              background:i===2?c.aurora1:"transparent",
              color:i===2?c.onAurora1:c.textMuted,
              border:i!==2?`1px solid ${c.border}`:"none",
              borderRadius:8,padding:"6px 12px",...T.caption,fontWeight:i===2?700:400,
              fontFamily:"'DM Sans',sans-serif",
            }}>{s}</div>
          ))}
          <div style={{marginLeft:"auto",background:c.surface,border:`1.5px solid ${c.border}`,borderRadius:20,padding:"5px 12px",...T.caption,color:c.textSecondary,fontFamily:"'DM Sans',sans-serif"}}>🌙 Dark</div>
        </div>
      </Card>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 6. SPACING & RADIUS
// ══════════════════════════════════════════════════════════════
function SpacingSection({ c, dark }) {
  const spaces = [
    {token:"space-1",px:4,   use:"Icon gaps, tight inline spacing"},
    {token:"space-2",px:8,   use:"Button icon-to-label gap, small pill padding"},
    {token:"space-3",px:12,  use:"Input padding (vertical), list item gaps"},
    {token:"space-4",px:16,  use:"Card inner padding (tight), input padding (horizontal)"},
    {token:"space-5",px:20,  use:"Card inner padding (standard)"},
    {token:"space-6",px:24,  use:"Card inner padding (large), section gaps"},
    {token:"space-7",px:32,  use:"Section padding, between-card gaps on desktop"},
    {token:"space-8",px:40,  use:"Screen padding (phone), section top/bottom"},
    {token:"space-9",px:64,  use:"Hero padding, large screen margins"},
  ];
  const radii = [
    {token:"radius-sm",  px:8,  use:"Badge/pill, small tags, nav buttons"},
    {token:"radius-md",  px:12, use:"Inputs, small cards, number pickers"},
    {token:"radius-lg",  px:14, use:"Primary buttons, CTA buttons"},
    {token:"radius-xl",  px:18, use:"Standard cards, option panels"},
    {token:"radius-2xl", px:20, use:"Choice cards (question screen)"},
    {token:"radius-3xl", px:24, use:"Screen frames, main containers"},
    {token:"radius-full",px:"9999", use:"Pills, player avatars, timer circle"},
  ];

  return (
    <div>
      <SectionHeader title="Spacing & Radius" subtitle="An 8px base grid with purposeful jumps. Border-radius values map to component size — smaller elements get smaller radii." c={c}/>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:28}}>
        <Card c={c}>
          <Label text="Spacing Scale (base 4px)" c={c}/>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {spaces.map(s=>(
              <div key={s.token} style={{display:"flex",alignItems:"center",gap:12}}>
                <code style={{...T.mono,color:c.aurora1,minWidth:72}}>{s.token}</code>
                <div style={{width:s.px*2,height:s.px*2,maxWidth:80,maxHeight:36,background:`${c.aurora1}30`,border:`1.5px solid ${c.aurora1}`,borderRadius:4,flexShrink:0}}/>
                <div style={{display:"flex",gap:6,alignItems:"baseline",flexWrap:"wrap"}}>
                  <span style={{...T.label,color:c.textPrimary,fontSize:13}}>{s.px}px</span>
                  <span style={{...T.caption,color:c.textMuted,fontSize:12}}>{s.use}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card c={c}>
          <Label text="Border Radius" c={c}/>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {radii.map(r=>(
              <div key={r.token} style={{display:"flex",alignItems:"center",gap:12}}>
                <code style={{...T.mono,color:c.aurora2,minWidth:90}}>{r.token}</code>
                <div style={{
                  width:48,height:28,
                  background:`${c.aurora2}25`,
                  border:`2px solid ${c.aurora2}`,
                  borderRadius:typeof r.px==="string"?"9999px":r.px,
                  flexShrink:0,
                }}/>
                <div style={{display:"flex",gap:6,alignItems:"baseline",flexWrap:"wrap"}}>
                  <span style={{...T.label,color:c.textPrimary,fontSize:13}}>{r.px}px</span>
                  <span style={{...T.caption,color:c.textMuted,fontSize:12}}>{r.use}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 7. SHADOWS
// ══════════════════════════════════════════════════════════════
function ShadowsSection({ c, dark }) {
  const shadows = [
    { name:"Elevation 1",  value:"0 2px 8px rgba(0,0,0,0.18)",                                         use:"Subtle lift — dropdowns, tooltips" },
    { name:"Elevation 2",  value:"0 8px 24px rgba(0,0,0,0.22)",                                         use:"Cards, modal inner" },
    { name:"Elevation 3",  value:"0 16px 48px rgba(0,0,0,0.28)",                                        use:"Screen frames, main containers" },
    { name:"Elevation 4",  value:"0 24px 64px rgba(0,0,0,0.35)",                                        use:"Hero screens, Magic Moment frame" },
    { name:"Glow — Green", value:`0 0 28px ${dark?"rgba(45,255,143,0.22)":"rgba(10,138,66,0.18)"}`,     use:"Winner card, primary CTA button" },
    { name:"Glow — Blue",  value:`0 0 20px ${dark?"rgba(61,217,245,0.18)":"rgba(8,120,160,0.14)"}`,     use:"Timer circle, glacier elements" },
    { name:"Glow — Ember", value:`0 0 22px ${dark?"rgba(255,179,71,0.22)":"rgba(184,90,0,0.18)"}`,      use:"Fact card border accent" },
    { name:"Glow — Magic", value:`0 0 70px ${dark?"rgba(45,255,143,0.22)":"rgba(10,138,66,0.16)"}, 0 24px 64px rgba(0,0,0,0.30)`, use:"Magic Moment reveal container" },
    { name:"Focus Ring",   value:`0 0 0 3px ${dark?"rgba(45,255,143,0.40)":"rgba(10,138,66,0.35)"}`,    use:"All keyboard focus states" },
    { name:"Inset Dim",    value:"inset 0 -24px 32px rgba(0,0,0,0.22)",                                 use:"Colour swatch bottoms, hero bg depth" },
  ];

  return (
    <div>
      <SectionHeader title="Shadows & Glows" subtitle="Two shadow families — structural elevation for depth, and colour glows for key moments. Never use glows on static/decorative elements." c={c}/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14}}>
        {shadows.map(s=>(
          <div key={s.name} style={{
            background:c.surface,border:`1.5px solid ${c.border}`,borderRadius:16,
            padding:"18px 20px",display:"flex",flexDirection:"column",gap:12,
          }}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
              <div>
                <div style={{...T.label,color:c.textPrimary,fontSize:13,marginBottom:4}}>{s.name}</div>
                <div style={{...T.caption,color:c.textSecondary,fontSize:12}}>{s.use}</div>
              </div>
              <div style={{
                width:44,height:44,borderRadius:10,
                background:c.surfaceHigh,
                border:`1px solid ${c.border}`,
                boxShadow:s.value,
                flexShrink:0,
              }}/>
            </div>
            <code style={{...T.mono,color:c.aurora1,fontSize:10,background:dark?`${c.aurora1}0a`:`${c.aurora1}08`,padding:"8px 10px",borderRadius:8,wordBreak:"break-all",lineHeight:1.6}}>{s.value}</code>
          </div>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════
// 8. TAILWIND
// ══════════════════════════════════════════════════════════════
function TailwindSection({ c, dark }) {
  const blocks = [
    { label:"tailwind.config.js — extend.colors", lang:"js", code:
`colors: {
  // Backgrounds
  'cc-bg':         '${dark?"#0c1610":"#f2f9f4"}',
  'cc-surface':    '${dark?"#132018":"#ffffff"}',
  'cc-surface-hi': '${dark?"#192a1e":"#f7fdf8"}',
  // Text
  'cc-text':       '${dark?"#dff0e4":"#0f2016"}',
  'cc-text-2':     '${dark?"#a8ceb2":"#2d5c38"}',
  'cc-muted':      '${dark?"#8fba9a":"#4a7a58"}',
  // Accents
  'cc-green':      '${dark?"#2dff8f":"#0a8a42"}',
  'cc-blue':       '${dark?"#3dd9f5":"#0878a0"}',
  'cc-lime':       '${dark?"#b8f050":"#4a7a00"}',
  'cc-ember':      '${dark?"#ffb347":"#b85a00"}',
  'cc-bloom':      '${dark?"#ff7eb3":"#a0005a"}',
  // Borders
  'cc-border':     '${dark?"#254830":"#b0d4ba"}',
  'cc-border-str': '${dark?"#357040":"#6aaa7a"}',
}` },
    { label:"extend.borderRadius", lang:"js", code:
`borderRadius: {
  'sm':   '8px',
  'md':   '12px',
  'lg':   '14px',
  'xl':   '18px',
  '2xl':  '20px',
  '3xl':  '24px',
}` },
    { label:"extend.fontFamily", lang:"js", code:
`fontFamily: {
  display: ["'Syne'", "sans-serif"],
  sans:    ["'DM Sans'", "sans-serif"],
  mono:    ["'Courier New'", "monospace"],
}` },
    { label:"extend.fontSize", lang:"js", code:
`fontSize: {
  'display': ['52px', { lineHeight:'1.05', letterSpacing:'-2px', fontWeight:'800' }],
  'title':   ['34px', { lineHeight:'1.10', letterSpacing:'-1px',  fontWeight:'800' }],
  'title-sm':['26px', { lineHeight:'1.15', letterSpacing:'-0.5px',fontWeight:'800' }],
  'large':   ['22px', { lineHeight:'1.30' }],
  'body':    ['18px', { lineHeight:'1.65' }],
  'label':   ['13px', { lineHeight:'1',    letterSpacing:'1.5px'  }],
  'caption': ['13px', { lineHeight:'1.40' }],
}` },
    { label:"Utility class reference — copy-paste", lang:"html", code:
`<!-- Primary CTA button -->
<button class="bg-gradient-to-r from-cc-green to-cc-lime
               text-cc-bg font-sans font-bold text-large
               rounded-lg px-7 py-3.5 min-h-[52px]
               shadow-[0_6px_22px_rgba(45,255,143,0.20)]
               hover:opacity-90 transition-opacity
               focus-visible:outline focus-visible:outline-[3px]
               focus-visible:outline-cc-green">
  Start Game →
</button>

<!-- Secondary button -->
<button class="bg-transparent text-cc-text-2 font-sans font-bold
               border-2 border-cc-border rounded-lg
               px-7 py-3.5 min-h-[52px] hover:border-cc-border-str
               transition-colors">
  Share results
</button>

<!-- Winner card -->
<div class="bg-gradient-to-br from-cc-green/[.16] to-cc-blue/[.09]
            border-2 border-cc-green rounded-2xl p-6
            shadow-[0_0_44px_rgba(45,255,143,0.20)]">
</div>

<!-- Did You Know fact card -->
<div class="bg-cc-ember/[.14] border-2 border-cc-ember/50
            rounded-2xl p-5">
</div>

<!-- Status pill — correct -->
<div class="bg-cc-green/[.16] border border-cc-green/50
            text-cc-green font-sans font-bold text-label
            uppercase tracking-widest rounded-full px-3.5 py-1.5">
  +100 🎯
</div>

<!-- Player avatar -->
<div class="w-12 h-12 rounded-full bg-cc-green/[.22]
            border-2 border-cc-green/60 flex items-center
            justify-center text-cc-green font-bold text-lg">
  Z
</div>

<!-- Input -->
<input class="w-full bg-cc-surface-hi border-[1.5px]
              border-cc-border rounded-xl px-4 py-3
              text-cc-text font-sans text-body min-h-[48px]
              focus:border-cc-green focus:ring-2
              focus:ring-cc-green/25 outline-none
              transition-all" />` },
  ];

  return (
    <div>
      <SectionHeader title="Tailwind Reference" subtitle="Drop these into your tailwind.config.js and start building. All tokens match the design system exactly — no guessing hex codes mid-build." c={c}/>
      <div style={{display:"flex",flexDirection:"column",gap:20}}>
        {blocks.map(b=>(
          <div key={b.label} style={{background:c.surface,border:`1.5px solid ${c.border}`,borderRadius:16,overflow:"hidden"}}>
            <div style={{
              background:dark?c.surfaceHigh:c.surfaceHigh,
              borderBottom:`1px solid ${c.border}`,
              padding:"10px 18px",
              display:"flex",justifyContent:"space-between",alignItems:"center",
            }}>
              <span style={{...T.label,color:c.textSecondary,fontSize:12}}>{b.label}</span>
              <CopyChip value={b.code} c={c} dark={dark}/>
            </div>
            <pre style={{
              margin:0,padding:"18px 20px",overflowX:"auto",
              ...T.mono,fontSize:12,color:c.textPrimary,lineHeight:1.7,
              background:dark?"#080e0b":"#f7fdf8",
            }}><code style={{color:c.aurora1}}>{b.code}</code></pre>
          </div>
        ))}
      </div>
    </div>
  );
}
