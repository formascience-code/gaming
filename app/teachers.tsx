import { useId, type ReactNode } from 'react';

/*
 * Les profs de formaScience, dessinés en aplat dans le style des jeux.
 * Portraits vectoriels inspirés des photos (coiffure, lunettes, carrure) :
 * aucune photo n’est intégrée au site.
 */

export type TeacherId = 'caroline' | 'cecile' | 'guillaume' | 'isabelle' | 'mazen';
export type TeacherMood = 'neutral' | 'puzzled' | 'relieved';
export type TeacherOutfit = 'hospital' | 'lab';

export const teachers: Record<TeacherId, { name: string; subjects: string }> = {
  caroline: { name: 'Caroline Fabien', subjects: 'Biochimie, biologie, anatomie' },
  cecile: { name: 'Cécile Tritschler', subjects: 'Chimie générale, physique' },
  guillaume: { name: 'Guillaume Woessner', subjects: 'Mathématiques, biostatistiques' },
  isabelle: { name: 'Isabelle Eyer', subjects: 'Biochimie, chimie organique' },
  mazen: { name: 'Mazen Hanbali', subjects: 'Biologie, histologie, embryologie, anatomie' },
};

type Look = {
  skin: string; hair: string; light: string; eyes: string;
  top: string; collar?: string; badge: string;
  wide?: boolean; smile?: boolean;
};

const looks: Record<TeacherId, Look> = {
  // longs cheveux blond foncé à raie sur le côté, grand sourire, chemise framboise à col
  caroline: { skin: '#f2c8aa', hair: '#a9834f', light: '#d2ae74', eyes: '#3f5562', top: '#c8234f', collar: '#a91a40', badge: '#c8234f', smile: true },
  // boucles brun cuivré, lunettes rectangulaires écaille, pull vert et col crème
  cecile: { skin: '#f0c5a6', hair: '#6a3a22', light: '#a2582f', eyes: '#3b2a22', top: '#5f6b4a', collar: '#f3ead8', badge: '#3f8f8a' },
  // cheveux bruns courts relevés, moustache et barbe légère, veste grise et chemise blanche
  guillaume: { skin: '#f1c4a0', hair: '#3a2a20', light: '#5a4232', eyes: '#5a3a1e', top: '#9b9b97', collar: '#ffffff', badge: '#2f6fa3' },
  // carré gris blond à raie au milieu, lunettes rondes fines, taches de rousseur, t-shirt blanc
  isabelle: { skin: '#f3cbad', hair: '#b4a48b', light: '#d4c6ad', eyes: '#4a3022', top: '#f4f2ec', badge: '#563562', smile: true },
  // cheveux courts bruns grisonnants, lunettes rectangulaires foncées, pull noir col rond
  mazen: { skin: '#d8a27a', hair: '#2f2a27', light: '#8a8580', eyes: '#2b1d16', top: '#1f1f22', badge: '#a3372a', wide: true },
};

function BackHair({ id, look }: { id: TeacherId; look: Look }) {
  const { hair, light } = look;
  if (id === 'caroline') return <g>
    <path d="M49 80C43 44 65 33 82 34C104 35 121 50 114 84L121 142C107 148 97 134 99 118H61C63 134 53 148 39 142Z" fill={hair}/>
    <path d="M44 112C46 126 48 136 42 142M116 112C114 126 114 136 120 142" fill="none" stroke={light} strokeWidth="5" strokeLinecap="round"/>
  </g>;
  if (id === 'cecile') return <g>
    {/* volume ondulé aux épaules, quelques boucles seulement */}
    <path d="M46 100C36 92 38 76 44 68C40 54 50 40 62 38C68 28 92 28 98 38C112 40 120 54 116 68C122 78 122 94 114 102C118 112 110 122 100 118L60 118C50 122 42 112 46 100Z" fill={hair}/>
    <g fill={hair}>{[[44, 66, 9], [116, 66, 9], [41, 88, 9], [119, 88, 9], [48, 110, 8], [112, 110, 8]].map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r}/>)}</g>
    {[[42, 70], [114, 70], [40, 92], [116, 92], [46, 112], [110, 112]].map(([cx, cy]) => <path key={`h${cx}-${cy}`} d={`M${cx - 4} ${cy}q4 -5 8 0`} fill="none" stroke={light} strokeWidth="2" strokeLinecap="round"/>)}
  </g>;
  if (id === 'isabelle') return <path d="M48 80C44 46 64 36 80 37C97 36 117 48 113 82L117 118C107 123 99 112 101 102H59C61 112 53 123 43 118Z" fill={hair}/>;
  return null;
}

function FrontHair({ id, look }: { id: TeacherId; look: Look }) {
  const { hair, light } = look;
  if (id === 'caroline') return <g>
    {/* raie sur le côté gauche, mèche balayée vers la droite */}
    <path d="M53 86C49 56 62 41 78 40C97 39 111 51 109 82C106 70 101 61 94 56C86 51 75 52 68 57C60 63 56 73 53 86Z" fill={hair}/>
    <path d="M68 46C80 44 94 48 102 58" fill="none" stroke={light} strokeWidth="3" strokeLinecap="round"/>
    <path d="M53 76C50 92 51 106 57 120L61 117C57 104 56 91 58 80ZM107 74C110 90 109 106 103 120L99 117C103 104 104 91 102 80Z" fill={hair}/>
  </g>;
  if (id === 'cecile') return <g>
    <path d="M53 82C50 60 62 45 80 44C98 45 110 60 107 82C103 70 97 61 89 58C85 63 76 63 72 58C63 60 57 70 53 82Z" fill={hair}/>
    <path d="M64 52q4 -5 9 -2M87 50q5 -2 9 3" fill="none" stroke={light} strokeWidth="1.8" strokeLinecap="round"/>
  </g>;
  if (id === 'guillaume') return <g>
    <path d="M53 76C50 52 61 40 78 38C92 35 105 41 108 54C110 62 109 70 107 76C104 64 97 58 87 58C76 59 64 59 56 67Z" fill={hair}/>
    {/* mèches relevées */}
    <path d="M57 54C60 41 71 34 84 34C96 34 105 41 107 52C100 46 90 43 80 44C70 45 62 49 57 54Z" fill={hair}/>
    <path d="M76 38L80 30L85 37L91 31L93 40Z" fill={hair}/>
    <path d="M72 44Q82 37 96 42" fill="none" stroke={light} strokeWidth="2.2" strokeLinecap="round"/>
    <path d="M54 74L55 84L57 84L57 74ZM106 74L105 84L103 84L103 74Z" fill={hair}/>
  </g>;
  if (id === 'isabelle') return <g fill={hair}>
    {/* raie au milieu, deux rideaux */}
    <path d="M80 42C65 43 55 54 54 82C58 67 66 56 80 49Z"/>
    <path d="M80 42C95 43 105 54 106 82C102 67 94 56 80 49Z"/>
    <path d="M70 46Q62 52 58 64M90 46Q98 52 102 64" fill="none" stroke={light} strokeWidth="2" strokeLinecap="round"/>
  </g>;
  // mazen : coupe courte, tempes grisonnantes
  return <g>
    <path d="M52 78C49 54 62 43 80 43C99 43 112 54 108 78C106 70 104 64 100 60C94 56 88 57 80 57C72 57 65 56 60 60C56 64 54 70 52 78Z" fill={hair}/>
    <path d="M52 70C51 74 52 80 53 84L56 84C55 78 55 72 56 66ZM108 70C109 74 108 80 107 84L104 84C105 78 105 72 104 66Z" fill={light}/>
    <path d="M66 49Q74 46 82 47M88 47Q96 48 101 52" fill="none" stroke={light} strokeWidth="1.4" strokeLinecap="round" opacity=".7"/>
  </g>;
}

function Clothes({ id, look }: { id: TeacherId; look: Look }) {
  const { top, collar } = look;
  const opening = 'M63 123L80 158L97 123Z';
  if (id === 'guillaume') return <g>
    <path d={opening} fill={top}/>
    <path d="M69 123L80 150L91 123Z" fill="#fff"/>
    <path d="M70 122L77 133L80 124ZM90 122L83 133L80 124Z" fill={collar} stroke="#cfd1d3" strokeWidth="1"/>
    <circle cx="80" cy="140" r="1.3" fill="#2b2b2b"/>
  </g>;
  if (id === 'caroline' || id === 'cecile') return <g>
    <path d={opening} fill={top}/>
    {id === 'cecile' && <path d="M66 123Q80 140 94 123Z" fill={collar}/>}
    <path d="M69 121L76 134L80 124ZM91 121L84 134L80 124Z" fill={collar} stroke={id === 'cecile' ? '#ddd2bd' : '#8e1636'} strokeWidth="1"/>
    {id === 'caroline' && <circle cx="80" cy="140" r="1.6" fill="#8e1636"/>}
  </g>;
  // col rond : isabelle (t-shirt blanc) et mazen (pull noir)
  return <g>
    <path d={opening} fill={top}/>
    <path d="M69 124Q80 133 91 124" fill="none" stroke={id === 'mazen' ? '#3a3a3e' : '#d9d5cb'} strokeWidth="3"/>
  </g>;
}

function Glasses({ id }: { id: TeacherId }) {
  if (id === 'cecile') return <g fill="#ffffff1c" stroke="#5a3a26" strokeWidth="2.4">
    <rect x="59" y="73" width="19" height="14" rx="3"/><rect x="82" y="73" width="19" height="14" rx="3"/>
    <path d="M78 78Q80 76 82 78M59 77L53 75M101 77L107 75" fill="none"/>
  </g>;
  if (id === 'isabelle') {
    const hexagon = (cx: number) => [0, 1, 2, 3, 4, 5].map(k => {
      const a = Math.PI / 6 + k * Math.PI / 3;
      return `${(cx + 9.5 * Math.cos(a)).toFixed(1)},${(80 + 9 * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    return <g fill="#ffffff1c" stroke="#6e5c48" strokeWidth="1.5" strokeLinejoin="round">
      <polygon points={hexagon(70)}/><polygon points={hexagon(90)}/>
      <path d="M78 77Q80 75 82 77M61 77L54 75M99 77L106 75" fill="none"/>
    </g>;
  }
  if (id === 'mazen') return <g>
    <g fill="#ffffff1c" stroke="#3d3f44" strokeWidth="2.4">
      <rect x="58" y="73" width="20" height="13" rx="2.5"/><rect x="82" y="73" width="20" height="13" rx="2.5"/>
      <path d="M78 77H82M58 76L51 75M102 76L109 75" fill="none"/>
    </g>
    <path d="M60 73H70M90 73H100" stroke="#3b7ac0" strokeWidth="1.8" strokeLinecap="round"/>
  </g>;
  return null;
}

export function TeacherPortrait({ id, mood = 'neutral', outfit = 'hospital', className, label }: {
  id: TeacherId; mood?: TeacherMood; outfit?: TeacherOutfit; className?: string; label?: string;
}) {
  const clip = useId();
  const look = looks[id];
  const { skin, hair, eyes, wide, smile } = look;
  const face = wide ? 28 : 26;
  const brows = mood === 'puzzled' ? ['M64 69Q70 64 76 70', 'M84 72Q90 72 96 69'] : mood === 'relieved' ? ['M64 71Q70 67 76 70', 'M84 70Q90 67 96 71'] : ['M64 72Q70 69 76 72', 'M84 72Q90 69 96 72'];
  const mouth = mood === 'puzzled' ? 'M72 97Q76 93 80 96T88 95' : mood === 'relieved' ? 'M70 93Q80 103 90 93' : 'M72 95Q80 100 88 95';
  const browColor = id === 'isabelle' ? '#8a7356' : id === 'caroline' ? '#7a5a36' : '#3b2a22';
  let accessories: ReactNode;
  if (outfit === 'hospital') accessories = <g>
    <path d="M63 124C60 146 70 158 80 158C90 158 100 146 97 124" fill="none" stroke="#9e3326" strokeWidth="3.2" strokeLinecap="round"/>
    <circle cx="80" cy="160" r="5.5" fill="#d9dcdf" stroke="#6b7075" strokeWidth="1.6"/>
    <rect x="104" y="146" width="24" height="13" rx="2.5" fill="#fff" stroke="#b9b3a3"/>
    <rect x="107" y="149" width="9" height="2.4" rx="1" fill={look.badge}/><rect x="107" y="153" width="17" height="2" rx="1" fill="#d5d0c4"/>
  </g>;
  else accessories = <g>
    <path d="M100 150H124V172H100Z" fill="#f3f4f0" stroke="#c3c8c4" strokeWidth="1.4"/>
    <rect x="104" y="140" width="3" height="14" rx="1.5" fill="#2f6fa3"/><rect x="109" y="142" width="3" height="12" rx="1.5" fill="#a3372a"/>
    <rect x="38" y="148" width="24" height="13" rx="2.5" fill="#fff" stroke="#b9b3a3"/>
    <rect x="41" y="151" width="9" height="2.4" rx="1" fill={look.badge}/><rect x="41" y="155" width="17" height="2" rx="1" fill="#d5d0c4"/>
  </g>;
  return <svg className={className} viewBox="0 0 160 180" role="img" aria-label={label ?? teachers[id].name}>
    <circle cx="80" cy="86" r="78" fill={outfit === 'lab' ? '#e6ece8' : '#efe5d2'}/>
    <clipPath id={clip}><circle cx="80" cy="86" r="78"/></clipPath>
    <g clipPath={`url(#${clip})`} strokeLinejoin="round">
      <BackHair id={id} look={look}/>
      {/* blouse blanche */}
      <path d={wide ? 'M8 182C12 140 46 122 80 120C114 122 148 140 152 182Z' : 'M14 182C18 142 48 124 80 122C112 124 142 142 146 182Z'} fill="#fbfaf5" stroke="#a3a8a4" strokeWidth="1.6"/>
      <Clothes id={id} look={look}/>
      <path d="M80 158L63 126L56 182M80 158L97 126L104 182" fill="none" stroke="#c4c6c0" strokeWidth="1.6"/>
      <rect x={wide ? 68 : 70} y="98" width={wide ? 24 : 20} height="27" rx="6" fill={skin}/>
      <rect x={wide ? 68 : 70} y="98" width={wide ? 24 : 20} height="10" fill="#00000022"/>
      <ellipse cx={80 - face - 2} cy="82" rx={wide ? 6 : 5} ry={wide ? 8.5 : 7} fill={skin}/>
      <ellipse cx={80 + face + 2} cy="82" rx={wide ? 6 : 5} ry={wide ? 8.5 : 7} fill={skin}/>
      <ellipse cx="80" cy="78" rx={face} ry={wide ? 32 : 31} fill={skin}/>
      {(id === 'guillaume' || id === 'mazen') && <path d="M56 90Q60 109 80 111Q100 109 104 90Q99 104 80 105Q61 104 56 90Z" fill={hair} opacity=".16"/>}
      <FrontHair id={id} look={look}/>
      <g fill="none" stroke={browColor} strokeWidth="2.2" strokeLinecap="round"><path d={brows[0]}/><path d={brows[1]}/></g>
      <circle cx="70" cy="80" r="2.6" fill={eyes}/><circle cx="90" cy="80" r="2.6" fill={eyes}/>
      {(id === 'isabelle' || id === 'caroline') && <g fill="#c98a62" opacity=".55">
        {[[62, 88], [66, 91], [60, 92], [98, 88], [94, 91], [100, 92], [77, 86], [83, 86]].map(([cx, cy]) => <circle key={`r${cx}-${cy}`} cx={cx} cy={cy} r=".9"/>)}
      </g>}
      {mood === 'relieved' && <g fill="#e48b7c" opacity=".35"><circle cx="64" cy="92" r="5"/><circle cx="96" cy="92" r="5"/></g>}
      <path d="M80 82Q77 89 81 90" fill="none" stroke="#00000035" strokeWidth="1.6" strokeLinecap="round"/>
      {id === 'guillaume' && <g fill={hair}>
        <path d="M69 92Q75 88 80 90Q85 88 91 92Q86 93 80 92Q74 93 69 92Z"/>
        <path d="M76 103Q80 105 84 103L83 108Q80 110 77 108Z" opacity=".75"/>
      </g>}
      {smile && mood !== 'puzzled'
        ? <g><path d="M69 93Q80 107 91 93Z" fill="#7a3d33"/><path d="M71 94H89Q88 98 80 98Q72 98 71 94Z" fill="#fff"/></g>
        : <path d={id === 'guillaume' && mood === 'neutral' ? 'M73 96Q80 100 87 96' : mouth} fill="none" stroke="#7a3d33" strokeWidth="2.2" strokeLinecap="round"/>}
      {id === 'cecile' && <g fill="none" stroke="#b9bec3" strokeWidth="1.8"><circle cx="53" cy="94" r="4"/><circle cx="107" cy="94" r="4"/></g>}
      {id === 'isabelle' && <g fill="none" stroke="#c9a85e" strokeWidth="1.6"><circle cx="54" cy="92" r="3"/><circle cx="106" cy="92" r="3"/></g>}
      {id === 'caroline' && <g fill="#eef2f5" stroke="#a9b2ba" strokeWidth=".8"><circle cx="54" cy="89" r="2"/><circle cx="106" cy="89" r="2"/></g>}
      <Glasses id={id}/>
      {accessories}
    </g>
  </svg>;
}
