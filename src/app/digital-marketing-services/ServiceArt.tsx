import type { ServiceSlug } from "@/data/service-pages";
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

const art: Record<ServiceSlug, React.ReactNode> = {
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

export default function ServiceArt({ slug, label }: { slug: ServiceSlug; label: string }) {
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
