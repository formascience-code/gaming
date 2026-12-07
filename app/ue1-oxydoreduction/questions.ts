export const redoxTitle = 'Oxydoréduction';
export const redoxRoute = '/ue1-oxydoreduction';
export const redoxTotal = 20;

export type Station = {
  name: string;        // nom du poste dans le labo
  short: string;       // nom court pour la plaque
  title: string;       // notion travaillée
  guidance: string;
  summary: string;
};

export const stations: Station[] = [
  {
    name: 'Armoire à réactifs', short: 'Réactifs', title: 'Nombres d’oxydation',
    guidance: 'NO(O) = −II, NO(H) = +I. La somme des NO est égale à la charge de l’espèce : 0 pour une molécule.',
    summary: 'On pose NO(O) = −II et NO(H) = +I, puis on écrit que la somme des nombres d’oxydation est égale à la charge de l’espèce. Pour un carbone d’une molécule organique, on attribue les électrons de chaque liaison à l’atome le plus électronégatif.',
  },
  {
    name: 'Paillasse de synthèse', short: 'Synthèse', title: 'Oxydant et réducteur',
    guidance: 'Le réducteur cède des électrons et s’oxyde : son NO augmente. L’oxydant capte des électrons et se réduit.',
    summary: 'Le réducteur cède des électrons : il s’oxyde et son NO augmente. L’oxydant capte des électrons : il se réduit et son NO diminue. Dans un couple, l’oxydant porte le NO le plus élevé, et les électrons s’écrivent de son côté dans la demi-équation.',
  },
  {
    name: 'Balance de précision', short: 'Balance', title: 'Équilibrer et compter les électrons',
    guidance: 'Repère les atomes dont le NO varie. Électrons échangés = nombre d’atomes × variation du NO.',
    summary: 'Seuls les atomes dont le NO varie participent à l’échange. Nombre d’électrons échangés = nombre d’atomes concernés × variation du NO. On équilibre les demi-équations (électrons, puis O avec H₂O, puis H avec H⁺) et on les combine pour que les électrons s’annulent.',
  },
  {
    name: 'Portoir à tubes', short: 'Tubes à essai', title: 'Prévoir une réaction',
    guidance: 'Classe les couples par E°. L’oxydant le plus fort réagit avec le réducteur le plus fort : règle du gamma.',
    summary: 'Plus E° est élevé, plus l’oxydant du couple est fort ; plus E° est bas, plus le réducteur est fort. La réaction spontanée a lieu entre l’oxydant le plus fort et le réducteur le plus fort (règle du gamma). E°(H⁺/H₂) = 0 V par convention.',
  },
  {
    name: 'Banc d’électrochimie', short: 'Électrochimie', title: 'Piles, Nernst et constante K',
    guidance: 'Le réducteur est à gauche, à l’anode (borne −). ΔE° = E°(oxydant) − E°(réducteur), puis Nernst.',
    summary: 'Dans une pile, l’anode (borne −, à gauche) est le siège de l’oxydation et la cathode (borne +) celui de la réduction. ΔE° = E°cathode − E°anode ; ΔE = ΔE° − (0,0592 / n) log Q ; log K = n ΔE° / 0,0592 et la réaction est quantitative si K > 10⁴.',
  },
];

export type Chemist = { name: string; role: string; skin: string; hair: string; style: 'short' | 'bob' | 'bun' | 'long' | 'bald' | 'curly'; glasses?: boolean; frame?: string; hoops?: boolean; smile?: boolean };

export const chemists: Chemist[] = [
  { name: 'Cécile Tritschler', role: 'Chimie analytique', skin: '#f3cfb3', hair: '#6a4a33', style: 'curly', glasses: true, frame: '#7a1f35', hoops: true, smile: true },
  { name: 'Isabelle Eyer', role: 'Chimie de synthèse', skin: '#efc7a4', hair: '#3b2a20', style: 'long' },
  { name: 'Mazen Hanbali', role: 'Équipe de recherche', skin: '#c98e62', hair: '#2b1d16', style: 'short', glasses: true },
  { name: 'Caroline Fabien', role: 'Électrochimie', skin: '#e9bf9a', hair: '#8a5a32', style: 'bob' },
  { name: 'Cécile Tritschler', role: 'Direction du laboratoire', skin: '#f3cfb3', hair: '#6a4a33', style: 'curly', glasses: true, frame: '#7a1f35', hoops: true, smile: true },
];

export type Variant = {
  /** Cahier de laboratoire : titre de la manip, puis lignes (réaction, données). */
  manip: string;
  lines: string[];
  prompt: string;
  options: string[];
  answer: number[];
  explanation: string;
  /** Pourquoi une proposition est fausse (même indice que options). */
  notes?: Record<number, string>;
  /** Mélanger l’ordre affiché des propositions (propositions rédigées). */
  shuffle?: boolean;
};

export type Item = Variant & {
  id: string;
  mission: number;
  hint: string;
  twin: Variant;
  rescue: { statement: string; truth: boolean; why: string };
  source: string;
};

const pick = (...values: string[]) => values;

export const items: Item[] = [
  // ---------- Poste 1 · Armoire à réactifs · Nombres d’oxydation ----------
  {
    id: 'chlorite', mission: 1, source: 'Annales 2010 · 2015',
    manip: 'Flacon de chlorite de sodium',
    lines: ['NaClO₂ → Na⁺ + ClO₂⁻', 'Espèce étudiée : l’ion chlorite ClO₂⁻'],
    prompt: 'Quel est le nombre d’oxydation du chlore dans l’ion chlorite ClO₂⁻ ?',
    options: pick('+I', '+II', '+III', '+IV', '+V'), answer: [2],
    notes: { 3: '+IV : tu as oublié la charge −1 de l’ion. La somme des NO vaut −1, pas 0.' },
    explanation: 'NO(Cl) + 2 × NO(O) = −1, donc NO(Cl) = −1 − 2 × (−II) = +III.',
    hint: 'Avec NO(O) = −II, la somme des NO doit être égale à la charge de l’ion : −1.',
    twin: {
      manip: 'Flacon de nitrate de potassium',
      lines: ['KNO₃ → K⁺ + NO₃⁻', 'Espèce étudiée : l’ion nitrate NO₃⁻'],
      prompt: 'Quel est le nombre d’oxydation de l’azote dans l’ion nitrate NO₃⁻ ?',
      options: pick('−III', '+III', '+IV', '+V', '+VI'), answer: [3],
      notes: { 4: '+VI : tu as oublié la charge −1 de l’ion.' },
      explanation: 'NO(N) + 3 × (−II) = −1, donc NO(N) = −1 + 6 = +V.',
    },
    rescue: { statement: 'Dans l’ion nitrite NO₂⁻, le nombre d’oxydation de l’azote vaut +III.', truth: true, why: 'NO(N) + 2 × (−II) = −1, donc NO(N) = +III.' },
  },
  {
    id: 'phosphite', mission: 1, source: 'Annales 2009',
    manip: 'Flacon de phosphite de sodium',
    lines: ['Na₂PO₃ → 2 Na⁺ + PO₃²⁻', 'Le phosphore a le même NO dans Na₂PO₃ et dans PO₃²⁻'],
    prompt: 'Quel est le nombre d’oxydation du phosphore dans Na₂PO₃ ?',
    options: pick('−III', '+III', '+IV', '+V', '+VI'), answer: [2],
    notes: { 3: '+V est le NO du phosphore dans les phosphates PO₄³⁻, pas dans PO₃²⁻.', 4: '+VI : tu as oublié la charge −2 de l’ion PO₃²⁻.' },
    explanation: 'Dans PO₃²⁻ : NO(P) + 3 × (−II) = −2, donc NO(P) = −2 + 6 = +IV.',
    hint: 'Travaille sur l’ion PO₃²⁻ : la somme des NO vaut −2.',
    twin: {
      manip: 'Flacon de sulfate de sodium',
      lines: ['Na₂SO₄ → 2 Na⁺ + SO₄²⁻', 'Le soufre a le même NO dans Na₂SO₄ et dans SO₄²⁻'],
      prompt: 'Quel est le nombre d’oxydation du soufre dans Na₂SO₄ ?',
      options: pick('−II', '+II', '+IV', '+VI', '+VIII'), answer: [3],
      notes: { 4: '+VIII : tu as oublié la charge −2 de l’ion sulfate.' },
      explanation: 'Dans SO₄²⁻ : NO(S) + 4 × (−II) = −2, donc NO(S) = −2 + 8 = +VI.',
    },
    rescue: { statement: 'Le nombre d’oxydation du fer dans FeCl₂ est égal à celui du carbone dans CO.', truth: true, why: 'Dans FeCl₂, NO(Fe) = +II (on pense à l’ion Fe²⁺). Dans CO, NO(C) = +II.' },
  },
  {
    id: 'oxyde-azote', mission: 1, source: 'Annales CC 2023-24',
    manip: 'Monoxyde d’azote à l’air libre',
    lines: ['NO + O₂ (air) → nouvel oxyde NₓOᵧ', 'Dans le nouvel oxyde : NO(N) = +IV'],
    prompt: 'Quelle est la formule du nouvel oxyde d’azote ?',
    options: pick('N₂O', 'NO', 'NO₂', 'N₂O₃', 'N₂O₅'), answer: [2],
    notes: { 0: 'Dans N₂O, NO(N) = +I.', 1: 'Dans NO, NO(N) = +II : c’est le réactif.', 3: 'Dans N₂O₃, NO(N) = +III.', 4: 'Dans N₂O₅, NO(N) = +V.' },
    explanation: 'Molécule neutre : x × (+IV) + y × (−II) = 0, donc y = 2x. Avec x = 1, y = 2 : NO₂, le dioxyde d’azote.',
    hint: 'Pour NₓOᵧ, écris x × NO(N) + y × NO(O) = 0.',
    twin: {
      manip: 'Oxyde d’azote à identifier',
      lines: ['Oxyde d’azote NₓOᵧ, molécule neutre', 'Dans cet oxyde : NO(N) = +V'],
      prompt: 'Quelle est la formule de cet oxyde d’azote ?',
      options: pick('N₂O', 'NO', 'NO₂', 'N₂O₃', 'N₂O₅'), answer: [4],
      notes: { 0: 'Dans N₂O, NO(N) = +I.', 1: 'Dans NO, NO(N) = +II.', 2: 'Dans NO₂, NO(N) = +IV.', 3: 'Dans N₂O₃, NO(N) = +III.' },
      explanation: 'x × (+V) + y × (−II) = 0, donc 5x = 2y. Avec x = 2, y = 5 : N₂O₅.',
    },
    rescue: { statement: 'Dans le monoxyde d’azote NO, l’azote est au nombre d’oxydation +IV.', truth: false, why: 'NO(N) + (−II) = 0, donc NO(N) = +II. C’est dans NO₂ qu’il vaut +IV.' },
  },
  {
    id: 'pyruvique', mission: 1, source: 'Annales CC 2024-25',
    manip: 'Acide pyruvique (fin de glycolyse)',
    lines: ['CH₃ – CO – COOH', 'Carbone étudié : le C central, porteur du C=O', 'χ(H) = 2,2   χ(C) = 2,6   χ(O) = 3,4'],
    prompt: 'Quel est le nombre d’oxydation du carbone central de l’acide pyruvique ?',
    options: pick('−II', '−I', '0', '+II', '+III'), answer: [3],
    notes: { 2: '0 est le NO de ce carbone dans l’acide lactique : il porte alors un H.', 4: '+III est le NO du carbone du groupe –COOH.' },
    explanation: 'Les 2 liaisons C–C sont partagées (1 électron chacune pour le C central) et les électrons du C=O sont attribués à O. NO(C) = 4 électrons de valence − 2 électrons attribués = +II.',
    hint: 'Attribue les électrons de chaque liaison à l’atome le plus électronégatif ; une liaison C–C est partagée.',
    twin: {
      manip: 'Acide lactique (effort musculaire)',
      lines: ['CH₃ – CHOH – COOH', 'Carbone étudié : le C central, porteur du –OH', 'χ(H) = 2,2   χ(C) = 2,6   χ(O) = 3,4'],
      prompt: 'Quel est le nombre d’oxydation du carbone central de l’acide lactique ?',
      options: pick('−II', '−I', '0', '+I', '+II'), answer: [2],
      notes: { 4: '+II est le NO de ce carbone dans l’acide pyruvique (C=O).' },
      explanation: 'Le C central garde 1 électron par liaison C–C (2), récupère les 2 électrons de la liaison C–H et perd ceux de la liaison C–O : il garde 4 électrons. NO(C) = 4 − 4 = 0.',
    },
    rescue: { statement: 'Dans l’acide lactique CH₃–CHOH–COOH, le carbone central est au nombre d’oxydation 0.', truth: true, why: 'Il garde ses 2 électrons de liaisons C–C, les 2 électrons de C–H, et cède ceux de C–O : 4 − 4 = 0.' },
  },

  // ---------- Poste 2 · Paillasse de synthèse · Oxydant / réducteur ----------
  {
    id: 'definitions', mission: 2, source: 'Annales 2009 · 2011', shuffle: true,
    manip: 'Rappel affiché au-dessus de la paillasse',
    lines: ['Ox + n e⁻ ⇄ Red', 'Réduction : gain d’électrons', 'Oxydation : perte d’électrons'],
    prompt: 'Quelles propositions sont exactes ?',
    options: ['Un réducteur cède des électrons', 'Un réducteur s’oxyde au cours d’une réaction redox', 'Lors d’une réduction, le nombre d’oxydation diminue', 'Une oxydation est un gain d’électrons', 'Dans un couple, l’oxydant porte le NO le plus faible'],
    answer: [0, 1, 2],
    notes: { 3: 'Une oxydation est une perte d’électrons.', 4: 'L’oxydant porte le NO le plus élevé du couple.' },
    explanation: 'Le réducteur cède des électrons : il s’oxyde et son NO augmente. L’oxydant capte des électrons : il se réduit et son NO diminue. Dans un couple, l’oxydant a donc le NO le plus élevé.',
    hint: 'Pense à « Ox + n e⁻ ⇄ Red » : de quel côté sont les électrons ?',
    twin: {
      manip: 'Rappel affiché au-dessus de la paillasse',
      lines: ['Ox + n e⁻ ⇄ Red', 'Ox₁ + Red₂ → Red₁ + Ox₂'], shuffle: true,
      prompt: 'Quelles propositions sont exactes ?',
      options: ['Un oxydant capte des électrons', 'Un oxydant est réduit au cours de la réaction', 'Dans une demi-équation, les électrons sont du côté de l’oxydant', 'Lors d’une oxydation, le nombre d’oxydation diminue', 'Le réducteur d’un couple réagit avec le réducteur de l’autre couple'],
      answer: [0, 1, 2],
      notes: { 3: 'Lors d’une oxydation, le NO augmente.', 4: 'Le réducteur d’un couple réagit avec l’oxydant de l’autre couple.' },
      explanation: 'L’oxydant capte des électrons (ils s’écrivent de son côté) et il est réduit. Le réducteur d’un couple réagit toujours avec l’oxydant de l’autre couple.',
    },
    rescue: { statement: 'La transformation de l’éthanol CH₃CH₂OH en acide acétique CH₃COOH est une oxydation.', truth: true, why: 'CH₃CH₂OH + H₂O ⇄ CH₃COOH + 4 H⁺ + 4 e⁻ : l’alcool cède des électrons, il est oxydé.' },
  },
  {
    id: 'soufre', mission: 2, source: 'Annales 2014', shuffle: true,
    manip: 'Dégazage : SO₂ et H₂S',
    lines: ['SO₂ + 2 H₂S → 3 S + 2 H₂O'],
    prompt: 'Quelles propositions sont exactes ?',
    options: ['Le soufre de SO₂ joue le rôle d’oxydant', 'Le soufre de H₂S joue le rôle de réducteur', 'Les atomes O et H ne participent pas à l’échange d’électrons', 'H₂S est réduit en soufre S', 'Le soufre de SO₂ passe de +IV à +II'],
    answer: [0, 1, 2],
    notes: { 3: 'Le soufre de H₂S passe de −II à 0 : son NO augmente, il est oxydé.', 4: 'Le soufre de SO₂ passe de +IV à 0 dans S.' },
    explanation: 'S de SO₂ : +IV → 0, il est réduit, c’est l’oxydant. S de H₂S : −II → 0, il est oxydé, c’est le réducteur. NO(O) = −II et NO(H) = +I ne changent pas.',
    hint: 'Calcule le NO du soufre dans SO₂, dans H₂S puis dans S.',
    twin: {
      manip: 'Haut fourneau : CO et Fe₂O₃',
      lines: ['3 CO + Fe₂O₃ → 2 Fe + 3 CO₂'], shuffle: true,
      prompt: 'Quelles propositions sont exactes ?',
      options: ['Le carbone passe de +II à +IV', 'Le fer passe de +III à 0 : il est réduit', 'CO est l’oxydant', 'Fe₂O₃ est le réducteur', 'L’oxygène change de nombre d’oxydation'],
      answer: [0, 1],
      notes: { 2: 'Le NO du carbone augmente : CO est oxydé, c’est le réducteur.', 3: 'Fe₂O₃ est réduit : c’est l’oxydant.', 4: 'NO(O) = −II dans tous les composés.' },
      explanation: 'C : +II (CO) → +IV (CO₂), oxydation : CO est le réducteur. Fe : +III (Fe₂O₃) → 0 (Fe), réduction : Fe₂O₃ est l’oxydant.',
    },
    rescue: { statement: 'Dans SO₂ + 2 H₂S → 3 S + 2 H₂O, le soufre de H₂S passe de −II à 0 : il est oxydé.', truth: true, why: 'Son NO augmente de −II à 0 : H₂S cède des électrons, c’est le réducteur.' },
  },
  {
    id: 'reducteur-co', mission: 2, source: 'Annales 2016 · 2019',
    manip: 'Réduction de l’oxyde de fer(III)',
    lines: ['3 CO + Fe₂O₃ → 2 Fe + 3 CO₂'],
    prompt: 'Quel est le réducteur de cette réaction ?',
    options: ['CO', 'Fe₂O₃', 'Fe', 'CO₂', 'Aucun : ce n’est pas une réaction redox'], answer: [0],
    notes: { 1: 'Fe₂O₃ est réduit (Fe : +III → 0) : c’est l’oxydant.', 2: 'Fe est un produit, la forme réduite obtenue.', 3: 'CO₂ est un produit, la forme oxydée obtenue.', 4: 'Les NO de C et de Fe changent : c’est bien une réaction redox.' },
    explanation: 'NO(C) passe de +II dans CO à +IV dans CO₂ : CO est oxydé, c’est le réducteur.',
    hint: 'Le réducteur est le réactif dont le NO augmente.',
    twin: {
      manip: 'Production du titane',
      lines: ['TiO₂ + 2 Cl₂ + 2 C → TiCl₄ + 2 CO'],
      prompt: 'Quel est le réducteur parmi les réactifs ?',
      options: ['TiO₂', 'Cl₂', 'C'], answer: [2],
      notes: { 0: 'Ti reste à +IV et O à −II : TiO₂ n’échange pas d’électrons.', 1: 'Cl : 0 → −I, Cl₂ est réduit : c’est l’oxydant.' },
      explanation: 'NO(C) passe de 0 dans C à +II dans CO : C est oxydé, c’est le réducteur. Couples : CO/C et Cl₂/Cl⁻.',
    },
    rescue: { statement: 'Dans 3 CO + Fe₂O₃ → 2 Fe + 3 CO₂, CO est l’oxydant car le NO du carbone augmente.', truth: false, why: 'Un NO qui augmente signe une oxydation : CO est oxydé, c’est donc le réducteur. CO₂ est l’oxydant du couple CO₂/CO.' },
  },
  {
    id: 'nadh', mission: 2, source: 'Annales CC 2024-25', shuffle: true,
    manip: 'Fermentation lactique',
    lines: ['Acide pyruvique → acide lactique', 'NO(C central) : +II → 0', 'NAD⁺ + 2 e⁻ + H⁺ = NADH'],
    prompt: 'Choisis les propositions correctes.',
    options: ['L’acide pyruvique est l’oxydant', 'L’acide pyruvique est le réducteur', 'Le NAD⁺ réagit avec l’acide pyruvique', 'Le NADH réagit avec l’acide pyruvique'],
    answer: [0, 3],
    notes: { 1: 'Le NO du C central diminue (+II → 0) : l’acide pyruvique est réduit, c’est l’oxydant.', 2: 'Un oxydant réagit avec le réducteur de l’autre couple : NADH, pas NAD⁺.' },
    explanation: 'NO(C) : +II dans l’acide pyruvique > 0 dans l’acide lactique, donc l’acide pyruvique est l’oxydant du couple. Il réagit avec le réducteur de l’autre couple, NADH.',
    hint: 'Dans un couple, l’oxydant porte le NO le plus élevé. Il réagit avec le réducteur de l’autre couple.',
    twin: {
      manip: 'Attaque du cuivre par l’acide nitrique',
      lines: ['3 Cu + 2 NO₃⁻ + 8 H⁺ → 3 Cu²⁺ + 2 NO + 4 H₂O', 'NO₃⁻ + 4 H⁺ + 3 e⁻ ⇄ NO + 2 H₂O'],
      prompt: 'Quel est le réducteur dans cette réaction ?',
      options: ['Cu', 'NO₃⁻', 'H⁺'], answer: [0],
      notes: { 1: 'Les électrons sont du côté de NO₃⁻ dans sa demi-équation : c’est l’oxydant.', 2: 'H⁺ équilibre la demi-équation, il n’échange pas d’électrons.' },
      explanation: 'Les électrons sont du côté de NO₃⁻ : c’est l’oxydant. Cu ⇄ Cu²⁺ + 2 e⁻ : Cu cède des électrons, c’est le réducteur.',
    },
    rescue: { statement: 'Dans une demi-équation, les électrons sont écrits du côté du réducteur.', truth: false, why: 'Ox + n e⁻ ⇄ Red : les électrons sont du côté de l’oxydant, qui les capte.' },
  },

  // ---------- Poste 3 · Balance de précision · Équilibrer, électrons ----------
  {
    id: 'saumure-no', mission: 3, source: 'Annales CC 2020-21 · 2022-23',
    manip: 'Électrolyse de la saumure',
    lines: ['2 NaCl + 2 H₂O → H₂ + 2 NaOH + Cl₂'],
    prompt: 'Quels atomes changent de nombre d’oxydation au cours de la réaction ?',
    options: ['Na', 'Cl', 'H', 'O'], answer: [1, 2],
    notes: { 0: 'NO(Na) = +I dans NaCl comme dans NaOH.', 3: 'NO(O) = −II dans H₂O comme dans NaOH.' },
    explanation: 'Cl : −I dans NaCl → 0 dans Cl₂. H : +I dans H₂O → 0 dans H₂. Na (+I) et O (−II) gardent leur NO.',
    hint: 'Calcule le NO de chaque atome à gauche puis à droite. Les corps simples H₂ et Cl₂ sont à 0.',
    twin: {
      manip: 'Chloration du dioxyde de titane',
      lines: ['TiO₂ + 2 Cl₂ + 2 C → TiCl₄ + 2 CO'],
      prompt: 'Quels atomes changent de nombre d’oxydation au cours de la réaction ?',
      options: ['Ti', 'O', 'Cl', 'C'], answer: [2, 3],
      notes: { 0: 'NO(Ti) = +IV dans TiO₂ comme dans TiCl₄.', 1: 'NO(O) = −II dans TiO₂ comme dans CO.' },
      explanation: 'C : 0 → +II dans CO. Cl : 0 → −I dans TiCl₄. Ti (+IV) et O (−II) ne changent pas.',
    },
    rescue: { statement: 'Dans l’électrolyse de la saumure, le composé réduit est NaCl.', truth: false, why: 'Le chlore de NaCl passe de −I à 0 : il est oxydé. C’est H₂O qui est réduit (H : +I → 0).' },
  },
  {
    id: 'titane-e', mission: 3, source: 'Annales CC 2022-23 · 2020-21',
    manip: 'Chloration du dioxyde de titane (800 °C)',
    lines: ['TiO₂ + 2 Cl₂ + 2 C → TiCl₄ + 2 CO', 'C : 0 → +II      Cl : 0 → −I'],
    prompt: 'Combien d’électrons sont échangés au cours de la réaction ?',
    options: ['1', '2', '3', '4', '6'], answer: [3],
    notes: { 1: '2 est la variation pour un seul atome de carbone : il y en a deux.' },
    explanation: 'ΔNO(C) = 2 × (+II − 0) = +4 et ΔNO(Cl) = 4 × (−I − 0) = −4 : 4 électrons sont échangés.',
    hint: 'Électrons échangés = nombre d’atomes concernés × variation du NO.',
    twin: {
      manip: 'Électrolyse de la saumure',
      lines: ['2 NaCl + 2 H₂O → H₂ + 2 NaOH + Cl₂', 'Cl : −I → 0      H : +I → 0'],
      prompt: 'Combien d’électrons sont échangés au cours de la réaction ?',
      options: ['1', '2', '3', '4', '6'], answer: [1],
      notes: { 3: '4 compte tous les H, or seuls les 2 H qui forment H₂ sont réduits.' },
      explanation: '2 H⁺ + 2 e⁻ ⇄ H₂ et 2 Cl⁻ ⇄ Cl₂ + 2 e⁻ : 2 électrons sont échangés.',
    },
    rescue: { statement: 'Dans 2 NaCl + 2 H₂O → H₂ + 2 NaOH + Cl₂, les deux couples en jeu sont H⁺/H₂ et Cl₂/Cl⁻.', truth: true, why: '2 H⁺ + 2 e⁻ ⇄ H₂ et 2 Cl⁻ ⇄ Cl₂ + 2 e⁻.' },
  },
  {
    id: 'cuivre-h', mission: 3, source: 'Annales CC 2023-24',
    manip: 'Attaque du cuivre par l’acide nitrique',
    lines: ['3 Cu + 2 NO₃⁻ + x H⁺ → 3 Cu²⁺ + 2 NO + y H₂O'],
    prompt: 'Quelle est la valeur du coefficient x de l’ion H⁺ ?',
    options: ['2', '4', '6', '8', '12'], answer: [3],
    notes: { 1: '4 H⁺ correspond à une seule demi-équation de NO₃⁻ : elle est multipliée par 2.' },
    explanation: 'Cu ⇄ Cu²⁺ + 2 e⁻ (× 3) et NO₃⁻ + 4 H⁺ + 3 e⁻ ⇄ NO + 2 H₂O (× 2). Bilan : 3 Cu + 2 NO₃⁻ + 8 H⁺ → 3 Cu²⁺ + 2 NO + 4 H₂O.',
    hint: 'Écris la demi-équation de NO₃⁻/NO (O avec H₂O, puis H avec H⁺), puis multiplie-la pour échanger 6 électrons.',
    twin: {
      manip: 'Attaque du cuivre par l’acide nitrique',
      lines: ['3 Cu + 2 NO₃⁻ + 8 H⁺ → 3 Cu²⁺ + 2 NO + 4 H₂O'],
      prompt: 'Combien d’électrons sont échangés au cours de la réaction ?',
      options: ['2', '3', '4', '6', '8'], answer: [3],
      notes: { 0: '2 électrons pour un seul Cu : il y en a 3.', 1: '3 électrons pour un seul NO₃⁻ : il y en a 2.' },
      explanation: '3 Cu cèdent 3 × 2 = 6 électrons ; 2 NO₃⁻ en captent 2 × 3 = 6. 6 électrons sont échangés.',
    },
    rescue: { statement: 'Dans 3 Cu + 2 NO₃⁻ + 8 H⁺ → 3 Cu²⁺ + 2 NO + y H₂O, le coefficient y vaut 4.', truth: true, why: 'Les 8 H apportés par H⁺ forment 4 H₂O, et l’oxygène est équilibré : 6 O = 2 + 4.' },
  },
  {
    id: 'coefficients', mission: 3, source: 'Annales 2019',
    manip: 'Réduction de l’oxyde de fer(III)',
    lines: ['a CO + b Fe₂O₃ → c Fe + d CO₂'],
    prompt: 'Quels sont les coefficients stœchiométriques de la réaction ?',
    options: ['a = 3 ; b = 1 ; c = 2 ; d = 3', 'a = 1 ; b = 1 ; c = 2 ; d = 1', 'a = 3 ; b = 2 ; c = 4 ; d = 3', 'a = 2 ; b = 1 ; c = 2 ; d = 2', 'a = 3 ; b = 1 ; c = 1 ; d = 3'], answer: [0],
    notes: { 1: 'Les O ne sont pas équilibrés : 4 à gauche, 2 à droite.', 2: 'Les O ne sont pas équilibrés : 9 à gauche, 6 à droite.', 3: 'Les O ne sont pas équilibrés : 5 à gauche, 4 à droite.', 4: 'Le fer n’est pas équilibré : 2 Fe à gauche, 1 à droite.' },
    explanation: 'Fe : +III → 0, 2 Fe captent 6 électrons. C : +II → +IV, il faut 3 CO pour céder 6 électrons. Donc 3 CO + Fe₂O₃ → 2 Fe + 3 CO₂.',
    hint: 'Égalise les électrons : chaque Fe capte 3 électrons, chaque C en cède 2.',
    twin: {
      manip: 'Fermentation lactique',
      lines: ['CH₃–CO–COOH + 2 H⁺ + 2 e⁻ ⇄ CH₃–CHOH–COOH', 'NADH ⇄ NAD⁺ + H⁺ + 2 e⁻'],
      prompt: 'Combien d’électrons sont échangés lors de la transformation de l’acide pyruvique en acide lactique ?',
      options: ['1', '2', '3', '4', '6'], answer: [1],
      notes: { 3: '4 : tu as additionné les électrons des deux demi-équations au lieu de les égaliser.' },
      explanation: 'Les deux demi-équations font intervenir 2 électrons : 2 électrons sont échangés. On le retrouve avec le NO du C central : +II → 0.',
    },
    rescue: { statement: 'Dans 3 CO + Fe₂O₃ → 2 Fe + 3 CO₂, 6 électrons sont échangés.', truth: true, why: '2 Fe passent de +III à 0 : 2 × 3 = 6 électrons, cédés par 3 C qui passent de +II à +IV.' },
  },

  // ---------- Poste 4 · Portoir à tubes · Prévoir une réaction ----------
  {
    id: 'zinc-cuivre', mission: 4, source: 'Annales 2018 · 2019', shuffle: true,
    manip: 'Tube 1 : fil de zinc dans CuSO₄ (1 mol/L)',
    lines: ['E°(Cu²⁺/Cu) = +0,34 V', 'E°(Zn²⁺/Zn) = −0,76 V'],
    prompt: 'Que se passe-t-il dans le tube ?',
    options: ['Le zinc est oxydé en Zn²⁺ et du cuivre métallique se dépose', 'Aucune réaction : le zinc n’est pas attaqué', 'Les ions Zn²⁺ oxydent le cuivre', 'Le zinc est réduit par les ions Cu²⁺'], answer: [0],
    notes: { 1: 'E°(Cu²⁺/Cu) > E°(Zn²⁺/Zn) : Cu²⁺ oxyde Zn, la réaction a bien lieu.', 2: 'Zn²⁺ est l’oxydant le plus faible : il n’oxyde pas le cuivre.', 3: 'Un métal ne peut pas être réduit : le zinc est oxydé.' },
    explanation: 'L’oxydant le plus fort (Cu²⁺, E° le plus haut) réagit avec le réducteur le plus fort (Zn, E° le plus bas) : Zn + Cu²⁺ → Zn²⁺ + Cu.',
    hint: 'Place les deux couples sur une échelle de E° et trace le gamma.',
    twin: {
      manip: 'Tube 1 : lame de fer dans Pb(NO₃)₂ (1 mol/L)',
      lines: ['E°(Pb²⁺/Pb) = −0,13 V', 'E°(Fe²⁺/Fe) = −0,44 V'], shuffle: true,
      prompt: 'Que se passe-t-il dans le tube ?',
      options: ['Pb²⁺ oxyde le fer en Fe²⁺ et du plomb se dépose', 'Aucune réaction : les deux E° sont négatifs', 'Fe²⁺ oxyde le plomb', 'Le fer est réduit par les ions Pb²⁺'], answer: [0],
      notes: { 1: 'Le signe des E° ne compte pas : seul leur ordre décide.', 2: 'Il n’y a pas de Fe²⁺ au départ, et c’est l’oxydant le plus faible.', 3: 'Un métal ne peut pas être réduit : le fer est oxydé.' },
      explanation: 'E°(Pb²⁺/Pb) = −0,13 V > E°(Fe²⁺/Fe) = −0,44 V : l’oxydant le plus fort Pb²⁺ réagit avec le réducteur le plus fort Fe. Fe + Pb²⁺ → Fe²⁺ + Pb.',
    },
    rescue: { statement: 'Le cation Zn²⁺ est un oxydant plus fort que le cation Cu²⁺ (E°(Cu²⁺/Cu) = +0,34 V ; E°(Zn²⁺/Zn) = −0,76 V).', truth: false, why: 'Plus E° est élevé, plus l’oxydant est fort : Cu²⁺ est plus oxydant que Zn²⁺.' },
  },
  {
    id: 'acide-metaux', mission: 4, source: 'Annales CC 2021-22 · 2024-25',
    manip: 'Tubes 2 à 5 : HCl(aq) sur quatre métaux',
    lines: ['E°(Au⁺/Au) = +1,69 V      E°(H⁺/H₂) = 0,00 V', 'E°(Pb²⁺/Pb) = −0,13 V    E°(Fe²⁺/Fe) = −0,44 V', 'E°(Zn²⁺/Zn) = −0,76 V'],
    prompt: 'Avec quels métaux l’acide chlorhydrique réagit-il ?',
    options: ['Au', 'Fe', 'Pb', 'Zn', 'Aucun de ces métaux'], answer: [1, 2, 3],
    notes: { 0: 'E°(Au⁺/Au) > 0 V : l’or est moins réducteur que H₂, H⁺ ne l’attaque pas.', 4: 'Les métaux dont E° < 0 V sont attaqués par H⁺.' },
    explanation: 'HCl apporte H⁺, couple H⁺/H₂ à 0 V. Seuls les métaux plus réducteurs que H₂ (E° < 0 V) réagissent : Fe, Pb et Zn.',
    hint: 'Le couple de l’acide est H⁺/H₂, à 0 V. Quels métaux sont sous lui sur l’échelle ?',
    twin: {
      manip: 'Tubes 2 à 5 : ions Cu²⁺ sur quatre métaux',
      lines: ['E°(Au⁺/Au) = +1,69 V      E°(Ag⁺/Ag) = +0,80 V', 'E°(Cu²⁺/Cu) = +0,34 V    E°(Sn²⁺/Sn) = −0,14 V', 'E°(Fe²⁺/Fe) = −0,44 V'],
      prompt: 'Avec quels métaux l’ion Cu²⁺ réagit-il ?',
      options: ['Ag', 'Au', 'Fe', 'Sn', 'Aucun de ces métaux'], answer: [2, 3],
      notes: { 0: 'E°(Ag⁺/Ag) > E°(Cu²⁺/Cu) : l’argent est moins réducteur que le cuivre.', 1: 'E°(Au⁺/Au) > E°(Cu²⁺/Cu) : l’or n’est pas attaqué.', 4: 'Fe et Sn sont sous Cu²⁺/Cu sur l’échelle : ils réagissent.' },
      explanation: 'Cu²⁺ réagit avec les métaux plus réducteurs que Cu, donc de E° plus bas que +0,34 V : Fe et Sn (règle du gamma).',
    },
    rescue: { statement: 'Le potentiel standard de l’électrode à hydrogène est égal à 1 V.', truth: false, why: 'Par convention, E°(H⁺/H₂) = 0 V : c’est la référence de l’échelle.' },
  },
  {
    id: 'forces', mission: 4, source: 'Annales 2016 · 2019 · CC 2021-22', shuffle: true,
    manip: 'Échelle des potentiels du labo',
    lines: ['E°(Fe³⁺/Fe²⁺) = +0,77 V', 'E°(Cu²⁺/Cu) = +0,34 V', 'E°(Fe²⁺/Fe) = −0,44 V', 'E°(Zn²⁺/Zn) = −0,76 V'],
    prompt: 'Quelles propositions sont exactes ?',
    options: ['Fe³⁺ est un oxydant plus fort que Fe²⁺', 'Zn²⁺ est un oxydant plus fort que Cu²⁺', 'Zn est le réducteur le plus fort de cette liste', 'Cu²⁺ peut oxyder Zn', 'Fe²⁺ est le réducteur le plus fort de cette liste'],
    answer: [0, 2, 3],
    notes: { 1: 'E°(Zn²⁺/Zn) < E°(Cu²⁺/Cu) : Zn²⁺ est un oxydant plus faible.', 4: 'Le réducteur le plus fort est celui du couple de E° le plus bas : Zn.' },
    explanation: 'Plus E° est élevé, plus l’oxydant est fort (Fe³⁺ > Cu²⁺ > Fe²⁺ > Zn²⁺) ; plus E° est bas, plus le réducteur est fort (Zn est le plus fort). Cu²⁺ oxyde Zn (gamma).',
    hint: 'Oxydant fort en haut de l’échelle, réducteur fort en bas.',
    twin: {
      manip: 'Deux couples à comparer',
      lines: ['E°(A⁺/A) = −1,0 V', 'E°(B⁺/B) = −0,9 V'],
      prompt: 'Quelle réaction se produit spontanément ?',
      options: ['A + B⁺ → A⁺ + B', 'B + A⁺ → B⁺ + A', 'Aucune : les deux E° sont négatifs', 'Les deux réactions à égalité'], answer: [0],
      notes: { 1: 'B est le réducteur le plus faible : il ne réduit pas A⁺.', 2: 'Seul l’ordre des E° compte, pas leur signe.', 3: 'La règle du gamma impose un seul sens.' },
      explanation: 'E°(B⁺/B) = −0,9 V > E°(A⁺/A) = −1,0 V : l’oxydant le plus fort B⁺ réagit avec le réducteur le plus fort A. C’est A qui réduit B⁺.',
    },
    rescue: { statement: 'Dans l’eau, l’ion Fe²⁺ est plus oxydant que l’ion Fe³⁺ (E°(Fe³⁺/Fe²⁺) = +0,77 V ; E°(Fe²⁺/Fe) = −0,44 V).', truth: false, why: 'Fe³⁺ est l’oxydant du couple de E° le plus élevé : c’est lui le plus oxydant.' },
  },
  {
    id: 'nickel-zinc', mission: 4, source: 'Annales CC 2023-24', shuffle: true,
    manip: 'Tube 6 : lame de nickel dans Zn²⁺ (1 mol/L)',
    lines: ['Ni(s) + Zn²⁺(aq) ⇄ Ni²⁺(aq) + Zn(s)', 'E°(Ni²⁺/Ni) = −0,26 V', 'E°(Zn²⁺/Zn) = −0,76 V'],
    prompt: 'Dans les conditions standard, dans quel sens la réaction se produit-elle ?',
    options: ['Dans le sens direct (→)', 'Dans le sens indirect (←)', 'Dans aucun des deux sens', 'Dans les deux sens à égalité'], answer: [1],
    notes: { 0: 'Le gamma est à l’envers : Ni ne réduit pas Zn²⁺.', 2: 'Le sens indirect respecte le gamma : Zn réduit Ni²⁺.', 3: 'Les E° sont différents : un seul sens est favorisé.' },
    explanation: 'L’oxydant le plus fort est Ni²⁺, le réducteur le plus fort Zn. La réaction spontanée est Zn + Ni²⁺ → Zn²⁺ + Ni : le sens indirect. Elle y est totale (K = 10¹⁶·⁹).',
    hint: 'Repère l’oxydant le plus fort et le réducteur le plus fort, puis lis l’équation de droite à gauche.',
    twin: {
      manip: 'Tube 6 : Fe²⁺, Fe³⁺, NO₃⁻ et NO en solution',
      lines: ['E°(NO₃⁻/NO) = +0,96 V', 'E°(Fe³⁺/Fe²⁺) = +0,77 V'], shuffle: true,
      prompt: 'Quelle réaction observe-t-on ?',
      options: ['NO₃⁻ est réduit par Fe²⁺', 'Fe³⁺ est réduit par NO', 'NO₃⁻ est réduit par Fe³⁺', 'Aucune réaction'], answer: [0],
      notes: { 1: 'Fe³⁺ est l’oxydant le plus faible et NO le réducteur le plus faible.', 2: 'Fe³⁺ est un oxydant : il ne peut pas réduire NO₃⁻.', 3: 'Les E° diffèrent : la réaction entre NO₃⁻ et Fe²⁺ a lieu.' },
      explanation: 'L’oxydant le plus fort (NO₃⁻, +0,96 V) réagit avec le réducteur le plus fort (Fe²⁺) : NO₃⁻ est réduit en NO et Fe²⁺ oxydé en Fe³⁺.',
    },
    rescue: { statement: 'Dans la chaîne respiratoire, NADH + H⁺ + ½ O₂ → NAD⁺ + H₂O est possible (E°′(NAD⁺/NADH) = −0,32 V ; E°′(½ O₂/H₂O) = +0,82 V).', truth: true, why: 'O₂ est l’oxydant le plus fort et NADH le réducteur le plus fort : le gamma est respecté.' },
  },

  // ---------- Poste 5 · Banc d’électrochimie · Piles, Nernst, K ----------
  {
    id: 'pile-pb-ag', mission: 5, source: 'Annales 2010 · 2014 · 2019', shuffle: true,
    manip: 'Pile plomb / argent',
    lines: ['Pb / Pb(NO₃)₂ (1 M) // AgNO₃ (1 M) / Ag', 'E°(Pb²⁺/Pb) = −0,13 V    E°(Ag⁺/Ag) = +0,80 V', 'Pile qui débite, sans générateur'],
    prompt: 'Quelles propositions sont exactes ?',
    options: ['Le plomb se dissout à l’anode', 'L’argent se dépose à la cathode', 'L’anode est la borne +', 'Il s’agit d’une cellule électrolytique', 'À l’anode a lieu une réduction'],
    answer: [0, 1],
    notes: { 2: 'L’anode est la borne −.', 3: 'Une pile qui débite sans générateur est une cellule galvanique.', 4: 'À l’anode a lieu une oxydation.' },
    explanation: 'Anode (borne −) : oxydation, Pb ⇄ Pb²⁺ + 2 e⁻, le plomb se dissout. Cathode (borne +) : réduction, Ag⁺ + e⁻ ⇄ Ag, l’argent se dépose.',
    hint: 'Anode = oxydation, cathode = réduction. Le métal le plus réducteur est à gauche.',
    twin: {
      manip: 'Pile fer / dioxygène',
      lines: ['Fe / Fe²⁺ // O₂ / H⁺, H₂O / Pt', 'Pile qui débite, sans générateur'], shuffle: true,
      prompt: 'Quelles propositions sont exactes ?',
      options: ['Fe est oxydé en Fe²⁺ à l’anode', 'Fe²⁺ est réduit en fer métallique', 'O₂ est réduit à la cathode', 'La borne − est la cathode', 'Il s’agit d’une cellule électrolytique'],
      answer: [0, 2],
      notes: { 1: 'À l’anode, Fe ⇄ Fe²⁺ + 2 e⁻ : c’est le fer qui est oxydé.', 3: 'La borne − est l’anode.', 4: 'Une pile qui débite est une cellule galvanique.' },
      explanation: 'À l’anode (borne −, à gauche) : Fe ⇄ Fe²⁺ + 2 e⁻. À la cathode (borne +) : O₂ + 4 H⁺ + 4 e⁻ ⇄ 2 H₂O.',
    },
    rescue: { statement: 'L’écriture Zn / ZnCl₂ // CuSO₄ / Cu désigne une cellule électrochimique électrolytique.', truth: false, why: 'C’est une cellule galvanique (une pile) : le métal le plus réducteur, Zn, est à gauche et la pile débite seule.' },
  },
  {
    id: 'pile-cd-ag', mission: 5, source: 'Annales CC 2022-23 · 2021-22 · 2024-25',
    manip: 'Pile cadmium / argent',
    lines: ['Cd / Cd²⁺ // Ag⁺ / Ag', 'E°(Ag⁺/Ag) = +0,80 V    E°(Cd²⁺/Cd) = −0,40 V'],
    prompt: 'Quel est le potentiel standard de cette pile ?',
    options: ['+0,40 V', '+0,80 V', '+1,20 V', '−0,40 V', '−1,20 V'], answer: [2],
    notes: { 0: '+0,40 V : tu as additionné les E° au lieu de les soustraire.', 4: '−1,20 V : l’ordre est inversé. On fait E°(oxydant) − E°(réducteur).' },
    explanation: 'ΔE° = E°(cathode) − E°(anode) = E°(Ag⁺/Ag) − E°(Cd²⁺/Cd) = 0,80 − (−0,40) = +1,20 V.',
    hint: 'ΔE° = E°(oxydant, à droite) − E°(réducteur, à gauche).',
    twin: {
      manip: 'Pile zinc / plomb',
      lines: ['Zn / Zn²⁺ (1 M) // Pb²⁺ (1 M) / Pb', 'E°(Pb²⁺/Pb) = −0,13 V    E°(Zn²⁺/Zn) = −0,76 V'],
      prompt: 'Quel est le potentiel standard de cette pile ?',
      options: ['+0,63 V', '+0,89 V', '−0,63 V', '−0,89 V', '+0,76 V'], answer: [0],
      notes: { 1: '+0,89 V : tu as additionné les valeurs absolues.', 2: '−0,63 V : l’ordre est inversé.' },
      explanation: 'ΔE° = E°(Pb²⁺/Pb) − E°(Zn²⁺/Zn) = −0,13 − (−0,76) = +0,63 V.',
    },
    rescue: { statement: 'Pour la pile Cu / Cu²⁺ // Au⁺ / Au, ΔE° = +1,35 V (E°(Au⁺/Au) = +1,69 V ; E°(Cu²⁺/Cu) = +0,34 V).', truth: true, why: 'ΔE° = E°(Au⁺/Au) − E°(Cu²⁺/Cu) = 1,69 − 0,34 = +1,35 V.' },
  },
  {
    id: 'nernst', mission: 5, source: 'Annales CC 2022-23',
    manip: 'Pile cadmium / argent hors conditions standard',
    lines: ['Cd / Cd²⁺ // Ag⁺ / Ag     ΔE° = +1,20 V', '[Cd²⁺] = 0,2 mol/L     [Ag⁺] = 2·10⁻⁴ mol/L', 'ΔE = ΔE° − (0,0592 / n) log Q'],
    prompt: 'Quelle est la valeur du potentiel de la pile dans ces conditions ?',
    options: ['+0,80 V', '+1,00 V', '+1,10 V', '+1,20 V', '+1,40 V'], answer: [1],
    notes: { 3: '+1,20 V est le potentiel standard : les concentrations changent la valeur.', 4: '+1,40 V : le terme de Nernst se soustrait.' },
    explanation: '2 Ag⁺ + Cd → 2 Ag + Cd²⁺ : n = 2 et Q = [Cd²⁺] / [Ag⁺]² = 0,2 / (2·10⁻⁴)² = 5·10⁶. ΔE = 1,20 − 0,0296 × 6,7 ≈ +1,00 V.',
    hint: 'Écris le bilan : n = 2 et Q = [Cd²⁺] / [Ag⁺]².',
    twin: {
      manip: 'Pile cadmium / argent hors conditions standard',
      lines: ['Bilan : 2 Ag⁺ + Cd → 2 Ag + Cd²⁺', 'ΔE = ΔE° − (0,0592 / n) log Q'],
      prompt: 'Quelle est l’expression du quotient de réaction Q ?',
      options: ['[Cd²⁺] / [Ag⁺]²', '[Ag⁺]² / [Cd²⁺]', '[Cd²⁺] / [Ag⁺]', '[Cd²⁺] × [Ag⁺]²', '[Ag⁺] / [Cd²⁺]'], answer: [0],
      notes: { 1: 'C’est l’inverse : produits au numérateur, réactifs au dénominateur.', 2: 'Le coefficient 2 de Ag⁺ devient un exposant.', 4: 'Inverse, et sans l’exposant 2.' },
      explanation: 'Q = produits / réactifs, chaque concentration à la puissance de son coefficient ; les solides ne figurent pas : Q = [Cd²⁺] / [Ag⁺]².',
    },
    rescue: { statement: 'Le potentiel redox E(MnO₄⁻/Mn²⁺) du couple MnO₄⁻/Mn²⁺ dépend du pH.', truth: true, why: 'Sa demi-équation contient des H⁺ (MnO₄⁻ + 8 H⁺ + 5 e⁻ ⇄ Mn²⁺ + 4 H₂O), donc E dépend de [H⁺], c’est-à-dire du pH.' },
  },
  {
    id: 'constante-k', mission: 5, source: 'Annales 2019 · CC 2020-21', shuffle: true,
    manip: 'Zinc dans une solution de Cu²⁺',
    lines: ['Zn + Cu²⁺ → Zn²⁺ + Cu', 'E°(Cu²⁺/Cu) = +0,34 V    E°(Zn²⁺/Zn) = −0,77 V', 'ΔE° = (0,0592 / n) log K ; quantitative si K > 10⁴'],
    prompt: 'Quelles propositions sont exactes ?',
    options: ['La réaction échange 2 électrons', 'log K ≈ 37,5', 'La réaction est quantitative', 'K ≈ 10⁻³⁷·⁵', 'ΔE° = −1,11 V'],
    answer: [0, 1, 2],
    notes: { 3: 'ΔE° > 0, donc log K > 0 : K ≈ 10³⁷·⁵.', 4: 'ΔE° = E°(Cu²⁺/Cu) − E°(Zn²⁺/Zn) = +1,11 V.' },
    explanation: 'n = 2. log K = n ΔE° / 0,0592 = 2 × 1,11 / 0,0592 ≈ 37,5. K = 10³⁷·⁵ > 10⁴ : la réaction est quantitative.',
    hint: 'log K = n × ΔE° / 0,0592, avec ΔE° = E°(oxydant) − E°(réducteur).',
    twin: {
      manip: 'Calcium dans l’acide chlorhydrique',
      lines: ['2 HCl + Ca → CaCl₂ + H₂', 'E°(Ca²⁺/Ca) = −2,868 V    E°(H⁺/H₂) = 0 V', 'ΔE° = (0,0592 / n) log K'],
      prompt: 'D’après ces valeurs, la réaction à l’équilibre :',
      options: ['est totale', 'est partielle', 'est peu avancée', 'n’a pas lieu'], answer: [0],
      notes: { 1: 'log K dépasse 48 : K est bien au-delà de 10⁴.', 2: 'K est immense : la réaction est très avancée.', 3: 'H⁺ est l’oxydant le plus fort, Ca le réducteur le plus fort : elle a lieu.' },
      explanation: 'ΔE° = 0 − (−2,868) = +2,868 V. log K = n × 2,868 / 0,0592, soit au moins 48 : K ≫ 10⁴, la réaction est totale.',
    },
    rescue: { statement: 'La réaction I₂ + 2 S₂O₃²⁻ ⇄ 2 I⁻ + S₄O₆²⁻ est quantitative (E°(I₂/I⁻) = +0,535 V ; E°(S₄O₆²⁻/S₂O₃²⁻) = +0,08 V).', truth: true, why: 'I₂, oxydant le plus fort, réagit avec S₂O₃²⁻, réducteur le plus fort. log K = 2 × 0,455 / 0,0592 ≈ 15 : K > 10⁴.' },
  },
];

export const missionTitles = stations.map(station => station.title);
// Utilisé pour vérifier qu’il y a bien 4 manips par poste.
export const missionItems = (mission: number) => items.filter(item => item.mission === mission);
