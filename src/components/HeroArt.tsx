"use client";

import { useState } from "react";

// Laptop illustration. Labels are generic on purpose: no performance figures.
const channels = [
  { name: "Search", x: 186, from: "From a Google search", line: "M186 270C220 268 240 262 264 256s44-10 68-20 46-16 68-24 46-14 72-18" },
  { name: "Social", x: 285, from: "From Instagram", line: "M186 262C206 240 222 238 244 254s42 14 62-10 44-20 64 0 44 4 102-34" },
  { name: "Ads", x: 384, from: "From a search ad", line: "M186 270C216 266 226 250 254 253s36-24 66-22 38-20 66-18 48-22 86-24" },
];

export default function HeroArt({ className }: { className?: string }) {
  const [current, setCurrent] = useState(2);
  const channel = channels[current];
  // Cards drift slightly against the pointer, for depth.
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", String((e.clientX - box.left) / box.width - 0.5));
    e.currentTarget.style.setProperty("--my", String((e.clientY - box.top) / box.height - 0.5));
  };
  return (
<svg className={className} viewBox="0 0 600 500" role="group" aria-label="A laptop showing a campaign dashboard. Choose a channel to change the chart." onPointerMove={onMove}>
<defs><linearGradient id="hero-g1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9c8ff"/><stop offset="1" stopColor="#a47df3"/></linearGradient><linearGradient id="hero-g2" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#dcd9e8"/><stop offset="1" stopColor="#aaa5be"/></linearGradient><linearGradient id="hero-g3" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#6326d9" stopOpacity=".28"/><stop offset="1" stopColor="#6326d9" stopOpacity="0"/></linearGradient></defs>
<path d="M150 46Q162 14 198 12L520 6q56 0 60 56l10 340q0 60-58 62L82 476Q14 474 28 408z" fill="url(#hero-g1)"/>
<path d="M440 9l80-3q56 0 60 56l10 340q0 60-58 62l-150 4z" fill="#8f5cf0" opacity=".28"/>
<ellipse cx="300" cy="432" rx="250" ry="16" fill="#4a16b0" opacity=".25"/>
<rect x="96" y="112" width="408" height="276" rx="18" fill="#17132e"/><rect x="110" y="126" width="380" height="248" rx="7" fill="#fff"/>
<path d="M50 388h500l-20 32q-6 8-18 8H88q-12 0-18-8z" fill="url(#hero-g2)"/><path d="M50 388h500l-3 6H53z" fill="#f2f0f8"/><path d="M256 388h88q-3 10-14 10h-60q-11 0-14-10z" fill="#8d88a3"/>
<path d="M110 133q0-7 7-7h51v248h-51q-7 0-7-7z" fill="#4a16b0"/><g fill="#a985f5"><rect x="124" y="172" width="30" height="7" rx="3.5"/><rect x="124" y="196" width="30" height="7" rx="3.5"/><rect x="124" y="220" width="22" height="7" rx="3.5"/></g><rect x="124" y="143" width="19" height="15" rx="4" fill="#fff"/>
<g fontFamily="var(--font-display)" fill="#0e1230"><text x="186" y="158" fontSize="16" fontWeight="800">Campaign overview</text><text x="186" y="177" fontSize="12" fill="#5b5f78">Enquiries over time</text></g>
<g stroke="#e9e3f7"><path d="M186 208h286M186 242h286M186 276h286"/></g>
<g key={current} className="hero-line"><path d={`${channel.line}V276H186z`} fill="url(#hero-g3)"/><path d={channel.line} pathLength={1} fill="none" stroke="#6326d9" strokeWidth="4" strokeLinecap="round"/></g>
{channels.map((c, i) => (
<g key={c.name} className="hero-channel" role="button" tabIndex={0} aria-pressed={i === current} onClick={() => setCurrent(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setCurrent(i); } }}>
<rect x={c.x} y="298" width="88" height="58" rx="9" fill={i === current ? "#6326d9" : "#eee6ff"}/>
<text x={c.x + 44} y="332" fontFamily="var(--font-sans)" fontSize="15" fontWeight="600" textAnchor="middle" fill={i === current ? "#fff" : "#4a16b0"}>{c.name}</text>
</g>
))}
<g className="hero-card"><rect x="16" y="72" width="212" height="76" rx="16" fill="#4a16b0" opacity=".18"/><rect x="12" y="64" width="212" height="76" rx="16" fill="#fff"/><circle cx="50" cy="102" r="21" fill="#eee6ff"/><path d="M40 95h20v14H40zM40 95l10 8 10-8" fill="none" stroke="#6326d9" strokeWidth="2.4" strokeLinejoin="round"/><text x="82" y="98" fontFamily="var(--font-display)" fontSize="16" fontWeight="700" fill="#0e1230">New enquiry</text><text x="82" y="118" fontFamily="var(--font-sans)" fontSize="12.5" fill="#5b5f78">{channel.from}</text></g>
<g className="hero-card hero-card-b"><rect x="374" y="406" width="216" height="76" rx="16" fill="#4a16b0" opacity=".18"/><rect x="370" y="398" width="216" height="76" rx="16" fill="#fff"/><circle cx="408" cy="436" r="21" fill="#6326d9"/><path d="M399 436l7 7 12-14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/><text x="440" y="432" fontFamily="var(--font-display)" fontSize="16" fontWeight="700" fill="#0e1230">Demo booked</text><text x="440" y="452" fontFamily="var(--font-sans)" fontSize="13" fill="#5b5f78">For a SaaS partner</text></g>
</svg>
  );
}
