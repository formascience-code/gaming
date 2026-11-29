import type { CSSProperties, ReactNode } from 'react';
import type { Progress } from '../quiz';
import styles from './visual.module.css';

const locations = [
  { x: 115, y: 616, label: 'Muscle du bras' },
  { x: 969, y: 524, label: 'Sang et compartiments cellulaires' },
  { x: 357, y: 449, label: 'Poumons et sang' },
  { x: 755, y: 950, label: 'Reins' },
  { x: 969, y: 524, label: 'Vaisseaux du bras' },
];

function anatomyLocation(mission: number, id?: string) {
  return locations[id === 'mct' ? 3 : mission - 1];
}

export function siteLabel(mission: number, id?: string) {
  return anatomyLocation(mission, id).label;
}

export const anatomyZoomMs = 1400;

export function Anatomy({ mission, id, zooming, onEnter }: { mission: number; id?: string; zooming: boolean; onEnter: () => void }) {
  const point = anatomyLocation(mission, id);
  const scale = mission === 2 ? 2.2 : 3.3;
  return <svg className={styles.canvas} viewBox="0 0 1103 1426" role="group" aria-label="Planche anatomique, vue de face">
    <g className={zooming ? styles.cameraZoom : undefined} style={{
      '--zoom-x': `${551.5 - point.x * scale}px`,
      '--zoom-y': `${713 - point.y * scale}px`,
      '--zoom-scale': scale,
      '--zoom-duration': `${anatomyZoomMs}ms`,
    } as CSSProperties}>
    <image href="/acido/torse-trait.webp" width="1103" height="1426"/>
    <g className={styles.hotspot} transform={`translate(${point.x} ${point.y})`}
      role="button" tabIndex={0} aria-disabled={zooming} aria-label={`Explorer : ${point.label}`} onClick={onEnter}
      onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onEnter(); } }}>
      <circle r="23" fill="#fff5d9" stroke="#956f39" strokeWidth="2"/>
      <circle r="11" fill="#3d2248"/>
      <path d="M-6 0H6M0 -6V6" stroke="#fff8eb" strokeWidth="2"/>
    </g>
    </g>
  </svg>;
}

function Frame({ children, label, height = 540 }: { children: ReactNode; label: string; height?: number }) {
  return <svg className={styles.canvas} viewBox={`0 0 720 ${height}`} role="img" aria-label={label}>
    <defs><marker id="acid-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10Z" fill="#536b68"/></marker></defs>
    {children}
  </svg>;
}
function Arrow({ path }: { path: string }) {
  return <path d={path} fill="none" stroke="#536b68" strokeWidth="3" markerEnd="url(#acid-arrow)"/>;
}
function Label({ x, y, children }: { x: number; y: number; children: ReactNode }) {
  return <text x={x} y={y} textAnchor="middle" className={styles.label}>{children}</text>;
}

function Mitochondrion() {
  return <>
      <path d="M103 298 C96 275 119 254 153 254 C183 254 193 263 215 261 C247 258 274 270 277 296 C281 321 258 340 224 340 C197 340 184 332 158 334 C128 338 110 325 103 298Z" fill="#edaf98" stroke="#9d5651" strokeWidth="3"/>
      <path d="M113 297 C106 279 129 262 152 263 C173 263 183 269 203 270 C231 269 259 271 267 292 C273 311 253 330 225 331 C203 332 187 322 160 326 C136 330 119 316 113 297Z" fill="#f8dcc6" stroke="#ac6358" strokeWidth="2.5"/>
      <path d="M139 266 C139 275 150 277 150 287 S139 299 136 317 M163 265 C160 277 171 280 173 287 S172 302 165 325 M191 270 C186 281 198 284 198 292 S188 311 193 327 M217 271 C213 284 226 286 226 295 S216 310 220 330 M244 275 C237 284 244 289 249 295 S252 312 243 326" fill="none" stroke="#ac6358" strokeWidth="3.6" strokeLinecap="round"/>
  </>;
}

function AcidOrigins({ solved }: { solved: boolean }) {
  return <Frame label="D’où viennent les acides ? Alimentation, cellule musculaire et voies d’élimination">
    <Label x={360} y={62}>D’où vient la charge acide ?</Label>
    <path d="M302 117C365 95 563 99 625 120C664 134 680 170 675 220C670 263 642 288 585 293H340C277 291 257 248 260 199C261 161 272 129 302 117Z"
      fill="#f6f8f1" stroke="#94a28c" strokeWidth="2.3"/>
    <Label x={472} y={147}>Cellule musculaire</Label>
    <g transform="translate(276 -53) scale(.88)"><Mitochondrion/></g>
    <text x="445" y="264" textAnchor="middle" fill="#654c47" fontSize="14">Respiration cellulaire</text>
    <g aria-label="Assiette de saumon, pommes de terre et brocoli">
      <ellipse cx="122" cy="213" rx="77" ry="58" fill="#fdfbf6" stroke="#a9a08c" strokeWidth="1.8"/>
      <ellipse cx="122" cy="213" rx="65" ry="47" fill="none" stroke="#d9d0bb" strokeWidth="1.3"/>
      <path d="M64 214Q90 190 125 203L141 223Q121 243 85 247L68 231Z" fill="#d49b84" stroke="#9d6659" strokeWidth="1.5"/>
      <path d="M64 212Q92 185 125 200L141 220Q119 235 85 243L68 228Z" fill="#eeb49b" stroke="#a97060" strokeWidth="1.5"/>
      <path d="M74 219Q90 220 101 207M85 228Q105 224 114 210M100 230Q117 225 125 215" fill="none" stroke="#fff0df" strokeWidth="1.9" strokeLinecap="round"/>
      <path d="M72 235L85 243Q117 236 141 220" fill="none" stroke="#9c796d" strokeWidth="2.4" strokeLinecap="round"/>
      <g fill="#efd4a2" stroke="#b79561" strokeWidth="1.25">
        <path d="M145 218Q151 212 161 218Q171 225 164 234Q157 242 148 236Q140 230 145 218Z"/>
        <path d="M163 200Q172 196 179 202Q187 208 180 217Q171 223 163 215Q158 210 163 200Z"/>
        <path d="M147 237Q155 233 163 239Q166 247 156 251Q147 252 145 246Z"/>
      </g>
      <path d="M146 202L153 179L160 180L151 204Z" fill="#aab995" stroke="#758963" strokeWidth="1.1"/>
      <path d="M131 182Q126 175 134 171Q135 162 144 165Q150 157 158 164Q169 161 172 171Q181 176 174 183Q168 189 160 185Q150 192 143 185Q135 189 131 182Z"
        fill="#9fb68c" stroke="#718963" strokeWidth="1.5"/>
      <path d="M135 176Q141 171 145 177M148 170Q155 166 159 173M163 179Q169 173 173 178" fill="none" stroke="#d7e3c4" strokeWidth="1.5" strokeLinecap="round"/>
    </g>
    <Label x={122} y={143}>Alimentation</Label>
    <defs>
      <marker id="acid-origins-arrow" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="10" markerHeight="10" orient="auto" markerUnits="userSpaceOnUse">
        <path d="M2 2L10 6L2 10" fill="none" stroke="context-stroke" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
      </marker>
    </defs>
    <g fill="none" strokeWidth="2.2" strokeLinecap="round">
      <path d="M122 280C122 314 193 305 193 329M345 303C345 330 193 307 193 329" stroke="#5a8273"/>
      <path d="M193 329V349" stroke="#5a8273" markerEnd="url(#acid-origins-arrow)"/>
      <path d="M501 302C501 323 535 325 535 349" stroke="#597d96" markerEnd="url(#acid-origins-arrow)"/>
    </g>
    <Label x={193} y={374}>Acides fixes</Label>
    <Label x={535} y={374}>CO₂ · composante volatile</Label>
    {solved && <g className={styles.reveal}>
      <g transform="translate(126 402)">
        <path d="M29 0C12 -2 3 13 3 30C3 48 15 60 29 57C39 55 44 46 40 40C37 36 29 37 29 30C29 24 37 23 41 19C48 12 40 1 29 0Z"
          fill="#d3a098" stroke="#936864" strokeWidth="1.7"/>
        <path d="M31 32Q42 35 42 47V65" fill="none" stroke="#ad8177" strokeWidth="2.8" strokeLinecap="round"/>
      </g>
      <Label x={221} y={439}>Urine</Label>
      <g transform="translate(457 400)" stroke="#a97676" strokeWidth="1.7" strokeLinejoin="round">
        <path d="M25 10C15 9 5 24 2 41C0 53 8 58 18 54C26 51 30 46 30 39V16Q30 10 25 10Z" fill="#e2b0ab"/>
        <path d="M44 10C54 9 64 24 67 41C69 53 61 58 51 54C43 51 39 46 39 39V16Q39 10 44 10Z" fill="#e2b0ab"/>
        <path d="M34.5 0V23M34.5 23L18 35M34.5 23L51 35" fill="none" stroke="#886968" strokeWidth="2.4" strokeLinecap="round"/>
      </g>
      <Label x={586} y={439}>Air expiré</Label>
    </g>}
  </Frame>;
}

function RenalAcidExcretion({ solved }: { solved: boolean }) {
  const urinePath = 'M224 274Q201 283 172 311Q144 341 143 379L147 454';
  return <Frame label={solved ? 'Coupe du rein et élimination urinaire des acides fixes. Les protons sécrétés dans le tubule sont tamponnés par l’ammoniac et le phosphate.' : 'Coupe frontale du rein'}>
    <Label x={360} y={52}>Comment le rein élimine-t-il les acides fixes ?</Label>
    <g strokeLinejoin="round">
      <path d="M217 90C299 69 371 108 402 179C422 225 433 284 425 347C418 408 378 451 327 473C281 493 241 464 211 439C180 413 161 376 171 342C176 321 195 309 195 285C193 259 162 253 144 233C121 209 122 174 131 140C141 108 174 93 217 90Z"
        fill="#f6d9cc" stroke="#854b49" strokeWidth="2.8"/>
      <path d="M123 245Q165 242 191 209L213 224Q201 237 211 246Q239 253 267 234L305 214Q294 243 265 251Q252 255 275 261L317 274Q297 282 258 273L200 265Q181 258 159 268H123Z"
        fill="#cf827a" stroke="#995958" strokeWidth="1.3"/>
      <path d="M130 268H174Q193 269 202 288Q226 302 247 287L271 280Q269 292 250 300Q268 306 287 304L330 300Q325 315 287 318Q236 324 203 306L166 291H130Z"
        fill="#8ca3bc" stroke="#596f8a" strokeWidth="1.3"/>
      <ellipse cx="123" cy="256.5" rx="6" ry="11.5" fill="#ecc0b7" stroke="#995958" strokeWidth="1.3"/>
      <ellipse cx="130" cy="279.5" rx="6" ry="11.5" fill="#b5c4d6" stroke="#596f8a" strokeWidth="1.3"/>
      <path d="M200 190Q216 204 232 193Q217 224 228 226Q243 228 255 209L273 225Q243 237 231 257Q222 273 234 271L269 256L279 280Q246 278 233 292Q221 304 245 317L279 327L269 350Q237 324 224 325Q212 330 227 355L245 370L233 386Q221 358 211 375L209 386L193 380Q204 364 188 342Q163 325 154 364Q147 394 152 456L140 460L135 376Q131 336 157 309Q171 295 186 283Q199 270 200 249Q204 220 200 190Z"
        fill="#f2dfb9" stroke="#967355" strokeWidth="1.7"/>
      <g fill="#ce8b86" stroke="#945653" strokeWidth="1.5">
        <path d="M166 153Q198 103 240 152Q229 204 209 209Q187 212 166 153Z"/>
        <path d="M276 155Q302 153 337 202Q342 216 323 224Q273 248 254 229Q246 217 276 155Z"/>
        <path d="M345 224Q369 246 355 285Q304 297 274 278Q250 266 288 246Z"/>
        <path d="M356 301Q378 342 342 376Q330 388 295 352Q267 324 282 312Q303 298 356 301Z"/>
        <path d="M243 366Q257 358 285 389L310 417Q282 447 242 431Z"/>
        <path d="M205 367Q223 364 225 399Q226 426 220 432Q210 429 196 398Q187 377 205 367Z"/>
      </g>
      <path d="M179 150L204 199M193 133L207 200M214 134L211 200M230 147L216 197M278 168L258 222M293 167L262 224M309 179L266 226M325 194L270 227M345 236L278 264M354 249L279 267M355 265L280 270M350 278L285 274M347 311L286 317M357 328L286 321M357 346L291 324M348 361L296 330M248 375L254 428M252 375L267 430M256 376L282 423M262 382L295 414M201 380L213 415M207 375L218 420" fill="none" stroke="#f1bdb1" strokeWidth="1.1" strokeLinecap="round"/>
    </g>
    {solved && <g className={styles.reveal}>
      <rect x="447" y="136" width="251" height="238" rx="18" fill="#fff9ed" stroke="#b89a75"/>
      <Label x={572} y={168}>Dans le tubule rénal</Label>
      <text x="572" y="197" textAnchor="middle" fontSize="14" fill="#654c47">Les H⁺ sécrétés sont tamponnés</text>
      <text x="572" y="231" textAnchor="middle" fontSize="17" fill="#563f39">NH₃ + H⁺ → NH₄⁺</text>
      <text x="572" y="259" textAnchor="middle" fontSize="17" fill="#563f39">HPO₄²⁻ + H⁺ → H₂PO₄⁻</text>
      <path d="M572 274V302" fill="none" stroke="#536b68" strokeWidth="1.6" markerEnd="url(#acid-arrow)"/>
      <Label x={572} y={328}>Excrétés dans l’urine</Label>
      <text x="572" y="352" textAnchor="middle" fontSize="14" fill="#654c47">NH₄⁺ et H₂PO₄⁻</text>
      <path d={urinePath} fill="none" stroke="#73532e" strokeWidth="1.7" markerEnd="url(#acid-arrow)"/>
      <MovingParticle path={urinePath} color="#73532e"/>
      <text x="147" y="484" textAnchor="middle" fontSize="15" fill="#654c47">Urine</text>
    </g>}
  </Frame>;
}

const bufferColors = ['#d5e4ef', '#efd3ce', '#dee8d9'];

function Erythrocyte({ id }: { id: string }) {
  return <>
      <defs>
        <radialGradient id={`${id}-body`} cx="45%" cy="37%" r="68%">
          <stop offset="0%" stopColor="#ac4848"/>
          <stop offset="38%" stopColor="#c2615b"/>
          <stop offset="63%" stopColor="#dc8279"/>
          <stop offset="82%" stopColor="#ba5652"/>
          <stop offset="100%" stopColor="#923c40"/>
        </radialGradient>
        <radialGradient id={`${id}-curve`}>
          <stop offset="0%" stopColor="#f8b7a8" stopOpacity=".83"/>
          <stop offset="100%" stopColor="#f8b7a8" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <path d="M116 239C116 207 163 178 226 176C290 173 348 195 373 224
        C392 246 367 274 336 288C298 306 228 308 181 297C141 288 116 267 116 239Z"
        fill={`url(#${id}-body)`} stroke="#9f4b48" strokeWidth="1.5"/>
      <ellipse cx="246" cy="263" rx="93" ry="23" fill={`url(#${id}-curve)`}/>
      <path d="M180 218C207 241 275 248 316 218" fill="none" stroke="#a64a47" strokeWidth="2.5" strokeLinecap="round" opacity=".24"/>
  </>;
}

function BufferCompartments({ id, solved }: { id: string; solved: Progress['solved'] }) {
  const open = Boolean(solved.estomac);
  const locationsVisible = Boolean(solved['bicarbonate-sang'] || id === 'pancreas');
  const shares = Boolean(solved.pancreas);
  const co2Path = 'M503 226C557 228 580 193 585 153Q589 125 607 116L607 78';
  return <>
    <path d="M64 136H470C512 136 530 164 530 216S508 298 470 298H64Z" fill="#f5d9d3" stroke="#ae716d" strokeWidth="2"/>
    <path d="M64 147H468M64 287H468" fill="none" stroke="#d6a19a"/>
    <ellipse cx="64" cy="217" rx="18" ry="81" fill="#f6e4dd" stroke="#ae716d" strokeWidth="2"/>
    <Label x={139} y={171}>Plasma</Label>
    <g transform="translate(155 65) scale(.63)">
      <Erythrocyte id="buffer-erythrocyte"/>
    </g>
    <Label x={313} y={277}>Hématie</Label>
    <path d="M165 335C209 313 390 317 438 346C473 368 470 431 423 452C379 472 213 474 171 449C127 423 127 353 165 335Z" fill="#e5e9db" stroke="#8b9983" strokeWidth="2"/>
    <ellipse cx="186" cy="406" rx="24" ry="34" fill="#c5cbb6" stroke="#8b9983"/>
    <Label x={308} y={359}>Cellule des tissus</Label>
    <path d="M596 72V113C572 118 559 135 560 155C561 178 580 193 607 192C634 193 653 178 654 155C655 135 642 118 618 113V72"
      fill="#f9e5d5" stroke="#a58070" strokeWidth="2"/>
    <ellipse cx="607" cy="72" rx="11" ry="4" fill="#fff5eb" stroke="#a58070" strokeWidth="1.5"/>
    <text x="607" y="211" textAnchor="middle" fontSize="13" fill="#654c47">Alvéole</text>
    {open && <g className={styles.reveal}>
      <path d={co2Path} fill="none" stroke="#536b68" strokeWidth="1.7" markerEnd="url(#acid-arrow)"/>
      <MovingParticle path={co2Path} color="#8e4b47"/>
      <text x="607" y="248" textAnchor="middle" fontSize="13" fill="#654c47">CO₂ vers l’alvéole</text>
      <text x="630" y="91" fontSize="13" fill="#654c47">Air expiré</text>
      <Label x={146} y={209}>CO₂ / HCO₃⁻</Label>
      <text x="146" y="231" textAnchor="middle" fontSize="13" fill="#654c47">Tampon ouvert</text>
    </g>}
    {locationsVisible && <g className={styles.reveal}>
      <text x="313" y="221" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff7f0" stroke="#773432" strokeWidth="2" paintOrder="stroke">Hb + H⁺ ⇌ HHb</text>
      <text x="382" y="277" fontSize="12" fill="#654c47">· fermé</text>
      <text x="327" y="396" textAnchor="middle" fontSize="14" fill="#304235">Protéines et phosphates · fermés</text>
      <text x="327" y="424" textAnchor="middle" fontSize="15" fill="#304235">HPO₄²⁻ + H⁺ ⇌ H₂PO₄⁻</text>
    </g>}
    {shares && <g className={styles.reveal}>
      <Label x={146} y={265}>55 %</Label>
      <Label x={476} y={277}>40 %</Label>
      <Label x={323} y={450}>5 %</Label>
      <text x="360" y="501" textAnchor="middle" fontSize="13" fill="#654c47">Répartition du pouvoir tampon selon le bilan du cours</text>
    </g>}
  </>;
}

function BufferScene({ id, solved }: { id: string; solved: Progress['solved'] }) {
  const timing = id === 'polarite';
  return <Frame label={timing ? 'Temporalité de la régulation du pH' : 'Systèmes tampons, compartiments et proportions'}>
    <Label x={360} y={timing ? 71 : 49}>{timing ? 'Après une perturbation du pH' : 'Les tampons dans l’organisme'}</Label>
    {timing ? <>
      <path d="M108 260H624" fill="none" stroke="#536b68" strokeWidth="2" markerEnd="url(#acid-arrow)"/>
      {[145, 360, 570].map((x, index) => <g key={x}>
        <circle cx={x} cy="260" r="22" fill={bufferColors[index]} stroke="#77978b"/>
        <Label x={x} y={266}>{index + 1}</Label>
      </g>)}
      <text x="642" y="265" fontSize="13" fill="#425b58">Temps</text>
      {solved.polarite && <g className={styles.reveal}>
        <g transform="translate(145 181)" strokeLinejoin="round">
          <path d="M0-40C-6-27-25-8-25 9a25 25 0 0 0 50 0C25-8 6-27 0-40Z" fill="#c77871" stroke="#8b4948" strokeWidth="2"/>
          <path d="M-14 4Q-18 11-13 18" fill="none" stroke="#f6d6cb" strokeWidth="2.5" strokeLinecap="round"/>
        </g>
        <g transform="translate(360 178)" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-10-16Q-17-26-26-15C-37-3-46 16-42 28C-39 37-22 31-12 26Q-7 23-7 13V-8ZM10-16Q17-26 26-15C37-3 46 16 42 28C39 37 22 31 12 26Q7 23 7 13V-8Z" fill="#e2a39b" stroke="#945754" strokeWidth="2"/>
          <path d="M0-36V-9M0-9-24 10M0-9 24 10M-17 4-30 2M17 4 30 2" fill="none" stroke="#6e504b" strokeWidth="2"/>
        </g>
        <g transform="translate(570 180)" strokeLinejoin="round">
          <path d="M-25-26C-43-28-49-9-46 7C-44 21-32 31-22 25C-15 21-15 14-20 8C-23 4-23 0-19-4C-10-13-15-24-25-26Z" fill="#c98680" stroke="#8b514e" strokeWidth="2"/>
          <path d="M-25-26C-43-28-49-9-46 7C-44 21-32 31-22 25C-15 21-15 14-20 8C-23 4-23 0-19-4C-10-13-15-24-25-26Z" transform="scale(-1 1)" fill="#c98680" stroke="#8b514e" strokeWidth="2"/>
          <path d="M-22 5Q-13 13-13 33M22 5Q13 13 13 33" fill="none" stroke="#a77d5e" strokeWidth="2.4" strokeLinecap="round"/>
        </g>
        <Label x={145} y={325}>Tampons</Label><Label x={360} y={325}>Ventilation</Label><Label x={570} y={325}>Reins</Label>
        <text x="145" y="350" textAnchor="middle" fontSize="14">Immédiate</text>
        <text x="360" y="350" textAnchor="middle" fontSize="14">Relais rapide</text>
        <text x="570" y="350" textAnchor="middle" fontSize="14">Adaptation plus lente</text>
        <MovingParticle path="M145 260H570" color="#4f8170"/>
      </g>}
    </> : <BufferCompartments key={id} id={id} solved={solved}/>}
  </Frame>;
}

function MovingParticle({ path, color }: { path: string; color: string }) {
  return <circle className={styles.movingParticle} r="4.8" fill={color} stroke="#fff9ee" strokeWidth="1.4" aria-hidden="true">
    <animateMotion path={path} dur="1.8s" repeatCount="2" fill="freeze"/>
  </circle>;
}

function OxygenCurve({ solved }: { solved: boolean }) {
  const x = (pressure: number) => 100 + pressure * 4.4;
  const y = (saturation: number) => 422 - saturation * 3;
  const saturation = (pressure: number, p50: number) => 100 / (1 + (p50 / pressure) ** 2.7);
  const curve = (p50: number) => Array.from({ length: 121 }, (_, pressure) =>
    `${x(pressure)},${y(saturation(pressure, p50))}`).join(' ');

  const release = (p50: number) => Array.from({ length: 51 }, (_, i) => {
    const pressure = 90 - i;
    return `${x(pressure)} ${y(saturation(pressure, p50))}`;
  }).join('L');

  return <Frame label="Courbe de dissociation de HbO₂. À pH plus bas, la saturation diminue pour une même PO₂.">
    <Label x={357} y={48}>De l’hématie à la courbe de HbO₂</Label>
    <text x="360" y="75" textAnchor="middle" fontSize="14" fill="#536b68">Comment l’hémoglobine libère-t-elle l’O₂ dans les tissus ?</text>
    <text x="100" y="99" fontSize="14" fill="#536b68">Saturation de l’Hb en O₂ (%)</text>
    {[0, 25, 50, 75, 100].map(value => <g key={value}>
      <path d={`M100 ${y(value)}H628`} stroke="#dedbd0"/>
      <text x="87" y={y(value) + 4} textAnchor="end" fontSize="13">{value}</text>
    </g>)}
    <path d="M100 119V422H628" fill="none" stroke="#536b68" strokeWidth="1.8"/>
    <polyline points={curve(26.6)} fill="none" stroke="#476785" strokeWidth="3"/>
    <polyline points={curve(32)} fill="none" stroke="#ac6b64" strokeWidth="2.8" strokeDasharray="7 4"/>
    {[40, 90].map(value => <g key={value}>
      <path d={`M${x(value)} 422V${y(saturation(value, 26.6))}`} stroke="#7790a5" strokeDasharray="4 4"/>
      <circle cx={x(value)} cy={y(saturation(value, 26.6))} r="5" fill="#476785"/>
      <text x={x(value)} y="445" textAnchor="middle" fontSize="14">{value}</text>
    </g>)}
    <text x="628" y="446" textAnchor="end" fontSize="14">PO₂ (mmHg)</text>
    <text x="117" y="479" fill="#476785" fontSize="14">Trait plein · pH de référence</text>
    <text x="393" y="479" fill="#965951" fontSize="14">Pointillé · affinité réduite</text>
    {solved && <g className={styles.reveal}>
      <MovingParticle path={`M${release(26.6)}`} color="#476785"/>
      <MovingParticle path={`M${release(32)}`} color="#ac6b64"/>
      <circle cx={x(40)} cy={y(saturation(40, 32))} r="5" fill="#ac6b64"/>
      <text x={x(40) + 13} y={y(saturation(40, 32)) + 17} fontSize="14" fill="#8c4742">≈ 65 % · pH plus bas</text>
      <text x={x(40) - 12} y={y(75) - 11} textAnchor="end" fontSize="14" fill="#476785">≈ 75 %</text>
      <text x="360" y="517" textAnchor="middle" fontSize="14" fill="#536b68">Déplacement à droite · pH ↓, PCO₂ ↑, température ↑ ou 2,3-DPG ↑</text>
    </g>}
  </Frame>;
}

function Blood({ lung, ventilation, solved }: { lung: boolean; ventilation: boolean; solved: Progress["solved"] }) {
  return <Frame label={lung ? 'Diffusion du CO₂ du capillaire vers l’alvéole' : 'Échanges de l’hématie dans un capillaire tissulaire'}>
    {lung ? <>
      <defs>
        <linearGradient id="capillary-oxygenation"><stop stopColor="#7092b4"/><stop offset="1" stopColor="#bc7478"/></linearGradient>
        <marker id="alveolar-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M1 1L9 5L1 9" fill="none" stroke="#534b4b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </marker>
      </defs>
      <path d="M333 80V146C287 158 256 193 256 237C256 293 302 335 360 335C418 335 464 293 464 237C464 193 433 158 387 146V80Z" fill="#f8e9dc" stroke="#bd9a88" strokeWidth="1.7"/>
      <ellipse cx="360" cy="80" rx="27" ry="9" fill="#fff4ea" stroke="#bd9a88" strokeWidth="1.7"/>
      <text x="309" y="134" textAnchor="end" fill="#74574d" fontSize="15">Alvéole</text>
      <Label x={360} y={195}>Air alvéolaire</Label>
      <Label x={360} y={222}>PO₂ = 105</Label>
      {!ventilation && <rect x="301" y="229" width="118" height="27" rx="8" fill="#efd5c0"/>}
      <Label x={360} y={247}>PCO₂ = 40</Label>
      {ventilation && <g className={styles.reveal}>
        <path d="M360 145V98" fill="none" stroke="#79544f" strokeWidth="2" markerEnd="url(#alveolar-arrow)"/>
        <text x="395" y="116" fill="#68483f" fontSize="14" fontWeight="600">Ventilation alvéolaire</text>
      </g>}

      <path d="M103 344H617V422H103Z" fill="url(#capillary-oxygenation)"/>
      <ellipse cx="617" cy="383" rx="13" ry="39" fill="#bc7478"/>
      <ellipse cx="103" cy="383" rx="13" ry="39" fill="#91adc8" stroke="#698ba9" strokeWidth="1.2"/>
      {!ventilation && <rect x="138" y="384" width="110" height="28" rx="8" fill="#4e6887"/>}
      <g fill="#fff" fontSize="15" textAnchor="middle" fontWeight="600">
        <text x="193" y="376">PO₂ = 40</text><text x="193" y="402">PCO₂ = 45</text>
        <text x="527" y="376">PO₂ = 105</text><text x="527" y="402">PCO₂ = 40</text>
      </g>
      <g fill="none" stroke="#534b4b" strokeWidth="2" markerEnd="url(#alveolar-arrow)">
        <path d="M39 383H94"/><path d="M634 383H681"/>
        <path d="M383 290V376"/>
      </g>
      <path d="M337 376V290" fill="none" stroke="#79544f" strokeWidth="2.2" markerEnd="url(#alveolar-arrow)"/>
      <rect x="274" y="306" width="49" height="28" rx="8" fill="#efd5c0"/>
      <Label x={298} y={325}>CO₂</Label>
      <Label x={408} y={325}>O₂</Label>
      <text x="193" y="452" textAnchor="middle" fill="#3e5c76" fontSize="15">Sang désoxygéné</text>
      <text x="527" y="452" textAnchor="middle" fill="#87474e" fontSize="15">Sang oxygéné</text>
      <Label x={360} y={487}>Capillaire pulmonaire</Label>
      <text x="360" y="513" textAnchor="middle" fill="#654c47" fontSize="12">Pressions partielles en mmHg</text>
      {ventilation && solved.ventilation && <g className={styles.reveal}>
        <MovingParticle path="M360 144V89" color="#9a5147"/>
        <text x="395" y="138" fill="#783e39" fontSize="14" fontWeight="700">Si la ventilation augmente : PaCO₂ ↓</text>
      </g>}
      {!ventilation && solved.alveole && <g className={styles.reveal}>
        <MovingParticle path="M337 376V290" color="#9a5147"/>
        <text x="266" y="289" textAnchor="middle" fill="#783e39" fontSize="14" fontWeight="700">45 → 40 mmHg</text>
        <text x="360" y="532" textAnchor="middle" fill="#68483f" fontSize="13">O₂ fixé → H⁺ libéré → HCO₃⁻ reconverti en CO₂ → expiration</text>
      </g>}
    </> : <>
      <defs>
        <marker id="blood-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M1 1L9 5L1 9" fill="none" stroke="#79544f" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </marker>
      </defs>
      <rect x="124" y="24" width="104" height="46" rx="14" fill="#efd5c0" stroke="#c69b81"/>
      <text x="176" y="55" textAnchor="middle" fill="#683c36" fontSize="27" fontWeight="700">CO₂</text>
      <text x="176" y="91" textAnchor="middle" fill="#654c47" fontSize="13">Produit par les tissus</text>
      <path d="M36 126H678V325H36Z" fill="#fae4e0"/>
      <path d="M36 126H678 M36 325H678" fill="none" stroke="#c38c87" strokeWidth="2.5"/>
      <path d="M36 132H678 M36 319H678" fill="none" stroke="#e0ada7" strokeWidth="1.1"/>
      <ellipse cx="678" cy="225.5" rx="13" ry="99.5" fill="#f7d8d4" stroke="#c38c87" strokeWidth="2.5"/>
      <ellipse cx="678" cy="225.5" rx="8" ry="93.5" fill="#fae4e0" stroke="#e0ada7" strokeWidth="1"/>
      <text x="688" y="331" textAnchor="end" dominantBaseline="hanging" fill="#654c47" fontSize="14">Capillaire tissulaire · plasma</text>

      <Erythrocyte id="tissue-erythrocyte"/>
      <text x="35" y="276" fill="#654c47" fontSize="14">Hématie</text>
      <path d="M176 101V197" fill="none" stroke="#79544f" strokeWidth="1.6" markerEnd="url(#blood-arrow)"/>
      <text x="188" y="117" fill="#654c47" fontSize="13">Diffusion vers l’hématie</text>

      <path d="M351 211Q360 204 370 210Q382 220 385 237Q388 253 380 266Q374 273 362 270Q356 268 361 256Q370 237 353 222Q347 216 351 211Z"
        fill="#e3d3e9" stroke="#8f7299" strokeWidth="1.6"/>
      <path d="M343 216H531" fill="none" stroke="#79544f" strokeWidth="1.6" markerEnd="url(#blood-arrow)"/>
      <text x="549" y="223" fill="#273b3c" fontSize="23" fontWeight="700">HCO₃⁻</text>
      <path d="M531 260H351" fill="none" stroke="#79544f" strokeWidth="1.6" markerEnd="url(#blood-arrow)"/>
      <text x="549" y="267" fill="#273b3c" fontSize="23" fontWeight="700">Cl⁻</text>
      <path d="M378 272L411 289" fill="none" stroke="#8f7299" strokeWidth="1.2"/>
      <text x="418" y="296" fill="#684f73" fontSize="13">AE1 · échangeur Cl⁻/HCO₃⁻</text>

      <text x="360" y="377" textAnchor="middle" fill="#654c47" fontWeight="600" fontSize="14">Réactions dans l’hématie</text>
      <rect x="30" y="393" width="378" height="100" rx="15" fill="#fff9ef" stroke="#d8b8a8"/>
      <rect x="425" y="393" width="265" height="100" rx="15" fill="#fff9ef" stroke="#d8b8a8"/>
      <text x="219" y="423" textAnchor="middle" fill="#654c47" fontSize="14">Formation de bicarbonate</text>
      {solved.hematie && <g className={styles.reveal}>
      <Label x={219} y={453}>CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</Label>
      <text x="219" y="476" textAnchor="middle" fill="#654c47" fontSize="12">Hydratation du CO₂ catalysée par l’anhydrase carbonique</text>
      </g>}
      <text x="557" y="423" textAnchor="middle" fill="#654c47" fontSize="14">Tampon hémoglobine</text>
      {solved.hamburger && <g className={styles.reveal}>
      <Label x={557} y={453}>Hb + H⁺ ⇌ HHb</Label>
      <text x="557" y="476" textAnchor="middle" fill="#654c47" fontSize="12">Fixation réversible des H⁺</text>
      </g>}
      <text x="360" y="519" textAnchor="middle" fill="#654c47" fontSize="13">Le plasma transporte le bicarbonate vers les poumons.</text>
    </>}
  </Frame>;
}

function RenalCapillary() {
  return <g>
    <defs>
      <linearGradient id="renal-blood">
        <stop stopColor="#edb7af"/><stop offset=".52" stopColor="#f8d6cf"/><stop offset="1" stopColor="#dda09a"/>
      </linearGradient>
    </defs>
    <path d="M50 113V436C50 451 121 451 121 436V113Z" fill="url(#renal-blood)" stroke="#b87a76" strokeWidth="1.8"/>
    <ellipse cx="85.5" cy="113" rx="35.5" ry="10" fill="#c98a85" stroke="#b87a76" strokeWidth="1.8"/>
    <ellipse cx="85.5" cy="113" rx="28" ry="6" fill="#f4c5bc"/>
    {[162, 216, 300, 371, 422].map((y, index) =>
      <g key={y} transform={`translate(${index % 2 ? 77 : 94} ${y}) rotate(${index % 2 ? -19 : 20})`}>
        <ellipse rx="16" ry="8" fill="#c87b76" stroke="#ab625e"/>
        <ellipse rx="6" ry="2.5" fill="#e9a49b"/>
      </g>)}
  </g>;
}

function Kidney({ mode, id, solved }: { mode: 'nephron' | 'proximal' | 'urine'; id: string; solved: Progress['solved'] }) {
  return <Frame label={mode === 'nephron' ? 'Corpuscule rénal et trajet du filtrat' : 'Échanges entre sang, cellule tubulaire et lumière'}>
    {mode === 'nephron' ? <>
      <path d="M25 75H695V288H25Z" fill="#f6ece7"/>
      <path d="M25 288H695V494H25Z" fill="#edf0eb"/>
      <path d="M25 288H695" stroke="#bcc4b8" strokeDasharray="5 6"/>
      <Label x={76} y={100}>Cortex</Label>
      <Label x={90} y={321}>Médullaire</Label>

      <path d="M126 165C139 132 176 117 208 134C226 143 239 159 243 176H255V192H244C242 220 224 244 197 250C167 257 139 241 127 216"
        fill="#fbf4eb" stroke="#ab9385" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M249 184H270C296 184 294 150 316 148C341 146 344 176 325 193C308 208 339 220 339 241V305" fill="none" stroke="#ab9385" strokeWidth="17" strokeLinecap="round"/>
      <path d="M249 184H270C296 184 294 150 316 148C341 146 344 176 325 193C308 208 339 220 339 241V305" fill="none" stroke="#eadbd1" strokeWidth="14" strokeLinecap="round"/>
      <path d="M339 296V426C339 475 410 475 410 427V272" fill="none" stroke="#ab9385" strokeWidth="11" strokeLinecap="round"/>
      <path d="M339 296V426C339 475 410 475 410 427V272" fill="none" stroke="#eadbd1" strokeWidth="8" strokeLinecap="round"/>
      <path d="M410 275V199C410 164 435 145 459 152C482 159 481 187 501 188C520 189 541 170 578 184" fill="none" stroke="#ab9385" strokeWidth="17" strokeLinecap="round"/>
      <path d="M410 275V199C410 164 435 145 459 152C482 159 481 187 501 188C520 189 541 170 578 184" fill="none" stroke="#eadbd1" strokeWidth="14" strokeLinecap="round"/>
      <path d="M616 131C591 144 578 160 578 184V467" fill="none" stroke="#ab9385" strokeWidth="20" strokeLinecap="round"/>
      <path d="M616 131C591 144 578 160 578 184V467" fill="none" stroke="#e4d1c5" strokeWidth="17" strokeLinecap="round"/>

      <g fill="none" stroke="#c97470" strokeLinecap="round" strokeLinejoin="round">
        <path d="M65 222C93 242 111 230 125 205C132 193 140 188 150 187" strokeWidth="10"/>
        <path d="M150 179C131 166 121 148 132 129" strokeWidth="7"/>
        <path d="M150 187C154 168 169 153 184 152C203 150 217 163 218 180C220 197 208 216 192 221C177 225 161 216 155 205C151 199 149 193 150 187Z" strokeWidth="7"/>
        <path d="M151 187C175 175 201 183 215 199M162 163C177 169 188 183 191 197C194 206 191 216 186 222M213 164C207 174 198 182 192 185M155 203C173 205 190 204 208 212M150 179L151 187" strokeWidth="4.5"/>
      </g>
      <path d="M214 202L230 197" fill="none" stroke="#617970" strokeWidth="1.8" markerEnd="url(#acid-arrow)"/>
      <path d="M241 184H263" fill="none" stroke="#617970" strokeWidth="1.8" markerEnd="url(#acid-arrow)"/>
      <text x="275" y="226" textAnchor="middle" fill="#385d52" fontSize="14" fontWeight="700">HCO₃⁻ filtré</text>
      <MovingParticle path="M212 201L230 197L245 184H270C296 184 294 150 316 148C341 146 344 176 325 193" color="#4f8170"/>
      <Label x={183} y={115}>Glomérule</Label>
      <Label x={183} y={273}>Corpuscule rénal</Label>
      <Label x={314} y={121}>Tubule proximal</Label>
      <Label x={473} y={121}>Tubule distal</Label>
      <Label x={376} y={517}>Anse de Henlé</Label>
      <text x="599" y="376" fill="#273b3c" fontSize="14">Tube collecteur</text>
    </> : mode === 'urine' ? <>
      <defs>
        <linearGradient id="renal-cell" x2="0" y2="1"><stop stopColor="#f9e7e2"/><stop offset="1" stopColor="#eacac8"/></linearGradient>
        <marker id="renal-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M1 1L9 5L1 9" fill="none" stroke="#536b68" strokeWidth="1.5" strokeLinecap="round"/>
        </marker>
      </defs>
      <Label x={94} y={74}>Vers le sang</Label>
      <Label x={332} y={47}>Cellule intercalaire α</Label>
      <Label x={332} y={74}>Tube collecteur</Label>
      <Label x={598} y={74}>Lumière du tube</Label>
      <RenalCapillary/>
      <path d="M463 106Q476 97 501 99H698V461H494Q471 461 463 451Z" fill="#faf0d7"/>
      <path d="M205 109Q323 96 445 108Q465 111 465 134V425Q465 448 445 452Q324 466 205 452Q181 449 181 425V134Q181 112 205 109Z"
        fill="url(#renal-cell)" stroke="#ad7777" strokeWidth="2.3"/>
      <path d="M207 116Q324 103 442 115Q458 117 458 136V424Q458 441 442 445Q325 458 207 445Q188 442 188 424V136Q188 118 207 116Z" fill="none" stroke="#d9a4a2" strokeWidth="1.1"/>
      <ellipse cx="320" cy="407" rx="27" ry="18" fill="#c7a0b7" stroke="#a07798"/>
      <text x="323" y="151" textAnchor="middle" fill="#71524e" fontSize="13">Anhydrase carbonique</text>
      <rect x="212" y="163" width="222" height="42" rx="12" fill="#fff6ed" stroke="#dfbdb1"/>
      <Label x={323} y={190}>CO₂ + H₂O ⇌ H⁺ + HCO₃⁻</Label>

      <rect x="168" y="230" width="33" height="52" rx="10" fill="#ddd0e9" stroke="#967aa3" strokeWidth="1.5"/>
      <rect x="447" y="229" width="34" height="34" rx="10" fill="#eac0b7" stroke="#b07971" strokeWidth="1.5"/>
      <g fill="none" stroke="#536b68" strokeWidth="1.65" markerEnd="url(#renal-arrow)">
        <path d="M264 242H91"/><path d="M143 269H241"/><path d="M391 246H566"/>
        <path d="M431 352H544"/>
      </g>
      <Label x={111} y={230}>HCO₃⁻</Label>
      <Label x={222} y={292}>Cl⁻</Label>
      <text x="169" y="302" fill="#684f73" fontSize="13">AE1</text>
      <path className={styles.renalFlow} d="M395 246H557" fill="none" stroke="#a65550" strokeWidth="3.2"/>
      <Label x={554} y={233}>H⁺</Label>
      <text x="463" y="286" textAnchor="middle" fill="#79544f" fontSize="13">H⁺-ATPase</text>
      <Label x={491} y={341}>NH₃</Label>

      <rect x="527" y="294" width="166" height="42" rx="10" fill={id === 'phosphate' ? '#f1dda5' : '#fff8e8'} stroke="#d5bb81"/>
      <Label x={610} y={320}>HPO₄²⁻ + H⁺</Label>
      <rect x="505" y="363" width="188" height="45" rx="10" fill={id === 'ammonium' ? '#f1dda5' : '#fff8e8'} stroke="#d5bb81"/>
      <Label x={599} y={390}>NH₃ + H⁺ ⇌ NH₄⁺</Label>
      {solved.phosphate && <g className={styles.reveal}>
        {id === 'phosphate' && <MovingParticle path="M395 246H554Q610 247 610 291" color="#a65550"/>}
        <Label x={609} y={437}>H₂PO₄⁻ excrété</Label>
      </g>}
      {solved.ammonium && <g className={styles.reveal}>
        <MovingParticle path="M431 352H544Q574 352 591 367" color="#785d91"/>
        <Label x={605} y={470}>NH₄⁺ piégé et excrété</Label>
      </g>}
      <text x="360" y="503" textAnchor="middle" fill="#654c47" fontSize="13">L’excrétion nette d’acide s’accompagne d’un apport de HCO₃⁻ au sang.</text>
    </> : <>
      <defs><linearGradient id="proximal-cell" x2="0" y2="1">
        <stop stopColor="#f9e9e0"/><stop offset="1" stopColor="#e9c7c4"/>
      </linearGradient></defs>
      <RenalCapillary/>
      <path d="M493 104H686Q699 104 699 121V442Q699 457 686 457H493Z" fill="#faf0d8"/>
      <path d="M212 112Q352 92 472 110Q490 113 490 134V424Q490 448 468 452Q350 466 214 451Q190 448 190 426V137Q190 115 212 112Z" fill="url(#proximal-cell)" stroke="#ad7777" strokeWidth="2.3"/>
      <path d="M198 137V422Q198 440 216 443Q349 457 468 444" fill="none" stroke="#d9a4a2" strokeWidth="1.2"/>
      <g stroke="#ba8682" strokeWidth="1.4" strokeLinecap="round">
        {Array.from({ length: 29 }, (_, i) => <path key={i} d={`M490 ${133 + i * 10}H500`}/>)}
      </g>
      <ellipse cx="334" cy="410" rx="27" ry="16" fill="#c9a7bc" stroke="#a07798"/>
      <Label x={86} y={78}>Vers le sang</Label>
      <Label x={340} y={78}>Cellule du tubule proximal</Label>
      <Label x={590} y={78}>Lumière du tubule</Label>

      <rect x="176" y="305" width="29" height="37" rx="9" fill="#ddd0e9" stroke="#967aa3"/>
      <rect x="477" y="181" width="28" height="37" rx="9" fill="#eac0b7" stroke="#b07971"/>
      <Arrow path="M267 324H112"/><Arrow path="M432 200H611"/>
      <path className={styles.renalFlow} d="M260 324H118 M435 200H603" fill="none" stroke="#a65550" strokeWidth="3.2"/>
      <Label x={144} y={306}>HCO₃⁻</Label>
      <Label x={595} y={180}>H⁺ sécrété</Label>
      <text x="189" y="361" textAnchor="middle" fill="#684f73" fontSize="13">NBCe1</text>
      <text x="461" y="226" textAnchor="end" fill="#79544f" fontSize="13">NHE3</text>
      <rect x="532" y="234" width="150" height="109" rx="14" fill="#fff9ec" stroke="#d5bb81"/>
      <Label x={607} y={262}>H⁺ + HCO₃⁻ filtré</Label>
      <Arrow path="M607 273V302"/>
      <Label x={607} y={327}>CO₂ + H₂O</Label>
      <Arrow path="M559 360H427"/>
      <path className={styles.renalFlow} d="M553 360H435" fill="none" stroke="#a65550" strokeWidth="3.2"/>
      <text x="507" y="384" textAnchor="middle" fill="#536b68" fontSize="13">Le CO₂ diffuse dans la cellule</text>
      {solved.proximal && <g className={styles.reveal}>
        <MovingParticle path="M607 275V317Q607 360 559 360H427" color="#a65550"/>
        <MovingParticle path="M265 324H112" color="#4f8170"/>
        <rect x="219" y="255" width="238" height="41" rx="11" fill="#fff4e8" stroke="#dfbdb1"/>
        <Label x={338} y={281}>CO₂ + H₂O ⇌ H⁺ + HCO₃⁻</Label>
        <text x="360" y="508" textAnchor="middle" fill="#654c47" fontSize="14">Le bicarbonate filtré est récupéré. Le H⁺ sécrété est recyclé.</text>
      </g>}
    </>}
  </Frame>;
}

const balanceCases = {
  trouble: [{ label: 'Acidose métabolique', ph: '7,32', carbon: '32', bicarbonate: '16', acid: true,
    primary: 'HCO₃⁻ ↓ en premier', compensation: 'Poumons · PaCO₂ ↓' }],
  compensation: [{ label: 'Acidose respiratoire', ph: '7,26', carbon: '60', bicarbonate: '26', acid: true,
    primary: 'PaCO₂ ↑ en premier', compensation: 'Reins · HCO₃⁻ ↑' }],
  isobares: [
    { label: 'Alcalose respiratoire', ph: '7,47', carbon: '32', bicarbonate: '22,5', acid: false,
      primary: 'PaCO₂ ↓ en premier', compensation: 'Reins · HCO₃⁻ ↓' },
    { label: 'Alcalose métabolique', ph: '7,48', carbon: '48', bicarbonate: '34,5', acid: false,
      primary: 'HCO₃⁻ ↑ en premier', compensation: 'Poumons · PaCO₂ ↑' },
  ],
};

export function AcidBalances({ id, solved }: { id: keyof typeof balanceCases; solved: boolean }) {
  const cases = balanceCases[id];
  return <Frame height={cases.length === 1 ? 540 : 592} label="Balances du système bicarbonate : PaCO₂ à gauche et bicarbonate à droite">
    {cases.map((item, index) => {
      const offset = cases.length === 1 ? 0 : index * 284 - 100;
      const angle = item.acid ? -12 : 12;
      return <g key={item.label} transform={`translate(0 ${offset})`}>
        <Label x={360} y={120}>{cases.length === 1 ? item.label : `Bilan ${index === 0 ? 'A' : 'B'}${solved ? ` · ${item.label}` : ''}`}</Label>
        <text x="360" y="148" textAnchor="middle" fill="#654c47" fontSize="14">pH mesuré · {item.ph}</text>
        <path d="M360 264L329 321H391Z" fill="#d7e2dd" stroke="#5f7771" strokeWidth="2"/>
        <g key={String(solved)} className={solved ? styles.balanceSettle : undefined}
          style={{ '--balance-start': `${angle}deg`, '--balance-end': `${angle / 3}deg` } as CSSProperties}
          transform={`rotate(${solved ? angle / 3 : angle} 360 264)`}>
          <path d="M126 264H594" stroke="#506d68" strokeWidth="4" strokeLinecap="round"/>
          <path d="M145 192H295L280 263H160Z" fill="#fff5ef" stroke="#a86960" strokeWidth="2"/>
          <path d="M151 219H289L280 263H160Z" fill="#eec9bc" stroke="#a86960" strokeWidth="1.4"/>
          <path d="M425 192H575L560 263H440Z" fill="#f3faf6" stroke="#618c81" strokeWidth="2"/>
          <path d="M431 219H569L560 263H440Z" fill="#c6ded8" stroke="#618c81" strokeWidth="1.4"/>
          <Label x={220} y={235}>PaCO₂</Label>
          <Label x={500} y={235}>HCO₃⁻</Label>
          <text x="220" y="254" textAnchor="middle" fontSize="13">{item.carbon} mmHg</text>
          <text x="500" y="254" textAnchor="middle" fontSize="13">{item.bicarbonate} mmol/L</text>
        </g>
        {solved && <g className={styles.reveal}>
          <text x="188" y="352" textAnchor="middle" fill="#854d44" fontSize="14" fontWeight="600">{item.primary}</text>
          <text x="520" y="352" textAnchor="middle" fill="#365f54" fontSize="14" fontWeight="600">{item.compensation}</text>
        </g>}
      </g>;
    })}
    <text x="360" y={cases.length === 1 ? 393 : 575} textAnchor="middle" fill="#536b68" fontSize="13">
      {solved ? 'Le pH se rapproche de la normale. La balance illustre le sens de la compensation.' : 'À gauche : composante respiratoire · À droite : composante métabolique'}
    </text>
  </Frame>;
}

const px = (ph: number) => 110 + (ph - 7.1) * 1000;
const py = (bicarbonate: number) => 455 - (bicarbonate - 8) * 10;
const choices = [
  { ph: 7.32, bicarbonate: 16 },
  { ph: 7.32, bicarbonate: 24 },
  { ph: 7.48, bicarbonate: 16 },
];

export function Davenport({ selected, onSelect, respiratory, isobar, revealIsobar }: { selected: number | null; onSelect: (index: number) => void; respiratory: boolean; isobar?: boolean; revealIsobar?: boolean }) {
  const points = respiratory ? [
    { ph: 7.29, bicarbonate: 18.6 },
    { ph: 7.35, bicarbonate: 32 },
    { ph: 7.20, bicarbonate: 22.7 },
  ] : isobar ? [] : choices;
  const targetBicarbonate = .03 * 40 * 10 ** (7.3 - 6.1);
  const isobarPath = Array.from({ length: 11 }, (_, index) => {
    const ph = 7.4 - index / 100;
    return `${index === 0 ? 'M' : 'L'}${px(ph)} ${py(.03 * 40 * 10 ** (ph - 6.1))}`;
  }).join(' ');
  return <div className={styles.graph}>
    <svg viewBox="0 0 710 530" role="img" aria-label="Diagramme de Davenport, pH en abscisse et bicarbonate en ordonnée">
      <defs><clipPath id="acid-plot"><rect x="110" y="95" width="500" height="360"/></clipPath></defs>
      <rect x="110" y="95" width="500" height="360" fill="#fffaf0"/>
      {[8, 16, 24, 32, 40].map(value => <g key={value}><path d={`M110 ${py(value)}H610`} stroke="#dbddd1"/><Label x={86} y={py(value) + 6}>{value}</Label></g>)}
      {[7.1, 7.2, 7.3, 7.4, 7.5, 7.6].map(value => <g key={value}><path d={`M${px(value)} 95V455`} stroke="#dbddd1"/><Label x={px(value)} y={485}>{value.toFixed(1).replace('.', ',')}</Label></g>)}
      <g clipPath="url(#acid-plot)">
        {[20, 32, 40, 60].map((pressure, index) => {
          const y = (ph: number) => py(.03 * pressure * 10 ** (ph - 6.1));
          const points = Array.from({ length: 51 }, (_, i) => `${px(7.1 + i / 100)},${y(7.1 + i / 100)}`).join(' ');
          const labelPh = [7.58, 7.54, 7.51, 7.36][index];
          return <g key={pressure}><polyline points={points} fill="none" stroke={pressure === 40 ? '#775585' : '#72978c'} strokeWidth="3"/><Label x={px(labelPh)} y={y(labelPh) - 8}>{pressure}</Label></g>;
        })}
      </g>
      <path d="M110 95V455H610" stroke="#415755" strokeWidth="2" fill="none"/>
      <Label x={185} y={70}>[HCO₃⁻] (mmol/L)</Label><Label x={520} y={70}>PaCO₂ (mmHg)</Label><Label x={365} y={516}>pH</Label>
      <circle cx={px(7.4)} cy={py(24)} r="6" fill="#3d2248"/><Label x={px(7.4) + 32} y={py(24) - 11}>Réf.</Label>
      {isobar && revealIsobar && <g className={styles.reveal}>
        <path d={`M110 ${py(targetBicarbonate)}H${px(7.3)}V455`} fill="none" stroke="#775585" strokeDasharray="5 4"/>
        <path d={isobarPath} fill="none" stroke="#4e3260" strokeWidth="5" strokeLinecap="round"/>
        <MovingParticle path={isobarPath} color="#4e3260"/>
        <circle cx={px(7.3)} cy={py(targetBicarbonate)} r="5" fill="#4e3260"/>
        <Label x={px(7.3) + 43} y={py(targetBicarbonate) + 24}>≈ 19</Label>
      </g>}
      {respiratory && <g>
        <circle cx={px(7.26)} cy={py(26)} r="13" fill="#eaddee" stroke="#775585" strokeWidth="2"/>
        <Label x={px(7.26)} y={py(26) + 6}>T</Label>
      </g>}
      {points.map(({ ph, bicarbonate }, index) => <g key={index} className={respiratory ? undefined : styles.hotspot} onClick={respiratory ? undefined : () => onSelect(index)}>
        <circle cx={px(ph)} cy={py(bicarbonate)} r="13" fill={!respiratory && selected === index ? index === 0 ? '#c8ddc2' : '#ecd0c9' : '#fff0d2'} stroke="#906b48" strokeWidth="2"/>
        <Label x={px(ph)} y={py(bicarbonate) + 6}>{'ABC'[index]}</Label>
      </g>)}
    </svg>
    {isobar ? null : respiratory ? <div className={styles.graphActions}><strong>T · pH 7,26 · HCO₃⁻ 26 mmol/L · PaCO₂ 60 mmHg</strong></div> : <div className={styles.graphActions} aria-label="Placer le point">
      <strong>Bilan · pH 7,32 · HCO₃⁻ 16 mmol/L · PaCO₂ 32 mmHg</strong>
      {choices.map(({ ph, bicarbonate }, index) => <button key={index} type="button" className="control"
        aria-pressed={selected === index} aria-label={`Point ${'ABC'[index]} : pH ${ph.toFixed(2).replace('.', ',')}, ${bicarbonate} millimoles par litre`}
        onClick={() => onSelect(index)}>{'ABC'[index]}</button>)}
      <span role="status">{selected === null ? 'Repère le point correspondant au bilan.' : selected === 0 ? 'Point placé.' : 'Relis les deux axes.'}</span>
    </div>}
  </div>;
}

const cellTransporters = [
  { name: 'NHE', cargo: 'H⁺', description: 'Échangeur Na⁺/H⁺', fill: '#e9def0', border: '#aa8eb7' },
  { name: 'AE', cargo: 'HCO₃⁻', description: 'Échangeur Cl⁻/HCO₃⁻', fill: '#e0edf4', border: '#8caabe' },
  { name: 'MCT', cargo: 'Lactate⁻ + H⁺', description: 'Cotransporteur lactate/H⁺', fill: '#d9e5d3', border: '#90a08a' },
];

function Transporter({ fill, border }: { fill: string; border: string }) {
  return <g fill={fill} stroke={border} strokeWidth="1.6" strokeLinejoin="round">
    <path d="M-9 -18C-21 -28 -36 -19 -34 -8C-31 0 -32 8 -35 13C-37 23 -20 28 -10 19C-3 12 -11 6 -9 0C-7 -6 -3 -12 -9 -18Z"/>
    <path d="M10 -20C22 -26 35 -19 33 -8C30 1 31 8 35 15C38 24 20 28 11 19C4 12 10 7 9 1C7 -6 4 -14 10 -20Z"/>
  </g>;
}

function MuscleCell({ membrane, solved }: { membrane: boolean; solved: Progress['solved'] }) {
  return <Frame height={membrane ? 540 : 563} label={membrane ? 'Sorties membranaires de H⁺ par NHE, de HCO₃⁻ par AE et de lactate avec H⁺ par MCT' : 'Cellule : glycolyse, respiration et formation de lactate'}>
    <defs>
      <marker id="cell-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto">
        <path d="M0 0L10 5L0 10Z" fill="#59736c"/>
      </marker>
    </defs>
    {membrane ? <>
      <path d="M0 0H720V294H0Z" fill="#eef1e9"/>
      <path d="M0 294H101 M169 294H326 M394 294H551 M619 294H720 M0 308H101 M169 308H326 M394 308H551 M619 308H720" fill="none" stroke="#90a08a" strokeWidth="2"/>
      <Label x={360} y={84}>Cytosol</Label>
      {cellTransporters.map(({ name, cargo, description, fill, border }, index) => {
        const x = 135 + index * 225;
        return <g key={name}>
          <Label x={x} y={171}>{cargo}</Label>
          <g transform={`translate(${x} 301)`}><Transporter fill={fill} border={border}/></g>
          <path d={`M${x} 186V382`} fill="none" stroke="#59736c" strokeWidth="2" markerEnd="url(#cell-arrow)"/>
          <text x={x + 43} y="306" fill="#273b3c" fontSize="14" fontWeight="600">{name}</text>
          <Label x={x} y={410}>{cargo}</Label>
          <text x={x} y="442" textAnchor="middle" fill="#536b68" fontSize="13">{description}</text>
        </g>;
      })}
      <Label x={360} y={497}>Milieu extracellulaire</Label>
    </> : <>
      <path d="M99 37C175 16 531 16 612 38C679 56 700 113 699 223L697 382C696 455 653 494 575 495H144C62 493 22 456 21 382L20 206C20 114 37 54 99 37Z" fill="#f6f8f1" stroke="#94a28c" strokeWidth="2.3"/>
      <g transform="translate(0 -22)">
      <Label x={360} y={76}>Glucose</Label>
      {solved.glycolyse && <g className={styles.reveal}><Label x={421} y={104}>Glycolyse</Label></g>}
      <Label x={360} y={137}>Pyruvate</Label>
      <g fill="none" stroke="#59736c" strokeWidth="2" markerEnd="url(#cell-arrow)">
        <path d="M360 83V116"/>
      </g>
      <path d="M324 149L199 180" fill="none" stroke="#59736c" strokeWidth="2" markerEnd="url(#cell-arrow)"/>
      <text x="242" y="156" textAnchor="middle" fill="#536b68" fontSize="13">En aérobie</text>
      <rect x="45" y="193" width="298" height="196" rx="18" fill="#fcf6eb" stroke="#dbc3a5"/>
      <Label x={194} y={222}>Respiration cellulaire</Label>
      <g transform="translate(22 22) scale(.89)">
        <Mitochondrion/>
      </g>
      <path d="M194 328V348" stroke="#59736c" strokeWidth="1.7" markerEnd="url(#cell-arrow)"/>
      {solved.co2 && <g className={styles.reveal}><Label x={194} y={365}>CO₂ + H₂O ⇌ H⁺ + HCO₃⁻</Label></g>}
      <path d="M396 149L521 180" fill="none" stroke="#59736c" strokeWidth="2" markerEnd="url(#cell-arrow)"/>
      <text x="481" y="156" textAnchor="middle" fill="#536b68" fontSize="13">En anaérobie</text>
      <rect x="377" y="193" width="298" height="180" rx="18" fill="#fbefed" stroke="#dbb8b1"/>
      <Label x={526} y={222}>Fermentation lactique</Label>
      {solved.lactate && <g className={styles.reveal}>
      <Label x={526} y={261}>Pyruvate + NADH + H⁺</Label>
      <path d="M526 270V307" stroke="#59736c" strokeWidth="2" markerEnd="url(#cell-arrow)"/>
      <text x="541" y="291" fill="#536b68" fontSize="12">LDH</text>
      <Label x={526} y={332}>Lactate⁻ + NAD⁺</Label>
      <rect x="409" y="407" width="234" height="34" rx="10" fill="#fbefed" stroke="#dbb8b1"/>
      <Label x={526} y={429}>Hydrolyse de l’ATP → H⁺</Label>
      </g>}
      <Label x={526} y={460}>Lactate⁻ + H⁺</Label>
      </g>
      {cellTransporters.map(({ name, cargo, fill, border }, index) => {
        const x = [143, 246, 526][index];
        return <g key={name}>
          <g transform={`translate(${x} 495) scale(.69)`}><Transporter fill={fill} border={border}/></g>
          <path d={`M${x} ${name === 'MCT' ? 447 : 373}V530`} fill="none" stroke="#59736c" strokeWidth="1.8" markerEnd="url(#cell-arrow)"/>
          <text x={x + 28} y="493" fill="#273b3c" fontSize="13" fontWeight="600">{name}</text>
          <Label x={x} y={548}>{cargo}</Label>
        </g>;
      })}
    </>}
  </Frame>;
}

export function Detail({ mission, id, solved }: { mission: number; id: string; solved: Progress['solved'] }) {
  switch (mission) {
    case 1: return id === 'glycolyse' ? <AcidOrigins solved={Boolean(solved.glycolyse)}/>
      : id === 'mct' ? <RenalAcidExcretion solved={Boolean(solved.mct)}/>
      : <MuscleCell membrane={false} solved={solved}/>;
    case 2: return <BufferScene id={id} solved={solved}/>;
    case 3: return id === 'hamburger' ? <div className={styles.oxygenTransition}>
      <div className={styles.oxygenFrom} aria-hidden="true"><Blood lung={false} ventilation={false} solved={solved}/></div>
      <div className={styles.oxygenTo}><OxygenCurve solved={Boolean(solved.hamburger)}/></div>
    </div> : <Blood lung={id === 'alveole' || id === 'ventilation'} ventilation={id === 'ventilation'} solved={solved}/>;
    case 4: return <Kidney mode={id === 'filtration' ? 'nephron' : id === 'proximal' ? 'proximal' : 'urine'} id={id} solved={solved}/>;
    default: return null;
  }
}
