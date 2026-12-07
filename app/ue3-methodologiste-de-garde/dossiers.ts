export const gardeTitle = 'Choix du test statistique';
export const gardeRoute = '/ue3-methodologiste-de-garde';
export const bossMinutes = 8;

export const levels = [
  { title: 'Proportions', decor: 'Unité de recherche clinique', time: '23 h', summary: 'Une proportion se compare à une référence connue π₀ (Z), à une autre proportion observée (Z, ou Fisher si les effectifs calculés sont < 5), ou à plusieurs autres (χ² d’homogénéité). Mêmes sujets : McNemar sur les paires discordantes. Distribution théorique : χ² d’ajustement.' },
  { title: 'Moyennes', decor: 'Laboratoire d’analyses', time: '0 h 30', summary: 'n > 30 : la moyenne suit une loi normale (Z). Petits effectifs : Student, à condition de supposer la normalité, et l’égalité des variances pour deux groupes (nA + nB − 2 ddl). Séries appariées : on compare la moyenne des différences à 0.' },
  { title: 'Liaison et accord', decor: 'Service d’imagerie', time: '1 h', summary: 'Liaison entre deux variables quantitatives : Pearson ou test de la pente, à n − 2 ddl. Variable à expliquer binaire : régression logistique. Accord : kappa de Cohen (2 juges) ou de Fleiss (3 ou plus) pour des classements, Bland & Altman pour des mesures. Corrélation et concordance ne sont pas la même chose.' },
  { title: 'Survie', decor: 'Couloir d’oncologie', time: '1 h 45', summary: 'Kaplan-Meier estime une courbe de survie, ce n’est pas un test. Le log-rank compare k courbes à k − 1 ddl. Le modèle de Cox donne un HR ajusté, sous l’hypothèse des risques proportionnels. Les censures ne sont pas des événements.' },
  { title: 'Fréquentiste ou bayésien', decor: 'Bibliothèque universitaire', time: '2 h 15', summary: 'Le bayésien part d’une loi a priori : Bêta pour une proportion, normale pour une moyenne. Mise à jour : Bêta(a + s, b + t). Les lois du RR, de l’OR et de la DR s’obtiennent par simulations. Seul un intervalle de crédibilité se lit « 95 % de chances que… ».' },
  { title: 'Tests bonus', decor: 'Chambre de garde', time: '3 h', summary: 'Les tests qui complètent la carte : χ² d’homogénéité (plus de 2 proportions) et d’ajustement (distribution théorique), Z ou T à 1 moyenne, test de la pente, ordonnée à l’origine, régression logistique (OR ajusté) et kappa de Fleiss (3 juges ou plus).' },
] as const;

// Fiches UE3 citées par le Relecteur 2. Remplacer les intitulés par les numéros des fiches si besoin.
export const fiches = [
  'Fiche UE3 · Tests sur les proportions',
  'Fiche UE3 · Tests sur les moyennes',
  'Fiche UE3 · Corrélation, régression et accord',
  'Fiche UE3 · Analyse de survie',
  'Fiche UE3 · Approche bayésienne',
];

export const researchers = [
  { name: 'Pr Guillaume Woessner', role: 'Neurologue', skin: '#f2c9a5', hair: '#6b3f2a', style: 'short', glasses: false },
  { name: 'Hugo Lambert', role: 'Pharmacien', skin: '#e9b993', hair: '#2e2a28', style: 'short', glasses: true },
  { name: 'Dr Inès Haddad', role: 'Biologiste', skin: '#c98f68', hair: '#1f1a17', style: 'bun', glasses: false },
  { name: 'Léa Fontaine', role: 'Interne', skin: '#f6d5b8', hair: '#c58b4c', style: 'long', glasses: false },
  { name: 'Pr Marc Weber', role: 'Néphrologue', skin: '#efc39f', hair: '#a7a29b', style: 'bald', glasses: true },
  { name: 'Dr Sofia Rinaldi', role: 'Oncologue', skin: '#e2ad84', hair: '#3b2418', style: 'long', glasses: true },
  { name: 'Dr Thomas Keller', role: 'Endocrinologue', skin: '#f0c7a6', hair: '#8a5a33', style: 'short', glasses: false },
  { name: 'Dr Amina Diallo', role: 'Épidémiologiste', skin: '#8d5b3e', hair: '#17110e', style: 'bun', glasses: true },
] as const;

export type DoorKind = 'but' | 'param' | 'compare' | 'series' | 'conditions' | 'side' | 'test' | 'custom';
export type Door = { kind: DoorKind; answer: number; why: string; question?: string; options?: string[]; stamp?: string };

type Base = { question: string; options: string[]; stamps: string[]; notes: string[] };
export const doorBase: Record<'but' | 'param' | 'compare' | 'series' | 'side', Base> = {
  but: {
    question: 'Que veut-on faire ?',
    options: ['Comparer', 'Lier deux variables', 'Mesurer un accord', 'Analyser une survie', 'Estimer en bayésien'],
    stamps: ['COMPARER', 'LIAISON', 'ACCORD', 'SURVIE', 'BAYÉSIEN'],
    notes: [
      'Comparer, c’est confronter un paramètre à une référence ou entre plusieurs groupes.',
      'Lier deux variables, c’est chercher si elles varient ensemble ou si l’une explique l’autre (corrélation, régression).',
      'Mesurer un accord, c’est vérifier si deux juges ou deux appareils donnent le même résultat (kappa, Bland & Altman).',
      'Analyser une survie suppose un délai jusqu’à un événement, avec des données censurées.',
      'L’approche bayésienne part d’une loi a priori, mise à jour par les données.',
    ],
  },
  param: {
    question: 'Quel paramètre ?',
    options: ['Proportion', 'Moyenne', 'Corrélation / pente', 'Fonction de survie'],
    stamps: ['PROPORTION', 'MOYENNE', 'CORRÉLATION', 'SURVIE'],
    notes: [
      'Une proportion résume une variable qualitative (oui / non, malade / sain).',
      'Une moyenne résume une variable quantitative (dosage, pression, poids).',
      'Une corrélation ou une pente décrit la liaison entre deux variables quantitatives.',
      'Une fonction de survie décrit la probabilité de ne pas avoir eu l’événement au cours du temps.',
    ],
  },
  compare: {
    question: 'À quoi compare-t-on ?',
    options: ['Une référence connue (π₀, μ₀)', '2 groupes', '3 groupes ou plus'],
    stamps: ['RÉFÉRENCE', '2 GROUPES', '≥ 3 GROUPES'],
    notes: [
      'Une référence connue est une valeur théorique de la population, pas l’estimation tirée d’un autre échantillon.',
      'Deux groupes : deux séries d’observations, chacune estimée sur un échantillon.',
      'Trois groupes ou plus : on ne peut plus utiliser un Z ou un T de comparaison de deux paramètres.',
    ],
  },
  series: {
    question: 'Comment sont les séries ?',
    options: ['Indépendantes', 'Appariées'],
    stamps: ['INDÉPENDANTES', 'APPARIÉES'],
    notes: [
      'Indépendantes : des sujets différents dans chaque groupe.',
      'Appariées : les mêmes sujets mesurés deux fois, ou des paires formées à l’avance (jumeaux, appariement).',
    ],
  },
  side: {
    question: 'Bilatéral ou unilatéral ?',
    options: ['≠ · bilatéral (z_α = 1,96)', '< · unilatéral (z_2α = 1,645)', '> · unilatéral (z_2α = 1,645)'],
    stamps: ['≠ BILATÉRAL', '< UNILATÉRAL', '> UNILATÉRAL'],
    notes: [
      'Bilatéral : on cherche une différence dans un sens ou dans l’autre (« différent », « la même »).',
      'Unilatéral : un seul sens est recherché (« plus faible », « diminue »).',
      'Unilatéral : un seul sens est recherché (« plus souvent », « augmente »).',
    ],
  },
};

export const conditionsQuestion = 'Les conditions sont-elles remplies ?';
export const testQuestion = 'Quel test tamponner ?';

export type MapNode = 'z1p' | 'z2p' | 'fisher' | 'chi2h' | 'chi2a' | 'mcnemar' | 't1m' | 'z2m' | 't2m' | 'tapp'
  | 'pearson' | 'pente' | 'ordonnee' | 'logit' | 'kappa' | 'fleiss' | 'bland' | 'km' | 'logrank' | 'cox'
  | 'beta' | 'normal' | 'simul' | 'credib';

export type Dossier = {
  id: string; level: number; topic: number; researcher: number; title: string; text: string; twin?: string;
  doors: Door[]; test: string; trap?: string; source?: string; map: MapNode; pair?: string;
};

const but = (answer: number, why: string): Door => ({ kind: 'but', answer, why });
const param = (answer: number, why: string): Door => ({ kind: 'param', answer, why });
const compare = (answer: number, why: string): Door => ({ kind: 'compare', answer, why });
const series = (answer: number, why: string): Door => ({ kind: 'series', answer, why });
const side = (answer: number, why: string, options?: string[]): Door => ({ kind: 'side', answer, why, options });
// Pour les portes suivantes, la bonne réponse est toujours la première option ; l’ordre est mélangé à l’affichage.
const cond = (stamp: string, why: string, options: string[], question?: string): Door => ({ kind: 'conditions', answer: 0, why, options, stamp, question });
const custom = (question: string, stamp: string, why: string, options: string[]): Door => ({ kind: 'custom', answer: 0, question, why, options, stamp });
const test = (stamp: string, why: string, options: string[]): Door => ({ kind: 'test', answer: 0, why, options, stamp });

type Draft = Omit<Dossier, 'level' | 'topic' | 'test'> & { topic?: number };
const make = (level: number, items: Draft[]): Dossier[] => items.map(item => ({
  topic: level, ...item, level, test: item.doors[item.doors.length - 1].stamp!,
}));

const proportionConditions = (good: string) => [good, 'Non : un effectif calculé est < 5 → test exact de Fisher', 'Inutile de vérifier : n > 30 suffit toujours'];
const censures = (why = 'Une patiente perdue de vue ou vivante en fin d’étude est censurée : elle compte parmi les sujets à risque jusqu’à sa sortie, mais ce n’est pas un événement.') =>
  cond('CENSURES ✓', why, [
    'Ce sont des censures : comptées à risque jusqu’à leur sortie de l’étude',
    'Ce sont des événements, comptés comme des décès',
    'On retire ces patients de l’étude',
  ], 'Comment traiter les sujets sortis sans événement ?');

const bank: Dossier[] = [
  ...make(1, [
    {
      id: 'avc', researcher: 0, title: 'AVC : A contre B « de référence »', source: 'CC1 Q10', map: 'z2p',
      text: 'Dans un essai sur l’AVC, [[24 patients sur 200]] récidivent sous traitement A, contre [[36 sur 180]] sous le traitement B [[« de référence »]]. Les patients ont été [[répartis en deux groupes distincts]]. Les deux traitements ont-ils [[la même efficacité]] ?',
      twin: 'Dans un essai sur l’asthme, [[24 patients sur 200]] font une crise sous le nouvel inhalateur, contre [[36 sur 180]] sous l’inhalateur [[« de référence »]]. Les patients ont été [[répartis en deux groupes distincts]]. Les deux inhalateurs ont-ils [[la même efficacité]] ?',
      trap: 'Le mot « référence » trompe : la proportion du groupe B n’est pas connue, elle vient d’un échantillon de 180 patients.',
      doors: [
        but(0, 'On confronte le taux de récidive de deux traitements.'),
        param(0, 'Récidive oui / non : variable qualitative, résumée par une proportion.'),
        compare(1, 'la proportion du groupe B n’est pas connue : elle est estimée sur un échantillon de 180 patients. « De référence » désigne le traitement habituel, pas une valeur théorique π₀.'),
        series(0, 'Deux groupes de patients différents.'),
        cond('np > 5 ✓', 'Avec la proportion commune p = 60/380 ≈ 0,16 : 200 × 0,16 ≈ 32 et 180 × 0,16 ≈ 28, et les complémentaires sont aussi > 5.',
          proportionConditions('Oui : tous les effectifs calculés n·p et n·(1 − p) dépassent 5')),
        side(0, '« La même efficacité » : on cherche une différence dans un sens ou dans l’autre.'),
        test('Z · 2 PROPORTIONS', 'Deux proportions observées, séries indépendantes, grands effectifs : Z de comparaison de deux proportions observées.', [
          'Z de comparaison de deux proportions observées', 'Z de comparaison d’une proportion à une référence π₀', 'χ² de McNemar', 'Test exact de Fisher']),
      ],
    },
    {
      id: 'mcnemar', researcher: 1, title: '150 patients reçoivent A et B', source: 'CC1 Ex5', map: 'mcnemar',
      text: '[[150 patients]] reçoivent [[successivement A puis B]]. [[17 sont améliorés par A seul]], [[7 par B seul]] ; les autres réagissent de la même façon aux deux traitements. Les deux traitements ont-ils [[la même efficacité]] ?',
      twin: '[[150 patients]] migraineux testent [[successivement deux antalgiques]], A puis B. [[17 sont soulagés par A seul]], [[7 par B seul]] ; les autres réagissent de la même façon aux deux. Les deux antalgiques ont-ils [[la même efficacité]] ?',
      trap: 'Mêmes sujets, donc séries appariées : le Z de deux proportions indépendantes est faux.',
      doors: [
        but(0, 'On compare l’efficacité de deux traitements.'),
        param(0, 'Amélioré oui / non : on compare des proportions d’améliorés.'),
        compare(1, 'On compare la proportion d’améliorés sous A et sous B : deux séries de mesures, pas une valeur théorique.'),
        series(1, 'Les mêmes 150 patients reçoivent A et B : chaque patient est son propre témoin.'),
        cond('DISCORDANTES ✓', 'Pour McNemar, seules les paires discordantes comptent : (17 + 7) / 2 = 12 > 5.', [
          'Oui : effectif attendu des paires discordantes (17 + 7) / 2 = 12 > 5',
          'Non : il faut n·p > 5 dans deux groupes indépendants de 150',
          'Oui car n = 150 > 30, il n’y a rien d’autre à vérifier']),
        side(0, '« La même efficacité » : différence dans un sens ou dans l’autre.'),
        test('McNEMAR · 1 ddl', 'Deux proportions sur séries appariées : χ² de McNemar à 1 ddl, calculé sur les paires discordantes.', [
          'χ² de McNemar à 1 ddl', 'Z de comparaison de deux proportions observées', 'χ² d’homogénéité à 1 ddl', 'Test exact de Fisher']),
      ],
    },
    {
      id: 'fisher', researcher: 3, title: 'Pansement : 6 contre 4', map: 'fisher',
      text: 'Une interne teste un nouveau pansement : [[6 patients]] dans le groupe pansement, [[4 autres]] dans le groupe témoin. Elle note pour chacun [[cicatrisé : oui ou non]] (5 sur 6 contre 1 sur 4). La cicatrisation [[diffère-t-elle]] entre les deux groupes ?',
      twin: 'Un kiné teste une nouvelle orthèse : [[6 patients]] avec orthèse, [[4 autres]] sans. Il note pour chacun [[douleur disparue : oui ou non]] (5 sur 6 contre 1 sur 4). Le résultat [[diffère-t-il]] entre les deux groupes ?',
      trap: 'Les effectifs calculés sont < 5 : le test Z (ou le χ²) ne s’applique pas.',
      doors: [
        but(0, 'On compare deux groupes.'),
        param(0, 'Cicatrisé oui / non : proportion.'),
        compare(1, 'Groupe pansement contre groupe témoin.'),
        series(0, 'Des patients différents dans chaque groupe.'),
        cond('np < 5 ✗', 'Avec 10 patients au total, n·p et n·(1 − p) ne peuvent pas tous dépasser 5 : l’approximation normale (Z ou χ²) est interdite.', [
          'Non : des effectifs calculés sont < 5, l’approximation normale est interdite',
          'Oui : n·p > 5 dans les deux groupes',
          'Oui, car les groupes sont tirés au sort']),
        side(0, '« Diffère-t-elle » : dans un sens ou dans l’autre.'),
        test('FISHER EXACT', 'Petits effectifs, deux proportions indépendantes : test exact de Fisher.', [
          'Test exact de Fisher', 'Z de comparaison de deux proportions observées', 'χ² d’homogénéité à 1 ddl', 'χ² de McNemar']),
      ],
    },
    {
      id: 'reference', researcher: 7, title: 'Ouvriers hypertendus', map: 'z1p',
      text: 'Dans la population générale, la prévalence de l’hypertension est [[connue : π₀ = 30 %]]. Dans [[un échantillon de 400 ouvriers]] du bâtiment, [[140 sont hypertendus]]. Les ouvriers sont-ils [[plus souvent hypertendus]] ?',
      twin: 'En France, la prévalence de l’obésité est [[connue : π₀ = 30 %]] chez les adultes de la région. Dans [[un échantillon de 400 chauffeurs routiers]], [[140 sont obèses]]. Les chauffeurs sont-ils [[plus souvent obèses]] ?',
      trap: 'Ici la référence est vraiment connue : un seul échantillon, comparé à π₀.',
      doors: [
        but(0, 'On confronte la proportion des ouvriers à celle de la population.'),
        param(0, 'Hypertendu oui / non : proportion.'),
        compare(0, 'π₀ = 30 % est une valeur connue de la population, pas l’estimation d’un second échantillon.'),
        cond('nπ₀ > 5 ✓', 'Pour comparer à une référence, on vérifie avec π₀ : 400 × 0,30 = 120 et 400 × 0,70 = 280.', [
          'Oui : n·π₀ = 120 et n·(1 − π₀) = 280, tous deux > 5',
          'Non : 140 < 400, l’échantillon est trop petit',
          'Il faut vérifier des effectifs attendus eᵢⱼ dans un tableau 2 × 2']),
        side(2, '« Plus souvent » : un seul sens, test unilatéral, seuil z_2α = 1,645 à 5 %.'),
        test('Z · 1 PROPORTION', 'Une proportion observée comparée à une proportion théorique : Z de conformité.', [
          'Z de comparaison d’une proportion observée à une proportion théorique', 'Z de comparaison de deux proportions observées', 'χ² d’homogénéité', 'Test exact de Fisher']),
      ],
    },
    {
      id: 'homogeneite', researcher: 7, title: 'Vaccination dans trois hôpitaux', map: 'chi2h',
      text: 'Une épidémiologiste compare le taux de [[vaccination antigrippale]] des soignants de [[trois hôpitaux]] : [[120, 150 et 130 soignants]] interrogés. Les [[effectifs attendus sont tous supérieurs à 5]]. Les taux de vaccination sont-ils [[identiques]] ?',
      twin: 'Un pharmacien compare le taux d’[[observance]] des patients de [[trois officines]] : [[120, 150 et 130 patients]] interrogés. Les [[effectifs attendus sont tous supérieurs à 5]]. Les taux d’observance sont-ils [[identiques]] ?',
      trap: 'Trois proportions à comparer en même temps : le Z ne compare que deux proportions.',
      doors: [
        but(0, 'On compare des taux entre établissements.'),
        param(0, 'Vacciné oui / non : proportion.'),
        compare(2, 'Trois proportions à comparer en même temps : le Z ne compare que deux proportions.'),
        series(0, 'Des soignants différents dans chaque hôpital.'),
        cond('eᵢⱼ > 5 ✓', 'Pour le χ², la condition porte sur les effectifs théoriques (attendus) eᵢⱼ, tous > 5.', [
          'Oui : tous les effectifs attendus eᵢⱼ sont > 5',
          'Non : il faut n > 30 dans chaque case',
          'Non : 3 groupes imposent un test exact']),
        test('χ² HOMOG. · 2 ddl', 'Tableau 3 × 2 : ddl = (3 − 1)(2 − 1) = 2. Le χ² ne teste que l’hypothèse « différent », sans sens.', [
          'χ² d’homogénéité à (3 − 1)(2 − 1) = 2 ddl', 'Z de comparaison de deux proportions', 'χ² d’ajustement à 3 ddl', 'χ² de McNemar']),
      ],
    },
    {
      id: 'mendel', researcher: 2, title: 'Croisement 9/3/3/1', map: 'chi2a',
      text: 'Selon les lois de Mendel, un croisement donne quatre phénotypes en proportions [[théoriques 9/16, 3/16, 3/16 et 1/16]]. Une biologiste observe [[160 descendants]] répartis en [[4 phénotypes]]. Ses observations sont-elles [[conformes à la répartition théorique]] ?',
      twin: 'Un modèle génétique prévoit quatre génotypes en proportions [[théoriques 9/16, 3/16, 3/16 et 1/16]]. Un laboratoire génotype [[160 souris]] réparties en [[4 génotypes]]. Les observations sont-elles [[conformes à la répartition théorique]] ?',
      trap: 'On compare une distribution observée à une distribution connue : c’est un ajustement, pas une homogénéité.',
      doors: [
        but(0, 'On confronte une répartition observée à une répartition attendue.'),
        param(0, 'On compare des fréquences de classes : des proportions.'),
        compare(0, 'La répartition 9/3/3/1 est théorique : c’est une référence connue.'),
        cond('eᵢ > 5 ✓', '160 × 1/16 = 10 > 5 : même la plus petite classe théorique respecte la condition.', [
          'Oui : effectifs théoriques 90, 30, 30 et 10, tous > 5',
          'Non : 1/16 est une proportion trop faible pour tout test',
          'Oui : il suffit que n = 160 > 30']),
        test('χ² AJUST. · 3 ddl', 'Distribution observée contre distribution théorique à 4 classes : χ² d’ajustement à 4 − 1 = 3 ddl.', [
          'χ² d’ajustement à 4 − 1 = 3 ddl', 'χ² d’homogénéité à 3 ddl', 'Z de comparaison d’une proportion à π₀', 'Test exact de Fisher']),
      ],
    },
  ]),

  ...make(2, [
    {
      id: 'dosage', researcher: 2, title: 'Dosage D : malades contre sains', source: 'CC2 2026 Q4-5', map: 'z2m',
      text: 'On dose la protéine D chez [[125 malades]] et chez [[110 sujets sains]], [[deux groupes distincts]]. On compare les [[concentrations moyennes]]. Sont-elles [[différentes]] ?',
      twin: 'On mesure la vitesse de conduction nerveuse chez [[125 diabétiques]] et chez [[110 non-diabétiques]], [[deux groupes distincts]]. On compare les [[vitesses moyennes]]. Sont-elles [[différentes]] ?',
      trap: 'Si ddl > 30, Student se confond avec la loi normale : Z ou T à 233 ddl donnent la même conclusion.',
      doors: [
        but(0, 'On compare deux populations.'),
        param(1, 'Une concentration est quantitative : on compare des moyennes.'),
        compare(1, 'Malades contre sains : deux échantillons.'),
        series(0, 'Les malades et les sujets sains sont des personnes différentes.'),
        cond('n > 30 ✓', 'Grands échantillons : la moyenne suit approximativement une loi normale, quelle que soit la loi de D.', [
          'Oui : nA = 125 et nB = 110, tous deux > 30 → loi normale',
          'Non : il faut d’abord prouver que D suit une loi normale',
          'Non : il faut vérifier n·p > 5']),
        side(0, '« Différentes » : bilatéral.'),
        test('Z · 2 MOYENNES', 'Deux moyennes, séries indépendantes, n > 30 : Z de comparaison de deux moyennes, équivalent au T à 125 + 110 − 2 = 233 ddl.', [
          'Z de comparaison de deux moyennes (ou T à 233 ddl)', 'T de Student à 125 − 1 = 124 ddl', 'T sur séries appariées', 'Z de comparaison d’une moyenne à μ₀']),
      ],
    },
    {
      id: 'student2', researcher: 1, title: 'Deux antihypertenseurs, 12 et 10 patients', map: 't2m',
      text: 'Un pharmacien compare la [[pression artérielle moyenne]] sous deux antihypertenseurs : [[12 patients sous A]], [[10 autres patients sous B]]. La pression suit une [[loi normale]] et les [[variances sont supposées égales]]. Les deux traitements ont-ils [[le même effet moyen]] ?',
      twin: 'Une diététicienne compare la [[perte de poids moyenne]] sous deux régimes : [[12 patients sous A]], [[10 autres patients sous B]]. La perte de poids suit une [[loi normale]] et les [[variances sont supposées égales]]. Les deux régimes ont-ils [[le même effet moyen]] ?',
      trap: 'Petits effectifs : Student exige la normalité et l’égalité des variances (homoscédasticité).',
      doors: [
        but(0, 'On compare deux traitements.'),
        param(1, 'Pression artérielle : variable quantitative, on compare des moyennes.'),
        compare(1, 'Groupe A contre groupe B.'),
        series(0, 'Des patients différents dans chaque groupe.'),
        cond('NORMALE + σ² ÉGALES', 'Avec n < 30, Student n’est valable que si la variable est normale dans chaque groupe et si les variances sont égales.', [
          'Petits effectifs : normalité et égalité des variances nécessaires, ici supposées',
          'Oui : n > 30, aucune condition à vérifier',
          'Non : petits effectifs, seul un test exact est possible']),
        side(0, '« Le même effet » : bilatéral.'),
        test('T · 20 ddl', 'Deux moyennes, petits effectifs indépendants : T de Student à 12 + 10 − 2 = 20 ddl.', [
          'T de Student à 12 + 10 − 2 = 20 ddl', 'Z de comparaison de deux moyennes', 'T apparié à 11 ddl', 'T de Student à 12 − 1 = 11 ddl']),
      ],
    },
    {
      id: 'avantapres', researcher: 6, title: 'Cholestérol avant et après régime', map: 'tapp',
      text: 'Chez [[50 patients]], on mesure le cholestérol [[avant puis après]] 3 mois de régime. Le régime [[fait-il baisser]] le [[cholestérol moyen]] ?',
      twin: 'Chez [[50 patients]], on mesure la tension artérielle [[avant puis après]] 3 mois de marche quotidienne. La marche [[fait-elle baisser]] la [[tension moyenne]] ?',
      trap: 'Mêmes patients mesurés deux fois : on travaille sur les différences individuelles.',
      doors: [
        but(0, 'On compare deux séries de mesures.'),
        param(1, 'Cholestérol : quantitatif, moyenne.'),
        compare(1, 'Deux séries de mesures (avant et après) comparées entre elles.'),
        series(1, 'Les mêmes patients sont mesurés deux fois : on calcule pour chacun la différence, et on compare la moyenne des différences à 0.'),
        cond('n > 30 ✓', '50 différences : la moyenne des différences suit une loi normale.', [
          'Oui : 50 différences, n > 30 → loi normale pour leur moyenne',
          'Non : il faut n > 30 dans deux groupes indépendants',
          'Non : il faut n·p > 5']),
        side(1, '« Faire baisser » : on cherche μ_après < μ_avant, un seul sens. Unilatéral, z_2α = 1,645.', ['μ_après ≠ μ_avant · bilatéral (z_α)', 'μ_après < μ_avant · unilatéral (z_2α)', 'μ_après > μ_avant · unilatéral (z_2α)']),
        test('APPARIÉ · d̄ vs 0', 'Séries appariées : Z (n > 30) sur la moyenne des différences, comparée à 0.', [
          'Z sur la moyenne des différences, comparée à 0', 'Z de comparaison de deux moyennes indépendantes', 'T à 50 + 50 − 2 = 98 ddl', 'χ² de McNemar']),
      ],
    },
    {
      id: 'temoins', researcher: 6, title: '50 patients et 50 témoins', pair: 'jumeaux', map: 'z2m',
      text: '[[50 patients]] suivent un régime pendant 3 mois ; [[50 autres patients]] servent de témoins. On compare le [[cholestérol moyen]] des deux groupes. Le régime le [[fait-il baisser]] ?',
      twin: '[[50 patients]] font de la marche quotidienne pendant 3 mois ; [[50 autres patients]] servent de témoins. On compare la [[tension moyenne]] des deux groupes. La marche la [[fait-elle baisser]] ?',
      trap: 'Dossier jumeau : un seul mot change, « autres ». Les groupes sont indépendants.',
      doors: [
        but(0, 'On compare deux groupes.'),
        param(1, 'Cholestérol : moyenne.'),
        compare(1, 'Régime contre témoins.'),
        series(0, '« 50 autres patients » : des sujets différents, aucun lien entre un patient du groupe régime et un témoin.'),
        cond('n > 30 ✓', '50 sujets dans chaque groupe : n > 30, loi normale.', [
          'Oui : 50 > 30 dans chaque groupe → loi normale',
          'Non : il faut que les 100 patients soient les mêmes',
          'Non : il faut n·p > 5']),
        side(1, '« Faire baisser » : un seul sens, unilatéral.', ['μ_régime ≠ μ_témoin · bilatéral (z_α)', 'μ_régime < μ_témoin · unilatéral (z_2α)', 'μ_régime > μ_témoin · unilatéral (z_2α)']),
        test('Z · 2 MOYENNES', 'Deux moyennes indépendantes, n > 30 : Z de comparaison de deux moyennes.', [
          'Z de comparaison de deux moyennes indépendantes', 'Z sur la moyenne des différences, comparée à 0', 'T apparié à 49 ddl', 'χ² d’homogénéité']),
      ],
    },
    {
      id: 'jumeaux', researcher: 6, title: '50 paires de jumeaux', pair: 'temoins', map: 'tapp',
      text: '[[50 paires de jumeaux]] : dans chaque paire, un jumeau suit un régime pendant 3 mois, [[l’autre sert de témoin]]. On compare le [[cholestérol moyen]]. Le régime le [[fait-il baisser]] ?',
      twin: '[[50 paires de jumeaux]] : dans chaque paire, un jumeau fait de la marche quotidienne, [[l’autre sert de témoin]]. On compare la [[tension moyenne]]. La marche la [[fait-elle baisser]] ?',
      trap: 'Dossier jumeau : « paires de jumeaux » rend les séries appariées.',
      doors: [
        but(0, 'On compare deux traitements.'),
        param(1, 'Cholestérol : moyenne.'),
        compare(1, 'Régime contre témoin.'),
        series(1, 'Les paires sont formées à l’avance : chaque jumeau a son témoin. On compare les différences intra-paire à 0.'),
        cond('n > 30 ✓', '50 différences intra-paire : n > 30.', [
          'Oui : 50 différences intra-paire, n > 30',
          'Non : il faut 100 sujets indépendants',
          'Non : il faut n·p > 5']),
        side(1, '« Faire baisser » : unilatéral.', ['μ_régime ≠ μ_témoin · bilatéral (z_α)', 'μ_régime < μ_témoin · unilatéral (z_2α)', 'μ_régime > μ_témoin · unilatéral (z_2α)']),
        test('APPARIÉ · d̄ vs 0', 'Paires de jumeaux : Z sur la moyenne des 50 différences, comparée à 0.', [
          'Z sur la moyenne des différences, comparée à 0', 'Z de comparaison de deux moyennes indépendantes', 'T à 98 ddl', 'χ² de McNemar']),
      ],
    },
    {
      id: 'glycemie', researcher: 6, title: 'Corticoïdes et glycémie', map: 't1m',
      text: 'La glycémie à jeun moyenne de la population est [[connue : μ₀ = 5,0 mmol/L]]. Chez [[16 patients]] sous corticoïdes, la glycémie, [[supposée normale]], a une moyenne de 5,6 mmol/L. Les corticoïdes [[modifient-ils]] la glycémie ?',
      twin: 'La natrémie moyenne de la population est [[connue : μ₀ = 140 mmol/L]]. Chez [[16 patients]] sous diurétiques, la natrémie, [[supposée normale]], a une moyenne de 137 mmol/L. Les diurétiques [[modifient-ils]] la natrémie ?',
      trap: 'Petit échantillon : variance estimée et normalité supposée, donc Student à n − 1 ddl.',
      doors: [
        but(0, 'On compare un groupe à la population.'),
        param(1, 'Glycémie : moyenne.'),
        compare(0, 'μ₀ = 5,0 mmol/L est une valeur connue de la population.'),
        cond('NORMALE · n < 30', 'n = 16 < 30 : il faut supposer la normalité, et la variance est estimée sur l’échantillon.', [
          'n = 16 < 30 : normalité supposée, variance estimée → Student',
          'n > 30 : loi normale sans condition',
          'Non : petit échantillon, aucun test possible']),
        side(0, '« Modifient-ils » : dans un sens ou dans l’autre.'),
        test('T · 15 ddl', 'Une moyenne comparée à μ₀, petit échantillon normal : T de Student à 16 − 1 = 15 ddl.', [
          'T de Student à 16 − 1 = 15 ddl', 'Z de comparaison à μ₀', 'T de Student à 16 − 2 = 14 ddl', 'T apparié']),
      ],
    },
  ]),

  ...make(3, [
    {
      id: 'hormone', researcher: 6, title: 'Hormone à 8 h et à 20 h', map: 'pearson',
      text: 'Une hormone est dosée [[à 8 h puis à 20 h]] chez [[30 patients]]. L’endocrinologue veut savoir si les deux dosages sont [[corrélés]].',
      twin: 'Le cortisol salivaire est mesuré [[au réveil puis au coucher]] chez [[30 étudiants]]. Le chercheur veut savoir si les deux mesures sont [[corrélées]].',
      doors: [
        but(1, 'On cherche si deux variables quantitatives varient ensemble.'),
        param(2, 'Liaison entre deux variables quantitatives : coefficient de corrélation r.'),
        cond('BINORMAL ✓', 'Le test de r suppose un couple de variables normal (binormal) ; on teste r = 0 à n − 2 ddl.', [
          'On suppose le couple de variables normal (binormal)',
          'Il faut que les deux dosages aient la même moyenne',
          'Il faut des effectifs attendus eᵢⱼ > 5']),
        side(0, '« Corrélés » sans sens précisé : r ≠ 0, bilatéral.', ['r ≠ 0 · bilatéral', 'r < 0 · unilatéral', 'r > 0 · unilatéral']),
        test('PEARSON · 28 ddl', 'Test du coefficient de corrélation de Pearson : T à 30 − 2 = 28 ddl.', [
          'T de Pearson à 30 − 2 = 28 ddl', 'T apparié à 29 ddl', 'Bland & Altman', 'Kappa de Cohen']),
      ],
    },
    {
      id: 'concordance', researcher: 2, title: 'Deux automates concordent-ils ?', source: 'CC2 2026 Q19', map: 'bland',
      text: 'Deux automates mesurent [[la même hormone]] sur [[les mêmes 30 échantillons]]. La biologiste veut savoir si les deux automates [[donnent les mêmes valeurs]] et peuvent être utilisés [[l’un à la place de l’autre]].',
      twin: 'Deux tensiomètres mesurent [[la pression artérielle]] des [[mêmes 30 patients]]. Le cardiologue veut savoir si les deux appareils [[donnent les mêmes valeurs]] et peuvent être utilisés [[l’un à la place de l’autre]].',
      trap: 'Corrélation et concordance ne sont pas la même chose : deux appareils peuvent être très corrélés avec un décalage systématique.',
      doors: [
        but(2, 'On vérifie si deux méthodes de mesure sont interchangeables : c’est un accord, pas une liaison.'),
        custom('Quelle est la nature des mesures ?', 'QUANTITATIF', 'Des concentrations : mesures quantitatives continues.', [
          'Quantitatives (mesures continues)', 'Qualitatives (catégories)', 'Délais avec censures']),
        test('BLAND & ALTMAN', 'La concordance de deux mesures quantitatives se juge sur leurs différences : biais moyen et limites d’agrément (± 1,96 écart-type).', [
          'Bland & Altman', 'Corrélation de Pearson', 'Kappa de Cohen', 'Test de la pente']),
      ],
    },
    {
      id: 'hba1c', researcher: 6, title: 'Glycémie et HbA1c chez 8 patients', map: 'pearson',
      text: 'Chez [[8 patients]] diabétiques, on mesure [[la glycémie à jeun]] et [[l’HbA1c]]. Ces deux variables sont-elles [[liées]] ?',
      twin: 'Chez [[8 sportifs]], on mesure [[la VO₂ max]] et [[la fréquence cardiaque de repos]]. Ces deux variables sont-elles [[liées]] ?',
      trap: 'Petit effectif : il faut supposer la normalité, et lire la table à n − 2 = 6 ddl.',
      doors: [
        but(1, 'Deux variables quantitatives mesurées chez les mêmes patients.'),
        param(2, 'Liaison : coefficient de corrélation.'),
        cond('NORMALITÉ SUPPOSÉE', 'Avec 8 patients, on ne peut tester r que si le couple de variables est supposé normal.', [
          'Petit effectif : il faut supposer le couple binormal',
          'Oui : n > 30, aucune condition',
          'Il faut n·p > 5']),
        side(0, '« Liées » sans sens : bilatéral.', ['r ≠ 0 · bilatéral', 'r < 0 · unilatéral', 'r > 0 · unilatéral']),
        test('PEARSON · 6 ddl', 'Test de r : T à 8 − 2 = 6 ddl.', [
          'T de Pearson à 8 − 2 = 6 ddl', 'T de Pearson à 8 − 1 = 7 ddl', 'T apparié à 7 ddl', 'Bland & Altman']),
      ],
    },
    {
      id: 'pente', researcher: 4, title: 'Clairance et âge', map: 'pente',
      text: 'Un néphrologue étudie [[la clairance de la créatinine]] en fonction de [[l’âge]] chez [[40 patients]]. Il veut savoir si la clairance [[diminue avec l’âge]], et [[de combien par an]].',
      twin: 'Un pneumologue étudie [[le VEMS]] en fonction de [[l’âge]] chez [[40 patients]]. Il veut savoir si le VEMS [[diminue avec l’âge]], et [[de combien par an]].',
      doors: [
        but(1, 'On explique une variable quantitative par une autre.'),
        param(2, '« De combien par an » : c’est la pente b de la droite de régression.'),
        cond('RÉSIDUS NORMAUX', 'Le test de la pente suppose des résidus normaux, de variance constante autour de la droite.', [
          'Résidus normaux et de variance constante autour de la droite',
          'Il faut n·p > 5',
          'Les deux variables doivent avoir la même moyenne']),
        side(1, '« Diminue » : pente < 0, unilatéral.', ['pente ≠ 0 · bilatéral', 'pente < 0 · unilatéral', 'pente > 0 · unilatéral']),
        test('PENTE · 38 ddl', 'Test de la pente : T à 40 − 2 = 38 ddl.', [
          'Test de la pente à 40 − 2 = 38 ddl', 'T de Pearson à 39 ddl', 'Régression logistique', 'Bland & Altman']),
      ],
    },
    {
      id: 'logistique', researcher: 7, title: 'Facteurs de l’infarctus', map: 'logit',
      text: 'Une épidémiologiste cherche si [[le tabac, l’âge et l’IMC]] expliquent la survenue d’un [[infarctus (oui / non)]] chez [[800 patients]]. Elle veut [[un OR ajusté]] pour chaque facteur.',
      twin: 'Un chirurgien cherche si [[l’âge, le diabète et la durée opératoire]] expliquent la survenue d’une [[infection (oui / non)]] chez [[800 opérés]]. Il veut [[un OR ajusté]] pour chaque facteur.',
      trap: 'Variable à expliquer binaire et plusieurs facteurs : régression logistique, pas régression linéaire.',
      doors: [
        but(1, 'On explique une variable par plusieurs autres : modèle de régression.'),
        custom('Quelle est la variable à expliquer ?', 'BINAIRE', 'Infarctus oui / non : variable qualitative binaire.', [
          'Qualitative binaire (oui / non)', 'Quantitative continue', 'Un délai avec censures']),
        test('RÉG. LOGISTIQUE', 'Variable binaire expliquée par plusieurs facteurs : régression logistique, qui donne des OR ajustés.', [
          'Régression logistique (OR ajustés)', 'Régression linéaire multiple', 'Modèle de Cox', 'χ² d’homogénéité']),
      ],
    },
    {
      id: 'kappa', researcher: 5, title: 'Deux radiologues', map: 'kappa',
      text: 'Deux radiologues lisent [[les mêmes 120 radiographies]] et classent chacune en [[« pneumopathie » ou « normale »]]. Leur lecture [[concorde-t-elle]] au-delà du hasard ?',
      twin: 'Deux anatomopathologistes lisent [[les mêmes 120 biopsies]] et classent chacune en [[« maligne » ou « bénigne »]]. Leur lecture [[concorde-t-elle]] au-delà du hasard ?',
      doors: [
        but(2, 'Deux juges classent les mêmes objets : on mesure leur accord.'),
        custom('Quelle est la nature des mesures ?', 'QUALITATIF', 'Pneumopathie ou normale : classement qualitatif.', [
          'Qualitatives (catégories)', 'Quantitatives (mesures continues)', 'Délais avec censures']),
        custom('Combien de juges ?', '2 JUGES', 'Deux radiologues.', ['2 juges', '3 juges ou plus']),
        test('KAPPA DE COHEN', 'Accord entre 2 juges sur un classement qualitatif, corrigé du hasard : kappa de Cohen.', [
          'Kappa de Cohen', 'Kappa de Fleiss', 'Bland & Altman', 'χ² de McNemar']),
      ],
    },
    {
      id: 'fleiss', researcher: 5, title: 'Quatre dermatologues', map: 'fleiss',
      text: '[[Quatre dermatologues]] classent [[les mêmes 60 photos]] de lésions en [[bénigne, suspecte ou maligne]]. Leur classement est-il [[concordant]] ?',
      twin: '[[Quatre psychiatres]] classent [[les mêmes 60 entretiens]] en [[dépression légère, modérée ou sévère]]. Leur classement est-il [[concordant]] ?',
      doors: [
        but(2, 'Plusieurs juges classent les mêmes lésions : accord.'),
        custom('Quelle est la nature des mesures ?', 'QUALITATIF', 'Trois catégories : classement qualitatif.', [
          'Qualitatives (catégories)', 'Quantitatives (mesures continues)', 'Délais avec censures']),
        custom('Combien de juges ?', '≥ 3 JUGES', 'Quatre dermatologues : plus de deux juges.', ['3 juges ou plus', '2 juges']),
        test('KAPPA DE FLEISS', 'Accord entre plus de deux juges : kappa de Fleiss.', [
          'Kappa de Fleiss', 'Kappa de Cohen', 'Bland & Altman', 'χ² d’homogénéité']),
      ],
    },
  ]),

  ...make(4, [
    {
      id: 'kaplan', researcher: 5, title: 'Survie après chirurgie du sein', map: 'km',
      text: 'Une oncologue suit [[90 patientes]] après chirurgie d’un cancer du sein. Certaines sont [[perdues de vue]], d’autres [[toujours en vie en fin d’étude]]. Elle veut [[estimer la probabilité de survie]] à 5 ans.',
      twin: 'Un hématologue suit [[90 patients]] greffés de moelle. Certains sont [[perdus de vue]], d’autres [[toujours en vie en fin d’étude]]. Il veut [[estimer la probabilité de survie]] à 5 ans.',
      trap: 'Kaplan-Meier estime une courbe : ce n’est pas un test.',
      doors: [
        but(3, 'Délai jusqu’au décès, avec des censures : analyse de survie.'),
        param(3, 'On décrit la probabilité d’être encore en vie au cours du temps.'),
        custom('Que cherche-t-on ?', '1 GROUPE', 'Un seul groupe : on estime une courbe, on ne compare rien.', [
          'Estimer une courbe dans un seul groupe', 'Comparer 2 groupes', 'Comparer 3 groupes ou plus']),
        censures(),
        test('KAPLAN-MEIER', 'Estimation de la fonction de survie avec censures : Kaplan-Meier. Ce n’est pas un test.', [
          'Kaplan-Meier (estimation, pas un test)', 'Log-rank à 1 ddl', 'Modèle de Cox', 'Z de comparaison de deux proportions']),
      ],
    },
    {
      id: 'logrank', researcher: 6, title: '200 diabétiques suivis 24 mois', map: 'logrank',
      text: '[[200 diabétiques]] sont répartis en [[2 groupes]] (nouvel antidiabétique ou traitement usuel) et [[suivis 24 mois]] jusqu’à une complication. Il y a [[des censures]]. Les deux courbes de survie [[sont-elles différentes]] ?',
      twin: '[[200 insuffisants cardiaques]] sont répartis en [[2 groupes]] (nouveau traitement ou traitement usuel) et [[suivis 24 mois]] jusqu’à une hospitalisation. Il y a [[des censures]]. Les deux courbes de survie [[sont-elles différentes]] ?',
      trap: 'Les censures ne sont pas des événements.',
      doors: [
        but(3, 'Délai jusqu’à une complication, avec censures.'),
        param(3, 'On compare des fonctions de survie.'),
        custom('Que cherche-t-on ?', '2 GROUPES', 'Deux traitements : on compare deux courbes.', [
          'Comparer 2 groupes', 'Estimer une courbe dans un seul groupe', 'Comparer 3 groupes ou plus']),
        censures('Un patient sans complication à 24 mois, ou perdu de vue, est censuré : il n’est pas compté comme un événement.'),
        test('LOG-RANK · 1 ddl', 'Comparaison de 2 courbes de survie : log-rank, χ² à 2 − 1 = 1 ddl.', [
          'Log-rank (χ² à 2 − 1 = 1 ddl)', 'Kaplan-Meier seul', 'Z sur les proportions de complications à 24 mois', 'Régression logistique']),
      ],
    },
    {
      id: 'cox', researcher: 6, title: 'Même étude : quantifier l’effet', map: 'cox',
      text: 'Même étude chez les 200 diabétiques : le diabétologue veut maintenant [[quantifier l’effet]] du traitement par un [[hazard ratio]], [[ajusté sur l’âge et l’HbA1c]].',
      twin: 'Même étude chez les 200 insuffisants cardiaques : le cardiologue veut maintenant [[quantifier l’effet]] du traitement par un [[hazard ratio]], [[ajusté sur l’âge et la fraction d’éjection]].',
      trap: 'Le log-rank compare des courbes ; seul Cox donne un HR ajusté.',
      doors: [
        but(3, 'Toujours un délai avec censures.'),
        custom('Que veut-on obtenir ?', 'HR AJUSTÉ', 'Un hazard ratio ajusté sur d’autres variables.', [
          'Un HR ajusté sur d’autres variables', 'Une p-value de comparaison des courbes', 'Une probabilité de survie à 24 mois']),
        cond('RISQUES PROP. ✓', 'Le modèle de Cox suppose des risques proportionnels : le HR est constant au cours du temps.', [
          'Risques proportionnels : le HR est constant dans le temps',
          'Les délais suivent une loi normale',
          'Il ne doit y avoir aucune censure'], 'Quelle hypothèse le modèle suppose-t-il ?'),
        test('COX · HR', 'HR ajusté sur des covariables : modèle de Cox.', [
          'Modèle de Cox', 'Log-rank', 'Régression logistique', 'Kaplan-Meier']),
      ],
    },
    {
      id: 'chimio', researcher: 5, title: 'Trois protocoles de chimiothérapie', map: 'logrank',
      text: 'Trois protocoles de chimiothérapie sont comparés chez [[150 patients]], en [[3 groupes]] de 50, sur le [[délai jusqu’à la rechute]]. Certains patients n’ont [[pas rechuté en fin d’étude]]. Les délais [[diffèrent-ils]] ?',
      twin: 'Trois techniques de pontage sont comparées chez [[150 patients]], en [[3 groupes]] de 50, sur le [[délai jusqu’à la réocclusion]]. Certains patients n’ont [[pas eu de réocclusion en fin d’étude]]. Les délais [[diffèrent-ils]] ?',
      trap: 'Log-rank à k − 1 ddl : avec 3 groupes, 2 ddl.',
      doors: [
        but(3, 'Délai jusqu’à la rechute, avec censures.'),
        param(3, 'Fonctions de survie sans rechute.'),
        custom('Que cherche-t-on ?', '3 GROUPES', 'Trois protocoles à comparer.', [
          'Comparer 3 groupes ou plus', 'Comparer 2 groupes', 'Estimer une courbe dans un seul groupe']),
        censures('Un patient non rechuté en fin d’étude est censuré.'),
        test('LOG-RANK · 2 ddl', 'Log-rank à k − 1 = 3 − 1 = 2 ddl.', [
          'Log-rank à 3 − 1 = 2 ddl', 'Log-rank à 1 ddl', 'χ² d’homogénéité à 2 ddl sur les rechutes', 'Kaplan-Meier']),
      ],
    },
    {
      id: 'deces1an', researcher: 0, title: 'Décès à un an, sans censure', map: 'z2p',
      text: 'Un essai compte [[le nombre de décès à 1 an]] dans deux groupes [[de 100 patients]], [[sans aucune perte de vue]]. On compare [[les proportions de décès]] (18 % contre 30 %). Sont-elles [[différentes]] ?',
      twin: 'Un essai compte [[le nombre de réhospitalisations à 1 an]] dans deux groupes [[de 100 patients]], [[sans aucune perte de vue]]. On compare [[les proportions de réhospitalisation]] (18 % contre 30 %). Sont-elles [[différentes]] ?',
      trap: 'Sans délai ni censure, on revient à une simple comparaison de deux proportions.',
      doors: [
        but(0, 'On ne s’intéresse pas au délai : on compare des taux de décès à une date fixe.'),
        param(0, 'Décédé à 1 an oui / non : proportion.'),
        compare(1, 'Deux groupes de 100 patients.'),
        series(0, 'Des patients différents dans chaque groupe.'),
        cond('np > 5 ✓', 'Proportion commune 0,24 : 100 × 0,24 = 24 et 100 × 0,76 = 76, tous > 5.', proportionConditions('Oui : n·p et n·(1 − p) > 5 dans les deux groupes')),
        side(0, '« Différentes » : bilatéral.'),
        test('Z · 2 PROPORTIONS', 'Deux proportions indépendantes, grands effectifs : Z.', [
          'Z de comparaison de deux proportions observées', 'Log-rank', 'Modèle de Cox', 'Kaplan-Meier']),
      ],
    },
    {
      id: 'lirehr', researcher: 3, title: 'Lire un HR dans un article', map: 'cox',
      text: 'Une interne lit un article : [[HR = 0,70]] pour le traitement, [[IC à 95 % : 0,55 à 0,89]], [[ajusté sur l’âge et le sexe]], dans une étude de survie avec censures.',
      twin: 'Un externe lit un article : [[HR = 0,70]] pour le vaccin, [[IC à 95 % : 0,55 à 0,89]], [[ajusté sur l’âge et le sexe]], dans une étude de survie avec censures.',
      trap: 'Un HR < 1 dont l’IC exclut 1 : risque instantané réduit, de façon significative.',
      doors: [
        but(3, 'Un HR dans une étude de survie avec censures.'),
        custom('Que dit l’intervalle de confiance ?', 'IC ∌ 1', 'L’IC à 95 % (0,55 à 0,89) ne contient pas 1 : l’effet est significatif à 5 %, avec un risque instantané réduit d’environ 30 %.', [
          'Il exclut 1 : risque instantané réduit d’environ 30 %, significatif',
          'Il contient 1 : effet non significatif',
          'Un HR < 1 signifie que le traitement augmente le risque']),
        test('COX · HR', 'Un HR ajusté provient d’un modèle de Cox.', [
          'Modèle de Cox', 'Log-rank', 'Kaplan-Meier', 'Régression logistique']),
      ],
    },
  ]),

  ...make(5, [
    {
      id: 'renal', researcher: 4, title: 'Atteinte rénale et Bêta(14, 108)', source: 'CC2 2026 Q3', map: 'beta',
      text: 'Une publication antérieure résume la fréquence d’atteinte rénale par une loi [[Bêta(14, 108)]]. Le néphrologue observe ensuite [[9 atteintes chez 50 patients]] et veut la [[loi a posteriori]] de cette fréquence.',
      twin: 'Une étude antérieure résume la fréquence d’allergie à un antibiotique par une loi [[Bêta(14, 108)]]. Le pharmacien observe ensuite [[9 allergies chez 50 patients]] et veut la [[loi a posteriori]] de cette fréquence.',
      trap: 'Interprétation subjectiviste de la probabilité : la loi a priori résume une connaissance antérieure.',
      doors: [
        but(4, 'On combine une connaissance antérieure (la publication) avec de nouvelles données.'),
        param(0, 'Fréquence d’atteinte : proportion.'),
        custom('Quelle loi a priori ?', 'A PRIORI BÊTA', 'Une proportion se modélise par une loi Bêta, ici Bêta(14, 108).', [
          'Bêta(14, 108) : loi a priori d’une proportion', 'Normale : loi a priori d’une moyenne', 'Aucune : le bayésien n’en utilise pas']),
        custom('Quelle loi a posteriori ?', 'BÊTA(23, 149)', 'Mise à jour Bêta(a + s, b + t) avec s = 9 atteintes et t = 50 − 9 = 41 non-atteintes.', [
          'Bêta(14 + 9, 108 + 41) = Bêta(23, 149)', 'Bêta(14 + 9, 108 + 50) = Bêta(23, 158)', 'Bêta(9, 41)']),
        test('BAYÉSIEN · BÊTA', 'Approche bayésienne avec a priori Bêta conjugué de la proportion.', [
          'Approche bayésienne, a priori Bêta', 'Z de comparaison d’une proportion à π₀ = 14/122', 'Intervalle de confiance fréquentiste seul', 'χ² d’ajustement']),
      ],
    },
    {
      id: 'normale', researcher: 1, title: 'A priori sur une baisse de PA', map: 'normal',
      text: 'Une étude antérieure suggère que la [[baisse moyenne de pression]] sous un traitement suit une [[loi normale centrée sur 8 mmHg]]. Un nouvel essai mesure la baisse chez [[25 patients]]. On veut [[combiner]] l’information antérieure et les nouvelles données.',
      twin: 'Une étude antérieure suggère que la [[perte de poids moyenne]] sous un régime suit une [[loi normale centrée sur 4 kg]]. Un nouvel essai mesure la perte chez [[25 patients]]. On veut [[combiner]] l’information antérieure et les nouvelles données.',
      doors: [
        but(4, 'Combiner une connaissance antérieure et des données : bayésien.'),
        param(1, 'Baisse de pression : moyenne.'),
        custom('Quelle loi a priori ?', 'A PRIORI NORMAL', 'L’a priori conjugué d’une moyenne est une loi normale.', [
          'Normale : a priori d’une moyenne', 'Bêta : a priori d’une proportion', 'Uniforme sur [0 ; 1]']),
        test('BAYÉSIEN · NORMAL', 'Bayésien avec a priori normal, mis à jour par les données.', [
          'Bayésien, a priori normal mis à jour par les données', 'T de Student à 24 ddl', 'Z de comparaison à μ₀ = 8', 'Bland & Altman']),
      ],
    },
    {
      id: 'uniforme', researcher: 3, title: 'Aucune information préalable', map: 'beta',
      text: 'Sans [[aucune information préalable]], une interne choisit une loi a priori [[uniforme sur [0 ; 1]]] pour la proportion de répondeurs. Elle observe [[12 répondeurs sur 20]].',
      twin: 'Sans [[aucune information préalable]], un externe choisit une loi a priori [[uniforme sur [0 ; 1]]] pour la proportion de guérisons. Il observe [[12 guérisons sur 20]].',
      doors: [
        but(4, 'Loi a priori, puis mise à jour : bayésien.'),
        custom('Quelle loi Bêta correspond à l’uniforme ?', 'BÊTA(1, 1)', 'La loi uniforme sur [0 ; 1] est la loi Bêta(1, 1), a priori non informatif.', [
          'Bêta(1, 1)', 'Bêta(0, 0)', 'Bêta(12, 20)']),
        custom('Quelle loi a posteriori ?', 'BÊTA(13, 9)', 'Bêta(1 + 12, 1 + 8) : s = 12 répondeurs, t = 20 − 12 = 8 non-répondeurs.', [
          'Bêta(13, 9)', 'Bêta(13, 21)', 'Bêta(12, 8)']),
        test('BAYÉSIEN · BÊTA', 'Bayésien, a priori Bêta non informatif.', [
          'Bayésien, a priori Bêta(1, 1)', 'Z de comparaison à π₀ = 0,5', 'Test exact de Fisher', 'χ² d’ajustement']),
      ],
    },
    {
      id: 'simulrr', researcher: 7, title: 'Probabilité que le RR soit < 1', map: 'simul',
      text: 'Chaque groupe d’un essai vaccinal a une [[loi a posteriori Bêta]] pour son risque d’infection. L’épidémiologiste veut la [[probabilité que le risque relatif soit < 1]].',
      twin: 'Chaque bras d’un essai antibiotique a une [[loi a posteriori Bêta]] pour son risque d’échec. Le chercheur veut la [[probabilité que le risque relatif soit < 1]].',
      doors: [
        but(4, 'On part de lois a posteriori : bayésien.'),
        param(0, 'Risques d’infection : proportions.'),
        custom('Comment obtenir la loi du RR ?', 'SIMULATIONS', 'On tire un grand nombre de valeurs π₁ et π₂ dans leurs lois Bêta, on calcule π₁/π₂ à chaque tirage, puis la proportion de tirages < 1.', [
          'Simuler : tirer π₁ et π₂ dans leurs lois Bêta, calculer π₁/π₂', 'Faire un Z sur la différence des proportions', 'Impossible : un RR n’a pas de loi a posteriori']),
        test('SIMUL. · RR', 'Loi a posteriori du RR obtenue par simulations.', [
          'Simulations a posteriori du RR', 'Test exact de Fisher', 'χ² d’homogénéité', 'Régression logistique']),
      ],
    },
    {
      id: 'credib', researcher: 0, title: '« 95 % de chances que… »', map: 'credib',
      text: 'Un chercheur écrit : « il y a [[95 % de chances]] que le vrai taux soit entre 12 et 20 % ». Il a calculé [[un intervalle de confiance fréquentiste]].',
      twin: 'Une thésarde écrit : « la vraie moyenne a [[95 % de chances]] d’être entre 4 et 6 mmol/L ». Elle a calculé [[un intervalle de confiance fréquentiste]].',
      trap: 'Seul un intervalle de crédibilité bayésien autorise la phrase « 95 % de chances que le paramètre soit dans l’intervalle ».',
      doors: [
        but(4, 'La question porte sur l’interprétation d’une probabilité : fréquentiste ou bayésienne.'),
        custom('Cette phrase est-elle correcte ?', 'PHRASE FAUSSE', 'En fréquentiste, le paramètre est fixe : 95 % des intervalles construits ainsi contiennent la vraie valeur. On ne peut pas parler de « chances » pour un intervalle donné.', [
          'Non : un IC fréquentiste ne s’interprète pas ainsi', 'Oui : c’est la définition de l’IC à 95 %']),
        test('CRÉDIBILITÉ', 'Seul un intervalle de crédibilité bayésien s’interprète comme « 95 % de chances que… ».', [
          'Intervalle de crédibilité bayésien', 'Intervalle de confiance fréquentiste', 'Intervalle de fluctuation', 'Test du χ²']),
      ],
    },
    {
      id: 'simuldr', researcher: 1, title: 'Différence de risques et OR', map: 'simul',
      text: 'On dispose des [[lois a posteriori Bêta]] du taux de guérison sous A et sous B. On veut la loi de la [[différence de risques (DR)]] et de l’[[odds ratio (OR)]].',
      twin: 'On dispose des [[lois a posteriori Bêta]] du taux de succès de deux techniques chirurgicales. On veut la loi de la [[différence de risques (DR)]] et de l’[[odds ratio (OR)]].',
      doors: [
        but(4, 'Lois a posteriori : bayésien.'),
        param(0, 'Taux de guérison : proportions.'),
        custom('Comment obtenir ces lois ?', 'SIMULATIONS', 'Comme pour le RR : on simule π_A et π_B, puis on calcule DR = π_A − π_B et OR à chaque tirage.', [
          'Simuler π_A et π_B, puis calculer DR et OR à chaque tirage', 'Additionner les paramètres des deux lois Bêta', 'Faire un χ² sur les effectifs']),
        test('SIMUL. · DR / OR', 'Lois a posteriori de la DR et de l’OR par simulations.', [
          'Simulations a posteriori de la DR et de l’OR', 'Z de comparaison de deux proportions', 'Régression logistique', 'Test exact de Fisher']),
      ],
    },
  ]),

  ...make(6, [
    {
      id: 'b-ref', topic: 1, researcher: 4, title: 'Taux publié de 12 %', map: 'z1p',
      text: 'Le taux d’infection nosocomiale publié au niveau national est [[π₀ = 12 %]], [[valeur considérée comme connue]]. Dans [[un hôpital, 48 infections sur 300 patients]]. Ce taux est-il [[différent]] ?',
      trap: 'Cette fois π₀ est vraiment une valeur théorique connue.',
      doors: [
        compare(0, 'π₀ = 12 % est donnée comme connue : un seul échantillon comparé à une référence.'),
        cond('nπ₀ > 5 ✓', '300 × 0,12 = 36 et 300 × 0,88 = 264, tous deux > 5.', [
          'Oui : n·π₀ = 36 et n·(1 − π₀) = 264', 'Non : 48 < 300', 'Il faut des eᵢⱼ > 5 dans un tableau 3 × 2']),
        side(0, '« Différent » : bilatéral.'),
        test('Z · 1 PROPORTION', 'Z de conformité d’une proportion à π₀.', [
          'Z d’une proportion observée à π₀', 'Z de deux proportions observées', 'χ² d’homogénéité', 'McNemar']),
      ],
    },
    {
      id: 'b-apparie', topic: 2, researcher: 6, title: 'Débit expiratoire avant et après', map: 'tapp',
      text: 'Chez [[40 asthmatiques]], on mesure le débit expiratoire de pointe [[avant puis après]] inhalation d’un bronchodilatateur. Le débit [[augmente-t-il]] ?',
      doors: [
        param(1, 'Débit : moyenne.'),
        series(1, 'Les mêmes patients mesurés deux fois.'),
        side(2, '« Augmente » : μ_après > μ_avant, unilatéral.', ['μ_après ≠ μ_avant · bilatéral (z_α)', 'μ_après < μ_avant · unilatéral (z_2α)', 'μ_après > μ_avant · unilatéral (z_2α)']),
        test('APPARIÉ · d̄ vs 0', '40 différences, n > 30 : Z sur la moyenne des différences comparée à 0.', [
          'Z sur la moyenne des différences, comparée à 0', 'Z de deux moyennes indépendantes', 'T à 78 ddl', 'Pearson à 38 ddl']),
      ],
    },
    {
      id: 'b-rats', topic: 2, researcher: 2, title: '8 rats contre 7 rats', map: 't2m',
      text: 'Le [[poids moyen]] de [[8 rats traités]] est comparé à celui de [[7 rats témoins]]. Le poids suit une [[loi normale]], [[variances égales]].',
      doors: [
        param(1, 'Poids : moyenne.'),
        series(0, 'Deux lots de rats différents.'),
        cond('NORMALE + σ² ÉGALES', 'Petits effectifs : normalité et égalité des variances, données ici.', [
          'Normalité et variances égales, toutes deux supposées', 'n > 30 dans chaque groupe', 'n·p > 5']),
        test('T · 13 ddl', 'T de Student à 8 + 7 − 2 = 13 ddl.', [
          'T de Student à 8 + 7 − 2 = 13 ddl', 'T de Student à 14 ddl', 'Z de deux moyennes', 'T apparié à 7 ddl']),
      ],
    },
    {
      id: 'b-fleiss', topic: 3, researcher: 5, title: 'Trois juges, 50 dossiers', map: 'fleiss',
      text: '[[Trois urgentistes]] classent [[les mêmes 50 dossiers]] en [[« urgent » ou « non urgent »]]. Concordent-ils ?',
      doors: [
        but(2, 'Accord entre juges.'),
        custom('Combien de juges ?', '≥ 3 JUGES', 'Trois urgentistes.', ['3 juges ou plus', '2 juges']),
        test('KAPPA DE FLEISS', 'Plus de deux juges, classement qualitatif : kappa de Fleiss.', [
          'Kappa de Fleiss', 'Kappa de Cohen', 'Bland & Altman', 'McNemar']),
      ],
    },
    {
      id: 'b-survie', topic: 4, researcher: 5, title: 'Deux immunothérapies', map: 'logrank',
      text: 'Deux immunothérapies sont comparées sur le [[délai jusqu’au décès]], avec des [[patients vivants en fin d’étude]]. Les [[deux courbes]] diffèrent-elles ?',
      trap: 'Les patients vivants en fin d’étude sont censurés, pas exclus.',
      doors: [
        but(3, 'Délai jusqu’au décès avec censures.'),
        censures('Un patient vivant en fin d’étude est censuré.'),
        test('LOG-RANK · 1 ddl', 'Deux courbes : log-rank à 1 ddl.', [
          'Log-rank à 1 ddl', 'Kaplan-Meier', 'Z sur les proportions de décès', 'Modèle de Cox seul']),
      ],
    },
    {
      id: 'b-diag', topic: 1, researcher: 3, title: 'Deux tests diagnostiques', map: 'mcnemar',
      text: 'Les [[mêmes 80 patients]] passent [[deux tests diagnostiques]], chacun [[positif ou négatif]]. 14 sont positifs au test 1 seul, 4 au test 2 seul. Les taux de positivité [[diffèrent-ils]] ?',
      trap: 'Mêmes patients pour les deux tests : séries appariées.',
      doors: [
        param(0, 'Positif oui / non : proportion.'),
        series(1, 'Les mêmes 80 patients passent les deux tests.'),
        cond('DISCORDANTES ✓', '(14 + 4) / 2 = 9 > 5.', [
          'Oui : (14 + 4) / 2 = 9 > 5', 'Non : il faut n·p > 5 dans deux groupes de 80', 'Inutile, n = 80 > 30']),
        test('McNEMAR · 1 ddl', 'Proportions appariées : McNemar.', [
          'χ² de McNemar à 1 ddl', 'Z de deux proportions observées', 'Kappa de Cohen', 'Test exact de Fisher']),
      ],
    },
    {
      id: 'b-taille', topic: 3, researcher: 3, title: 'Taille et poids de 25 étudiants', map: 'pearson',
      text: 'Chez [[25 étudiants]], on mesure [[la taille et le poids]]. Sont-ils [[corrélés]] ?',
      doors: [
        but(1, 'Deux variables quantitatives : liaison.'),
        cond('BINORMAL ✓', 'n < 30 : on suppose le couple binormal.', [
          'On suppose le couple binormal', 'Il faut n·p > 5', 'Il faut les mêmes moyennes']),
        test('PEARSON · 23 ddl', 'T de Pearson à 25 − 2 = 23 ddl.', [
          'T de Pearson à 25 − 2 = 23 ddl', 'T de Pearson à 24 ddl', 'Bland & Altman', 'T apparié à 24 ddl']),
      ],
    },
    {
      id: 'b-tensio', topic: 3, researcher: 0, title: 'Deux thermomètres', map: 'bland',
      text: 'Un thermomètre tympanique et un thermomètre rectal mesurent [[la température des mêmes 60 enfants]]. On veut savoir s’ils sont [[interchangeables]].',
      trap: 'Une forte corrélation ne prouve pas que les appareils sont interchangeables.',
      doors: [
        but(2, 'Interchangeables : accord entre deux méthodes de mesure.'),
        test('BLAND & ALTMAN', 'Mesures quantitatives : Bland & Altman.', [
          'Bland & Altman', 'Corrélation de Pearson', 'Kappa de Cohen', 'T de deux moyennes indépendantes']),
      ],
    },
    {
      id: 'b-fisher', topic: 1, researcher: 1, title: '5 contre 5 patients', map: 'fisher',
      text: '[[5 patients]] reçoivent un antidote, [[5 autres]] un placebo. On note [[guéri : oui ou non]]. Les taux diffèrent-ils ?',
      doors: [
        series(0, 'Deux groupes de patients différents.'),
        cond('np < 5 ✗', '10 patients au total : des effectifs calculés sont forcément < 5.', [
          'Non : effectifs calculés < 5', 'Oui : n·p > 5', 'Oui, car le placebo est une référence']),
        test('FISHER EXACT', 'Petits effectifs : Fisher.', [
          'Test exact de Fisher', 'Z de deux proportions', 'χ² d’homogénéité', 'McNemar']),
      ],
    },
    {
      id: 'b-beta', topic: 5, researcher: 7, title: 'A priori Bêta(2, 8)', map: 'beta',
      text: 'L’a priori sur une proportion d’effets indésirables est [[Bêta(2, 8)]]. On observe [[3 effets indésirables chez 10 patients]].',
      doors: [
        but(4, 'Loi a priori : bayésien.'),
        custom('Quelle loi a posteriori ?', 'BÊTA(5, 15)', 'Bêta(2 + 3, 8 + 7) : s = 3, t = 10 − 3 = 7.', [
          'Bêta(5, 15)', 'Bêta(5, 18)', 'Bêta(3, 7)']),
        test('BAYÉSIEN · BÊTA', 'Mise à jour bayésienne d’un a priori Bêta.', [
          'Bayésien, a priori Bêta', 'Z de comparaison à π₀ = 0,2', 'Test exact de Fisher', 'χ² d’ajustement']),
      ],
    },
    {
      id: 'b-origine', topic: 3, researcher: 2, title: 'La droite passe-t-elle par 0 ?', map: 'ordonnee',
      text: 'Sur une [[droite d’étalonnage]] construite avec [[20 points]], la biologiste veut savoir si la droite [[passe par l’origine]], c’est-à-dire si le signal est nul en l’absence d’analyte.',
      trap: 'Ce n’est pas la pente qu’on teste, mais l’ordonnée à l’origine.',
      doors: [
        but(1, 'Relation entre deux variables quantitatives : régression.'),
        custom('Quel coefficient teste-t-on ?', 'ORDONNÉE = 0 ?', '« Passer par l’origine » : on teste si l’ordonnée à l’origine a vaut 0.', [
          'L’ordonnée à l’origine a', 'La pente b', 'Le coefficient de corrélation r']),
        test('ORDONNÉE · 18 ddl', 'Test de l’ordonnée à l’origine : T à 20 − 2 = 18 ddl.', [
          'Test de l’ordonnée à l’origine à 20 − 2 = 18 ddl', 'Test de la pente à 18 ddl', 'T de Pearson à 19 ddl', 'Bland & Altman']),
      ],
    },
    {
      id: 'b-sang', topic: 1, researcher: 7, title: 'Groupes sanguins d’une région', map: 'chi2a',
      text: 'La répartition nationale des groupes sanguins [[A, B, AB et O]] est [[connue]]. Dans une région, on groupe [[500 donneurs]]. La répartition est-elle [[conforme]] ?',
      doors: [
        compare(0, 'Une répartition nationale connue : distribution théorique.'),
        cond('eᵢ > 5 ✓', 'Avec 500 donneurs, même le groupe AB (environ 4 %) donne 20 attendus.', [
          'Oui : tous les effectifs théoriques sont > 5', 'Non : le groupe AB est trop rare pour tout test', 'Il faut n·p > 5 pour deux groupes seulement']),
        test('χ² AJUST. · 3 ddl', '4 classes : χ² d’ajustement à 4 − 1 = 3 ddl.', [
          'χ² d’ajustement à 4 − 1 = 3 ddl', 'χ² d’homogénéité à 3 ddl', 'Z d’une proportion à π₀', 'Test exact de Fisher']),
      ],
    },
  ]),
];

// 4 dossiers par bureau (20 stéthoscopes). Les autres rejoignent la pile de la nuit de garde.
const offices = ['avc', 'mcnemar', 'fisher', 'reference', 'dosage', 'student2', 'temoins', 'jumeaux',
  'hormone', 'concordance', 'hba1c', 'kappa', 'kaplan', 'logrank', 'cox', 'deces1an', 'renal', 'normale', 'simulrr', 'credib'];
// Chambre de garde : un dossier par test de la carte absent des 5 bureaux (stéthoscopes bonus).
export const bonusIds = ['homogeneite', 'mendel', 'glycemie', 'pente', 'b-origine', 'logistique', 'fleiss'];
export const bonusTotal = bonusIds.length;

export const dossiers: Dossier[] = [
  ...offices.map(id => bank.find(dossier => dossier.id === id)!),
  ...bonusIds.map(id => ({ ...bank.find(dossier => dossier.id === id)!, level: 6 })),
];
export const nightSize = 12;

export function doorQuestion(door: Door) {
  if (door.question) return door.question;
  if (door.kind === 'conditions') return conditionsQuestion;
  if (door.kind === 'test') return testQuestion;
  if (door.kind === 'custom') return '';
  return doorBase[door.kind].question;
}

export function doorOptions(door: Door) {
  return door.options ?? (door.kind in doorBase ? doorBase[door.kind as keyof typeof doorBase].options : []);
}

export function doorStamp(door: Door) {
  return door.stamp ?? doorBase[door.kind as keyof typeof doorBase].stamps[door.answer];
}

export function optionNote(door: Door, option: number) {
  if (door.options || !(door.kind in doorBase)) return '';
  return doorBase[door.kind as keyof typeof doorBase].notes[option];
}

export const doorKey = (dossier: Dossier, index: number) => `${dossier.id}:${index}`;
export const allDoors = dossiers.filter(dossier => dossier.level <= 5).map(dossier => ({ id: dossier.id, mission: dossier.level }));
export const gardeTotal = allDoors.length;
export const levelTitles = levels.slice(0, 5).map((level, index) => `${level.decor} · ${level.title}`);
