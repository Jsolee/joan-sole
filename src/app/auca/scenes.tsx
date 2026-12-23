/* Sixteen scenes for one sheet, all cut with the same tool: thick ink, flat colour, tapered gouges. */
const K = "#1b1340", W = "#fff6e6", R = "#e6362c", Y = "#ffc825", G = "#168a57", B = "#2b66d6", S = "#ffcda3", P = "#ff8fae", N = "#241a63";
const ln = { stroke: K, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const f = (v: number) => +v.toFixed(1);

/* a gouge: a mark that starts thin, swells and closes */
const cut = (x1: number, y1: number, x2: number, y2: number, w = 3) => {
  const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * w, ny = (dx / l) * w, mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  return `M${f(x1)} ${f(y1)}Q${f(mx + nx)} ${f(my + ny)} ${f(x2)} ${f(y2)}Q${f(mx - nx)} ${f(my - ny)} ${f(x1)} ${f(y1)}Z`;
};
const Cuts = ({ d, c = K }: { d: number[][]; c?: string }) => <path d={d.map((a) => cut(a[0], a[1], a[2], a[3], a[4])).join("")} fill={c} />;
const Rays = ({ x, y, a = 40, b = 190, n = 26, c, w = 4, from = 0, to = 360 }: { x: number; y: number; a?: number; b?: number; n?: number; c: string; w?: number; from?: number; to?: number }) => (
  <Cuts c={c} d={Array.from({ length: n }, (_, i) => { const t = ((from + ((to - from) * i) / n) * Math.PI) / 180, k = i % 2 ? 1 : 0.8; return [x + Math.cos(t) * a, y + Math.sin(t) * a, x + Math.cos(t) * b * k, y + Math.sin(t) * b * k, w]; })} />
);
const Floor = ({ y = 196, c, k = K }: { y?: number; c: string; k?: string }) => (<><rect x="-6" y={y} width="252" height="60" fill={c} /><path d={`M-6 ${y}H246`} {...ln} /><Cuts c={k} d={[[14, y + 14, 60, y + 14, 2], [84, y + 24, 150, y + 24, 2.4], [176, y + 13, 226, y + 13, 2], [30, y + 33, 78, y + 33, 2]]} /></>);

/* Joan: dark hair, stubble, black blazer, white T-shirt. a = [elbow, hand] for each arm. */
type Pt = [number, number];
const Joan = ({ x, y, s = 1, l = [[-36, 34], [-30, 62]], r = [[36, 34], [30, 62]], look = 0, legs = false }: { x: number; y: number; s?: number; l?: [Pt, Pt]; r?: [Pt, Pt]; look?: number; legs?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {legs && <g><path d="M-13 70L-15 128M13 70L15 128" stroke={K} strokeWidth="19" strokeLinecap="round" /><path d="M-15 128h-10M15 128h12" stroke={W} strokeWidth="11" strokeLinecap="round" /><path d="M-26 135h16M12 135h18" {...ln} /></g>}
    <path d="M-31 6C-30-4-18-8-9-10L0-4 9-10C18-8 30-4 31 6L28 78C10 84-10 84-28 78Z" fill={K} />
    <path d="M-10-9L0 34 10-9 0-4Z" fill={W} />
    <path d="M-10-10L-15 14 0 40M10-10L15 14 0 40" fill="none" stroke="#6b5fae" strokeWidth="2.6" />
    <path d="M-8-24V-8Q0 0 8-8V-24Z" fill={S} /><path d="M-8-15Q0-7 8-15V-20H-8Z" fill="#dc9d72" />
    <g transform={`translate(${look} 0)`}>
      <ellipse cx="-19.500" cy="-39" rx="4.500" ry="6" fill={S} stroke={K} strokeWidth="3" /><ellipse cx="19.500" cy="-39" rx="4.500" ry="6" fill={S} stroke={K} strokeWidth="3" />
      <path d="M-19-46C-20-22-12-13 0-13S20-22 19-46C19-62-19-62-19-46Z" fill={S} stroke={K} strokeWidth="3.600" />
      <path d="M-18-32C-16-19-9-13 0-13S16-19 18-32C13-26 9-27 0-27S-13-26-18-32Z" fill={K} opacity=".32" />
      <path d="M-22-44C-25-64-12-73 3-71C18-73 25-62 22-44C19-51 17-55 14-57C5-53-8-54-14-58C-18-55-20-50-22-44Z" fill={K} />
      <Cuts c="#6b5fae" d={[[-12, -64, 6, -67, 1.300], [0, -61, 15, -64, 1.300]]} />
      <path d="M-12-46h8M4-46h8" stroke={K} strokeWidth="3.400" strokeLinecap="round" /><circle cx="-7.500" cy="-40" r="2.500" fill={K} /><circle cx="8.500" cy="-40" r="2.500" fill={K} />
      <path d="M-8-25Q0-17 9-25Q0-23-8-25Z" fill={W} stroke={K} strokeWidth="2.400" strokeLinejoin="round" />
    </g>
    {[l, r].map(([e, h], i) => { const sx = i ? 24 : -24; return <g key={i}><path d={`M${sx} 6Q${e[0]} ${e[1]} ${h[0]} ${h[1]}`} fill="none" stroke={K} strokeWidth="16" strokeLinecap="round" /><path d={`M${sx} 8Q${e[0]} ${e[1]} ${h[0]} ${h[1]}`} fill="none" stroke="#6b5fae" strokeWidth="1.800" strokeLinecap="round" /><circle cx={h[0]} cy={h[1]} r="8.500" fill={S} stroke={K} strokeWidth="3.400" /></g>; })}
  </g>
);
const Person = ({ x, y, c, s = 1, hair = K, up }: { x: number; y: number; c: string; s?: number; hair?: string; up?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-14 0Q0-9 14 0L12 44H-12Z" fill={c} stroke={K} strokeWidth="4" strokeLinejoin="round" />{up && <path d="M-13 4L-24-22M13 4L25-24" stroke={c} strokeWidth="8" strokeLinecap="round" />}<circle cy="-16" r="11" fill={S} stroke={K} strokeWidth="3.500" /><path d="M-12-15C-13-31 13-31 12-15C6-21-5-22-12-15Z" fill={hair} /></g>
);
const Laptop = ({ x, y, s = 1, c = W }: { x: number; y: number; s?: number; c?: string }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-32-38H32V4H-32Z" fill={K} /><path d="M-26-32H26V-2H-26Z" fill={c} /><path d="M-40 4H40L36 12H-36Z" fill={W} {...ln} strokeWidth="4" /></g>;

export const scenes: Record<string, () => React.ReactNode> = {
  upc: () => (<>
    <rect width="240" height="240" fill={G} />
    <path d="M18 20H222V122H18Z" fill={N} {...ln} strokeWidth="8" stroke={Y} />
    <g fill="none" stroke={W} strokeWidth="4" strokeLinecap="round"><path d="M38 44h26M38 58h40M50 72h34M50 86h22M38 100h18" /><circle cx="180" cy="46" r="9" /><circle cx="160" cy="80" r="9" /><circle cx="200" cy="80" r="9" /><path d="M176 54L164 72M184 54L196 72M158 89L152 104M203 89L208 104" /></g>
    <Floor y={190} c={Y} />
    <Joan x={120} y={126} s={1.12} l={[[-44, 44], [-20, 58]]} r={[[44, 44], [20, 58]]} />
    <path d="M10 182H230V246H10Z" fill={R} {...ln} /><Cuts c="#8f1410" d={[[26, 204, 96, 204, 2.4], [120, 216, 214, 216, 2.4], [40, 228, 110, 228, 2.4]]} /><Laptop x={120} y={176} s={1.05} />
    <g {...ln} strokeWidth="4"><path d="M26 166h48v16H26Z" fill={B} /><path d="M32 152h44v14H32Z" fill={W} /><path d="M24 138h46v14H24Z" fill={Y} /></g>
    <g className="m"><path d="M190 160h22v22h-22Z" fill={W} {...ln} strokeWidth="4" /><path d="M212 165q10 0 10 7t-10 7" fill="none" {...ln} strokeWidth="4" /><Cuts c={W} d={[[196, 152, 199, 136, 2], [205, 152, 208, 132, 2]]} /></g>
  </>),
  olle: () => (<>
    <rect width="240" height="240" fill={Y} /><Rays x={120} y={110} a={76} b={200} c="#f39a1e" n={30} w={6} />
    <Floor c={R} />
    {[42, 198].map((x, i) => <g key={x} className="m" transform={`translate(${x} 0)`}><path d="M-6 22H6V62H-6Z" fill={W} {...ln} strokeWidth="4" /><path d="M-11 132H11V194H-11Z" fill={i ? B : G} {...ln} /><circle cy="22" r="11" fill={K} /><circle cy="22" r="4" fill={W} /><path d="M-24 60H24M-24 170H24" {...ln} strokeWidth="9" /><path d="M-19 68C28 72 28 84-19 84S-19 100 19 100S28 116-19 116S-19 132 19 132S28 148-19 148S-14 162 19 162" fill="none" stroke={K} strokeWidth="14" strokeLinecap="round" /><path d="M-19 68C28 72 28 84-19 84S-19 100 19 100S28 116-19 116S-19 132 19 132S28 148-19 148S-14 162 19 162" fill="none" stroke={R} strokeWidth="7" strokeLinecap="round" /></g>)}
    <Joan x={120} y={106} s={1.12} l={[[-34, 26], [-12, 46]]} r={[[42, 8], [32, -24]]} legs={false} />
    <path d="M86 146H146V190H86Z" fill={W} {...ln} strokeWidth="4" transform="rotate(-5 116 168)" /><path d="M96 180V166M108 180V158M120 180V163M132 180V150" stroke={B} strokeWidth="7" transform="rotate(-5 116 168)" />
    <path d="M150 88L166 58" stroke={K} strokeWidth="9" strokeLinecap="round" /><path d="M160 60a11 11 0 1 1 14-8l-8 1-1 7Z" fill={W} {...ln} strokeWidth="4" />
  </>),
  big: () => (<>
    <rect width="240" height="240" fill={B} /><Cuts c="#6fa1ff" d={[[10, 30, 90, 30, 3], [150, 22, 230, 22, 3], [6, 54, 56, 54, 3], [172, 48, 236, 48, 3], [190, 74, 238, 74, 3], [4, 82, 40, 82, 3]]} />
    <g strokeLinejoin="round">{Array.from({ length: 11 }, (_, i) => { const y = 186 - i * 16, a = Math.sin(i * 0.33) * 26, w = 40 - i * 0.9; return <path key={i} d={`M${f(74 + a - w)} ${y}L${f(74 + a + w * 0.3)} ${y + 7}L${f(74 + a + w)} ${y - 3}V${y - 16}L${f(74 + a + w * 0.3)} ${y - 9}L${f(74 + a - w)} ${y - 16}Z`} fill={i % 2 ? W : Y} stroke={K} strokeWidth="4" />; })}</g>
    <Floor c={G} />
    <path d="M20 214C50 232 70 196 96 212S130 226 160 206" fill="none" stroke={K} strokeWidth="9" strokeLinecap="round" /><path d="M20 214C50 232 70 196 96 212S130 226 160 206" fill="none" stroke={R} strokeWidth="4" strokeLinecap="round" />
    <Joan x={178} y={134} s={1.08} l={[[-50, 20], [-46, -8]]} r={[[46, 34], [30, 58]]} look={-2} />
    <g className="m"><path d="M116 92h26v26h-26Z" fill={R} {...ln} strokeWidth="4" /><path d="M123 92V80M135 92V80" stroke={K} strokeWidth="6" strokeLinecap="round" /></g>
    <Laptop x={206} y={186} s={0.78} />
  </>),
  etailers: () => (<>
    <rect width="240" height="240" fill={R} /><Rays x={120} y={196} a={90} b={250} c="#ff7a5c" n={24} w={8} from={180} to={360} />
    <Floor c={P} />
    <path d="M62 196V52Q62 30 84 30H156Q178 30 178 52V196Z" fill={W} {...ln} strokeWidth="7" /><path d="M76 196V60Q76 46 90 46H150Q164 46 164 60V196Z" fill={Y} {...ln} />
    <Cuts c="#f39a1e" d={[[84, 80, 100, 58, 3], [88, 104, 122, 58, 3], [150, 70, 156, 160, 3]]} />
    <Joan x={120} y={112} s={1.06} l={[[-46, 20], [-34, 50]]} r={[[48, 6], [50, -30]]} legs />
    <path d="M70 160H98V188H70Z" fill={B} {...ln} strokeWidth="4" /><path d="M78 160V152H90V160" fill="none" {...ln} strokeWidth="4" />
    <g className="m" transform="translate(208 74)"><circle r="23" fill={W} {...ln} /><path d="M0-15V0L10 7" fill="none" {...ln} strokeWidth="4" /></g>
    <g transform="translate(32 196)"><path d="M-15 0L-11-26H11L15 0Z" fill={W} {...ln} strokeWidth="4" /><path d="M0-26C-26-34-22-66-8-72C-8-54 0-50 0-26C2-50 14-54 18-70C28-54 20-32 0-26Z" fill={G} {...ln} strokeWidth="4" /></g>
  </>),
  traingenio: () => (<>
    <rect width="240" height="240" fill="#8fe05a" /><Rays x={150} y={86} a={62} b={210} c={G} n={34} w={5} />
    <Floor c={N} k={B} />
    <path d="M14 196L22 158Q66 146 108 164L112 200Q64 186 14 196Z" fill={W} {...ln} /><path d="M112 200L108 164Q138 146 174 156L186 194Q148 186 112 200Z" fill={W} {...ln} /><Cuts d={[[32, 168, 94, 170, 1.800], [30, 178, 96, 180, 1.800], [122, 172, 168, 164, 1.800], [122, 183, 172, 176, 1.800]]} />
    <path d="M84 166L96 138M140 158L170 138" stroke={K} strokeWidth="5" strokeDasharray="1 11" strokeLinecap="round" />
    <g className="m"><path d="M66 24H226V136H66Z" fill={K} /><path d="M76 34H216V126H76Z" fill={W} />{[[92, 44, "#4fb526"], [116, 66, "#2f8a15"], [140, 50, "#5dd62c"], [164, 74, K], [188, 38, "#4fb526"]].map(([x, h, c]) => <path key={x as number} d={`M${x} 118V${118 - (h as number)}`} stroke={c as string} strokeWidth="16" strokeLinecap="round" />)}<circle cx="146" cy="80" r="21" fill={R} {...ln} /><path d="M140 69L157 80L140 91Z" fill={W} /></g>
    <Person x={214} y={164} c={Y} s={0.9} hair={R} /><Person x={196} y={186} c={R} s={0.9} up />
  </>),
  picgenio: () => (<>
    <rect width="240" height="240" fill="#ff7a4d" /><path d="M96 0H240V170Q240 200 200 200H20Q66 190 80 150Z" fill={W} /><Cuts c={P} d={[[128, 18, 116, 90, 3], [150, 12, 140, 70, 3], [216, 24, 212, 92, 3]]} />
    <Floor y={200} c={R} />
    <g className="m"><path d="M112 118Q112 84 142 84H190Q220 84 220 118V178H112Z" fill="#b5421b" {...ln} /><path d="M104 132Q104 116 120 116T134 132V192H104ZM198 132Q198 116 213 116T228 132V192H198Z" fill="#d6582a" {...ln} /><path d="M134 148H198V188H134Z" fill="#d6582a" {...ln} /><path d="M144 108H188V146H144Z" fill={Y} {...ln} transform="rotate(-6 166 127)" /><path d="M114 192V204M218 192V204" {...ln} strokeWidth="8" /></g>
    <path d="M36 16L84 6L98 54L50 66Z" fill={K} /><path d="M50 66L98 54L90 48L52 58Z" fill={Y} /><path d="M58 60L52 200" stroke={K} strokeWidth="6" />
    <Rays x={78} y={62} a={10} b={104} from={14} to={64} n={7} c={Y} w={3.500} />
    <Joan x={48} y={128} s={1.02} l={[[-40, 24], [14, 6]]} r={[[36, 20], [34, -8]]} look={3} />
    <path d="M52 100H98V132H52Z" fill={K} /><circle cx="98" cy="116" r="12" fill={B} {...ln} strokeWidth="4" /><path d="M64 100V92H80V100" fill={R} {...ln} strokeWidth="4" />
  </>),
  voice: () => (<>
    <rect width="240" height="240" fill="#7cc8ff" /><Cuts c={W} d={[[8, 26, 74, 26, 6], [26, 36, 60, 36, 4], [150, 18, 220, 18, 6]]} />
    <path d="M0 196V96H34V74H66V112H94V196Z" fill={P} {...ln} /><path d="M12 112v14M24 112v14M44 90v14M44 122v14M78 128v14M12 146v14M44 150v14" stroke={K} strokeWidth="7" />
    <Floor c={Y} />
    <g className="m"><path d="M112 98H200V176H112Z" fill={G} {...ln} /><path d="M200 116H222L234 144V176H200Z" fill={W} {...ln} /><path d="M206 124H219L226 144H206Z" fill={B} {...ln} strokeWidth="4" /><circle cx="134" cy="180" r="16" fill={K} /><circle cx="134" cy="180" r="6" fill={W} /><circle cx="212" cy="180" r="16" fill={K} /><circle cx="212" cy="180" r="6" fill={W} /><path d="M122 98V76Q122 64 134 64H180Q192 64 192 76V98Z" fill={R} {...ln} /><path d="M112 98V84Q120 78 128 84V98ZM186 98V84Q194 78 202 84V98Z" fill="#ff7a5c" {...ln} /></g>
    <g transform="translate(58 150)"><path d="M-30 48Q-34 0 0-6Q34 0 30 48Z" fill={R} {...ln} /><path d="M-16-26Q-16-50 4-50T22-26Q20-4 3-4T-16-26Z" fill={S} {...ln} strokeWidth="4" /><path d="M-18-22C-26-56 0-66 16-56C28-50 28-36 22-28C14-40 2-44-6-40C-6-32-10-26-18-22Z" fill={W} {...ln} strokeWidth="4" /><circle cx="4" cy="-60" r="9" fill={W} {...ln} strokeWidth="4" /><circle cx="13" cy="-26" r="2.600" fill={K} /><path d="M8-15q6 4 10-1" fill="none" {...ln} strokeWidth="3" /><path d="M-18 14Q-34-4-16-20" fill="none" stroke={R} strokeWidth="13" strokeLinecap="round" /><path d="M-20-36L-8-6" stroke={K} strokeWidth="12" strokeLinecap="round" /><circle cx="-16" cy="-20" r="7" fill={S} stroke={K} strokeWidth="3" /></g>
    <path d="M96 70Q92 34 60 38Q26 40 30 60Q34 78 60 76L56 90L76 74Q94 74 96 60" fill={W} {...ln} strokeWidth="4" /><path d="M46 57h6M62 57h6M78 57h2" {...ln} strokeWidth="7" />
  </>),
  bitllets: () => (<>
    <rect width="240" height="240" fill="#a7ff9c" /><Rays x={120} y={92} a={92} b={220} c="#45d070" n={32} w={6} />
    <Floor c={N} k="#6b5fae" />
    <g className="m" transform="rotate(-7 124 74) translate(0 -14)"><path d="M28 34H214Q222 34 222 42V68A18 18 0 0 0 222 104V130Q222 138 214 138H28Q20 138 20 130V104A18 18 0 0 0 20 68V42Q20 34 28 34Z" fill={K} stroke={K} strokeWidth="6" strokeLinejoin="round" /><path d="M160 46V126" stroke="#a7ff9c" strokeWidth="8" strokeDasharray="12 15" strokeLinecap="round" /><ellipse cx="68" cy="82" rx="16" ry="23" fill={W} /><ellipse cx="114" cy="82" rx="16" ry="23" fill={W} /><circle cx="72" cy="88" r="8" fill={K} /><circle cx="118" cy="88" r="8" fill={K} /></g>
    <Joan x={74} y={188} s={0.86} l={[[-50, -14], [-42, -62]]} r={[[50, -14], [44, -64]]} />
    <Joan2 x={172} y={190} />
    {[[200, 206], [214, 200], [207, 192], [36, 210], [22, 204]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx="12" ry="6" fill={Y} {...ln} strokeWidth="3.500" />)}
  </>),
  lanit: () => (<>
    <rect width="240" height="240" fill={N} />
    <path d="M110 74L30-10H72ZM222 74L214-10H246V20Z" fill={R} opacity=".85" /><Cuts c="#6b5fae" d={[[14, 26, 34, 26, 3], [24, 16, 24, 36, 3], [44, 64, 56, 64, 2], [50, 58, 50, 70, 2], [224, 40, 236, 40, 2], [230, 34, 230, 46, 2]]} />
    <path d="M92 196V74H234V196Z" fill={K} stroke={R} strokeWidth="6" strokeLinejoin="round" /><path d="M170 196V106H218V196Z" fill={Y} stroke={R} strokeWidth="5" /><Cuts c="#ff7a5c" d={[[180, 118, 180, 190, 3], [194, 114, 194, 192, 3], [208, 118, 208, 190, 3]]} />
    <text x="168" y="64" textAnchor="middle" fontSize="50" fill={R} stroke={R} strokeWidth="1.500" style={{ fontFamily: "var(--display)" }} fontWeight="900" letterSpacing="1">LA NIT</text>
    <Floor c={R} />
    <g className="m"><Person x={18} y={150} c={Y} /><Person x={42} y={156} c={G} hair={R} /><Person x={68} y={150} c={P} hair={Y} /><Person x={94} y={156} c={B} /></g>
    <Joan x={156} y={134} s={0.98} l={[[-46, 22], [-42, -2]]} r={[[36, 34], [28, 58]]} look={-3} />
    <path d="M100 112H122V146H100Z" fill={W} {...ln} strokeWidth="4" transform="rotate(-8 111 129)" /><path d="M104 122h6v6h-6ZM112 122h6v6h-6ZM104 131h6v6h-6Z" fill={K} transform="rotate(-8 111 129)" /><path d="M95 105L82 96M92 120L76 120" stroke={G} strokeWidth="5" strokeLinecap="round" />
  </>),
  most: () => (<>
    <rect width="240" height="240" fill="#c21b49" /><Rays x={120} y={92} a={70} b={220} c="#8a0d33" n={30} w={7} />
    <Floor c={Y} />
    <g className="m" transform="translate(120 88)"><path d="M-54-6C-58-44-30-66 2-64C40-62 60-36 55-2C52 34 30 62 2 62C-28 62-50 34-54-6Z" fill={P} {...ln} strokeWidth="7" /><path d="M-54-10C-30-34 32-34 55-8C58-44 34-68 0-68S-58-44-54-10Z" fill={W} {...ln} /><path d="M-32 8Q-18-4-6 8Q-18 18-32 8ZM8 8Q22-4 34 8Q22 18 8 8Z" fill={W} {...ln} strokeWidth="4" /><circle cx="-18" cy="8" r="4.500" fill={K} /><circle cx="21" cy="8" r="4.500" fill={K} /><path d="M-18 36Q2 54 22 36Q2 42-18 36Z" fill={R} {...ln} strokeWidth="4" />
      {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 58} -4)`}><path d={`M0-18Q${k * 22}-40 ${k * 32}-20Q${k * 20}-6 0-18Z`} fill={G} {...ln} strokeWidth="4" />{[[-9, -4], [9, -4], [0, 8], [-10, 16], [10, 16], [0, 26], [0, 41]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9.500" fill="#6a2bd9" stroke={K} strokeWidth="3.500" />)}</g>)}</g>
    <Person x={26} y={158} c={B} up hair={R} /><Person x={66} y={170} c={W} up /><Person x={174} y={170} c={G} up hair={Y} /><Person x={214} y={158} c={R} up />
  </>),
  scachs: () => (<>
    <rect width="240" height="240" fill="#5b34c9" /><Rays x={156} y={96} a={74} b={210} c="#8f6bff" n={30} w={6} />
    <path d="M-10 250L38 176H226L262 250Z" fill={W} {...ln} />{[0, 1, 2, 3, 4, 5].map((i) => [0, 1, 2].map((j) => (i + j) % 2 ? null : <path key={`${i}${j}`} d={(() => { const Y0 = 176 + j * 24, Y1 = Y0 + 24, xa = (y: number, k: number) => { const t = (y - 176) / 74, L = 38 - 48 * t, Rr = 226 + 36 * t; return L + ((Rr - L) * k) / 6; }; return `M${f(xa(Y0, i))} ${Y0}L${f(xa(Y0, i + 1))} ${Y0}L${f(xa(Y1, i + 1))} ${Y1}L${f(xa(Y1, i))} ${Y1}Z`; })()} fill={K} />))}
    <g className="m"><path d="M112 196Q106 178 122 172L126 150Q132 132 118 118L104 124Q92 126 88 112L90 98L118 66L122 40L138 56Q190 54 194 118Q196 146 190 172Q206 178 200 196Z" fill="#59e0c5" {...ln} strokeWidth="6" /><path d="M138 56L150 88L120 100L138 56M150 88L194 118L160 134L150 88M160 134L126 150L118 118L150 88M160 134L190 172L126 170L160 134M120 100L104 124" fill="none" stroke={K} strokeWidth="3.500" strokeLinejoin="round" /><path d="M150 88L172 70L190 96ZM160 134L176 152L190 140Z" fill={W} /><path d="M120 100L150 88L128 78Z" fill="#b8fff0" /><circle cx="124" cy="88" r="5" fill={K} /></g>
    <Joan x={48} y={146} s={1.02} l={[[-38, 44], [-6, 50]]} r={[[40, 30], [18, -12]]} look={3} />
  </>),
  batty: () => (<>
    <rect width="240" height="240" fill="#2d1f7a" /><circle cx="120" cy="86" r="74" fill={Y} {...ln} strokeWidth="6" /><Cuts c="#f39a1e" d={[[64, 60, 96, 32, 3], [58, 84, 74, 60, 3], [154, 136, 182, 104, 3], [140, 146, 160, 134, 3]]} />
    <Floor c="#8f6bff" />
    <g className="m"><path d="M84 96C54 66 24 70 6 96C22 94 26 104 28 116C40 106 50 110 54 124C64 112 76 114 86 124ZM156 96C186 66 216 70 234 96C218 94 214 104 212 116C200 106 190 110 186 124C176 112 164 114 154 124Z" fill={K} stroke={K} strokeWidth="5" strokeLinejoin="round" /><Cuts c="#8f6bff" d={[[80, 98, 30, 88, 2.500], [80, 108, 52, 110, 2.500], [160, 98, 210, 88, 2.500], [160, 108, 188, 110, 2.500]]} />
      <path d="M82 58L78 18L104 40H136L162 18L158 58Q166 104 154 132Q120 150 86 132Q74 104 82 58Z" fill="#b9a2ff" {...ln} strokeWidth="6" /><path d="M86 30L88 48L98 44ZM154 30L152 48L142 44Z" fill={P} /><path d="M98 82Q120 66 142 82Q150 118 134 134Q120 140 106 134Q90 118 98 82Z" fill={W} /><circle cx="106" cy="78" r="7" fill={K} /><circle cx="134" cy="78" r="7" fill={K} /><circle cx="108" cy="75" r="2.400" fill={W} /><circle cx="136" cy="75" r="2.400" fill={W} /><path d="M112 92Q120 100 128 92" fill="none" {...ln} strokeWidth="4" /><path d="M115 95L117 102L120 97ZM121 97L124 102L126 95Z" fill={W} stroke={K} strokeWidth="2" />
      <path d="M80 72Q78 30 120 28T160 72" fill="none" stroke={G} strokeWidth="9" /><rect x="68" y="62" width="19" height="32" rx="8" fill="#b5f23d" {...ln} /><rect x="153" y="62" width="19" height="32" rx="8" fill="#b5f23d" {...ln} /></g>
    <path d="M36 158H204V202H36Z" fill={R} {...ln} strokeWidth="6" /><ellipse cx="84" cy="176" rx="36" ry="15" fill={K} /><ellipse cx="84" cy="176" rx="12" ry="5" fill={Y} /><path d="M118 168L100 178" stroke={W} strokeWidth="4" strokeLinecap="round" /><path d="M140 170V192M158 170V192M176 170V192" stroke={K} strokeWidth="5" strokeLinecap="round" /><path d="M134 178h12M152 186h12M170 174h12" stroke={Y} strokeWidth="7" strokeLinecap="round" />
    <path d="M22 142V112L38 106V136" fill="none" stroke={W} strokeWidth="5" /><circle cx="17" cy="143" r="7" fill={W} /><circle cx="33" cy="137" r="7" fill={W} />
  </>),
  rebost: () => (<>
    <rect width="240" height="240" fill="#ffd766" /><path d="M0 40H240V56H0ZM0 196H240V212H0Z" fill="#b5642b" {...ln} /><path d="M0 212H240V240H0Z" fill="#ffb03a" />
    <g {...ln} strokeWidth="4"><path d="M16 40V14H44V40Z" fill={G} /><path d="M12 14H48V6H12Z" fill={W} /><path d="M196 40V10H226V40Z" fill={R} /><path d="M192 12H230V4H192Z" fill={W} /></g>
    <g><path d="M96 88Q80 92 80 110V180Q80 196 96 196H196Q212 196 212 180V110Q212 92 196 88Z" fill="#d9efff" {...ln} strokeWidth="7" /><path d="M86 138Q110 124 144 134T206 130V178Q206 190 194 190H98Q86 190 86 178Z" fill={B} />{[[104, 176], [128, 180], [152, 176], [178, 180], [116, 162], [142, 164], [168, 160], [192, 168], [130, 148], [158, 148]].map(([x, y], i) => <g key={i}><ellipse cx={x} cy={y} rx="14" ry="9" fill={Y} stroke={K} strokeWidth="3.500" /><path d={`M${x - 5} ${y}h10`} stroke={K} strokeWidth="3" /></g>)}<Cuts c={W} d={[[94, 106, 94, 170, 4], [104, 102, 104, 122, 3]]} /><path d="M90 72H202V90H90Z" fill="#e59b1b" {...ln} strokeWidth="6" /><path d="M126 118H168V132H126Z" fill={W} {...ln} strokeWidth="3" /></g>
    <g className="m"><circle cx="146" cy="38" r="15" fill={Y} {...ln} strokeWidth="4" /><path d="M151 32a8 8 0 1 0 0 12M137 36h9M137 41h8" fill="none" stroke={K} strokeWidth="2.800" /><Cuts c={R} d={[[126, 20, 118, 8, 2.500], [146, 16, 146, 2, 2.500], [166, 20, 174, 8, 2.500]]} /></g>
    <Joan x={42} y={138} s={1.02} l={[[-38, 34], [-26, 60]]} r={[[62, 14], [82, -76]]} look={3} />
  </>),
  fresnel: () => (<>
    <rect width="240" height="240" fill="#17103a" /><path d="M52 58L240 26V196L86 196Z" fill={Y} opacity=".96" /><Cuts c="#f39a1e" d={[[80, 66, 232, 46, 4], [84, 90, 234, 84, 4], [90, 116, 236, 120, 4], [96, 142, 236, 156, 4]]} />
    <Floor c={R} />
    <path d="M118 196Q118 180 168 180T218 196Z" fill={K} /><path d="M112 206H224V192H112Z" fill={W} {...ln} />
    <g className="m"><path d="M136 62Q136 52 146 52H190Q200 52 200 62V178Q200 188 190 188H146Q136 188 136 178Z" fill={K} stroke={K} strokeWidth="5" transform="rotate(5 168 120)" /><g transform="rotate(5 168 120)"><path d="M142 60H194V180H142Z" fill={B} /><path d="M142 60H194V116H142Z" fill={R} /><circle cx="168" cy="88" r="16" fill={Y} /><path d="M150 132H186M150 144H176" stroke={W} strokeWidth="6" strokeLinecap="round" /><circle cx="168" cy="164" r="9" fill={W} /></g></g>
    <path d="M36 94L28 196M44 94L62 196M40 94V196" stroke={W} strokeWidth="5" strokeLinecap="round" /><g transform="rotate(-10 42 66)"><path d="M10 38H56V96H10Z" fill={R} {...ln} stroke={W} /><ellipse cx="58" cy="67" rx="11" ry="30" fill={W} {...ln} /><ellipse cx="58" cy="67" rx="6" ry="18" fill="none" stroke={K} strokeWidth="3" /><path d="M56 36L78 22V48ZM56 98L78 112V86Z" fill={K} stroke={W} strokeWidth="3" /></g>
    <Joan x={92} y={150} s={0.9} l={[[-36, 28], [-28, -8]]} r={[[44, 8], [42, -26]]} look={3} />
  </>),
  qusap: () => (<>
    <rect width="240" height="240" fill="#bff0cd" /><path d="M20 18H220V112H20Z" fill={G} {...ln} strokeWidth="8" stroke="#b5642b" />
    <text x="38" y="52" fontSize="25" fill={W} style={{ fontFamily: "var(--display)" }}>v = at</text><Cuts c="#5fc98f" d={[[38, 92, 96, 92, 2.500], [38, 80, 78, 80, 2.500]]} />
    <Floor y={204} c={Y} />
    <g className="m" transform="translate(158 96)"><path d="M0-30C-40-34-46-66-32-84C-14-74 0-60 0-30C0-60 16-80 38-84C48-62 38-34 0-30Z" fill="#59d27f" {...ln} /><Cuts d={[[-4, -34, -28, -72, 1.800], [4, -34, 32, -72, 1.800]]} /><path d="M-40-16H40L32 48Q0 58-32 48Z" fill="#dd8250" {...ln} strokeWidth="6" /><path d="M-46-32H46V-12H-46Z" fill="#f0a070" {...ln} strokeWidth="6" /><ellipse cx="-15" cy="10" rx="7" ry="9" fill={K} /><ellipse cx="15" cy="10" rx="7" ry="9" fill={K} /><circle cx="-13" cy="7" r="2.600" fill={W} /><circle cx="17" cy="7" r="2.600" fill={W} /><path d="M-6 26Q0 33 7 26" fill="none" {...ln} strokeWidth="4" /><circle cx="-27" cy="22" r="5" fill={P} /><circle cx="27" cy="22" r="5" fill={P} /><path d="M-38 16L-68 2" stroke={K} strokeWidth="7" strokeLinecap="round" /><path d="M-68 2L-88-14" stroke={W} strokeWidth="5" strokeLinecap="round" /></g>
    {([[34, R, "2"], [92, B, "5"], [150, Y, "3"], [208, W, "7"]] as const).map(([x, c, n], i) => <g key={x}><path d={`M${x - 18} 240V204Q${x} 190 ${x + 18} 204V240Z`} fill={c} {...ln} /><circle cx={x} cy="184" r="13" fill={S} stroke={K} strokeWidth="4" /><path d={`M${x - 14} 186C${x - 16} 164 ${x + 16} 164 ${x + 14} 186C${x + 8} 178 ${x - 8} 178 ${x - 14} 186Z`} fill={[K, "#b5421b", K, R][i]} /><path d={`M${x - 11} 212H${x + 11}V234H${x - 11}Z`} fill={W} {...ln} strokeWidth="3" /><text x={x} y="230" textAnchor="middle" fontSize="19" fill={K} style={{ fontFamily: "var(--display)" }}>{n}</text></g>)}
  </>),
  letter: () => (<>
    <rect width="240" height="240" fill={B} /><Rays x={120} y={130} a={80} b={230} c="#6fa1ff" n={30} w={6} />
    <Floor c={G} />
    <g transform="translate(200 0)"><path d="M-20 196V84Q-20 62 2 62T24 84V196Z" fill={Y} {...ln} strokeWidth="6" /><path d="M-12 100H16" {...ln} strokeWidth="8" /><path d="M-10 120H14V144H-10Z" fill={W} {...ln} strokeWidth="3" /><path d="M-28 196H32" {...ln} strokeWidth="10" /></g>
    <Joan x={96} y={106} s={1.14} l={[[-52, 0], [-50, -46]]} r={[[42, 26], [54, 2]]} look={2} legs />
    <g className="m" transform="rotate(-10 156 100)"><path d="M130 82H186V122H130Z" fill={W} {...ln} /><path d="M130 82L158 106L186 82" fill="none" {...ln} strokeWidth="4" /><circle cx="158" cy="108" r="7" fill={R} stroke={K} strokeWidth="3" /></g>
    <Cuts c={W} d={[[30, 40, 20, 26, 3], [40, 32, 38, 14, 3], [24, 56, 6, 52, 3]]} />
  </>),
};
function Joan2({ x, y }: { x: number; y: number }) {
  // The other half of the company: same height, lighter hair, red jumper.
  return <g transform={`translate(${x} ${y}) scale(.86)`}><path d="M-30 8Q0-16 30 8L27 78H-27Z" fill={R} {...ln} /><path d="M-24 8Q-50-10-42-56M24 8Q50-12 40-60" fill="none" stroke={K} strokeWidth="20" strokeLinecap="round" /><path d="M-24 8Q-50-10-42-56M24 8Q50-12 40-60" fill="none" stroke={R} strokeWidth="13" strokeLinecap="round" /><circle cx="-42" cy="-62" r="8.500" fill={S} stroke={K} strokeWidth="3.400" /><circle cx="40" cy="-66" r="8.500" fill={S} stroke={K} strokeWidth="3.400" /><path d="M-8-22V-4H8V-22Z" fill={S} /><path d="M-18-44C-19-20-11-13 0-13S19-20 18-44C18-60-18-60-18-44Z" fill={S} stroke={K} strokeWidth="3.600" /><path d="M-21-40C-26-66-6-72 6-68C20-66 24-54 20-40C16-50 6-54-4-52C-12-52-18-48-21-40Z" fill="#a4571f" stroke={K} strokeWidth="3" /><circle cx="-7" cy="-38" r="2.500" fill={K} /><circle cx="8" cy="-38" r="2.500" fill={K} /><path d="M-7-25Q1-18 9-25" fill="none" {...ln} strokeWidth="3" /></g>;
}
