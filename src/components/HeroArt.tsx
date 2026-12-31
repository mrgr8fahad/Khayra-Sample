// Laptop illustration. Labels are generic on purpose: no performance figures.
export default function HeroArt({ className }: { className?: string }) {
  return (
<svg className={className} viewBox="0 0 600 500" role="img" aria-label="A laptop showing a campaign dashboard, with cards for a new enquiry and a booked demo">
<defs><linearGradient id="hero-g1" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9c8ff"/><stop offset="1" stopColor="#a47df3"/></linearGradient><linearGradient id="hero-g2" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#dcd9e8"/><stop offset="1" stopColor="#aaa5be"/></linearGradient><linearGradient id="hero-g3" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#6326d9" stopOpacity=".28"/><stop offset="1" stopColor="#6326d9" stopOpacity="0"/></linearGradient></defs>
<path d="M150 46Q162 14 198 12L520 6q56 0 60 56l10 340q0 60-58 62L82 476Q14 474 28 408z" fill="url(#hero-g1)"/>
<path d="M440 9l80-3q56 0 60 56l10 340q0 60-58 62l-150 4z" fill="#8f5cf0" opacity=".28"/>
<ellipse cx="300" cy="432" rx="250" ry="16" fill="#4a16b0" opacity=".25"/>
<rect x="96" y="112" width="408" height="276" rx="18" fill="#17132e"/><rect x="110" y="126" width="380" height="248" rx="7" fill="#fff"/>
<path d="M50 388h500l-20 32q-6 8-18 8H88q-12 0-18-8z" fill="url(#hero-g2)"/><path d="M50 388h500l-3 6H53z" fill="#f2f0f8"/><path d="M256 388h88q-3 10-14 10h-60q-11 0-14-10z" fill="#8d88a3"/>
<path d="M110 133q0-7 7-7h51v248h-51q-7 0-7-7z" fill="#4a16b0"/><g fill="#a985f5"><rect x="124" y="172" width="30" height="7" rx="3.5"/><rect x="124" y="196" width="30" height="7" rx="3.5"/><rect x="124" y="220" width="22" height="7" rx="3.5"/></g><rect x="124" y="143" width="19" height="15" rx="4" fill="#fff"/>
<g fontFamily="var(--font-display)" fill="#0e1230"><text x="186" y="158" fontSize="16" fontWeight="800">Campaign overview</text><text x="186" y="177" fontSize="12" fill="#5b5f78">Enquiries over time</text></g>
<g stroke="#e9e3f7"><path d="M186 208h286M186 242h286M186 276h286"/></g>
<path d="M186 270C216 266 226 250 254 253s36-24 66-22 38-20 66-18 48-22 86-24v89H186z" fill="url(#hero-g3)"/><path d="M186 270C216 266 226 250 254 253s36-24 66-22 38-20 66-18 48-22 86-24" fill="none" stroke="#6326d9" strokeWidth="4" strokeLinecap="round"/>
<g><rect x="186" y="298" width="88" height="58" rx="9" fill="#eee6ff"/><rect x="285" y="298" width="88" height="58" rx="9" fill="#eee6ff"/><rect x="384" y="298" width="88" height="58" rx="9" fill="#6326d9"/></g>
<g fontFamily="var(--font-sans)" fontSize="13" fontWeight="600" textAnchor="middle" fill="#4a16b0"><text x="230" y="332">Search</text><text x="329" y="332">Social</text><text x="428" y="332" fill="#fff">Ads</text></g>
<g><rect x="16" y="72" width="212" height="76" rx="16" fill="#4a16b0" opacity=".18"/><rect x="12" y="64" width="212" height="76" rx="16" fill="#fff"/><circle cx="50" cy="102" r="21" fill="#eee6ff"/><path d="M40 95h20v14H40zM40 95l10 8 10-8" fill="none" stroke="#6326d9" strokeWidth="2.4" strokeLinejoin="round"/></g>
<g><rect x="374" y="406" width="216" height="76" rx="16" fill="#4a16b0" opacity=".18"/><rect x="370" y="398" width="216" height="76" rx="16" fill="#fff"/><circle cx="408" cy="436" r="21" fill="#6326d9"/><path d="M399 436l7 7 12-14" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></g>
<g fontFamily="var(--font-display)" fill="#0e1230" fontSize="16" fontWeight="700"><text x="82" y="98">New enquiry</text><text x="440" y="432">Demo booked</text></g><g fontFamily="var(--font-sans)" fontSize="13" fill="#5b5f78"><text x="82" y="118">From a search ad</text><text x="440" y="452">For a SaaS partner</text></g>
</svg>
  );
}
