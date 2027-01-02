"use client";

import { useState } from "react";
import { Choices, NoteLink, TextField } from "./controls";
import styles from "./tools.module.css";

// All dark enough for white lettering.
const colours = [["#6528d8", "Violet"], ["#0b6e6e", "Teal"], ["#b3261e", "Red"], ["#1f4fa8", "Blue"], ["#2f6b2f", "Green"], ["#9a4a00", "Copper"]] as const;
const letters = [["modern", "Modern"], ["classic", "Classic"], ["bold", "Bold"]] as const;
const marks = [["circle", "Circle"], ["square", "Square"], ["leaf", "Leaf"], ["hex", "Hexagon"]] as const;
type Letter = (typeof letters)[number][0];
type Mark = (typeof marks)[number][0];

const fonts: Record<Letter, React.CSSProperties> = {
  modern: { fontFamily: "var(--font-display)", fontWeight: 600, letterSpacing: "-0.02em" },
  classic: { fontFamily: "Georgia, 'Times New Roman', serif", fontWeight: 400, letterSpacing: "0.01em" },
  bold: { fontFamily: "var(--font-display)", fontWeight: 800, letterSpacing: "0.03em", textTransform: "uppercase" },
};
const shapes: Record<Mark, string> = {
  circle: "M24 2a22 22 0 1 1 0 44 22 22 0 0 1 0-44z",
  square: "M12 3h24a9 9 0 0 1 9 9v24a9 9 0 0 1-9 9H12a9 9 0 0 1-9-9V12a9 9 0 0 1 9-9z",
  leaf: "M3 3h22a20 20 0 0 1 20 20v22H23A20 20 0 0 1 3 25z",
  hex: "M24 1 44 12.500v23L24 47 4 35.500v-23z",
};

function Logo({ mark, initial, fill, ink, font }: { mark: Mark; initial: string; fill: string; ink: string; font: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path d={shapes[mark]} fill={fill} />
      <text x="24" y="33" fontSize="25" textAnchor="middle" fill={ink} style={font}>
        {initial}
      </text>
    </svg>
  );
}

export default function BrandMixer() {
  const [name, setName] = useState("Your Brand");
  const [colour, setColour] = useState<string>(colours[1][0]);
  const [letter, setLetter] = useState<Letter>("modern");
  const [mark, setMark] = useState<Mark>("leaf");
  const n = name.trim() || "Your Brand";
  const initial = Array.from(n)[0].toUpperCase();
  const logo = (fill: string, ink: string) => <Logo mark={mark} initial={initial} fill={fill} ink={ink} font={fonts[letter]} />;
  const label = <T extends string>(list: readonly (readonly [T, string])[], v: string) => list.find((x) => x[0] === v)?.[1];

  return (
    <div className={styles.split}>
      <div className={styles.controls}>
        <TextField label="Brand name" value={name} onChange={setName} max={18} />
        <fieldset className={styles.swatches}>
          <legend>Colour</legend>
          <div>
            {colours.map(([hex, title]) => (
              <label key={hex} title={title}>
                <input type="radio" name="brand-colour" checked={colour === hex} onChange={() => setColour(hex)} aria-label={title} />
                <span style={{ background: hex }} />
              </label>
            ))}
          </div>
        </fieldset>
        <Choices legend="Lettering" options={letters} value={letter} onChange={setLetter} />
        <Choices legend="Mark" options={marks} value={mark} onChange={setMark} />
      </div>
      <div className={styles.stage}>
        <div className={styles.brand} style={{ "--brand": colour } as React.CSSProperties}>
          <div className={styles.brandCard}>
            {logo("#fff", colour)}
            <b style={fonts[letter]}>{n}</b>
          </div>
          <div className={styles.brandIcon}>
            {logo(colour, "#fff")}
            <span>App icon</span>
          </div>
          <div className={styles.brandSign}>
            {logo(colour, "#fff")}
            <b style={fonts[letter]}>{n}</b>
          </div>
        </div>
        <p>A quick sketch to react to. A real identity starts with your customers and competitors, then the drawing.</p>
        <NoteLink note={`I'd like help with branding.\nBrand name: ${n}\nDirection I liked: ${label(colours, colour)}, ${label(letters, letter)?.toLowerCase()} lettering, ${label(marks, mark)?.toLowerCase()} mark`}>
          Develop This Direction
        </NoteLink>
      </div>
    </div>
  );
}
