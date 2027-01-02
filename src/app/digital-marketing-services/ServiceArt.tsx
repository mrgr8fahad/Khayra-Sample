import type { AnySlug } from "@/data/service-pages";
import styles from "./ServicePage.module.css";

// Hero illustrations for the service pages. Plain SVG shapes with a few words,
// so they stay sharp and need no image files.

const P = "#6528d8";
const DEEP = "#4b17b0";
const MID = "#b58aff";
const LILAC = "#f3edff";
const LINE = "#e0d4f6";
const INK = "#11142d";

const Bar = ({ x, y, w, h = 10, fill = LINE }: { x: number; y: number; w: number; h?: number; fill?: string }) => (
  <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill} />
);
const Card = ({ x, y, w, h, r = 18 }: { x: number; y: number; w: number; h: number; r?: number }) => (
  <rect x={x} y={y} width={w} height={h} rx={r} fill="#fff" className={styles.artCard} />
);
const SearchBar = ({ text }: { text: string }) => (
  <g>
    <Card x={56} y={52} w={448} h={60} r={30} />
    <g fill="none" stroke={P} strokeWidth="4" strokeLinecap="round">
      <circle cx="90" cy="80" r="9" />
      <path d="m97 87 8 8" />
    </g>
    <text x="122" y="89" fontSize="20" fill={INK}>{text}</text>
  </g>
);

const Label = ({ x, y, children, fill = INK, size = 21 }: { x: number; y: number; children: string; fill?: string; size?: number }) => (
  <text x={x} y={y} fontSize={size} fontWeight="700" fill={fill} textAnchor="middle">{children}</text>
);
const Tick = ({ x, y, r = 16, on = true }: { x: number; y: number; r?: number; on?: boolean }) => (
  <g>
    <circle cx={x} cy={y} r={r} fill={on ? P : LILAC} stroke={on ? P : MID} strokeWidth="2" />
    {on && <path d={`m${x - r * 0.45} ${y} ${r * 0.32} ${r * 0.34} ${r * 0.6}-${r * 0.66}`} fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />}
  </g>
);
type ArtSlug = AnySlug | "about";

const art: Record<ArtSlug, React.ReactNode> = {
  "saas-partner-services": (
    <>
      <path d="M110 320C150 200 210 330 280 215S400 150 450 96" fill="none" stroke="#fff" strokeWidth="6" strokeDasharray="2 15" strokeLinecap="round" />
      <Card x={36} y={286} w={164} h={92} />
      <Label x={118} y={326}>Find</Label>
      <Bar x={68} y={344} w={100} fill="#cbb6f2" />
      <Card x={198} y={166} w={164} h={92} />
      <Label x={280} y={206}>Sell</Label>
      <Bar x={230} y={224} w={100} fill="#cbb6f2" />
      <rect x="360" y="46" width="164" height="92" rx="18" fill={DEEP} className={styles.artCard} />
      <Label x={442} y={86} fill="#fff">Onboard</Label>
      <Bar x={392} y={104} w={100} fill={MID} />
      <g><circle cx="442" cy="250" r="44" fill="#fff" className={styles.artCard} /><Tick x={442} y={250} r={26} /></g>
    </>
  ),
  "saas-sales-reselling": (
    <>
      <Card x={30} y={130} w={150} h={170} />
      <rect x="58" y="156" width="94" height="68" rx="10" fill={MID} />
      <path d="M58 172h94" stroke={DEEP} strokeWidth="6" />
      <Label x={105} y={268} size={19}>Your app</Label>
      <path d="M186 215h28m-11-11 11 11-11 11M350 215h28m-11-11 11 11-11 11" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="222" y="110" width="122" height="210" rx="22" fill={DEEP} className={styles.artCard} />
      <circle cx="283" cy="176" r="24" fill="#fff" /><path d="M243 244c0-50 80-50 80 0z" fill="#fff" />
      <Label x={283} y={286} fill="#fff" size={20}>Khayra</Label>
      {[70, 180, 290].map((y, i) => (
        <g key={y}><Card x={386} y={y} w={144} h={82} r={16} /><circle cx="416" cy={y + 41} r="16" fill={[P, MID, DEEP][i]} /><Bar x={444} y={y + 28} w={66} fill="#cbb6f2" /><Bar x={444} y={y + 46} w={46} h={8} /></g>
      ))}
    </>
  ),
  "b2b-lead-generation": (
    <>
      <g opacity=".5"><Card x={150} y={40} w={330} h={120} /></g>
      <g opacity=".75"><Card x={115} y={76} w={370} h={140} /></g>
      <Card x={72} y={116} w={416} h={260} r={24} />
      <circle cx="134" cy="178" r="34" fill={MID} /><circle cx="134" cy="169" r="12" fill="#fff" /><path d="M113 199c0-26 42-26 42 0z" fill="#fff" />
      <text x="188" y="174" fontSize="23" fontWeight="700" fill={INK}>Operations head</text>
      <Bar x={188} y={190} w={170} />
      {["Has the problem", "Right size", "Can decide"].map((l, i) => (
        <g key={l}><Tick x={118} y={250 + i * 42} r={14} /><text x="148" y={257 + i * 42} fontSize="20" fill={INK}>{l}</text></g>
      ))}
      <g><rect x="352" y="300" width="164" height="54" rx="27" fill={P} className={styles.artCard} /><Label x={434} y={334} fill="#fff" size={20}>Qualified</Label></g>
    </>
  ),
  "channel-partner-development": (
    <>
      <g stroke="#fff" strokeWidth="5" strokeDasharray="2 13" strokeLinecap="round"><path d="M280 215 112 100M280 215 448 100M280 215 96 320M280 215 464 320M280 215V372" /></g>
      {[[112, 96, "Dealers"], [448, 96, "Agencies"], [102, 322, "Advisers"], [458, 322, "Resellers"]].map(([x, y, l]) => (
        <g key={l as string}><Card x={(x as number) - 70} y={(y as number) - 32} w={140} h={64} r={32} /><Label x={x as number} y={(y as number) + 7} size={20}>{l as string}</Label></g>
      ))}
      <circle cx="280" cy="210" r="76" fill={DEEP} className={styles.artCard} />
      <Label x={280} y={204} fill="#fff" size={22}>Your</Label><Label x={280} y={232} fill="#fff" size={22}>software</Label>
      <circle cx="280" cy="372" r="24" fill="#fff" className={styles.artCard} /><path d="M270 372h20M280 362v20" stroke={P} strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  "saas-digital-marketing": (
    <>
      <Card x={36} y={48} w={404} h={270} />
      <path d="M36 82V66a18 18 0 0 1 18-18h368a18 18 0 0 1 18 18v16z" fill={DEEP} />
      <text x="62" y="134" fontSize="25" fontWeight="800" fill={INK}>What it fixes,</text><text x="62" y="164" fontSize="25" fontWeight="800" fill={INK}>in one line</text>
      <Bar x={62} y={184} w={180} />
      <rect x="62" y="214" width="170" height="46" rx="23" fill={P} /><Label x={147} y={244} fill="#fff" size={19}>Start free trial</Label>
      <rect x="276" y="106" width="140" height="154" rx="14" fill={LILAC} /><path d="M292 236c30-6 34-56 58-60s26-30 50-50" fill="none" stroke={P} strokeWidth="6" strokeLinecap="round" />
      <g><Card x={300} y={286} w={224} h={98} /><Tick x={340} y={335} r={20} /><text x="374" y="330" fontSize="20" fontWeight="700" fill={INK}>Active user</text><Bar x={374} y={344} w={110} /></g>
    </>
  ),
  "implementation-onboarding": (
    <>
      <Card x={84} y={40} w={392} h={350} r={24} />
      <text x="118" y="90" fontSize="23" fontWeight="700" fill={INK}>Onboarding</text>
      <Bar x={118} y={108} w={324} h={14} fill={LILAC} /><Bar x={118} y={108} w={243} h={14} fill={P} />
      {["Account ready", "Data imported", "Team trained", "First-week check-in"].map((l, i) => (
        <g key={l}><rect x="110" y={144 + i * 58} width="340" height="48" rx="12" fill={i < 3 ? LILAC : "#fff"} stroke={i < 3 ? LILAC : MID} strokeWidth="2" /><Tick x={138} y={168 + i * 58} r={14} on={i < 3} /><text x="168" y={175 + i * 58} fontSize="20" fill={INK}>{l}</text></g>
      ))}
    </>
  ),
  about: (
    <>
      <path d="M190 130C250 130 240 210 280 210M190 300C250 300 240 220 280 220M330 215h70" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
      <Card x={34} y={88} w={176} h={88} /><Label x={122} y={139} size={20}>Businesses</Label>
      <Card x={34} y={256} w={176} h={88} /><Label x={122} y={307} size={20}>SaaS firms</Label>
      <circle cx="298" cy="215" r="62" fill="#fff" className={styles.artCard} />
      <g transform="translate(266 180) scale(1.7)"><path fill="#8f5cf0" d="M0 17l7-5v30H0z" /><path fill={P} d="M9 8l8-6v40H9z" /><path fill="#a985f5" d="M19 19L31 5h7L24 22z" /><path fill={DEEP} d="M19 21h6l13 21h-9L19 26z" /></g>
      <rect x="388" y="161" width="140" height="108" rx="20" fill={DEEP} className={styles.artCard} /><Label x={458} y={208} fill="#fff" size={20}>More</Label><Label x={458} y={236} fill="#fff" size={20}>customers</Label>
    </>
  ),
  seo: (
    <>
      <SearchBar text="your service near me" />
      <Card x={56} y={136} w={448} h={100} />
      <circle cx="98" cy="186" r="22" fill={P} />
      <path d="m88 186 7 7 13-14" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <text x="138" y="180" fontSize="22" fontWeight="700" fill={P}>Your business</text>
      <Bar x={138} y={198} w={300} />
      <g opacity=".72">
        <Card x={80} y={254} w={400} h={64} r={14} />
        <Bar x={104} y={274} w={150} fill="#cbb6f2" />
        <Bar x={104} y={294} w={290} h={8} />
      </g>
      <g opacity=".45">
        <Card x={104} y={334} w={352} h={56} r={14} />
        <Bar x={126} y={350} w={120} fill="#cbb6f2" />
        <Bar x={126} y={368} w={240} h={8} />
      </g>
    </>
  ),
  sem: (
    <>
      <SearchBar text="book a service today" />
      <Card x={40} y={148} w={268} h={196} />
      <rect x="62" y="170" width="112" height="32" rx="16" fill={LILAC} />
      <text x="118" y="192" fontSize="17" fontWeight="600" fill={P} textAnchor="middle">Sponsored</text>
      <text x="62" y="236" fontSize="22" fontWeight="700" fill={INK}>Your ad here</text>
      <Bar x={62} y={256} w={210} />
      <Bar x={62} y={276} w={170} />
      <text x="62" y="322" fontSize="18" fontWeight="600" fill={P}>Call now</text>
      <path d="M318 246h34m-13-13 13 13-13 13" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <Card x={364} y={128} w={156} h={256} />
      <rect x="380" y="144" width="124" height="74" rx="10" fill={MID} />
      <Bar x={380} y={236} w={110} fill="#cbb6f2" />
      <Bar x={380} y={256} w={124} h={8} />
      <rect x="380" y="280" width="124" height="28" rx="8" fill={LILAC} />
      <rect x="380" y="326" width="124" height="40" rx="20" fill={P} />
      <text x="442" y="352" fontSize="18" fontWeight="600" fill="#fff" textAnchor="middle">Enquire</text>
    </>
  ),
  "social-media-marketing": (
    <>
      <Card x={36} y={60} w={290} h={300} />
      <text x="60" y="100" fontSize="21" fontWeight="700" fill={INK}>This month</text>
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3].map((c) => {
          const fill = ({ "0-1": P, "1-0": MID, "1-3": DEEP, "2-2": P, "3-1": MID, "3-3": P } as Record<string, string>)[`${r}-${c}`];
          return <rect key={`${r}${c}`} x={60 + c * 62} y={122 + r * 56} width="52" height="46" rx="10" fill={fill ?? LILAC} />;
        }),
      )}
      <Card x={300} y={36} w={220} h={352} r={26} />
      <circle cx="338" cy="76" r="17" fill={P} />
      <Bar x={366} y={66} w={96} fill="#cbb6f2" />
      <Bar x={366} y={83} w={60} h={8} />
      <rect x="318" y="108" width="184" height="176" rx="14" fill={MID} />
      <path d="m392 164 50 32-50 32z" fill="#fff" />
      <path d="M347 330c-20-13-25-25-17-33 6-6 14-3 17 4 3-7 11-10 17-4 8 8 3 20-17 33z" fill={P} />
      <path d="M392 298h34a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8h-18l-12 9v-9h-4a8 8 0 0 1-8-8v-12a8 8 0 0 1 8-8z" fill="none" stroke={P} strokeWidth="4" strokeLinejoin="round" />
      <Bar x={320} y={352} w={164} />
    </>
  ),
  "performance-marketing": (
    <>
      {[
        ["Ad", 448, "#fff", INK],
        ["Landing page", 364, LILAC, INK],
        ["Enquiry", 280, P, "#fff"],
        ["Customer", 196, DEEP, "#fff"],
      ].map(([label, w, fill, color], i) => (
        <g key={label as string}>
          <rect x={280 - (w as number) / 2} y={44 + i * 88} width={w as number} height="64" rx="32" fill={fill as string} className={styles.artCard} />
          <text x="280" y={83 + i * 88} fontSize="21" fontWeight="700" fill={color as string} textAnchor="middle">{label}</text>
          {i < 3 && <path d={`m272 ${116 + i * 88} 8 8 8-8`} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
        </g>
      ))}
    </>
  ),
  "website-development": (
    <>
      <Card x={36} y={56} w={430} h={290} />
      <path d="M36 92V74a18 18 0 0 1 18-18h394a18 18 0 0 1 18 18v18z" fill={DEEP} />
      <g fill={MID}><circle cx="60" cy="74" r="6" /><circle cx="80" cy="74" r="6" /><circle cx="100" cy="74" r="6" /></g>
      <text x="62" y="146" fontSize="25" fontWeight="800" fill={INK}>What you do,</text>
      <text x="62" y="176" fontSize="25" fontWeight="800" fill={INK}>clearly</text>
      <Bar x={62} y={196} w={160} />
      <rect x="62" y="222" width="124" height="40" rx="20" fill={P} />
      <text x="124" y="248" fontSize="18" fontWeight="600" fill="#fff" textAnchor="middle">Contact</text>
      <rect x="262" y="116" width="180" height="146" rx="14" fill={MID} />
      {[62, 192, 322].map((x) => <rect key={x} x={x} y="284" width="120" height="42" rx="10" fill={LILAC} />)}
      <rect x="380" y="150" width="144" height="246" rx="24" fill={INK} />
      <rect x="388" y="158" width="128" height="230" rx="17" fill="#fff" />
      <rect x="400" y="174" width="104" height="72" rx="10" fill={MID} />
      <Bar x={400} y={262} w={92} h={12} fill={INK} />
      <Bar x={400} y={284} w={104} h={8} />
      <Bar x={400} y={300} w={76} h={8} />
      <rect x="400" y="330" width="104" height="36" rx="18" fill={P} />
    </>
  ),
  branding: (
    <>
      <Card x={36} y={44} w={236} h={196} />
      <path d="M154 84a50 50 0 1 1-50 50h50z" fill={P} />
      <path d="M142 72v50H92a50 50 0 0 1 50-50z" fill={MID} />
      <Card x={292} y={44} w={232} h={196} />
      <text x="316" y="136" fontSize="82" fontWeight="800" fill={INK}>Aa</text>
      <text x="316" y="176" fontSize="20" fontWeight="700" fill={INK}>Headings</text>
      <text x="316" y="206" fontSize="20" fill={INK}>Body text</text>
      {[DEEP, P, MID, LILAC].map((f, i) => <rect key={f} x={36 + i * 62} y="262" width="50" height="124" rx="14" fill={f} />)}
      <rect x="306" y="262" width="218" height="124" rx="16" fill={DEEP} className={styles.artCard} />
      <path d="M350 290a18 18 0 1 1-18 18h18z" fill="#fff" />
      <Bar x={388} y={296} w={104} fill="#fff" />
      <Bar x={388} y={316} w={70} h={8} fill={MID} />
      <Bar x={332} y={352} w={130} h={8} fill={MID} />
    </>
  ),
};

export default function ServiceArt({ slug, label }: { slug: ArtSlug; label: string }) {
  const id = `art-${slug}`;
  return (
    <svg viewBox="0 0 560 430" role="img" aria-label={label} className={styles.art}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#d9c6ff" />
          <stop offset="1" stopColor="#9a68f2" />
        </linearGradient>
      </defs>
      <rect width="560" height="430" rx="30" fill={`url(#${id})`} />
      {art[slug]}
    </svg>
  );
}
