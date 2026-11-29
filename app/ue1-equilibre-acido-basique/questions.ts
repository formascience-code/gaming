import type { Question } from '../quiz';

export const acidTitle = 'Équilibre acido-basique';
export const acidRoute = '/ue1-equilibre-acido-basique';

export const acidMissions = [
  'Remonter à la source de l’acidité',
  'Comprendre les tampons et leur relais',
  'Du sang aux poumons',
  'Explorer la réponse du rein',
  'Résoudre l’énigme du pH',
];

export const missionSummaries = [
  'L’alimentation et le métabolisme contribuent à la charge acide. Le CO₂ métabolique est éliminé par les poumons. La charge en acides fixes est éliminée par le rein dans les urines.',
  'Les tampons agissent immédiatement, la ventilation prend rapidement le relais, puis les reins ajustent plus lentement l’excrétion nette d’acide et le bicarbonate. Dans le bilan du cours : bicarbonate 55 %, hémoglobine 40 %, autres protéines et phosphates 5 %.',
  'Dans les tissus, le CO₂ entre dans l’hématie et favorise la libération d’O₂. Dans les poumons, la fixation d’O₂ favorise la libération de H⁺ par l’hémoglobine, la reformation du CO₂ et son expiration.',
  'Le rein récupère le bicarbonate filtré et restitue du bicarbonate neuf au sang lors de l’excrétion nette d’acide, notamment sous forme de NH₄⁺ et d’acidité titrable.',
  'Une acidose métabolique peut être compensée par une baisse de la PaCO₂. Dans une acidose respiratoire persistante, la hausse des bicarbonates rapproche le pH de la normale.',
];

const vf = ['Vrai', 'Faux'];

function check(
  id: string, mission: number, prompt: string, options: string[], answer: number[],
  explanation: string, hints: [string, string], retry: [string, boolean, string],
): Question {
  return {
    id, mission, context: acidMissions[mission - 1], kind: options.length === 5 ? 'qcm' : 'qcd',
    prompt, options, answer, explanation, hints, rationales: [],
    alternative: { prompt: retry[0], answer: [retry[1] ? 0 : 1], explanation: retry[2] },
  };
}

export const acidQuestions = [
  check('glycolyse', 1, 'Quelles propositions sont exactes sur l’origine et le devenir des acides ?', [
    'L’alimentation peut contribuer à la charge acide', 'Le métabolisme produit du CO₂ et des acides fixes',
    'Les poumons éliminent le CO₂', 'Les acides fixes sont surtout éliminés par l’air expiré', 'Tous les acides proviennent des aliments',
  ], [0, 1, 2], 'La charge acide a des sources alimentaires et métaboliques. Le CO₂ représente la composante volatile, éliminée par les poumons. Les reins assurent l’élimination nette de la charge en acides fixes.', ['Distingue l’origine de la voie de sortie.', 'Le CO₂ peut passer dans l’air alvéolaire.'],
  ['Les acides fixes sont éliminés principalement par voie rénale.', true, 'Le rein excrète la charge acide dans l’urine, surtout sous forme tamponnée.']),
  check('co2', 1, 'Le CO₂ issu du métabolisme peut conduire à la formation de H⁺ et de HCO₃⁻.', vf, [0],
    'Le CO₂ hydraté donne de l’acide carbonique, qui peut se dissocier en H⁺ et HCO₃⁻.', ['Suis la voie mitochondriale.', 'Lis l’équilibre sous la mitochondrie.'],
    ['L’hydratation du CO₂ participe à l’équilibre bicarbonate.', true, 'La réaction globale s’écrit CO₂ + H₂O ⇌ H⁺ + HCO₃⁻.']),
  check('lactate', 1, 'La réduction du pyruvate en lactate par la lactate déshydrogénase libère directement un H⁺.', vf, [1],
    'Dans le bilan indiqué, la réduction du pyruvate consomme un H⁺. L’hydrolyse de l’ATP constitue une réaction distincte.', ['Regarde de quel côté de la flèche figure H⁺.', 'Compare la réaction de la LDH et l’hydrolyse de l’ATP.'],
    ['Dans la réaction montrée, la LDH régénère du NAD⁺.', true, 'Le NADH est oxydé en NAD⁺ pendant la réduction du pyruvate.']),
  check('mct', 1, 'Le catabolisme de certains acides aminés soufrés génère une charge acide fixe. Quels ions se forment dans la lumière tubulaire lorsque l’ammoniac et le phosphate captent chacun un H⁺ ?', [
    'NH₄⁺ et H₂PO₄⁻',
    'NH₄⁺ et HPO₄²⁻',
    'NH₃ et H₂PO₄⁻',
    'NH₃ et PO₄³⁻',
    'NH₄⁺ et HCO₃⁻',
  ], [0], 'Dans la lumière tubulaire, NH₃ capte un H⁺ pour former NH₄⁺, et HPO₄²⁻ capte un H⁺ pour former H₂PO₄⁻. L’excrétion urinaire de ces ions contribue à l’élimination nette de la charge acide fixe.', ['Les deux espèces de départ sont NH₃ et HPO₄²⁻.', 'En captant un H⁺, chaque espèce gagne un hydrogène et sa charge augmente d’une unité.'],
    ['Dans la lumière tubulaire, HPO₄²⁻ peut capter un H⁺ et former PO₄³⁻.', false, 'HPO₄²⁻ gagne un hydrogène et forme H₂PO₄⁻. Il faudrait au contraire lui retirer un H⁺ pour former PO₄³⁻.']),

  check('estomac', 2, 'Pourquoi appelle-t-on le couple CO₂/HCO₃⁻ un tampon ouvert ?', [
    'Le CO₂ peut être éliminé par ventilation', 'Les deux formes restent dans un compartiment clos', 'Il fonctionne uniquement dans le noyau', 'Il ne peut capter aucun H⁺', 'Il impose un pH identique dans tout l’organisme',
  ], [0], 'La ventilation renouvelle la composante CO₂ du couple et le rein régule les bicarbonates. Le couple peut ainsi échanger avec l’extérieur par l’intermédiaire des poumons.', ['Suis le CO₂ jusqu’à l’air expiré.', 'Un tampon ouvert peut renouveler l’une de ses formes.'],
  ['Le tampon bicarbonate est un système fermé parce que le bicarbonate reste dans le plasma.', false, 'Le CO₂ du couple peut être éliminé.']),
  check('bicarbonate-sang', 2, 'Associe chaque tampon à son principal lieu d’action ou à son fonctionnement.', [
    'Bicarbonate : principalement extracellulaire', 'Hémoglobine : dans les hématies', 'Phosphates : notamment intracellulaires',
    'Hémoglobine : tampon ouvert du plasma', 'Toutes les protéines tampons sont extracellulaires',
  ], [0, 1, 2], 'Le bicarbonate est le principal tampon extracellulaire. L’hémoglobine agit dans l’hématie. Les phosphates et les protéines participent au tamponnement, notamment intracellulaire. Le tampon Hb et ces autres tampons sont classés comme fermés dans le cours.', ['L’hémoglobine est contenue dans les globules rouges.', 'Repère les compartiments sanguins et cellulaires.'],
  ['L’hémoglobine est un tampon intracellulaire des hématies.', true, 'Elle peut fixer et libérer des H⁺ de façon réversible.']),
  check('pancreas', 2, 'Dans le bilan du cours, quelles parts du pouvoir tampon total correspondent au bicarbonate, à l’hémoglobine et aux autres protéines et phosphates, dans cet ordre ?', [
    '55 % · 40 % · 5 %', '40 % · 55 % · 5 %', '5 % · 40 % · 55 %', '55 % · 5 % · 40 %', '33 % · 33 % · 34 %',
  ], [0], 'Le cours attribue 55 % au couple CO₂/HCO₃⁻, 40 % à l’hémoglobine et 5 % aux autres protéines et phosphates réunis. Ces chiffres décrivent le bilan présenté dans le cours.', ['Le couple ouvert représente la plus grande part.', 'L’hémoglobine représente à elle seule environ deux cinquièmes.'],
  ['Dans le bilan du cours, l’hémoglobine représente environ 40 % du pouvoir tampon total.', true, 'Le bicarbonate représente 55 % et les autres protéines et phosphates 5 %.']),
  check('polarite', 2, 'Après une perturbation du pH, dans quel ordre les trois mécanismes interviennent-ils principalement ?', [
    'Tampons → ventilation → reins', 'Reins → tampons → ventilation', 'Ventilation → reins → tampons', 'Tampons → reins → ventilation', 'Les trois réponses ont la même vitesse',
  ], [0], 'Les tampons agissent immédiatement. La ventilation ajuste rapidement le CO₂ éliminé. La réponse rénale est plus lente et ajuste l’excrétion nette d’acide et le bicarbonate.', ['La première réponse est physicochimique.', 'Compare la vitesse d’un changement de ventilation à celle d’une adaptation rénale.'],
  ['L’adaptation rénale est plus lente que l’ajustement ventilatoire.', true, 'Les tampons agissent les premiers, puis la ventilation prend rapidement le relais.']),

  check('hematie', 3, 'Quels événements participent au transport du CO₂ au niveau des tissus ?', [
    'Le CO₂ diffuse dans l’hématie', 'L’anhydrase carbonique accélère l’hydratation du CO₂', 'L’hémoglobine peut fixer des H⁺', 'Le CO₂ est expiré au niveau des tissus', 'L’anhydrase carbonique transforme le CO₂ en oxygène',
  ], [0, 1, 2], 'Le CO₂ tissulaire gagne l’hématie. Son hydratation est catalysée par l’anhydrase carbonique et l’hémoglobine peut tamponner les H⁺.', ['Suis le CO₂ depuis le tissu.', 'Repère le devenir des deux produits de l’équilibre.'],
  ['L’hémoglobine peut agir comme tampon dans l’hématie.', true, 'Elle fixe ou libère des H⁺ selon les conditions locales.']),
  check('hamburger', 3, 'À PO₂ égale, quels changements diminuent l’affinité de l’hémoglobine pour l’O₂ et déplacent sa courbe vers la droite ?', [
    'Une baisse du pH', 'Une augmentation de la PCO₂', 'Une hausse de la température',
    'Une hausse du 2,3-DPG', 'Une baisse de la température',
  ], [0, 1, 2, 3], 'Ces quatre changements facilitent la dissociation de HbO₂. À 40 mmHg, la saturation de référence est proche de 75 %. À la même PO₂, elle est plus faible sur la courbe décalée vers la droite. Les effets du pH et du CO₂ relèvent de l’effet Bohr.', ['Compare les courbes à la même PO₂.', 'Dans un muscle actif, le CO₂ et la température augmentent localement.'],
  ['À PO₂ identique, une hausse du 2,3-DPG facilite la libération d’O₂.', true, 'Le 2,3-DPG diminue l’affinité de l’hémoglobine pour l’O₂.']),
  check('alveole', 3, 'Dans le capillaire pulmonaire, quels événements favorisent l’élimination du CO₂ ?', [
    'L’O₂ se fixe à l’hémoglobine', 'L’oxygénation de l’hémoglobine favorise la libération de H⁺',
    'Le bicarbonate rentre dans l’hématie et contribue à reformer du CO₂',
    'Le CO₂ diffuse du sang vers l’alvéole', 'Le CO₂ entre dans le sang depuis l’alvéole en conditions normales',
  ], [0, 1, 2, 3], 'Dans les poumons, la fixation d’O₂ favorise la libération de H⁺ par l’hémoglobine. Le bicarbonate rentre dans l’hématie, en échange de Cl⁻, puis H⁺ et HCO₃⁻ permettent de reformer du CO₂. Il diffuse vers l’air alvéolaire et est expiré.', ['Compare les pressions partielles du sang entrant et de l’alvéole.', 'Le trajet du bicarbonate est inversé par rapport aux tissus.'],
  ['Dans les poumons, l’oxygénation de l’hémoglobine favorise la décharge en CO₂.', true, 'La libération de H⁺ facilite la reformation de CO₂ à partir du bicarbonate.']),
  check('ventilation', 3, 'À production de CO₂ constante, augmenter la ventilation alvéolaire tend à diminuer la PaCO₂.', vf, [0],
    'Une hausse de la ventilation alvéolaire augmente l’élimination du CO₂ et abaisse sa pression partielle artérielle.', ['Imagine une augmentation du renouvellement de l’air alvéolaire.', 'Le CO₂ est éliminé plus efficacement.'],
    ['Une hypoventilation alvéolaire peut faire monter la PaCO₂.', true, 'À production constante, l’élimination est réduite.']),

  check('filtration', 4, 'Si du bicarbonate filtré est perdu dans les urines, il s’agit d’une perte de base pour l’organisme.', vf, [0],
    'Le bicarbonate est la base du couple CO₂/HCO₃⁻. Sa perte nette tend à diminuer la réserve alcaline.', ['Identifie la forme basique du couple.', 'Une espèce filtrée peut être récupérée ou perdue dans les urines.'],
    ['La récupération du bicarbonate filtré évite une perte de base.', true, 'Le bicarbonate récupéré retourne au sang.']),
  check('proximal', 4, 'Que signifie réabsorber le bicarbonate filtré, et quel est le bilan acido-basique ?', [
    'Le bicarbonate retourne au sang : la base filtrée est récupérée', 'Elle ajoute à elle seule un bicarbonate neuf à l’organisme', 'Elle implique nécessairement l’excrétion nette du proton utilisé', 'Elle entraîne la perte du bicarbonate dans les urines', 'Elle élimine du CO₂ par ventilation',
  ], [0], 'Le bicarbonate retourné au sang remplace celui qui avait été filtré. Le H⁺ sécrété au cours du mécanisme est recyclé.', ['Compare le bicarbonate filtré à celui qui retourne au sang.', 'Cherche si le proton utilisé pour cette récupération est effectivement perdu dans les urines.'],
  ['Récupérer un bicarbonate filtré et produire un bicarbonate neuf ont des bilans différents.', true, 'La récupération conserve la base déjà présente.']),
  check('phosphate', 4, 'Dans l’urine, HPO₄²⁻ peut capter un proton et former H₂PO₄⁻.', vf, [0],
    'La protonation de HPO₄²⁻ contribue à l’acidité titrable de l’urine.', ['Compare le nombre d’hydrogènes.', 'Une base peut capter un proton.'],
    ['H₂PO₄⁻ contribue à l’excrétion d’acide sous forme tamponnée.', true, 'Il est excrété dans l’urine.']),
  check('ammonium', 4, 'Quelles formes contribuent à l’excrétion urinaire nette d’acide ?', [
    'NH₄⁺', 'H₂PO₄⁻ au titre de l’acidité titrable', 'CO₂ expiré', 'HCO₃⁻ excrété comme base', 'Hémoglobine oxygénée',
  ], [0, 1], 'Excréter signifie éliminer dans l’urine finale. NH₄⁺ et l’acidité titrable contribuent à l’excrétion nette d’acide. Le bicarbonate urinaire est une perte de base.', ['Repère deux formes protonées dans la lumière.', 'Distingue le rôle du poumon et celui du rein.'],
    ['Excréter du bicarbonate constitue une perte de base.', true, 'Le bicarbonate urinaire est soustrait lorsqu’on calcule l’excrétion nette d’acide.']),

  check('point', 5, 'Avec un pH de 7,32 et des bicarbonates à 16 mmol/L, le point se situe en bas et à gauche du point de référence (7,40 ; 24 mmol/L).', vf, [0],
    'Le pH et les bicarbonates sont tous deux inférieurs aux valeurs de référence.', ['Lis les axes horizontal et vertical.', 'Compare 7,32 à 7,40 et 16 à 24.'],
    ['Il faut lire la concentration en bicarbonate sur l’axe vertical.', true, 'Le pH se lit sur l’axe horizontal.']),
  check('davenport-isobare', 5, 'Sur le diagramme, pars du point de référence et suis l’isobare de PaCO₂ à 40 mmHg jusqu’à pH 7,30. Quel changement du bicarbonate plasmatique lis-tu ?', [
    'Il diminue, d’environ 24 à 19 mmol/L',
    'Il reste à 24 mmol/L',
    'Il augmente, d’environ 24 à 30 mmol/L',
    'Il diminue, d’environ 24 à 12 mmol/L',
  ], [0], 'Sur une même isobare, la PaCO₂ est constante. À pH 7,30, l’isobare de 40 mmHg donne environ 19 mmol/L de bicarbonate. La baisse du bicarbonate à PaCO₂ inchangée correspond à une acidification d’origine métabolique.', ['Repère la courbe marquée 40.', 'À pH 7,30, monte jusqu’à cette courbe puis lis l’ordonnée.'],
    ['Sur l’isobare de 40 mmHg, le bicarbonate augmente lorsque le pH diminue.', false, 'À PaCO₂ constante, le pH baisse lorsque le bicarbonate baisse.']),
  check('trouble', 5, 'Après une diarrhée importante, le bilan donne pH 7,32, HCO₃⁻ 16 mmol/L et PaCO₂ 32 mmHg. Quel couple associe le trouble primaire et l’évolution de la PaCO₂ ?', [
    'Acidose métabolique avec baisse compensatrice de PaCO₂', 'Acidose métabolique avec hausse compensatrice de PaCO₂', 'Acidose respiratoire avec baisse compensatrice de HCO₃⁻', 'Alcalose respiratoire avec hausse compensatrice de HCO₃⁻', 'Alcalose métabolique avec baisse compensatrice de PaCO₂',
  ], [0], 'La perte digestive de bicarbonate explique le trouble primaire. La ventilation accrue abaisse la PaCO₂, ce qui atténue la baisse du pH.', ['Identifie la variable dont le changement abaisse le pH.', 'Une baisse de PaCO₂ contribue à augmenter le pH.'],
    ['Une baisse primaire de HCO₃⁻ peut produire une acidose métabolique.', true, 'La perte de base ou l’apport net d’acide abaisse le bicarbonate.']),
  check('compensation', 5, 'Une hypoventilation a provoqué une acidose respiratoire. Si la PaCO₂ reste élevée, quel changement rénal rapproche le pH de la normale ?', [
    'Une hausse du bicarbonate plasmatique', 'Une baisse du bicarbonate plasmatique', 'Une hausse de PaCO₂', 'Une diminution de l’excrétion nette d’acide', 'Une baisse supplémentaire du pH',
  ], [0], 'La rétention et la production rénale de bicarbonate augmentent le rapport HCO₃⁻/CO₂ dissous et atténuent l’acidémie.', ['La PaCO₂ reste élevée.', 'Pour augmenter le rapport base/acide, il faut augmenter le numérateur.'],
  ['Si la PaCO₂ reste élevée, la hausse du bicarbonate peut atténuer l’acidémie respiratoire.', true, 'Le rapport HCO₃⁻/CO₂ dissous augmente.']),
  check('isobares', 5, 'Compare deux bilans. A, après une hyperventilation : pH 7,47, PaCO₂ 32 mmHg, HCO₃⁻ 22,5 mmol/L. B, après des vomissements prolongés : pH 7,48, PaCO₂ 48 mmHg, HCO₃⁻ 34,5 mmol/L. Quelles propositions sont exactes ?', [
    'A correspond à une alcalose respiratoire',
    'B correspond à une alcalose métabolique',
    'Si A persiste, la compensation rénale tend à diminuer le bicarbonate plasmatique',
    'Dans B, la hausse de PaCO₂ va dans le sens de la compensation respiratoire',
    'Dans les deux bilans, l’élévation du pH traduit une hausse primaire du bicarbonate',
  ], [0, 1, 2, 3], 'Dans A, la baisse primaire de PaCO₂ explique l’alcalémie. Si elle persiste, le rein abaisse le bicarbonate. Dans B, la hausse primaire du bicarbonate explique l’alcalémie. L’augmentation de PaCO₂ par hypoventilation tend à ramener le pH vers la normale.', ['Les deux pH sont élevés. Identifie, dans chaque bilan, le changement qui explique cette hausse.', 'La compensation agit sur l’autre composante du rapport HCO₃⁻/CO₂ dissous.'],
  ['Une alcalose métabolique peut être compensée par une hausse de PaCO₂.', true, 'L’hypoventilation augmente la PaCO₂, ce qui atténue l’alcalémie.']),
];
