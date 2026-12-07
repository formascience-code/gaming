import type { ReactNode } from 'react';
import { chemists, stations } from './questions';
import styles from './labo.module.css';

export type Mood = 'neutral' | 'puzzled' | 'relieved';
export type StationState = 'locked' | 'current' | 'done';

export const stationColors = ['#b0763a', '#3f8f8a', '#563562', '#2f6fa3', '#a3372a'];

/* ------------------------------------------------------------------ */
/* Portrait du chercheur ou de la chercheuse                           */
/* ------------------------------------------------------------------ */
export function Chemist({ index, mood }: { index: number; mood: Mood }) {
  const person = chemists[index % chemists.length];
  const { skin, hair, style } = person;
  const fringe = 'M54 70C58 50 76 44 92 47C102 50 108 60 107 72C96 62 80 58 66 62C60 64 56 67 54 70Z';
  const brows = mood === 'puzzled' ? ['M64 69Q70 64 76 70', 'M84 72Q90 72 96 69'] : mood === 'relieved' ? ['M64 71Q70 67 76 70', 'M84 70Q90 67 96 71'] : ['M64 72Q70 69 76 72', 'M84 72Q90 69 96 72'];
  const mouth = mood === 'puzzled' ? 'M72 97Q76 93 80 96T88 95' : mood === 'relieved' ? 'M70 92Q80 103 90 92' : 'M73 95Q80 98 87 95';
  const shirt = stationColors[index % stationColors.length];
  return <svg className={styles.portrait} viewBox="0 0 160 180" role="img" aria-label={`${person.name}, ${person.role}`}>
    <circle cx="80" cy="86" r="78" fill="#e6ece8"/>
    <clipPath id={`chemist-${index}`}><circle cx="80" cy="86" r="78"/></clipPath>
    <g clipPath={`url(#chemist-${index})`} strokeLinejoin="round">
      {style === 'long' && <path d="M48 80C44 46 66 36 82 37C102 37 118 50 113 82L118 134C104 138 98 126 100 112H60C62 126 56 138 42 134Z" fill={hair}/>}
      {style === 'bob' && <path d="M48 80C44 46 66 36 82 37C102 37 118 50 113 82L114 108C104 112 100 104 102 92H58C60 104 56 112 46 108Z" fill={hair}/>}
      {style === 'bun' && <circle cx="80" cy="40" r="12" fill={hair}/>}
      {style === 'curly' && <g fill={hair}>
        {[[80, 34, 16], [62, 40, 14], [98, 40, 14], [50, 56, 13], [110, 56, 13], [46, 74, 11], [114, 74, 11], [48, 92, 9], [112, 92, 9], [70, 30, 11], [90, 30, 11]].map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r}/>)}
        {[[66, 36], [94, 36], [54, 52], [106, 52], [80, 28]].map(([cx, cy]) => <path key={`h${cx}`} d={`M${cx - 5} ${cy}q5 -6 10 0`} fill="none" stroke="#8a6446" strokeWidth="1.8" strokeLinecap="round"/>)}
      </g>}
      {/* blouse de laboratoire */}
      <path d="M14 182C18 142 48 124 80 122C112 124 142 142 146 182Z" fill="#fbfbf8" stroke="#a3a8a4" strokeWidth="1.6"/>
      <path d="M68 124L80 150L92 124Z" fill={shirt}/>
      <path d="M80 150L64 128L56 182M80 150L96 128L104 182" fill="none" stroke="#c3c8c4" strokeWidth="1.6"/>
      <rect x="70" y="98" width="20" height="28" rx="6" fill={skin}/>
      <rect x="70" y="98" width="20" height="10" fill="#00000022"/>
      <ellipse cx="54" cy="82" rx="5" ry="7" fill={skin}/>
      <ellipse cx="106" cy="82" rx="5" ry="7" fill={skin}/>
      <ellipse cx="80" cy="78" rx="26" ry="31" fill={skin}/>
      {style === 'short' && <path d="M53 76C50 48 66 40 82 41C100 41 111 52 107 76C104 64 98 58 88 56C76 60 62 60 56 66Z" fill={hair}/>}
      {(style === 'bob' || style === 'long') && <path d={fringe} fill={hair}/>}
      {style === 'bun' && <path d="M53 74C52 52 66 44 82 44C99 44 110 54 107 74C100 60 88 56 76 57C66 58 58 64 53 74Z" fill={hair}/>}
      {style === 'curly' && <g fill={hair}>
        {[[56, 66, 7], [62, 56, 8], [72, 50, 8], [84, 49, 8], [95, 53, 8], [103, 62, 7], [52, 78, 5], [108, 76, 5]].map(([cx, cy, r]) => <circle key={`f${cx}`} cx={cx} cy={cy} r={r}/>)}
        <path d="M50 84Q46 96 52 104" fill="none" stroke={hair} strokeWidth="3" strokeLinecap="round"/><path d="M110 84Q114 96 108 104" fill="none" stroke={hair} strokeWidth="3" strokeLinecap="round"/>
      </g>}
      {style === 'bald' && <path d="M52 84C50 70 53 62 58 58L60 84ZM108 84C110 70 107 62 102 58L100 84Z" fill={hair}/>}
      <g fill="none" stroke="#3b2a22" strokeWidth="2.2" strokeLinecap="round"><path d={brows[0]}/><path d={brows[1]}/></g>
      <circle cx="70" cy="80" r="2.6" fill="#2b2622"/><circle cx="90" cy="80" r="2.6" fill="#2b2622"/>
      {mood === 'relieved' && <g fill="#e48b7c" opacity=".35"><circle cx="64" cy="91" r="5"/><circle cx="96" cy="91" r="5"/></g>}
      <path d="M80 82Q77 89 81 90" fill="none" stroke="#00000035" strokeWidth="1.6" strokeLinecap="round"/>
      {person.smile && mood !== 'puzzled'
        ? <g><path d="M69 91Q80 106 91 91Z" fill="#7a3d33"/><path d="M71 92H89Q88 96 80 96Q72 96 71 92Z" fill="#fff"/></g>
        : <path d={mouth} fill="none" stroke="#7a3d33" strokeWidth="2.2" strokeLinecap="round"/>}
      {person.hoops && <g fill="none" stroke="#b9bec3" strokeWidth="1.8"><circle cx="54" cy="93" r="4"/><circle cx="106" cy="93" r="4"/></g>}
      {person.frame
        ? <g fill="#ffffff22" stroke={person.frame} strokeWidth="2.2"><circle cx="70" cy="80" r="9"/><circle cx="90" cy="80" r="9"/><path d="M79 79Q80 77 81 79M61 78L55 76M99 78L105 76" fill="none"/></g>
        : person.glasses
        ? <g fill="none" stroke="#3a3a3a" strokeWidth="1.8"><rect x="61" y="73" width="17" height="13" rx="5"/><rect x="82" y="73" width="17" height="13" rx="5"/><path d="M78 79H82"/></g>
        : <g>{/* lunettes de protection relevées sur le front */}
          <path d="M53 58Q80 50 107 58" fill="none" stroke="#4a6670" strokeWidth="3"/>
          <rect x="58" y="49" width="44" height="13" rx="6" fill="#d8ecf2" fillOpacity=".8" stroke="#4a6670" strokeWidth="1.8"/>
          <path d="M80 50V61" stroke="#4a6670" strokeWidth="1.4"/>
        </g>}
      {/* poche avec stylos et badge */}
      <path d="M100 150H124V172H100Z" fill="#f3f4f0" stroke="#c3c8c4" strokeWidth="1.4"/>
      <rect x="104" y="140" width="3" height="14" rx="1.5" fill="#2f6fa3"/><rect x="109" y="142" width="3" height="12" rx="1.5" fill="#a3372a"/>
      <rect x="38" y="148" width="24" height="13" rx="2.5" fill="#fff" stroke="#b9b3a3"/>
      <rect x="41" y="151" width="9" height="2.4" rx="1" fill={shirt}/><rect x="41" y="155" width="17" height="2" rx="1" fill="#d5d0c4"/>
    </g>
  </svg>;
}

/* ------------------------------------------------------------------ */
/* Petits éléments de verrerie, réutilisés dans la vue d’ensemble      */
/* ------------------------------------------------------------------ */
function Erlen({ x, y, h = 27, liquid = '#bfe0e8' }: { x: number; y: number; h?: number; liquid?: string }) {
  const w = h * .62, neck = w * .32;
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M${-neck / 2} ${-h}H${neck / 2}V${-h * .62}L${w / 2} ${-2}Q${w / 2} 0 ${w / 2 - 2} 0H${-w / 2 + 2}Q${-w / 2} 0 ${-w / 2} ${-2}L${-neck / 2} ${-h * .62}Z`} fill="#f4fbfd" stroke="#7d99a3" strokeWidth="1"/>
    <path d={`M${-w * .36} ${-h * .3}H${w * .36}L${w / 2 - .5} ${-1.5}H${-w / 2 + .5}Z`} fill={liquid}/>
  </g>;
}

function Beaker({ x, y, w = 17, h = 24, liquid = '#d9eef3' }: { x: number; y: number; w?: number; h?: number; liquid?: string }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2 - 1.5} ${-h}H${w / 2}V-1.5Q${w / 2} 0 ${w / 2 - 1.5} 0H${-w / 2 + 1.5}Q${-w / 2} 0 ${-w / 2} -1.5V${-h + 2}Z`} fill="#f4fbfd" stroke="#7d99a3" strokeWidth="1"/>
    <rect x={-w / 2 + .6} y={-h * .55} width={w - 1.2} height={h * .55 - .8} fill={liquid}/>
    {[.3, .5, .7].map(t => <path key={t} d={`M${-w / 2 + 2} ${-h * t}H${-w / 2 + 6}`} stroke="#7d99a3" strokeWidth=".6"/>)}
  </g>;
}

function Bottle({ x, y, h = 34, w = 15, color = '#8a4b1c', label = '#fff8ea', cap = '#2b3742' }: { x: number; y: number; h?: number; w?: number; color?: string; label?: string; cap?: string }) {
  return <g transform={`translate(${x} ${y})`}>
    <rect x={-w * .22} y={-h} width={w * .44} height={h * .14} rx="1" fill={cap}/>
    <path d={`M${-w * .2} ${-h * .86}V${-h * .78}Q${-w / 2} ${-h * .72} ${-w / 2} ${-h * .62}V-1.5Q${-w / 2} 0 ${-w / 2 + 1.5} 0H${w / 2 - 1.5}Q${w / 2} 0 ${w / 2} -1.5V${-h * .62}Q${w / 2} ${-h * .72} ${w * .2} ${-h * .78}V${-h * .86}Z`} fill={color}/>
    <rect x={-w * .38} y={-h * .5} width={w * .76} height={h * .28} rx="1" fill={label}/>
    <rect x={-w * .28} y={-h * .43} width={w * .56} height={1.4} fill="#9a8f7c"/>
    <path d={`M${-w * .3} ${-h * .6}V${-h * .1}`} stroke="#ffffff40" strokeWidth={w * .12} strokeLinecap="round"/>
  </g>;
}

/* ------------------------------------------------------------------ */
/* Vue d’ensemble : le laboratoire et ses 5 postes                     */
/* ------------------------------------------------------------------ */
const slot = (i: number) => 38 + i * 228;

function Bench({ x }: { x: number }) {
  return <g>
    <rect x={x + 8} y="416" width="196" height="152" fill="#f3f4f1" stroke="#c4cac5"/>
    <path d={`M${x + 106} 416V568M${x + 8} 446H${x + 204}`} stroke="#c4cac5"/>
    <rect x={x + 20} y="427" width="18" height="4" rx="2" fill="#8d979d"/><rect x={x + 174} y="427" width="18" height="4" rx="2" fill="#8d979d"/>
    <rect x={x + 92} y="500" width="4" height="22" rx="2" fill="#8d979d"/><rect x={x + 116} y="500" width="4" height="22" rx="2" fill="#8d979d"/>
    <rect x={x + 8} y="568" width="196" height="12" fill="#2f363c"/>
    <rect x={x + 2} y="402" width="208" height="14" rx="2" fill="#38424b"/>
    <rect x={x + 2} y="402" width="208" height="3" rx="1.5" fill="#56626c"/>
  </g>;
}

function Hazard({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" fill="#fff" stroke="#c8261d" strokeWidth="2.4"/>
    <path d="M0 -6V3" stroke="#1f1f1f" strokeWidth="2.6" strokeLinecap="round"/><circle cy="6.4" r="1.5" fill="#1f1f1f"/>
  </g>;
}

function StationArt({ index }: { index: number }) {
  const x = slot(index);
  if (index === 0) return <g>
    {/* armoire vitrée de 2 m */}
    <rect x={x + 11} y="198" width="190" height="382" rx="3" fill="#dfe3e1" stroke="#a9b2b0" strokeWidth="2"/>
    <rect x={x + 11} y="198" width="190" height="10" rx="3" fill="#c9cfcc"/>
    <rect x={x + 19} y="212" width="84" height="220" fill="#eef7f8" stroke="#a9b2b0" strokeWidth="2"/>
    <rect x={x + 109} y="212" width="84" height="220" fill="#eef7f8" stroke="#a9b2b0" strokeWidth="2"/>
    {[284, 356, 428].map(sy => <rect key={sy} x={x + 20} y={sy} width="172" height="4" fill="#b8c1c0"/>)}
    {[
      [30, 284, 30, 13, '#8a4b1c'], [48, 284, 34, 15, '#f4f2ec'], [68, 284, 26, 12, '#3d6e8f'], [86, 284, 30, 13, '#8a4b1c'],
      [124, 284, 34, 15, '#f4f2ec'], [143, 284, 28, 12, '#8a4b1c'], [162, 284, 32, 14, '#f4f2ec'], [180, 284, 24, 11, '#5f7d3a'],
      [32, 356, 34, 15, '#f4f2ec'], [52, 356, 30, 13, '#8a4b1c'], [72, 356, 34, 15, '#8a4b1c'], [90, 356, 24, 11, '#f4f2ec'],
      [126, 356, 30, 13, '#3d6e8f'], [146, 356, 34, 15, '#f4f2ec'], [166, 356, 30, 13, '#8a4b1c'], [184, 356, 26, 12, '#f4f2ec'],
      [34, 428, 40, 17, '#8a4b1c'], [58, 428, 40, 17, '#f4f2ec'], [84, 428, 34, 15, '#8a4b1c'],
      [130, 428, 40, 17, '#f4f2ec'], [156, 428, 36, 15, '#8a4b1c'], [180, 428, 30, 13, '#f4f2ec'],
    ].map(([bx, by, h, w, color]) => <Bottle key={`${bx}-${by}`} x={x + (bx as number)} y={by as number} h={h as number} w={w as number} color={color as string}/>)}
    <path d={`M${x + 30} 224L${x + 50} 270M${x + 120} 224L${x + 140} 270`} stroke="#ffffffb0" strokeWidth="5" strokeLinecap="round"/>
    <rect x={x + 98} y="300" width="3" height="40" rx="1.5" fill="#7b8588"/><rect x={x + 111} y="300" width="3" height="40" rx="1.5" fill="#7b8588"/>
    {/* portes basses */}
    <rect x={x + 19} y="440" width="84" height="128" fill="#eceeec" stroke="#a9b2b0" strokeWidth="2"/>
    <rect x={x + 109} y="440" width="84" height="128" fill="#eceeec" stroke="#a9b2b0" strokeWidth="2"/>
    <rect x={x + 96} y="490" width="3" height="28" rx="1.5" fill="#7b8588"/><rect x={x + 113} y="490" width="3" height="28" rx="1.5" fill="#7b8588"/>
    <Hazard x={x + 48} y={470}/><Hazard x={x + 74} y={470}/>
    <rect x={x + 128} y="460" width="46" height="18" rx="2" fill="#fff" stroke="#c4cac5"/>
    <text x={x + 151} y="472.5" textAnchor="middle" fontSize="8" fontWeight="700" fill="#5a4630">RÉACTIFS</text>
    <rect x={x + 11} y="568" width="190" height="12" fill="#2f363c"/>
  </g>;
  if (index === 1) return <g>
    {/* étagère murale */}
    <rect x={x + 86} y="300" width="112" height="6" fill="#b5bcbf"/>
    <path d={`M${x + 96} 306V316M${x + 188} 306V316`} stroke="#9aa3a7" strokeWidth="3"/>
    <Bottle x={x + 100} y={300} h={34} w={15} color="#8a4b1c"/><Bottle x={x + 120} y={300} h={30} w={13} color="#f4f2ec"/>
    <Erlen x={x + 142} y={300} h={28} liquid="#f5d9a4"/><Beaker x={x + 165} y={300} w={18} h={24}/><Bottle x={x + 186} y={300} h={26} w={11} color="#3d6e8f"/>
    <Bench x={x}/>
    {/* potence + burette au-dessus de l’erlenmeyer */}
    <rect x={x + 20} y="397" width="40" height="5" rx="1.5" fill="#55606a"/>
    <rect x={x + 28} y="262" width="3" height="136" fill="#7b8588"/>
    <rect x={x + 26} y="300" width="7" height="6" rx="1" fill="#3b4650"/><rect x={x + 33} y="302" width="24" height="2.5" fill="#55606a"/>
    <rect x={x + 55} y="298" width="7" height="10" rx="1.5" fill="#3b4650"/>
    <rect x={x + 56.5} y="276" width="4" height="92" fill="#f4fbfd" stroke="#7d99a3" strokeWidth=".8"/>
    <rect x={x + 57} y="300" width="3" height="66" fill="#c9a9d8"/>
    {[284, 296, 308, 320, 332, 344].map(ty => <path key={ty} d={`M${x + 56.5} ${ty}H${x + 59}`} stroke="#566" strokeWidth=".5"/>)}
    <rect x={x + 54} y="368" width="9" height="3" rx="1" fill="#3b4650"/><path d={`M${x + 58.5} 371V378`} stroke="#7d99a3" strokeWidth="1.4"/>
    <Erlen x={x + 58.5} y={402} h={26} liquid="#e9d4f0"/>
    <Beaker x={x + 96} y={402} w={18} h={25} liquid="#d7ecd2"/>
    <path d={`M${x + 92} 374L${x + 102} 400`} stroke="#9fb6bd" strokeWidth="1.6" strokeLinecap="round"/>
    {/* ballon sur valet en liège */}
    <g transform={`translate(${x + 132} 402)`}>
      <ellipse cx="0" cy="-2.5" rx="10" ry="2.5" fill="#b9874f"/>
      <circle cx="0" cy="-12" r="9" fill="#f4fbfd" stroke="#7d99a3" strokeWidth="1"/>
      <path d="M-7.5 -9A9 9 0 0 0 7.5 -9Z" fill="#f2c9b6"/>
      <rect x="-2.5" y="-31" width="5" height="12" fill="#f4fbfd" stroke="#7d99a3" strokeWidth="1"/>
    </g>
    <Bottle x={x + 172} y={402} h={42} w={19} color="#8a4b1c"/>
    <Bottle x={x + 194} y={402} h={30} w={13} color="#f4f2ec"/>
  </g>;
  if (index === 2) return <g>
    {/* tableau blanc avec demi-équations */}
    <rect x={x + 20} y="222" width="172" height="124" rx="3" fill="#fdfefe" stroke="#a9b2b0" strokeWidth="3"/>
    <rect x={x + 30} y="346" width="152" height="5" rx="2" fill="#a9b2b0"/>
    <text x={x + 32} y="248" fontSize="11" fontWeight="600" fill="#2f6fa3">Ox + n e⁻ ⇄ Red</text>
    <text x={x + 32} y="270" fontSize="9" fill="#3a4550">Cu ⇄ Cu²⁺ + 2 e⁻   (× 3)</text>
    <text x={x + 32} y="288" fontSize="9" fill="#3a4550">NO₃⁻ + 4 H⁺ + 3 e⁻ ⇄ NO</text>
    <text x={x + 120} y="304" fontSize="9" fill="#3a4550">(× 2)</text>
    <text x={x + 32} y="328" fontSize="9" fontWeight="600" fill="#a3372a">6 e⁻ échangés</text>
    <rect x={x + 150} y="342" width="16" height="4" rx="2" fill="#2f6fa3"/><rect x={x + 168} y="342" width="16" height="4" rx="2" fill="#a3372a"/>
    <Bench x={x}/>
    {/* balance analytique avec cage de pesée */}
    <g transform={`translate(${x + 58} 402)`}>
      <rect x="-24" y="-16" width="48" height="16" rx="2" fill="#e9ecea" stroke="#9aa3a7"/>
      <rect x="-14" y="-12" width="20" height="8" rx="1" fill="#24323b"/><text x="-4" y="-5.6" textAnchor="middle" fontSize="5.5" fill="#7fe0a5" fontFamily="monospace">0,0000</text>
      <circle cx="13" cy="-8" r="2.2" fill="#3f8f8a"/>
      <rect x="-22" y="-56" width="44" height="40" fill="#eef7f8" fillOpacity=".7" stroke="#9aa3a7"/>
      <rect x="-22" y="-60" width="44" height="5" fill="#d6dbd9" stroke="#9aa3a7"/>
      <rect x="-10" y="-21" width="20" height="2.5" rx="1" fill="#9aa3a7"/><path d="M0 -21V-18" stroke="#9aa3a7" strokeWidth="2"/>
      <path d="M-15 -52L-5 -26" stroke="#ffffffc0" strokeWidth="2.5" strokeLinecap="round"/>
    </g>
    {/* pissette */}
    <g transform={`translate(${x + 110} 402)`}>
      <path d="M-7 0V-24Q-7 -28 -3 -28H3Q7 -28 7 -24V0Z" fill="#f4f6f4" stroke="#9aa3a7"/>
      <rect x="-4" y="-32" width="8" height="5" rx="1" fill="#3f8f8a"/>
      <path d="M0 -32Q0 -40 9 -40L14 -36" fill="none" stroke="#9aa3a7" strokeWidth="1.6"/>
      <rect x="-5" y="-18" width="10" height="7" fill="#fff" stroke="#c4cac5" strokeWidth=".6"/>
    </g>
    {/* boîte de gants */}
    <g transform={`translate(${x + 128} 402)`}>
      <rect x="0" y="-22" width="44" height="22" rx="2" fill="#dbe7f3" stroke="#8ba5bf"/>
      <ellipse cx="22" cy="-15" rx="10" ry="3" fill="#b8cbe0"/><path d="M18 -16Q22 -24 26 -16" fill="#e8f0f8" stroke="#8ba5bf" strokeWidth=".8"/>
      <text x="22" y="-4" textAnchor="middle" fontSize="6" fill="#3d5a78" fontWeight="600">GANTS · M</text>
    </g>
    {/* mortier */}
    <g transform={`translate(${x + 188} 402)`}>
      <path d="M-10 -14H10Q9 -2 0 -1Q-9 -2 -10 -14Z" fill="#f2f0eb" stroke="#a9a49a"/><rect x="-5" y="-2" width="10" height="2" fill="#d9d5cc"/>
      <path d="M2 -14L9 -26" stroke="#a9a49a" strokeWidth="3" strokeLinecap="round"/>
    </g>
  </g>;
  if (index === 3) return <g>
    {/* affiche de l’échelle des potentiels */}
    <rect x={x + 50} y="214" width="112" height="162" fill="#fffdf6" stroke="#b9b3a3" strokeWidth="1.6"/>
    <rect x={x + 50} y="214" width="112" height="18" fill="#2f6fa3"/>
    <text x={x + 106} y="227" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">Échelle des E°</text>
    <path d={`M${x + 72} 368V244`} stroke="#2b3742" strokeWidth="1.6"/><path d={`M${x + 68} 249L${x + 72} 240L${x + 76} 249`} fill="#2b3742"/>
    {[['Au⁺ / Au', '+1,69', 252], ['Ag⁺ / Ag', '+0,80', 272], ['Cu²⁺ / Cu', '+0,34', 292], ['H⁺ / H₂', '0', 312], ['Fe²⁺ / Fe', '−0,44', 334], ['Zn²⁺ / Zn', '−0,76', 354]].map(([couple, value, ty]) => <g key={couple as string}>
      <path d={`M${x + 68} ${ty}H${x + 76}`} stroke="#2b3742" strokeWidth="1.2"/>
      <text x={x + 80} y={(ty as number) + 3} fontSize="7.5" fill="#2b3742">{couple}</text>
      <text x={x + 156} y={(ty as number) + 3} fontSize="7" textAnchor="end" fill={couple === 'H⁺ / H₂' ? '#a3372a' : '#5f6b66'}>{value}</text>
    </g>)}
    <Bench x={x}/>
    {/* portoir à tubes */}
    <g transform={`translate(${x + 22} 402)`}>
      {['#7fb2df', '#d9e9c6', '#e7a35a', '#f4f6f4', '#9fc6e8', '#c7dcae'].map((liquid, t) => <g key={t} transform={`translate(${6 + t * 9} 0)`}>
        <path d="M-2.6 -36V-6Q-2.6 -2.5 0 -2.5Q2.6 -2.5 2.6 -6V-36Z" fill="#f4fbfd" stroke="#7d99a3" strokeWidth=".8"/>
        <path d="M-2.2 -16V-6Q-2.2 -3 0 -3Q2.2 -3 2.2 -6V-16Z" fill={liquid}/>
      </g>)}
      <rect x="0" y="-22" width="58" height="4" rx="1" fill="#f0f2f1" stroke="#9aa3a7" strokeWidth=".8"/>
      <rect x="0" y="-4" width="58" height="4" rx="1" fill="#f0f2f1" stroke="#9aa3a7" strokeWidth=".8"/>
      <rect x="1" y="-22" width="3" height="22" fill="#d6dbd9"/><rect x="54" y="-22" width="3" height="22" fill="#d6dbd9"/>
    </g>
    {/* flacons compte-gouttes */}
    {[['#8a4b1c', 102], ['#f4f2ec', 116], ['#3d6e8f', 130]].map(([color, bx]) => <g key={bx as number} transform={`translate(${x + (bx as number)} 402)`}>
      <rect x="-5" y="-16" width="10" height="16" rx="2" fill={color as string}/><rect x="-2.5" y="-21" width="5" height="5" fill="#2b3742"/><path d="M0 -21V-27" stroke="#2b3742" strokeWidth="2.6" strokeLinecap="round"/>
    </g>)}
    <Erlen x={x + 160} y={402} h={28} liquid="#7fb2df"/>
    <Bottle x={x + 190} y={402} h={36} w={16} color="#f4f2ec"/>
  </g>;
  return <g>
    {/* étagère avec potentiostat */}
    <rect x={x + 30} y="318" width="152" height="6" fill="#b5bcbf"/>
    <path d={`M${x + 42} 324V334M${x + 170} 324V334`} stroke="#9aa3a7" strokeWidth="3"/>
    <g transform={`translate(${x + 40} 280)`}>
      <rect width="80" height="38" rx="3" fill="#e9ecea" stroke="#9aa3a7"/>
      <rect x="6" y="6" width="38" height="20" rx="2" fill="#24323b"/><text x="25" y="20" textAnchor="middle" fontSize="8" fill="#7fe0a5" fontFamily="monospace">1,10 V</text>
      <circle cx="56" cy="14" r="5" fill="#cfd5d3" stroke="#7b8588"/><circle cx="70" cy="14" r="5" fill="#cfd5d3" stroke="#7b8588"/>
      <circle cx="54" cy="30" r="2.6" fill="#a3372a"/><circle cx="64" cy="30" r="2.6" fill="#2b3742"/><circle cx="74" cy="30" r="2.6" fill="#3f8f8a"/>
    </g>
    <g transform={`translate(${x + 132} 290)`}>
      <rect width="40" height="28" rx="3" fill="#2f6fa3"/><rect x="5" y="5" width="18" height="10" rx="1.5" fill="#24323b"/>
      <circle cx="31" cy="10" r="4" fill="#cfd5d3"/><circle cx="12" cy="22" r="2.2" fill="#a3372a"/><circle cx="22" cy="22" r="2.2" fill="#2b3742"/>
    </g>
    <Bench x={x}/>
    {/* pile Daniell : deux béchers, pont salin, voltmètre */}
    <path d={`M${x + 43} 366V354Q${x + 43} 346 ${x + 51} 346H${x + 81}Q${x + 89} 346 ${x + 89} 354V366`} fill="none" stroke="#e8eef0" strokeWidth="6"/>
    <path d={`M${x + 43} 366V354Q${x + 43} 346 ${x + 51} 346H${x + 81}Q${x + 89} 346 ${x + 89} 354V366`} fill="none" stroke="#7d99a3" strokeWidth="1"/>
    <Beaker x={x + 36} y={402} w={26} h={34} liquid="#eef3f4"/>
    <Beaker x={x + 96} y={402} w={26} h={34} liquid="#8fc0e6"/>
    <rect x={x + 26} y="356" width="6" height="40" fill="#9aa3a7" stroke="#6c767c" strokeWidth=".8"/>
    <rect x={x + 100} y="356" width="6" height="40" fill="#c8794a" stroke="#8d4f2c" strokeWidth=".8"/>
    <text x={x + 29} y="352" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#4a555c">Zn</text>
    <text x={x + 103} y="352" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#8d4f2c">Cu</text>
    <path d={`M${x + 29} 356Q${x + 40} 330 ${x + 70} 330T${x + 152} 372`} fill="none" stroke="#2b3742" strokeWidth="1.6"/>
    <path d={`M${x + 103} 356Q${x + 120} 340 ${x + 160} 372`} fill="none" stroke="#a3372a" strokeWidth="1.6"/>
    <g transform={`translate(${x + 140} 402)`}>
      <rect x="0" y="-48" width="30" height="48" rx="4" fill="#f2c94c" stroke="#a8862a"/>
      <rect x="4" y="-44" width="22" height="12" rx="1.5" fill="#24323b"/><text x="15" y="-35" textAnchor="middle" fontSize="6.5" fill="#7fe0a5" fontFamily="monospace">1,10</text>
      <circle cx="15" cy="-20" r="6" fill="#3b4650"/><path d="M15 -20L19 -24" stroke="#f2c94c" strokeWidth="1.4"/>
      <circle cx="12" cy="-29.5" r="0" fill="none"/>
      <circle cx="12" cy="-7" r="2.4" fill="#2b3742"/><circle cx="20" cy="-7" r="2.4" fill="#a3372a"/>
    </g>
    <Bottle x={x + 192} y={402} h={36} w={16} color="#f4f2ec"/>
  </g>;
}

function StationIcon({ index, color }: { index: number; color: string }) {
  return <g fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {index === 0 && <><path d="M-5 -8H5M-3 -8V-3L-7 6Q-8 8 -6 8H6Q8 8 7 6L3 -3V-8"/></>}
    {index === 1 && <><path d="M-2 -8H2M-1.5 -8V-2L-7 6Q-8 8 -6 8H6Q8 8 7 6L1.5 -2V-8"/><path d="M-5 3H5"/></>}
    {index === 2 && <><path d="M0 -8V7M-7 7H7M-8 -4H8"/><path d="M-8 -4L-10 2H-6ZM8 -4L6 2H10Z"/></>}
    {index === 3 && <><path d="M-5 -8V5Q-5 8 -3 8Q-1 8 -1 5V-8M1 -8V5Q1 8 3 8Q5 8 5 5V-8M-7 -8H7"/></>}
    {index === 4 && <><path d="M-6 -8L-1 0H3L-2 8"/><path d="M4 -8V-3M2 -5.5H6"/></>}
  </g>;
}

export function Lab({ states, earned, onEnter }: { states: StationState[]; earned: number[]; onEnter: (station: number) => void }) {
  return <svg className={styles.lab} viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid meet" role="group" aria-label="Laboratoire de recherche FormaScience et ses 5 postes">
    <defs>
      <linearGradient id="labWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f2f3ee"/><stop offset="1" stopColor="#e8ebe5"/></linearGradient>
      <clipPath id="labWallClip"><rect x="-1200" y="62" width="3600" height="490"/></clipPath>
      <radialGradient id="labLight" cx="50%" cy="0%" r="70%"><stop offset="0" stopColor="#fffbea" stopOpacity=".95"/><stop offset="1" stopColor="#fffbea" stopOpacity="0"/></radialGradient>
    </defs>
    {/* plafond, murs et sol prolongés au-delà du cadre pour remplir l’écran */}
    <rect x="-1200" y="-800" width="3600" height="860" fill="#e6e9e4"/>
    {Array.from({ length: 34 }, (_, i) => <path key={i} d={`M${-1200 + i * 110} -800V60`} stroke="#d9ddd7" strokeWidth="1.5"/>)}
    <path d="M-1200 30H2400" stroke="#d9ddd7" strokeWidth="1.5"/>
    <rect x="-1200" y="60" width="3600" height="500" fill="url(#labWall)"/>
    <rect x="-1200" y="60" width="3600" height="8" fill="#dadfd8"/>
    <rect x="-1200" y="552" width="3600" height="10" fill="#c3cac5"/>
    <rect x="-1200" y="562" width="3600" height="1200" fill="#d8dedb"/>
    {[620, 690, 780].map(y => <path key={y} d={`M-1200 ${y}H2400`} stroke="#cdd4d0" strokeWidth="1.5"/>)}
    {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M${-1200 + i * 120} 562V1760`} stroke="#cdd4d0" strokeWidth="1"/>)}
    {[0, 1, 2, 3, 4].map(i => <g key={i}><rect x={slot(i) + 46} y="14" width="120" height="14" rx="4" fill="#fffcee"/><ellipse cx={slot(i) + 106} cy="62" rx="150" ry="160" fill="url(#labLight)" clipPath="url(#labWallClip)"/></g>)}
    {/* panneau suspendu */}
    <path d="M520 60V84M680 60V84" stroke="#b9b8ad" strokeWidth="2"/>
    <g transform="translate(400 84)">
      <rect width="400" height="40" rx="6" fill="#fff" stroke="#c9cdc6"/>
      <rect width="8" height="40" rx="3" fill="#3f8f8a"/>
      <g transform="translate(30 20)"><StationIcon index={0} color="#3f8f8a"/></g>
      <text x="215" y="26" textAnchor="middle" fontSize="15" fontWeight="700" fill="#2b4a47">Laboratoire de recherche · postes 1 à 5</text>
    </g>
    {/* décor latéral : douche de sécurité et extincteur */}
    <g transform="translate(-60 0)">
      <rect x="-6" y="150" width="12" height="400" fill="#7fae5a"/><circle cx="0" cy="150" r="22" fill="#9cc77a" stroke="#6b9348" strokeWidth="3"/>
      <rect x="-30" y="190" width="60" height="30" rx="3" fill="#2e8b57"/><text x="0" y="209" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">DOUCHE</text>
    </g>
    <g transform="translate(1262 470)">
      <rect x="-14" y="0" width="28" height="70" rx="10" fill="#c8261d"/><rect x="-6" y="-12" width="12" height="14" fill="#2b3742"/><path d="M6 -6Q22 -4 20 20" fill="none" stroke="#2b3742" strokeWidth="3"/>
      <rect x="-30" y="-64" width="60" height="30" rx="3" fill="#c8261d"/><text x="0" y="-45" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">EXTINCTEUR</text>
    </g>
    {states.map((state, index) => {
      const x = slot(index);
      const color = stationColors[index];
      const locked = state === 'locked';
      const enter = () => { if (!locked) onEnter(index + 1); };
      return <g key={index} className={locked ? undefined : styles.station} role={locked ? undefined : 'button'} tabIndex={locked ? undefined : 0}
        aria-label={locked ? `${stations[index].name} : fermé pour l’instant` : `Aller au poste ${index + 1} : ${stations[index].name}`} aria-disabled={locked || undefined}
        onClick={enter} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); enter(); } }}>
        {state === 'current' && <><rect x={x - 6} y="140" width="224" height="450" rx="12" fill="#ffe3a3" opacity=".55" className={styles.glow}/>
          <ellipse cx={x + 106} cy="602" rx="130" ry="22" fill="#ffe9b0" opacity=".8"/></>}
        <rect className={styles.hit} x={x} y="140" width="212" height="450" fill="transparent"/>
        <ellipse cx={x + 106} cy="584" rx="108" ry="8" fill="#00000012"/>
        {/* plaque du poste */}
        <g transform={`translate(${x + 4} 148)`}>
          <rect width="204" height="44" rx="5" fill="#fff" stroke={locked ? '#d6d6cf' : '#c9cdc6'}/>
          <rect width="204" height="5" rx="2" fill={color} opacity={locked ? .35 : 1}/>
          <circle cx="22" cy="25" r="13" fill={locked ? '#eceee9' : `${color}22`}/>
          <g transform="translate(22 25)"><StationIcon index={index} color={locked ? '#a7aca6' : color}/></g>
          <text x="119" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill={locked ? '#8f958f' : '#2b3742'}>{stations[index].name}</text>
          <text x="119" y="38" textAnchor="middle" fontSize="10" fill={locked ? '#a7aca6' : '#5f6b66'}>Poste {index + 1} · {stations[index].short}</text>
        </g>
        <path d={`M${x + 106} 192V198`} stroke="#c9cdc6" strokeWidth="2"/>
        <StationArt index={index}/>
        {locked && <>
          <rect x={x + 2} y="196" width="208" height="386" fill="#f2f3ee" opacity=".55"/>
          <g transform={`translate(${x + 106} 520)`}>
            <rect x="-44" y="-15" width="88" height="30" rx="6" fill="#fff" stroke="#a3372a" strokeWidth="1.6"/>
            <path d="M-29 -2V-5A4 4 0 0 1 -21 -5V-2" fill="none" stroke="#a3372a" strokeWidth="1.6"/><rect x="-31" y="-2" width="12" height="9" rx="1.5" fill="#a3372a"/>
            <text x="9" y="5" textAnchor="middle" fontSize="12" fontWeight="700" fill="#a3372a">Bientôt</text>
          </g>
        </>}
        {/* score du poste */}
        <g transform={`translate(${x + 106} 624)`}>
          <rect x="-46" y="-15" width="92" height="30" rx="15" fill={state === 'done' ? '#e5f2ec' : locked ? '#eef0ec' : '#fff5dc'} stroke={state === 'done' ? '#3e7266' : locked ? '#d0d4ce' : '#d6ad59'} strokeWidth="1.5"/>
          {state === 'done'
            ? <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill="#24584a">✓ {earned[index]}/4</text>
            : <><g transform="translate(-30 -9) scale(.75)" fill="none" stroke={locked ? '#a7aca6' : '#9e3326'} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 3H3v4.8a5 5 0 0 0 10 0V3h-1.5M8 13v2.8a5.2 5.2 0 0 0 10.4 0V14"/><path d="M5.2 2.4v1.4m5.6-1.4v1.4"/><circle cx="18.4" cy="11.5" r="2.5"/></g>
              <text x="8" y="5" textAnchor="middle" fontSize="13" fontWeight="700" fill={locked ? '#9aa09a' : '#772c23'}>{earned[index]}/4</text></>}
        </g>
        {state === 'current' && <g transform={`translate(${x + 106} 676)`}><g className={styles.enterButton}>
          <circle r="22" fill="#3d2248"/><path d="M-8 0H8M2 -6L8 0L2 6" fill="none" stroke="#fff8eb" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <text y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#3d2248">Entrer</text>
        </g></g>}
      </g>;
    })}
  </svg>;
}

/* ------------------------------------------------------------------ */
/* Vue d’un poste : mur, paillasse, verrerie à côté du cahier          */
/* ------------------------------------------------------------------ */
function Shelf({ y, children }: { y: number; children: ReactNode }) {
  return <g>
    {children}
    <rect x="0" y={y} width="1000" height="7" fill="#b5bcbf"/>
    <rect x="0" y={y + 7} width="1000" height="3" fill="#00000014"/>
    {[80, 330, 580, 830].map(bx => <path key={bx} d={`M${bx} ${y + 7}L${bx + 14} ${y + 26}H${bx}`} fill="#9aa3a7"/>)}
  </g>;
}

function WallProps({ station }: { station: number }) {
  const xs = Array.from({ length: 13 }, (_, i) => 30 + i * 78);
  const shelfY = 104;
  let row: ReactNode;
  if (station === 1) row = xs.map((bx, i) => <Bottle key={bx} x={bx} y={shelfY} h={[52, 44, 58, 46][i % 4]} w={[24, 20, 26, 20][i % 4]} color={['#8a4b1c', '#f4f2ec', '#8a4b1c', '#3d6e8f', '#f4f2ec', '#5f7d3a'][i % 6]}/>);
  else if (station === 2) row = xs.map((bx, i) => i % 3 === 0 ? <Erlen key={bx} x={bx} y={shelfY} h={50} liquid={['#f5d9a4', '#e9d4f0', '#d7ecd2'][i % 3]}/> : i % 3 === 1 ? <Beaker key={bx} x={bx} y={shelfY} w={34} h={44}/> : <Bottle key={bx} x={bx} y={shelfY} h={54} w={24} color="#8a4b1c"/>);
  else if (station === 3) row = xs.map((bx, i) => i % 2 === 0
    ? <g key={bx} transform={`translate(${bx} ${shelfY})`}><rect x="-26" y="-34" width="52" height="34" rx="2" fill={['#dbe7f3', '#f3e3d0', '#e2efe0'][i % 3]} stroke="#9aa3a7"/><rect x="-16" y="-24" width="32" height="10" rx="1" fill="#fff" stroke="#c4cac5"/></g>
    : <g key={bx} transform={`translate(${bx} ${shelfY})`}><path d="M-10 0V-34Q-10 -40 -4 -40H4Q10 -40 10 -34V0Z" fill="#f4f6f4" stroke="#9aa3a7"/><rect x="-5" y="-46" width="10" height="7" rx="1" fill="#3f8f8a"/><path d="M0 -46Q0 -56 12 -56L18 -51" fill="none" stroke="#9aa3a7" strokeWidth="2"/></g>);
  else if (station === 4) row = xs.map((bx, i) => i % 2 === 0
    ? <g key={bx} transform={`translate(${bx - 28} ${shelfY})`}>{['#7fb2df', '#e7a35a', '#d9e9c6', '#f4f6f4', '#9fc6e8'].map((liquid, t) => <g key={t} transform={`translate(${8 + t * 10} 0)`}><path d="M-3.5 -46V-6Q-3.5 -2 0 -2Q3.5 -2 3.5 -6V-46Z" fill="#f4fbfd" stroke="#7d99a3" strokeWidth=".9"/><path d="M-3 -20V-6Q-3 -3 0 -3Q3 -3 3 -6V-20Z" fill={liquid}/></g>)}<rect x="0" y="-30" width="56" height="5" rx="1" fill="#f0f2f1" stroke="#9aa3a7"/><rect x="0" y="-5" width="56" height="5" rx="1" fill="#f0f2f1" stroke="#9aa3a7"/></g>
    : <g key={bx} transform={`translate(${bx} ${shelfY})`}>{[-12, 0, 12].map((dx, k) => <g key={dx} transform={`translate(${dx} 0)`}><rect x="-5" y="-18" width="10" height="18" rx="2" fill={['#8a4b1c', '#f4f2ec', '#3d6e8f'][k]}/><rect x="-2.5" y="-24" width="5" height="6" fill="#2b3742"/></g>)}</g>);
  else row = xs.map((bx, i) => i % 3 === 0
    ? <g key={bx} transform={`translate(${bx - 34} ${shelfY - 44})`}><rect width="68" height="44" rx="4" fill="#e9ecea" stroke="#9aa3a7"/><rect x="6" y="7" width="34" height="18" rx="2" fill="#24323b"/><text x="23" y="20" textAnchor="middle" fontSize="9" fill="#7fe0a5" fontFamily="monospace">1,10 V</text><circle cx="54" cy="16" r="6" fill="#cfd5d3" stroke="#7b8588"/><circle cx="16" cy="35" r="3" fill="#a3372a"/><circle cx="28" cy="35" r="3" fill="#2b3742"/></g>
    : i % 3 === 1 ? <g key={bx} transform={`translate(${bx - 26} ${shelfY - 36})`}><rect width="52" height="36" rx="4" fill="#2f6fa3"/><rect x="6" y="6" width="24" height="12" rx="1.5" fill="#24323b"/><circle cx="40" cy="12" r="5" fill="#cfd5d3"/><circle cx="14" cy="28" r="3" fill="#a3372a"/><circle cx="26" cy="28" r="3" fill="#2b3742"/></g>
    : <g key={bx} transform={`translate(${bx} ${shelfY})`}><path d="M-14 0Q-18 -20 0 -24Q18 -20 14 0" fill="none" stroke="#a3372a" strokeWidth="3"/><path d="M-8 0Q-12 -14 0 -16Q12 -14 8 0" fill="none" stroke="#2b3742" strokeWidth="3"/></g>);
  void row;
  return <g>
    {[140, 470, 800].map(sx => <g key={sx} transform={`translate(${sx} 158)`}><rect width="44" height="22" rx="3" fill="#f7f8f5" stroke="#b9bfba"/><circle cx="14" cy="11" r="4.5" fill="#dfe3e0"/><circle cx="30" cy="11" r="4.5" fill="#dfe3e0"/></g>)}
  </g>;
}

export function Workbench({ station, children }: { station: number; children: ReactNode }) {
  return <div className={styles.bench}>
    <svg className={styles.backdrop} viewBox="0 0 1000 600" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="worktop" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b5761"/><stop offset="1" stopColor="#3a444d"/></linearGradient>
        <radialGradient id="benchLight" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#ffffff" stopOpacity=".12"/><stop offset="1" stopColor="#ffffff" stopOpacity="0"/></radialGradient>
      </defs>
      <rect width="1000" height="190" fill="#eef0ea"/>
      <rect y="150" width="1000" height="40" fill="#e3e8e3"/>
      {Array.from({ length: 25 }, (_, i) => <path key={i} d={`M${i * 42} 150V190`} stroke="#d3dad4" strokeWidth="1"/>)}
      <path d="M0 170H1000" stroke="#d3dad4" strokeWidth="1"/>
      <WallProps station={station}/>
      <rect y="184" width="1000" height="10" fill="#56626c"/>
      <rect y="192" width="1000" height="420" fill="url(#worktop)"/>
      <ellipse cx="560" cy="420" rx="460" ry="220" fill="url(#benchLight)"/>
    </svg>
    {children}
  </div>;
}

/** Verrerie et matériel posés à côté du cahier. viewBox en millimètres : 297 = hauteur d’une page A4. */
export function BenchTools({ station }: { station: number }) {
  const content = station === 1 ? <g>
    <Bottle x={44} y={292} h={180} w={80} color="#8a4b1c"/>
    <text x="44" y="238" textAnchor="middle" fontSize="15" fontWeight="700" fill="#5a4630">KNO₃</text>
    <Bottle x={118} y={292} h={150} w={64} color="#f4f2ec" cap="#3f8f8a"/>
    <text x="118" y="248" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5a4630">NaClO₂</text>
  </g> : station === 2 ? <g>
    <Erlen x={44} y={292} h={140} liquid="#e9d4f0"/>
    <Beaker x={125} y={292} w={60} h={86} liquid="#d7ecd2"/>
    <path d="M114 192L138 288" stroke="#9fb6bd" strokeWidth="5" strokeLinecap="round"/>
  </g> : station === 3 ? <g transform="translate(80 292)">
    {/* balance analytique avec cage de pesée vitrée */}
    <rect x="-74" y="-52" width="148" height="52" rx="6" fill="#eceeec" stroke="#9aa3a7" strokeWidth="2.4"/>
    <rect x="-58" y="-40" width="64" height="26" rx="3" fill="#24323b"/>
    <text x="-26" y="-21" textAnchor="middle" fontSize="15" fill="#7fe0a5" fontFamily="monospace">1,2540</text>
    <text x="16" y="-21" fontSize="10" fill="#5f6b66">g</text>
    <circle cx="38" cy="-27" r="7" fill="#3f8f8a"/><circle cx="58" cy="-27" r="7" fill="#cfd5d3" stroke="#9aa3a7"/>
    <rect x="-70" y="-232" width="140" height="180" fill="#eef7f8" fillOpacity=".55" stroke="#9aa3a7" strokeWidth="2.4"/>
    <rect x="-74" y="-244" width="148" height="14" rx="3" fill="#d6dbd9" stroke="#9aa3a7" strokeWidth="2"/>
    <path d="M0 -232V-52" stroke="#9aa3a7" strokeWidth="1.6" opacity=".6"/>
    <rect x="-36" y="-66" width="72" height="5" rx="2" fill="#b5bcbf"/><rect x="-4" y="-61" width="8" height="9" fill="#b5bcbf"/>
    <path d="M-24 -66L-18 -78H18L24 -66Z" fill="#fff" stroke="#c4cac5" strokeWidth="1.6"/>
    <path d="M-12 -78Q0 -88 12 -78Z" fill="#9fc6e8"/>
    <path d="M-56 -210L-26 -110M-44 -214L-30 -170" stroke="#ffffffd0" strokeWidth="6" strokeLinecap="round"/>
  </g> : station === 4 ? <g transform="translate(6 292)">
    {['#7fb2df', '#e7a35a', '#d9e9c6', '#f4f6f4'].map((liquid, t) => <g key={t} transform={`translate(${22 + t * 34} 0)`}>
      <path d="M-9 -160V-22Q-9 -10 0 -10Q9 -10 9 -22V-160Z" fill="#f4fbfd" stroke="#7d99a3" strokeWidth="2"/>
      <path d="M-7.5 -78V-22Q-7.5 -12 0 -12Q7.5 -12 7.5 -22V-78Z" fill={liquid}/>
    </g>)}
    <rect x="0" y="-100" width="140" height="12" rx="2" fill="#f0f2f1" stroke="#9aa3a7" strokeWidth="2"/>
    <rect x="0" y="-14" width="140" height="14" rx="2" fill="#f0f2f1" stroke="#9aa3a7" strokeWidth="2"/>
    <rect x="2" y="-100" width="8" height="100" fill="#d6dbd9"/><rect x="130" y="-100" width="8" height="100" fill="#d6dbd9"/>
  </g> : <g transform="translate(20 292)">
    {/* multimètre de 15 cm et ses deux cordons posés sur la paillasse */}
    <rect x="10" y="-150" width="80" height="150" rx="10" fill="#f2c94c" stroke="#a8862a" strokeWidth="2.4"/>
    <rect x="20" y="-138" width="60" height="34" rx="3" fill="#24323b"/><text x="50" y="-114" textAnchor="middle" fontSize="18" fill="#7fe0a5" fontFamily="monospace">1,10</text>
    <circle cx="50" cy="-68" r="18" fill="#3b4650"/><path d="M50 -68L61 -79" stroke="#f2c94c" strokeWidth="3.5" strokeLinecap="round"/>
    <circle cx="34" cy="-22" r="6.5" fill="#2b3742"/><circle cx="66" cy="-22" r="6.5" fill="#a3372a"/>
    <path d="M34 -22Q20 -6 -2 -4Q-14 -3 -16 -1" fill="none" stroke="#2b3742" strokeWidth="4" strokeLinecap="round"/>
    <path d="M66 -22Q96 -8 112 -4Q122 -2 126 -1" fill="none" stroke="#a3372a" strokeWidth="4" strokeLinecap="round"/>
  </g>;
  return <svg className={styles.tools} viewBox="0 0 160 297" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <ellipse cx="80" cy="292" rx="76" ry="5" fill="#00000030"/>
    {content}
  </svg>;
}
