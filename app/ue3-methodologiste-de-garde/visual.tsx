import type { ReactNode } from 'react';
import { bonusTotal, levels, researchers, type MapNode } from './dossiers';
import styles from './garde.module.css';

export type Mood = 'neutral' | 'puzzled' | 'relieved';

export function Researcher({ index, mood }: { index: number; mood: Mood }) {
  const person = researchers[index % researchers.length];
  const { skin, hair } = person; const style: string = person.style;
  const shade = '#00000022';
  const fringe = 'M54 70C58 50 76 44 92 47C102 50 108 60 107 72C96 62 80 58 66 62C60 64 56 67 54 70Z';
  const brows = mood === 'puzzled' ? ['M64 69Q70 64 76 70', 'M84 72Q90 72 96 69'] : mood === 'relieved' ? ['M64 71Q70 67 76 70', 'M84 70Q90 67 96 71'] : ['M64 72Q70 69 76 72', 'M84 72Q90 69 96 72'];
  const mouth = mood === 'puzzled' ? 'M72 97Q76 93 80 96T88 95' : mood === 'relieved' ? 'M70 92Q80 103 90 92' : 'M73 95Q80 98 87 95';
  return <svg className={styles.portrait} viewBox="0 0 160 180" role="img" aria-label={`${person.name}, ${person.role}`}>
    <circle cx="80" cy="86" r="78" fill="#efe5d2"/>
    <clipPath id={`portrait-${index}`}><circle cx="80" cy="86" r="78"/></clipPath>
    <g clipPath={`url(#portrait-${index})`} strokeLinejoin="round">
      {style === 'long' && <path d="M48 80C44 46 66 36 82 37C102 37 118 50 113 82L118 134C104 138 98 126 100 112H60C62 126 56 138 42 134Z" fill={hair}/>}
      {style === 'bob' && <path d="M48 80C44 46 66 36 82 37C102 37 118 50 113 82L114 108C104 112 100 104 102 92H58C60 104 56 112 46 108Z" fill={hair}/>}
      {style === 'bun' && <circle cx="80" cy="40" r="12" fill={hair}/>}
      <path d="M14 182C18 142 48 124 80 122C112 124 142 142 146 182Z" fill="#fbfaf5" stroke="#9a9588" strokeWidth="1.6"/>
      <path d="M69 125L80 147L91 125Z" fill={index % 2 ? '#3f6e73' : '#563562'}/>
      <path d="M80 147L66 128L60 176M80 147L94 128L100 176" fill="none" stroke="#c4bfb1" strokeWidth="1.6"/>
      <rect x="70" y="98" width="20" height="28" rx="6" fill={skin}/>
      <rect x="70" y="98" width="20" height="10" fill={shade}/>
      <ellipse cx="54" cy="82" rx="5" ry="7" fill={skin}/>
      <ellipse cx="106" cy="82" rx="5" ry="7" fill={skin}/>
      <ellipse cx="80" cy="78" rx="26" ry="31" fill={skin}/>
      {style === 'short' && <path d="M53 76C50 48 66 40 82 41C100 41 111 52 107 76C104 64 98 58 88 56C76 60 62 60 56 66Z" fill={hair}/>}
      {(style === 'bob' || style === 'long') && <path d={fringe} fill={hair}/>}
      {style === 'bun' && <path d="M53 74C52 52 66 44 82 44C99 44 110 54 107 74C100 60 88 56 76 57C66 58 58 64 53 74Z" fill={hair}/>}
      {style === 'bald' && <path d="M52 84C50 70 53 62 58 58L60 84ZM108 84C110 70 107 62 102 58L100 84Z" fill={hair}/>}
      <g fill="none" stroke="#3b2a22" strokeWidth="2.2" strokeLinecap="round">
        <path d={brows[0]}/><path d={brows[1]}/>
      </g>
      <circle cx="70" cy="80" r="2.6" fill="#2b2622"/><circle cx="90" cy="80" r="2.6" fill="#2b2622"/>
      {mood === 'relieved' && <g fill="#e48b7c" opacity=".35"><circle cx="64" cy="91" r="5"/><circle cx="96" cy="91" r="5"/></g>}
      <path d="M80 82Q77 89 81 90" fill="none" stroke="#00000035" strokeWidth="1.6" strokeLinecap="round"/>
      <path d={mouth} fill="none" stroke="#7a3d33" strokeWidth="2.2" strokeLinecap="round"/>
      {person.glasses && <g fill="none" stroke="#3a3a3a" strokeWidth="1.8"><rect x="61" y="73" width="17" height="13" rx="5"/><rect x="82" y="73" width="17" height="13" rx="5"/><path d="M78 79H82"/></g>}
      <path d="M63 124C60 146 70 158 80 158C90 158 100 146 97 124" fill="none" stroke="#9e3326" strokeWidth="3.2" strokeLinecap="round"/>
      <circle cx="80" cy="160" r="5.5" fill="#d9dcdf" stroke="#6b7075" strokeWidth="1.6"/>
      <rect x="104" y="146" width="24" height="13" rx="2.5" fill="#fff" stroke="#b9b3a3"/>
      <rect x="107" y="149" width="9" height="2.4" rx="1" fill="#c2a05a"/><rect x="107" y="153" width="17" height="2" rx="1" fill="#d5d0c4"/>
    </g>
  </svg>;
}

const walls = ['#e9e1d0', '#dfe9e5', '#dfe4ec', '#ece2df', '#eee3cf', '#2e3644'];

function Window({ x, night = true }: { x: number; night?: boolean }) {
  return <g transform={`translate(${x} 22)`}>
    <rect width="190" height="122" rx="6" fill={night ? '#26364d' : '#cfe0ea'} stroke="#8e7f69" strokeWidth="5"/>
    <circle cx="150" cy="30" r="12" fill="#f6e7b8"/><circle cx="145" cy="26" r="11" fill="#26364d"/>
    {[[30, 24], [70, 14], [110, 36], [52, 46]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="1.8" fill="#f6e7b8"/>)}
    <path d="M6 122V80H40V62H74V86H104V70H138V92H184V122Z" fill="#1b2638"/>
    {[[48, 70], [56, 70], [82, 94], [112, 78], [120, 78], [146, 100], [154, 100], [16, 90]].map(([wx, wy]) => <rect key={`${wx}-${wy}`} x={wx} y={wy} width="5" height="6" fill="#f3d27e"/>)}
    <path d="M95 0V122M0 61H190" stroke="#8e7f69" strokeWidth="4"/>
  </g>;
}

function WallProps({ level }: { level: number }) {
  if (level === 1) return <>
    <Window x={70}/>
    <g transform="translate(760 34)"><rect width="150" height="100" rx="4" fill="#c99f6d" stroke="#9a7449" strokeWidth="3"/>
      {[[18, 16, '#fff7d6'], [70, 22, '#e8f0e7'], [30, 56, '#f8e1dd'], [92, 58, '#fff7d6']].map(([px, py, fill]) => <g key={`${px}`}><rect x={px as number} y={py as number} width="38" height="28" fill={fill as string}/><circle cx={(px as number) + 19} cy={(py as number) + 3} r="3" fill="#a3372a"/></g>)}
    </g>
  </>;
  if (level === 2) return <g>
    <rect x="70" y="96" width="250" height="8" rx="3" fill="#9aa9a4"/>
    {[90, 135, 180, 225, 270].map((fx, i) => <g key={fx} transform={`translate(${fx} 48)`}>
      <path d="M8 0H22V14L32 46Q34 50 28 50H2Q-4 50 -2 46L8 14Z" fill="#f6fbfa" stroke="#6f8d88" strokeWidth="2"/>
      <path d="M2 36H28L31 46Q32 49 28 49H2Q-2 49 -1 46Z" fill={['#e2bd79', '#9fc3b8', '#d99a8f', '#aab6d6', '#c8b4d6'][i]}/>
    </g>)}
    <g transform="translate(760 30)"><rect width="150" height="104" rx="8" fill="#f8faf9" stroke="#8ea6a0" strokeWidth="3"/>
      <path d="M14 82L40 60L64 70L92 34L132 48" fill="none" stroke="#3f6e73" strokeWidth="3"/><path d="M14 90H136" stroke="#c6d2cf" strokeWidth="2"/></g>
  </g>;
  if (level === 3) return <g>
    <g transform="translate(70 26)"><rect width="200" height="122" rx="6" fill="#dfe8f2" stroke="#7d8ea3" strokeWidth="4"/>
      <rect x="14" y="12" width="76" height="98" rx="4" fill="#1d2a38"/><rect x="108" y="12" width="76" height="98" rx="4" fill="#1d2a38"/>
      <path d="M52 22V100M30 36Q52 30 74 36M28 50Q52 43 76 50M28 64Q52 57 76 64M30 78Q52 72 74 78" fill="none" stroke="#d7e2ee" strokeWidth="2.6" strokeLinecap="round" opacity=".9"/>
      <ellipse cx="146" cy="56" rx="24" ry="30" fill="none" stroke="#d7e2ee" strokeWidth="3" opacity=".9"/><path d="M134 50Q146 62 158 50" fill="none" stroke="#d7e2ee" strokeWidth="2"/>
    </g>
    <g transform="translate(780 40)"><rect width="120" height="80" rx="6" fill="#283945"/><circle cx="60" cy="40" r="24" fill="none" stroke="#9fc3b8" strokeWidth="3"/><path d="M36 40H84M60 16V64" stroke="#9fc3b8" strokeWidth="1.5"/></g>
  </g>;
  if (level === 4) return <g>
    <g transform="translate(80 18)"><rect width="110" height="160" rx="4" fill="#cdb69a" stroke="#8f7553" strokeWidth="3"/><rect x="18" y="20" width="74" height="48" rx="3" fill="#e9f0f3" stroke="#8f7553" strokeWidth="2"/><circle cx="90" cy="96" r="5" fill="#8f7553"/></g>
    <g transform="translate(220 40)"><rect width="150" height="34" rx="5" fill="#3d2248"/><text x="75" y="23" textAnchor="middle" fill="#fff8f4" fontSize="15" fontWeight="600">Oncologie</text></g>
    <path d="M760 160V40M760 40H830" stroke="#9aa3ab" strokeWidth="5" strokeLinecap="round"/>
    <path d="M814 44Q800 70 814 96Q828 70 814 44Z" fill="#e6eef3" stroke="#8d9aa4" strokeWidth="2"/><path d="M814 96V150" stroke="#8d9aa4" strokeWidth="2"/>
  </g>;
  if (level === 5) return <g>
    {[0, 1].map(row => <g key={row} transform={`translate(60 ${26 + row * 64})`}>
      <rect y="56" width="320" height="8" fill="#8f6b43"/>
      {Array.from({ length: 16 }, (_, i) => <rect key={i} x={6 + i * 19.5} y={10 + (i * 7 + row * 5) % 14} width="15" height={46 - (i * 7 + row * 5) % 14} rx="2"
        fill={['#563562', '#3f6e73', '#c2a05a', '#a3372a', '#687e61', '#2b3742'][(i + row * 2) % 6]}/>)}
    </g>)}
    <g transform="translate(780 34)"><circle cx="50" cy="50" r="46" fill="#fffaf0" stroke="#8f6b43" strokeWidth="4"/><path d="M50 50V22M50 50L70 58" stroke="#2b3742" strokeWidth="4" strokeLinecap="round"/></g>
  </g>;
  return <g>
    <Window x={70}/>
    <g transform="translate(780 30)"><circle cx="54" cy="54" r="48" fill="#f4ecd9" stroke="#c2a05a" strokeWidth="5"/>
      {Array.from({ length: 12 }, (_, i) => <path key={i} d="M54 12V18" stroke="#2b3742" strokeWidth="3" transform={`rotate(${i * 30} 54 54)`}/>)}
      <path d="M54 54V24M54 54H78" stroke="#a3372a" strokeWidth="4.5" strokeLinecap="round"/></g>
  </g>;
}

function DeskProps({ level }: { level: number }) {
  return <g>
    <g transform="translate(860 300)">
      <ellipse cx="40" cy="120" rx="46" ry="10" fill="#00000018"/>
      <path d="M40 116V40L84 6" fill="none" stroke="#2b3742" strokeWidth="7" strokeLinecap="round"/>
      <path d="M62 -10L112 4L98 30Q74 34 56 12Z" fill="#2b3742"/>
      <ellipse cx="40" cy="116" rx="30" ry="8" fill="#2b3742"/>
    </g>
    {level === 2 ? <g transform="translate(880 470)"><rect width="80" height="14" rx="3" fill="#8ea6a0"/>{[8, 28, 48, 66].map((tx, i) => <rect key={tx} x={tx} y="-40" width="10" height="48" rx="5" fill="#f6fbfa" stroke="#6f8d88" strokeWidth="1.5"/>)}{[8, 28, 48, 66].map((tx, i) => <rect key={`l${tx}`} x={tx + 1} y="-14" width="8" height="20" rx="4" fill={['#d99a8f', '#e2bd79', '#9fc3b8', '#aab6d6'][i]}/>)}</g>
      : level === 5 ? <g transform="translate(870 470)">{['#563562', '#c2a05a', '#3f6e73'].map((fill, i) => <rect key={fill} x={i * 4} y={-i * 16} width="96" height="15" rx="3" fill={fill} stroke="#00000030"/>)}</g>
      : <g transform="translate(895 470)"><path d="M0 0H44V40Q44 52 32 52H12Q0 52 0 40Z" fill={level === 6 ? '#a3372a' : '#fffaf0'} stroke="#8e7f69" strokeWidth="2"/><path d="M44 12Q60 14 58 28Q56 38 44 38" fill="none" stroke="#8e7f69" strokeWidth="4"/><ellipse cx="22" cy="2" rx="20" ry="4" fill="#5b3a24"/></g>}
    <g transform="translate(40 520) rotate(-14)"><rect width="110" height="9" rx="4" fill="#3d2248"/><path d="M110 0L124 4.5L110 9Z" fill="#e2bd79"/></g>
    <g transform="translate(60 440) rotate(6)"><rect width="70" height="64" fill="#f6e39a"/><path d="M10 18H58M10 30H50M10 42H54" stroke="#b49a4c" strokeWidth="2"/></g>
  </g>;
}

export function Desk({ level, children }: { level: number; children: ReactNode }) {
  const night = level === 6;
  return <div className={`${styles.desk} ${night ? styles.night : ''}`}>
    <svg className={styles.backdrop} viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <radialGradient id="lamp-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffe3a3" stopOpacity={night ? .55 : .4}/><stop offset="1" stopColor="#ffe3a3" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="1000" height="124" fill={walls[level - 1]}/>
      <g transform="translate(0 2) scale(.72)"><WallProps level={level}/></g>
      <rect y="120" width="1000" height="480" fill={night ? '#8a6a48' : '#c9a477'}/>
      <rect y="120" width="1000" height="12" fill={night ? '#6f5438' : '#b08a5b'}/>
      <rect y="132" width="1000" height="6" fill="#00000014"/>
      {[200, 280, 370, 460, 550].map((gy, i) => <path key={gy} d={`M0 ${gy}Q250 ${gy - 10 + i * 4} 500 ${gy}T1000 ${gy - 6}`} fill="none" stroke={night ? '#7b5d3e' : '#b8925f'} strokeWidth="2" opacity=".6"/>)}
      <circle cx="930" cy="330" r="240" fill="url(#lamp-glow)"/>
      <DeskProps level={level}/>
      {night && <rect width="1000" height="600" fill="#0d1726" opacity=".25"/>}
    </svg>
    <div className={styles.deskContent}>{children}</div>
  </div>;
}

const markerColors = [
  { body: '#f6e04b', dark: '#c9b21f', tip: '#fff27a', label: 'jaune' },
  { body: '#f48fb8', dark: '#c9628c', tip: '#ffb3d1', label: 'rose' },
  { body: '#86d98f', dark: '#55ad60', tip: '#b4f0ba', label: 'vert' },
];

export function Highlighters({ active = false }: { active?: boolean }) {
  return <svg className={styles.highlighters} viewBox="0 0 120 230" aria-hidden="true">
    <ellipse cx="62" cy="214" rx="50" ry="9" fill="#3a25103a"/>
    {markerColors.map((color, index) => {
      const lifted = active && index === 0;
      const x = 18 + index * 30;
      return <g key={color.label} transform={`translate(${x} ${lifted ? 6 : 26 + index * 4}) rotate(${lifted ? -12 : 4 - index * 3} 12 90)`} className={lifted ? styles.markerLifted : undefined}>
        <rect x="2" y="190" width="20" height="6" rx="3" fill="#00000026" transform="translate(4 -4)"/>
        <rect x="0" y="34" width="24" height="150" rx="7" fill={color.body}/>
        <rect x="0" y="34" width="7" height="150" rx="3.5" fill="#ffffff55"/>
        <rect x="0" y="150" width="24" height="34" rx="7" fill={color.dark}/>
        <text x="12" y="112" fill="#00000055" fontSize="9" fontWeight="700" textAnchor="middle" transform="rotate(-90 12 112)">FLUO</text>
        {lifted ? <>
          <path d="M5 34L8 18H16L19 34Z" fill="#e8e1d0"/>
          <path d="M8 18L10 8H14L16 18Z" fill={color.tip}/>
        </> : <>
          <rect x="-1" y="0" width="26" height="40" rx="8" fill={color.dark}/>
          <rect x="20" y="6" width="5" height="30" rx="2.5" fill={color.body}/>
        </>}
      </g>;
    })}
  </svg>;
}

export function PaperClip() {
  return <svg className={styles.clip} viewBox="0 0 30 70" aria-hidden="true">
    <path d="M10 60V14Q10 5 17 5Q24 5 24 14V54Q24 64 15 64Q6 64 6 54V20" fill="none" stroke="#8b939b" strokeWidth="3.4" strokeLinecap="round"/>
  </svg>;
}

type Leaf = { id: MapNode; label: [string, string] };
type Column = { title: string; parent: 'Comparer' | null; x: number; leaves: Leaf[] };

const columns: Column[] = [
  { title: 'Proportion', parent: 'Comparer', x: 90, leaves: [
    { id: 'z1p', label: ['Z · 1 proportion', 'vs π₀'] }, { id: 'z2p', label: ['Z · 2 proportions', 'indépendantes'] },
    { id: 'fisher', label: ['Test exact', 'de Fisher'] }, { id: 'chi2h', label: ['χ² d’homogénéité', '(l − 1)(c − 1) ddl'] },
    { id: 'chi2a', label: ['χ² d’ajustement', 'k − 1 ddl'] }, { id: 'mcnemar', label: ['McNemar', 'appariées · 1 ddl'] },
  ] },
  { title: 'Moyenne', parent: 'Comparer', x: 250, leaves: [
    { id: 't1m', label: ['Z ou T · 1 moyenne', 'vs μ₀ · n − 1 ddl'] }, { id: 'z2m', label: ['Z · 2 moyennes', 'n > 30'] },
    { id: 't2m', label: ['T · 2 moyennes', 'nA + nB − 2 ddl'] }, { id: 'tapp', label: ['Appariées', 'd̄ comparée à 0'] },
  ] },
  { title: 'Lier deux variables', parent: null, x: 410, leaves: [
    { id: 'pearson', label: ['Pearson', 'n − 2 ddl'] }, { id: 'pente', label: ['Test de la pente', 'n − 2 ddl'] },
    { id: 'ordonnee', label: ['Ordonnée', 'à l’origine'] }, { id: 'logit', label: ['Régression', 'logistique · OR'] },
  ] },
  { title: 'Mesurer un accord', parent: null, x: 570, leaves: [
    { id: 'kappa', label: ['Kappa de Cohen', '2 juges'] }, { id: 'fleiss', label: ['Kappa de Fleiss', '≥ 3 juges'] },
    { id: 'bland', label: ['Bland & Altman', 'mesures'] },
  ] },
  { title: 'Analyser une survie', parent: null, x: 730, leaves: [
    { id: 'km', label: ['Kaplan-Meier', 'estimation'] }, { id: 'logrank', label: ['Log-rank', 'k − 1 ddl'] },
    { id: 'cox', label: ['Modèle de Cox', 'HR ajusté'] },
  ] },
  { title: 'Estimer en bayésien', parent: null, x: 890, leaves: [
    { id: 'beta', label: ['A priori Bêta', 'Bêta(a + s, b + t)'] }, { id: 'normal', label: ['A priori', 'normal'] },
    { id: 'simul', label: ['Simulations', 'RR · OR · DR'] }, { id: 'credib', label: ['Intervalle', 'de crédibilité'] },
  ] },
];
export const mapLeafCount = columns.reduce((sum, column) => sum + column.leaves.length, 0);

function Card({ x, y, w = 146, h = 46, lit, fresh, children, strong }: { x: number; y: number; w?: number; h?: number; lit: boolean; fresh?: boolean; strong?: boolean; children: ReactNode }) {
  return <g className={fresh ? styles.freshPin : undefined} transform={`translate(${x - w / 2} ${y})`}>
    <rect x="2" y="3" width={w} height={h} rx="3" fill="#00000026"/>
    <rect width={w} height={h} rx="3" fill={!lit ? '#e8dcc5' : strong ? '#2b3742' : '#fffdf6'} stroke={lit ? '#b9ab8f' : '#cdbd9f'} strokeDasharray={lit ? undefined : '4 3'}/>
    <circle cx={w / 2} cy="2" r="5" fill={lit ? '#a3372a' : '#a99a80'} stroke="#00000040"/>
    {children}
  </g>;
}

export function TestMap({ unlocked, fresh }: { unlocked: Set<MapNode>; fresh?: MapNode | null }) {
  const string = (d: string, lit: boolean) => <path d={d} fill="none" stroke={lit ? '#b3362b' : '#9d8d73'} strokeWidth={lit ? 2.2 : 1.4} strokeDasharray={lit ? undefined : '5 4'}/>;
  const comparerLit = columns.slice(0, 2).some(column => column.leaves.some(leaf => unlocked.has(leaf.id)));
  return <svg className={styles.map} viewBox="0 0 980 640" role="img" aria-label={`Carte des tests : ${unlocked.size} tests épinglés sur ${mapLeafCount}`}>
    <defs><pattern id="cork" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#c99e69"/><circle cx="3" cy="4" r="1.2" fill="#b5875300"/><circle cx="4" cy="5" r="1.1" fill="#a97d4b"/><circle cx="11" cy="10" r="1" fill="#d8b384"/></pattern></defs>
    <rect width="980" height="640" rx="14" fill="url(#cork)" stroke="#8f6b43" strokeWidth="10"/>
    {string('M490 78V100H170V115M490 100H410V115M490 100H570V115M490 100H730V115M490 100H890V115', unlocked.size > 0)}
    {string('M170 161V176H90V190M170 176H250V190', comparerLit)}
    <Card x={490} y={30} w={200} lit strong><text x="100" y="29" textAnchor="middle" fill="#fff8eb" fontSize="16" fontWeight="600">Quel test ?</text></Card>
    <Card x={170} y={115} lit={comparerLit}><text x="73" y="28" textAnchor="middle" fontSize="14" fontWeight="600" fill="#2b3742">Comparer</text></Card>
    {columns.map(column => {
      const top = column.parent ? 190 : 115;
      const lit = column.leaves.some(leaf => unlocked.has(leaf.id));
      const first = top + 75;
      const last = first + (column.leaves.length - 1) * 60;
      return <g key={column.title}>
        {string(`M${column.x - 66} ${top + 46}V${last + 23}`, lit)}
        {column.leaves.map((leaf, index) => string(`M${column.x - 66} ${first + index * 60 + 23}H${column.x - 73}`, unlocked.has(leaf.id)))}
        <Card x={column.x} y={top} lit={lit}><text x="73" y="28" textAnchor="middle" fontSize={column.title.length > 14 ? 12 : 14} fontWeight="600" fill="#2b3742">{column.title}</text></Card>
        {column.leaves.map((leaf, index) => {
          const on = unlocked.has(leaf.id);
          return <Card key={leaf.id} x={column.x} y={first + index * 60} lit={on} fresh={fresh === leaf.id}>
            {on ? <text x="73" fill="#273b3c" textAnchor="middle"><tspan x="73" y="20" fontSize="12.5" fontWeight="600">{leaf.label[0]}</tspan><tspan x="73" y="36" fontSize="11" fill="#5f6b66">{leaf.label[1]}</tspan></text>
              : <text x="73" y="29" textAnchor="middle" fontSize="16" fill="#9d8d73" fontWeight="600">?</text>}
          </Card>;
        })}
      </g>;
    })}
  </svg>;
}

export type DoorState = 'done' | 'current' | 'open' | 'locked';
export const plaques = ['Recherche clinique', 'Laboratoire', 'Imagerie', 'Oncologie', 'Bibliothèque', 'Chambre de garde'];
export const serviceColors = ['#3f8f8a', '#4a78b5', '#7a5aa6', '#c27a3a', '#5e8f4a', '#3d2248'];

export function Pictogram({ index, color }: { index: number; color: string }) {
  const stroke = { fill: 'none', stroke: '#fff', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return <g>
    <circle r="13" fill={color}/>
    {index === 0 && <><rect x="-5.5" y="-6.5" width="11" height="14" rx="1.5" {...stroke}/><path d="M-3 -2H3M-3 1.5H3M-3 5H1" {...stroke} strokeWidth={1.5}/></>}
    {index === 1 && <path d="M-3 -7V-1L-7 6H7L3 -1V-7M-4.5 -7H4.5" {...stroke}/>}
    {index === 2 && <><rect x="-7" y="-6" width="14" height="10" rx="1.5" {...stroke}/><path d="M-3 7H3M0 4V7" {...stroke}/></>}
    {index === 3 && <path d="M0 -7C-4 -7 -4 -1 0 2L4 7M0 -7C4 -7 4 -1 0 2L-4 7" {...stroke}/>}
    {index === 5 && <path d="M3 -8A8 8 0 1 0 8 4A6.5 6.5 0 0 1 3 -8Z" fill="#fff" stroke="none"/>}
    {index === 4 && <path d="M0 -4C-3 -6 -6 -6 -7 -5V6C-6 5 -3 5 0 7C3 5 6 5 7 6V-5C6 -6 3 -6 0 -4ZM0 -4V7" {...stroke} strokeWidth={1.6}/>}
  </g>;
}

export function Corridor({ states, earned, onEnter }: { states: DoorState[]; earned: number[]; onEnter: (level: number) => void }) {
  const gap = states.length > 5 ? 178 : 214;
  const decorScale = states.length > 5 ? .62 : 1;
  const left = (1100 - ((states.length - 1) * gap + 130)) / 2;
  return <svg className={styles.corridor} viewBox="0 0 1100 760" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Couloir du CHU de FormaScience, avec les portes des 5 bureaux">
    <defs>
      <linearGradient id="corrWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8f3e8"/><stop offset="1" stopColor="#efe7d6"/></linearGradient>
      <linearGradient id="corrFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe4dc"/><stop offset="1" stopColor="#eef0ea"/></linearGradient>
      <radialGradient id="corrLight" cx="50%" cy="0%" r="70%"><stop offset="0" stopColor="#fff3cf" stopOpacity=".9"/><stop offset="1" stopColor="#fff3cf" stopOpacity="0"/></radialGradient>
      <linearGradient id="corrGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff6dc"/><stop offset="1" stopColor="#f3d99c"/></linearGradient>
    </defs>
    {/* plafond */}
    <rect width="1100" height="70" fill="#ece6da"/>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => <path key={i} d={`M${i * 110} 0V70`} stroke="#ddd5c5" strokeWidth="1.5"/>)}
    <path d="M0 35H1100" stroke="#ddd5c5" strokeWidth="1.5"/>
    {/* murs */}
    <rect y="70" width="1100" height="358" fill="url(#corrWall)"/>
    <rect y="70" width="1100" height="8" fill="#e2d9c6"/>
    <rect y="428" width="1100" height="136" fill="#cfe3dc"/>
    <rect y="556" width="1100" height="8" fill="#a9c8bd"/>
    {states.map((_, i) => <g key={i}><rect x={left + i * gap + 10} y="14" width="110" height="16" rx="4" fill="#fff8de"/><ellipse cx={left + i * gap + 65} cy="78" rx="150" ry="150" fill="url(#corrLight)"/></g>)}
    {/* panneau directionnel suspendu */}
    <path d="M500 70V92M600 70V92" stroke="#b9b1a2" strokeWidth="2"/>
    <g transform="translate(380 92)">
      <rect width="340" height="40" rx="6" fill="#ffffff" stroke="#cfc6b4"/>
      <rect width="8" height="40" rx="3" fill="#3f8f8a"/>
      <g transform="translate(30 20)"><rect x="-9" y="-3" width="18" height="6" fill="#3f8f8a"/><rect x="-3" y="-9" width="6" height="18" fill="#3f8f8a"/></g>
      <text x="195" y="26" textAnchor="middle" fontSize="15" fontWeight="700" fill="#2b4a47">{states.length > 5 ? 'Méthodologie · bureaux et garde' : 'Méthodologie · bureaux 1 à 5'}</text>
    </g>
    {/* main courante */}
    <rect y="420" width="1100" height="10" rx="5" fill="#c39a63"/>
    <rect y="429" width="1100" height="3" fill="#00000014"/>
    {/* sol */}
    <rect y="564" width="1100" height="196" fill="url(#corrFloor)"/>
    {[600, 650, 715].map(y => <path key={y} d={`M0 ${y}H1100`} stroke="#d3d9d0" strokeWidth="1.5"/>)}
    <path d="M0 700H1100" stroke="#8fc3b5" strokeWidth="6"/>
    {/* chariot à gauche */}
    {states.length <= 5 && <g transform="translate(6 470) scale(.8)">
      <rect x="0" y="0" width="56" height="86" rx="5" fill="#e9eef2" stroke="#b7c1c8"/>
      {[8, 34, 60].map(y => <g key={y}><rect x="5" y={y} width="46" height="20" rx="3" fill="#fff" stroke="#c8d0d6"/><rect x="22" y={y + 8} width="12" height="3" rx="1.5" fill="#9aa6ae"/></g>)}
      <rect x="-2" y="-6" width="60" height="7" rx="3" fill="#b7c1c8"/>
      <circle cx="10" cy="94" r="6" fill="#55606a"/><circle cx="46" cy="94" r="6" fill="#55606a"/>
      <rect x="14" y="-22" width="12" height="16" rx="2" fill="#c9e3f2"/><rect x="30" y="-18" width="14" height="12" rx="2" fill="#f4d6d6"/>
    </g>}
    {/* décor entre les portes */}
    {states.slice(0, -1).map((_, i) => {
      const cx = left + i * gap + 130 + (gap - 130) / 2;
      return <g key={i} transform={`translate(${cx} 420) scale(${decorScale}) translate(0 -420)`}>
        {i === 0 && <g><rect x="-20" y="240" width="40" height="60" rx="3" fill="#fff" stroke="#cfc6b4"/><rect x="-20" y="240" width="40" height="10" rx="3" fill="#4a9fd0"/>
          <path d="M-8 266C-11 274-6 284 0 286C6 284 11 274 8 266L3 271V259M-3 271V259" fill="none" stroke="#4a9fd0" strokeWidth="2.5" strokeLinecap="round"/>
          <rect x="-8" y="350" width="16" height="30" rx="4" fill="#f1f3f5" stroke="#b7c1c8"/><rect x="-3" y="380" width="6" height="6" fill="#9aa6ae"/></g>}
        {i === 1 && <g><path d="M-14 560L-11 520H11L14 560Z" fill="#c9875a"/><path d="M0 520C-24 500-20 474-4 462C-2 482 0 500 0 520ZM0 520C22 500 24 478 8 458C4 480 2 500 0 520Z" fill="#7aa86c"/></g>}
        {i === 2 && <g><circle cy="270" r="20" fill="#fff" stroke="#9aa6ae" strokeWidth="3"/><path d="M0 270V258M0 270L8 275" stroke="#2b3742" strokeWidth="2.5" strokeLinecap="round"/>
          <g transform="translate(0 500)"><rect x="-21" y="0" width="42" height="9" rx="3" fill="#3f8f8a"/><rect x="-21" y="-26" width="19" height="28" rx="4" fill="#4fa59f"/><rect x="2" y="-26" width="19" height="28" rx="4" fill="#4fa59f"/><path d="M-16 9V56M16 9V56" stroke="#55606a" strokeWidth="3"/></g></g>}
        {i === 3 && <g><g transform="scale(.78 1) translate(0 0)"><rect x="-28" y="236" width="56" height="78" rx="3" fill="#c9a06b"/><rect x="-24" y="240" width="48" height="70" fill="#e7d1ad"/>
          <rect x="-20" y="246" width="18" height="22" fill="#fff" transform="rotate(-4 -11 257)"/><rect x="2" y="250" width="18" height="16" fill="#fde8a8"/><rect x="-16" y="278" width="30" height="24" fill="#fff" transform="rotate(3 -1 290)"/>
          <circle cx="-11" cy="247" r="2" fill="#a3372a"/><circle cx="11" cy="251" r="2" fill="#3f6e73"/></g></g>}
      </g>;
    })}
    {states.map((state, index) => {
      const x = left + index * gap;
      const color = serviceColors[index];
      const locked = state === 'locked';
      const leaf = locked ? '#d2ccbf' : state === 'done' ? '#d6b383' : '#e0bd8a';
      const enter = () => { if (!locked) onEnter(index + 1); };
      return <g key={index} className={locked ? undefined : styles.corridorDoor} role={locked ? undefined : 'button'} tabIndex={locked ? undefined : 0}
        aria-label={locked ? `${plaques[index]} : fermé pour l’instant` : `Entrer : ${levels[index].decor}`} aria-disabled={locked || undefined}
        onClick={enter} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); enter(); } }}>
        {state === 'current' && <><rect x={x - 16} y="232" width="162" height="336" rx="10" fill="#ffe3a3" opacity=".6" className={styles.doorGlow}/>
          <ellipse cx={x + 65} cy="600" rx="110" ry="22" fill="#ffe9b0" opacity=".7"/></>}
        <ellipse cx={x + 65} cy="590" rx="80" ry="12" fill={locked ? '#00000008' : '#ffffff70'}/>
        <rect x={x - 8} y="244" width="146" height="320" rx="3" fill="#e4ddcf" stroke="#cbc2b0"/>
        <rect x={x} y="252" width="130" height="312" fill={leaf}/>
        <rect x={x + 4} y="252" width="10" height="312" fill={color} opacity={locked ? .35 : .85}/>
        <rect x={x + 36} y="272" width="58" height="120" rx="4" fill={locked ? '#9ba7ae' : 'url(#corrGlass)'} stroke="#b7aa92" strokeWidth="2"/>
        {!locked && <path d={`M${x + 44} 380L${x + 70} 284M${x + 60} 384L${x + 86} 290`} stroke="#ffffffaa" strokeWidth="5" strokeLinecap="round"/>}
        {state === 'done' && <g transform={`translate(${x + 65} 332)`}><circle r="18" fill="#3e7266"/><path d="M-8 0L-2 6L9 -6" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/></g>}
        <rect x={x + 104} y="400" width="12" height="46" rx="3" fill="#c8ced3" stroke="#a8b0b6"/>
        <rect x={x + 8} y="526" width="118" height="34" rx="2" fill="#c8ced3" opacity=".8"/>
        <g transform={`translate(${x + 65} 448)`}>
          <path d="M-20 -14L0 -30L20 -14" fill="none" stroke="#8e8577" strokeWidth="1.5"/>
          <rect x="-34" y="-14" width="68" height="26" rx="4" fill={locked ? '#fff' : '#e5f2ec'} stroke={locked ? '#b4574b' : '#3e7266'} strokeWidth="1.5"/>
          <text y="4" textAnchor="middle" fontSize="12" fontWeight="700" fill={locked ? '#a3372a' : '#24584a'}>{locked ? 'Fermé' : 'Ouvert'}</text>
        </g>
        <g transform={`translate(${x - 12} 186)`}>
          <rect width="154" height="48" rx="6" fill={locked ? '#f4f1ea' : '#fff'} stroke="#cfc6b4"/>
          <rect width="154" height="6" rx="3" fill={color} opacity={locked ? .45 : 1}/>
          <g transform="translate(20 28)" opacity={locked ? .5 : 1}><Pictogram index={index} color={color}/></g>
          <text x="93" y="25" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={locked ? '#7d8682' : '#2b3742'}>{plaques[index]}</text>
          <text x="93" y="40" textAnchor="middle" fontSize="10.5" fill="#5f6b66">{index === 5 ? `Bonus · ${levels[index].time}` : `Bureau ${index + 1} · ${levels[index].time}`}</text>
        </g>
        {!locked && <g transform={`translate(${x + 65} 620)`}>
          <rect x="-44" y="-14" width="88" height="28" rx="14" fill={state === 'done' ? '#3e7266' : '#fff0d2'} stroke={state === 'done' ? '#3e7266' : '#d6ad59'}/>
          <g transform="translate(-30 -9) scale(.75)" fill="none" stroke={state === 'done' ? '#fff' : '#9e3326'} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 3H3v4.8a5 5 0 0 0 10 0V3h-1.5M8 13v2.8a5.2 5.2 0 0 0 10.4 0V14"/><circle cx="18.4" cy="11.5" r="2.5"/>
          </g>
          <text x="10" y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill={state === 'done' ? '#fff' : '#772c23'}>{state === 'done' ? '✓ ' : ''}{earned[index]}/{index === 5 ? bonusTotal : 4}</text>
        </g>}
        {state === 'current' && <g transform={`translate(${x + 65} 672)`}><g className={styles.marker2}>
          <circle r="22" fill="#fff5d9" stroke="#956f39" strokeWidth="2"/><circle r="11" fill="#3d2248"/><path d="M-6 0H6M0 -6V6" stroke="#fff8eb" strokeWidth="2"/>
          <text y="44" textAnchor="middle" fontSize="13" fontWeight="700" fill="#3d2248">Entrer</text>
        </g></g>}
      </g>;
    })}
  </svg>;
}
