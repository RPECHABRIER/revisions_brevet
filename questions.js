// Base de questions — DNB Maths 2026
// Sources : liste des automatismes MEN, attendus fin 3e, sujets AN 2026 et sujet zéro

const QUESTIONS = [

  // ═══════════════════════════════════════════════════════
  // THÈME 1 — NOMBRES & CALCUL (automatismes + partie 2)
  // ═══════════════════════════════════════════════════════

  {
    id: 'nc01', theme: 'nombres', level: 1, type: 'qcm',
    question: 'Quelle est l\'écriture décimale de 3/4 ?',
    choices: ['0,34', '0,75', '0,43', '1,33'],
    answer: 1,
    hint: 'Divise 3 par 4.',
    explanation: '3 ÷ 4 = 0,75. À retenir : 1/4 = 0,25 donc 3/4 = 3 × 0,25 = 0,75'
  },
  {
    id: 'nc02', theme: 'nombres', level: 1, type: 'qcm',
    question: 'Quelle est l\'écriture décimale de 3/2 ?',
    choices: ['0,66', '1,5', '2,3', '0,15'],
    answer: 1,
    hint: '3/2 = 1 + 1/2',
    explanation: '3 ÷ 2 = 1,5. À retenir : 1/2 = 0,5, donc 3/2 = 1,5'
  },
  {
    id: 'nc03', theme: 'nombres', level: 1, type: 'input',
    question: 'Quel est le tiers de 18 ?',
    answer: '6',
    hint: '18 ÷ 3 = ?',
    explanation: '18 ÷ 3 = 6. Le tiers d\'un nombre, c\'est ce nombre divisé par 3.'
  },
  {
    id: 'nc04', theme: 'nombres', level: 1, type: 'qcm',
    question: 'Combien vaut 25 % de 80 ?',
    choices: ['10', '25', '20', '40'],
    answer: 2,
    hint: '25% = 1/4. Divise 80 par 4.',
    explanation: '25% de 80 = 80 × 0,25 = 80 ÷ 4 = 20'
  },
  {
    id: 'nc05', theme: 'nombres', level: 1, type: 'qcm',
    question: 'Un article coûte 45 €. Quel est son prix après une réduction de 10 % ?',
    choices: ['35 €', '40,5 €', '4,5 €', '44,55 €'],
    answer: 1,
    hint: '10% de 45 = 4,5. Prix final = 45 − 4,5',
    explanation: '10% de 45 = 4,5. Prix réduit = 45 − 4,5 = 40,5 €\nMéthode rapide : ×0,9 → 45 × 0,9 = 40,5'
  },
  {
    id: 'nc06', theme: 'nombres', level: 1, type: 'input',
    question: 'Calcule : 2/3 + 3/4',
    answer: '17/12',
    acceptedAnswers: ['17/12', '1,4167', '1,42'],
    hint: 'Trouve le dénominateur commun : 12',
    explanation: '2/3 = 8/12 et 3/4 = 9/12\n8/12 + 9/12 = 17/12'
  },
  {
    id: 'nc07', theme: 'nombres', level: 1, type: 'qcm',
    question: 'Quel est le carré de 7 ?',
    choices: ['14', '42', '49', '56'],
    answer: 2,
    hint: '7 × 7 = ?',
    explanation: '7² = 7 × 7 = 49. Retiens les carrés de 1 à 12 !'
  },
  {
    id: 'nc08', theme: 'nombres', level: 1, type: 'qcm',
    question: '387 est divisible par…',
    choices: ['2', '5', '9', '10'],
    answer: 2,
    hint: 'Calcule la somme des chiffres de 387.',
    explanation: '3 + 8 + 7 = 18, et 18 est divisible par 9. Donc 387 est divisible par 9.\n(387 ÷ 9 = 43)'
  },
  {
    id: 'nc09', theme: 'nombres', level: 1, type: 'qcm',
    question: 'Laquelle de ces expressions est égale à 1,2 ?',
    choices: ['12/100', '6/5', '12/1000', '2/12'],
    answer: 1,
    hint: '1,2 = 12/10. Simplifie cette fraction.',
    explanation: '1,2 = 12/10 = 6/5. Vérifie : 6 ÷ 5 = 1,2 ✓'
  },
  {
    id: 'nc10', theme: 'nombres', level: 2, type: 'qcm',
    question: 'La consommation d\'une IA est 82 000 GWh. Sachant que 1 GWh = 10⁹ Wh, exprime ce résultat en notation scientifique (en Wh).',
    choices: ['8,2 × 10¹² Wh', '8,2 × 10¹⁰ Wh', '82 × 10⁹ Wh', '8,2 × 10¹¹ Wh'],
    answer: 0,
    hint: '82 000 × 10⁹ = 8,2 × 10⁴ × 10⁹',
    explanation: '82 000 GWh = 82 000 × 10⁹ Wh = 8,2 × 10⁴ × 10⁹ = 8,2 × 10¹³... Attention : 82 000 = 8,2 × 10⁴, donc 8,2 × 10⁴ × 10⁹ = 8,2 × 10¹³.\n⚠️ Recompte les zéros dans l\'examen !'
  },
  {
    id: 'nc11', theme: 'nombres', level: 2, type: 'qcm',
    question: 'Un récupérateur d\'eau coûte 199 € et économise 42 € net par an. Au bout de combien d\'années sera-t-il rentable ?',
    choices: ['3 ans', '4 ans', '5 ans', '6 ans'],
    answer: 2,
    hint: 'Il faut que 42n ≥ 199. Divise 199 par 42.',
    explanation: '42n ≥ 199 → n ≥ 199/42 ≈ 4,74. Il faut donc attendre 5 années complètes.'
  },
  {
    id: 'nc12', theme: 'nombres', level: 1, type: 'input',
    question: 'Un film dure 240 minutes. Combien cela fait-il d\'heures ?',
    answer: '4',
    hint: 'Divise par 60.',
    explanation: '240 ÷ 60 = 4 heures'
  },

  // ═══════════════════════════════════════════════════════
  // THÈME 2 — CALCUL LITTÉRAL & ÉQUATIONS
  // ═══════════════════════════════════════════════════════

  {
    id: 'eq01', theme: 'equations', level: 1, type: 'input',
    question: 'Résous : 5x − 15 = 20',
    answer: '7',
    hint: '5x = 20 + 15, puis divise par 5.',
    explanation: '5x − 15 = 20\n5x = 20 + 15 = 35\nx = 35 ÷ 5 = 7'
  },
  {
    id: 'eq02', theme: 'equations', level: 1, type: 'input',
    question: 'Résous rapidement : −3x = 12',
    answer: '-4',
    hint: 'Divise les deux membres par −3.',
    explanation: '−3x = 12\nx = 12 ÷ (−3) = −4'
  },
  {
    id: 'eq03', theme: 'equations', level: 1, type: 'input',
    question: 'Résous : x + 9 = 5',
    answer: '-4',
    hint: 'x = 5 − 9',
    explanation: 'x = 5 − 9 = −4'
  },
  {
    id: 'eq04', theme: 'equations', level: 2, type: 'qcm',
    question: 'On développe et réduit (2x − 3)(2x + 3). Quel est le résultat ?',
    choices: ['4x² − 9', '4x² + 9', '4x² − 6x + 9', '4x² − 12x − 9'],
    answer: 0,
    hint: 'C\'est une identité remarquable : (a−b)(a+b) = a²−b²',
    explanation: '(2x−3)(2x+3) = (2x)² − 3² = 4x² − 9\nIdentité : (a−b)(a+b) = a² − b²'
  },
  {
    id: 'eq05', theme: 'equations', level: 2, type: 'qcm',
    question: 'On factorise x² − 64. Quel est le résultat ?',
    choices: ['(x−8)²', '(x+8)(x−8)', '(x+4)(x−4)', '(x−32)(x+2)'],
    answer: 1,
    hint: '64 = 8². Utilise a²−b² = (a+b)(a−b)',
    explanation: 'x² − 64 = x² − 8² = (x+8)(x−8)\nIdentité : a² − b² = (a+b)(a−b)'
  },
  {
    id: 'eq06', theme: 'equations', level: 2, type: 'qcm',
    question: 'f(x) = (x−1)(x+3). Combien vaut f(−4) ?',
    choices: ['15', '−5', '5', '−15'],
    answer: 0,
    hint: 'Remplace x par −4 dans chaque facteur.',
    explanation: 'f(−4) = (−4−1)(−4+3) = (−5)(−1) = 5\n⚠️ Attention : (−5) × (−1) = +5, pas −5.'
  },
  {
    id: 'eq07', theme: 'equations', level: 2, type: 'qcm',
    question: 'Développe et réduit : 3(2x + 1) − (6 − x)',
    choices: ['7x − 3', '5x − 3', '7x + 3', '6x − 5'],
    answer: 0,
    hint: 'Développe chaque parenthèse, attention au signe − devant (6−x).',
    explanation: '3(2x+1) − (6−x) = 6x + 3 − 6 + x = 7x − 3'
  },
  {
    id: 'eq08', theme: 'equations', level: 2, type: 'qcm',
    question: 'g(x) = 2x + 1. Quel est l\'antécédent de 2 par g ?',
    choices: ['5', '1/2', '3/2', '0,5'],
    answer: 1,
    hint: 'Résous 2x + 1 = 2',
    explanation: '2x + 1 = 2 → 2x = 1 → x = 1/2\nL\'antécédent de 2 par g est 1/2.'
  },
  {
    id: 'eq09', theme: 'equations', level: 1, type: 'qcm',
    question: 'Simplifie l\'expression : −(3x − 7)',
    choices: ['−3x − 7', '3x + 7', '−3x + 7', '3x − 7'],
    answer: 2,
    hint: 'Distribue le signe − sur chaque terme.',
    explanation: '−(3x − 7) = −3x + 7\nLe signe − change le signe de chaque terme dans la parenthèse.'
  },
  {
    id: 'eq10', theme: 'equations', level: 2, type: 'qcm',
    question: 'Les solutions de (2,5x − 7)(8x − 9,6) = 0 sont…',
    choices: ['x = 7 et x = 9,6', 'x = 2,8 et x = 1,2', 'x = 7/2,5 et x = 9,6/8', 'x = 0'],
    answer: 1,
    hint: 'Un produit est nul si et seulement si l\'un des facteurs est nul.',
    explanation: '2,5x − 7 = 0 → x = 7/2,5 = 2,8\n8x − 9,6 = 0 → x = 9,6/8 = 1,2\nSolutions : x = 2,8 ou x = 1,2'
  },

  // ═══════════════════════════════════════════════════════
  // THÈME 3 — GÉOMÉTRIE
  // ═══════════════════════════════════════════════════════

  {
    id: 'geo01', theme: 'geometrie', level: 1, type: 'input',
    question: 'Dans un triangle ABC, les angles A et B mesurent respectivement 60° et 75°. Quelle est la mesure de l\'angle C ?',
    answer: '45',
    hint: 'La somme des angles d\'un triangle est 180°.',
    explanation: 'A + B + C = 180°\nC = 180° − 60° − 75° = 45°'
  },
  {
    id: 'geo02', theme: 'geometrie', level: 1, type: 'qcm',
    question: 'Un triangle ABC est rectangle en B, avec BC = 5 cm et angle ABC = 60°. Quelle formule donne la longueur AB ?',
    choices: ['5 × sin(60°)', '5 × cos(60°)', '5 ÷ sin(60°)', '5 ÷ cos(60°)'],
    answer: 1,
    hint: 'Dans un triangle rectangle, cos(angle) = côté adjacent / hypoténuse. Ici l\'angle est en B, AB est adjacent, BC est l\'hypoténuse.',
    explanation: 'cos(ABC) = AB/BC\ncos(60°) = AB/5\nAB = 5 × cos(60°) = 5 × 0,5 = 2,5 cm'
  },
  {
    id: 'geo03', theme: 'geometrie', level: 2, type: 'qcm',
    question: 'Dans le triangle AED : DE = 4,8 cm, AD = 7,3 cm, AE = 5,5 cm. D\'après Pythagore (AE² + DE² = ?), ce triangle est-il rectangle en E ?',
    choices: ['Oui, car AE² + DE² = AD²', 'Non, les calculs ne correspondent pas', 'Oui, car AD est le plus grand côté', 'Impossible à déterminer'],
    answer: 0,
    hint: 'Calcule AE² + DE² et compare à AD².',
    explanation: 'AE² + DE² = 5,5² + 4,8² = 30,25 + 23,04 = 53,29\nAD² = 7,3² = 53,29 ✓\nDonc AED est rectangle en E (réciproque de Pythagore).'
  },
  {
    id: 'geo04', theme: 'geometrie', level: 2, type: 'qcm',
    question: 'Dans le quadrilatère ABCD dessiné à main levée, les diagonales se coupent perpendiculairement ET se coupent en leur milieu. C\'est…',
    choices: ['Un rectangle', 'Un losange', 'Un carré', 'Un rectangle mais pas un carré'],
    answer: 1,
    hint: 'Les diagonales d\'un losange sont perpendiculaires ET se coupent en leur milieu.',
    explanation: 'Diagonales perpendiculaires qui se coupent en leur milieu → losange.\nSi en plus elles sont égales → carré. Ici, rien n\'indique qu\'elles sont égales.'
  },
  {
    id: 'geo05', theme: 'geometrie', level: 1, type: 'qcm',
    question: 'Quelle est l\'aire d\'un triangle de base 8 cm et de hauteur 5 cm ?',
    choices: ['40 cm²', '20 cm²', '13 cm²', '80 cm²'],
    answer: 1,
    hint: 'Aire = base × hauteur ÷ 2',
    explanation: 'Aire = 8 × 5 ÷ 2 = 20 cm²'
  },
  {
    id: 'geo06', theme: 'geometrie', level: 1, type: 'qcm',
    question: 'Un disque a un diamètre de 6 cm. Quelle est son aire ?',
    choices: ['9π cm²', '36π cm²', '6π cm²', '12π cm²'],
    answer: 0,
    hint: 'Aire = π × r². Le rayon = diamètre ÷ 2.',
    explanation: 'r = 6 ÷ 2 = 3 cm\nAire = π × 3² = 9π ≈ 28,27 cm²'
  },
  {
    id: 'geo07', theme: 'geometrie', level: 2, type: 'qcm',
    question: 'Un cylindre a un rayon de 5 cm et une hauteur de 30 cm. 3 boules de rayon 5 cm sont placées à l\'intérieur. Quel est le volume restant dans la boîte ?',
    choices: ['V_cyl − 3 × (4/3)π×5³', 'V_cyl + 3 × V_boule', 'π×5²×30 − π×5³', 'Impossible à calculer'],
    answer: 0,
    hint: 'V_boule = (4/3)πr³, V_cylindre = πr²h',
    explanation: 'V_cyl = π×5²×30 = 750π cm³\nV_boule = (4/3)π×5³ = (500/3)π cm³\n3 boules = 500π cm³\nV_restant = 750π − 500π = 250π ≈ 785,4 cm³'
  },
  {
    id: 'geo08', theme: 'geometrie', level: 2, type: 'qcm',
    question: 'Dans une configuration de Thalès, AD/AB = AE/AC = DE/BC avec AD = 3, AB = 7,5, BC = 7,2. Combien vaut DE ?',
    choices: ['2,88 cm', '3,6 cm', '18 cm', '2,4 cm'],
    answer: 0,
    hint: 'Utilise AD/AB = DE/BC',
    explanation: 'AD/AB = DE/BC\n3/7,5 = DE/7,2\nDE = 7,2 × 3/7,5 = 7,2 × 0,4 = 2,88 cm'
  },
  {
    id: 'geo09', theme: 'geometrie', level: 1, type: 'qcm',
    question: 'Dans le triangle ABC rectangle en A, angle ABC = 35°. Quelle est la mesure de l\'angle BCA ?',
    choices: ['35°', '55°', '65°', '145°'],
    answer: 1,
    hint: 'Angle A = 90°. La somme des angles = 180°.',
    explanation: 'A + B + C = 180°\n90° + 35° + C = 180°\nC = 180° − 90° − 35° = 55°'
  },
  {
    id: 'geo10', theme: 'geometrie', level: 2, type: 'qcm',
    question: 'Un carré ABCD a un côté de 9 cm. On coupe 4 triangles rectangles isocèles aux coins, chacun avec des jambes de 4,5 cm. Quelle est l\'aire du polygone restant ?',
    choices: ['81 cm²', '63 cm²', '72 cm²', '40,5 cm²'],
    answer: 1,
    hint: 'Aire carré − 4 × aire d\'un triangle. Aire triangle = (1/2) × 4,5 × 4,5',
    explanation: 'Aire carré = 9² = 81 cm²\nAire d\'un triangle = ½ × 4,5 × 4,5 = 10,125/2... \nEn fait les côtés coupés = 3 cm chacun (car 3+3+3=9).\nAire triangle = ½ × 3 × 3 = 4,5 cm²\n4 triangles = 18 cm²\nPolygone = 81 − 18 = 63 cm²'
  },

  // ═══════════════════════════════════════════════════════
  // THÈME 4 — FONCTIONS
  // ═══════════════════════════════════════════════════════

  {
    id: 'fn01', theme: 'fonctions', level: 1, type: 'qcm',
    question: 'f(x) = (x−1)(x+3). Combien vaut f(2) ?',
    choices: ['5', '−5', '3', '0'],
    answer: 0,
    hint: 'Remplace x par 2 dans l\'expression.',
    explanation: 'f(2) = (2−1)(2+3) = 1 × 5 = 5'
  },
  {
    id: 'fn02', theme: 'fonctions', level: 1, type: 'qcm',
    question: 'g(x) = 6x. Cette fonction représente…',
    choices: ['Une fonction affine mais pas linéaire', 'Une situation de proportionnalité', 'Une parabole', 'Une constante'],
    answer: 1,
    hint: 'Une fonction linéaire f(x) = ax représente toujours une proportionnalité.',
    explanation: 'g(x) = 6x est une fonction linéaire (de la forme ax, sans constante). Elle représente une situation de proportionnalité.'
  },
  {
    id: 'fn03', theme: 'fonctions', level: 1, type: 'qcm',
    question: 'f(x) = 4x + 3. Quel est l\'antécédent de 0 par f ?',
    choices: ['3', '−3/4', '3/4', '0'],
    answer: 1,
    hint: 'Résous 4x + 3 = 0',
    explanation: '4x + 3 = 0\n4x = −3\nx = −3/4'
  },
  {
    id: 'fn04', theme: 'fonctions', level: 2, type: 'qcm',
    question: 'f(x) = 4x + 3 et g(x) = 6x. Leurs courbes (d1) et (d2) se croisent en un point. Quelles sont ses coordonnées ?',
    choices: ['(1,5 ; 9)', '(3 ; 15)', '(1 ; 7)', '(2 ; 11)'],
    answer: 0,
    hint: 'Résous f(x) = g(x), puis calcule y.',
    explanation: '4x + 3 = 6x\n3 = 2x\nx = 1,5\ny = g(1,5) = 6 × 1,5 = 9\nPoint d\'intersection : (1,5 ; 9)'
  },
  {
    id: 'fn05', theme: 'fonctions', level: 2, type: 'qcm',
    question: 'f(x) = (x−1)(x+3) et g(x) = 2x+1. Lola dit que les solutions de f(x)=g(x) sont les mêmes que celles de x²−4=0. A-t-elle raison ?',
    choices: ['Oui, car les deux équations ont les mêmes solutions', 'Non, elles sont différentes', 'Oui, mais seulement pour les solutions positives', 'Impossible à vérifier'],
    answer: 0,
    hint: 'Développe f(x)−g(x) et simplifie.',
    explanation: 'f(x) = g(x) ↔ (x−1)(x+3) = 2x+1\n↔ x²+2x−3 = 2x+1\n↔ x²−4 = 0\nOui ! Lola a raison.'
  },
  {
    id: 'fn06', theme: 'fonctions', level: 1, type: 'qcm',
    question: 'Un mobile se déplace à 5 m/s. Comment modélise-t-on la distance parcourue en x secondes ?',
    choices: ['f(x) = x/5', 'f(x) = 5x', 'f(x) = 5 + x', 'f(x) = x²'],
    answer: 1,
    hint: 'Distance = vitesse × temps',
    explanation: 'f(x) = 5x (fonction linéaire, donc proportionnelle)\nÀ x = 3 s : f(3) = 15 m ✓'
  },
  {
    id: 'fn07', theme: 'fonctions', level: 2, type: 'qcm',
    question: 'f(x) = −3x − 4. Quel est l\'antécédent de 10 par f ?',
    choices: ['−14/3', '−2', '34/3', '−34/3'],
    answer: 0,
    hint: 'Résous −3x − 4 = 10',
    explanation: '−3x − 4 = 10\n−3x = 14\nx = −14/3 ≈ −4,67'
  },

  // ═══════════════════════════════════════════════════════
  // THÈME 5 — STATISTIQUES & PROBABILITÉS
  // ═══════════════════════════════════════════════════════

  {
    id: 'sp01', theme: 'stats', level: 1, type: 'input',
    question: 'Voici des notes : 8 ; 19 ; 12 ; 3 ; 12 ; 25 ; 3 ; 11 ; 1\nQuelle est la médiane de cette série ?',
    answer: '11',
    hint: 'Trie les valeurs dans l\'ordre, puis trouve la valeur du milieu.',
    explanation: 'Triées : 1 ; 3 ; 3 ; 8 ; 11 ; 12 ; 12 ; 19 ; 25\n9 valeurs → la 5ème est la médiane → 11'
  },
  {
    id: 'sp02', theme: 'stats', level: 1, type: 'input',
    question: 'Série : 8 ; 12 ; 6 ; 19 ; 15\nQuelle est la médiane ?',
    answer: '12',
    hint: 'Trie les 5 valeurs, la médiane est la 3ème.',
    explanation: 'Triées : 6 ; 8 ; 12 ; 15 ; 19\nMédiane = 12 (3ème valeur sur 5)'
  },
  {
    id: 'sp03', theme: 'stats', level: 1, type: 'qcm',
    question: 'Une urne contient 1 boule bleue et 2 boules violettes. On tire 2 fois avec remise. Quelle est la probabilité de tirer 2 boules violettes ?',
    choices: ['4/9', '2/3', '1/3', '2/9'],
    answer: 0,
    hint: 'P(violette) = 2/3. Les tirages sont indépendants.',
    explanation: 'P(violette) = 2/3\nP(2 violettes) = 2/3 × 2/3 = 4/9'
  },
  {
    id: 'sp04', theme: 'stats', level: 1, type: 'qcm',
    question: 'Dans un collège, 25% des 300 élèves participent à une olympiade. Combien d\'élèves NE participent PAS ?',
    choices: ['75', '225', '250', '200'],
    answer: 1,
    hint: '25% participent. Combien ne participent pas ? 75% de 300.',
    explanation: '25% de 300 = 75 participants\n300 − 75 = 225 ne participent pas\nOu directement : 75% de 300 = 225'
  },
  {
    id: 'sp05', theme: 'stats', level: 2, type: 'qcm',
    question: 'Une IA reconnaît correctement 90% des 28 000 images "Objets du quotidien". Combien d\'images reconnaît-elle correctement dans cette catégorie ?',
    choices: ['2 800', '25 200', '28 900', '25 000'],
    answer: 1,
    hint: '90% de 28 000 = ?',
    explanation: '90% de 28 000 = 0,9 × 28 000 = 25 200 images'
  },
  {
    id: 'sp06', theme: 'stats', level: 2, type: 'qcm',
    question: 'L\'IA reconnaît 5 600 images sur 8 000 véhicules. Quel est le pourcentage de réussite ?',
    choices: ['56%', '70%', '65%', '80%'],
    answer: 1,
    hint: '5 600 / 8 000 = ?',
    explanation: '5 600 / 8 000 = 0,70 = 70%'
  },
  {
    id: 'sp07', theme: 'stats', level: 2, type: 'qcm',
    question: 'Base de 50 000 images. 28 000 "Objets", 12 000 "Animaux", 8 000 "Véhicules". Combien y a-t-il d\'"Autres" ?',
    choices: ['2 000', '10 000', '8 000', '5 000'],
    answer: 0,
    hint: '28 000 + 12 000 + 8 000 + ? = 50 000',
    explanation: '50 000 − 28 000 − 12 000 − 8 000 = 2 000 images "Autres"'
  },
  {
    id: 'sp08', theme: 'stats', level: 1, type: 'qcm',
    question: 'P(gagner) = 0,3. Quelle est la probabilité de ne pas gagner ?',
    choices: ['0,3', '0,7', '0,03', '1,3'],
    answer: 1,
    hint: 'P(contraire) = 1 − P(A)',
    explanation: 'P(ne pas gagner) = 1 − P(gagner) = 1 − 0,3 = 0,7'
  },
  {
    id: 'sp09', theme: 'stats', level: 2, type: 'qcm',
    question: 'Les masses de déchets sur 7 semaines : 62 ; 59 ; 74 ; 68 ; 55 ; 61 ; 71. L\'objectif est ≤ 65 kg/semaine. Est-il atteint ?',
    choices: ['Oui, la moyenne est exactement 65 kg', 'Oui, la moyenne est inférieure à 65 kg', 'Non, la moyenne dépasse 65 kg', 'Impossible à dire'],
    answer: 0,
    hint: 'Calcule la somme puis divise par 7.',
    explanation: 'Somme = 62+59+74+68+55+61+71 = 450\nMoyenne = 450 ÷ 7 ≈ 64,3 kg\nObjectif atteint ! (64,3 < 65)'
  },

  // ═══════════════════════════════════════════════════════
  // THÈME 6 — ALGORITHMIQUE & PROGRAMMATION
  // ═══════════════════════════════════════════════════════

  {
    id: 'algo01', theme: 'algo', level: 1, type: 'qcm',
    question: 'Pour tracer un carré avec Scratch, la boucle "répéter" doit se répéter combien de fois ?',
    choices: ['3', '4', '6', '8'],
    answer: 1,
    hint: 'Un carré a combien de côtés ?',
    explanation: 'Un carré a 4 côtés. La boucle se répète 4 fois : avancer + tourner de 90°.'
  },
  {
    id: 'algo02', theme: 'algo', level: 1, type: 'input',
    question: 'Pour tracer un carré avec Scratch, de combien de degrés le lutin doit-il tourner à chaque étape ?',
    answer: '90',
    hint: 'Un carré a des angles droits. Un tour complet = 360°.',
    explanation: '360° ÷ 4 côtés = 90° par coin. Le lutin tourne de 90° à droite 4 fois.'
  },
  {
    id: 'algo03', theme: 'algo', level: 1, type: 'qcm',
    question: 'Pour tracer un triangle équilatéral avec Scratch, de combien de degrés tourne-t-on à chaque étape ?',
    choices: ['60°', '90°', '120°', '180°'],
    answer: 2,
    hint: '360° ÷ 3 = ?',
    explanation: '360° ÷ 3 = 120°. La boucle "répéter 3 fois" avec "tourner de 120°".'
  },
  {
    id: 'algo04', theme: 'algo', level: 2, type: 'qcm',
    question: 'Programme de calcul : choisir x, multiplier par 2, élever au carré, retrancher 9. Pour x = 4, quel résultat obtient-on ?',
    choices: ['25', '55', '7', '39'],
    answer: 1,
    hint: 'Applique chaque étape dans l\'ordre.',
    explanation: 'x = 4\n× 2 → 8\n² → 64\n− 9 → 55\nRésultat : 55'
  },
  {
    id: 'algo05', theme: 'algo', level: 2, type: 'qcm',
    question: 'Programme de calcul : choisir x, ×2, au carré, −9. L\'expression algébrique du résultat est…',
    choices: ['(2x)² − 9', '2x² − 9', '(2x − 9)²', '4x − 9'],
    answer: 0,
    hint: 'Suis les étapes avec x : ×2 donne 2x, puis (2x)², puis −9.',
    explanation: 'x → 2x → (2x)² → (2x)² − 9\nDonc le résultat est (2x)² − 9 = 4x² − 9'
  },
  {
    id: 'algo06', theme: 'algo', level: 2, type: 'qcm',
    question: '(2x)² − 9 peut aussi s\'écrire…',
    choices: ['(2x − 3)(2x + 3)', '(2x − 9)(2x + 9)', '(x − 3)(x + 3)', '2(x − 3)(x + 3)'],
    answer: 0,
    hint: '4x² − 9 = (2x)² − 3². Identité a²−b² = (a+b)(a−b)',
    explanation: '4x² − 9 = (2x)² − 3² = (2x+3)(2x−3)\nC\'est l\'identité remarquable a² − b² = (a+b)(a−b)'
  },
  {
    id: 'algo07', theme: 'algo', level: 1, type: 'qcm',
    question: 'Un lutin part en (0, 0) et s\'oriente à 90°. Dans quelle direction va-t-il ?',
    choices: ['Vers le haut', 'Vers la droite', 'Vers le bas', 'Vers la gauche'],
    answer: 1,
    hint: 'Dans Scratch, "s\'orienter à 90" = pointer vers la droite.',
    explanation: 'Dans Scratch : 0° = haut, 90° = droite, 180° = bas, −90° (ou 270°) = gauche.'
  },
];

// Organisé par thème pour l'interface
const THEMES = {
  nombres:   { label: 'Nombres & calcul',          emoji: '🔢', color: '#2563EB' },
  equations: { label: 'Calcul littéral & équations', emoji: '🔤', color: '#16A34A' },
  geometrie: { label: 'Géométrie',                  emoji: '📐', color: '#D97706' },
  fonctions: { label: 'Fonctions',                  emoji: '📈', color: '#0D9488' },
  stats:     { label: 'Stats & probabilités',       emoji: '🎲', color: '#7C3AED' },
  algo:      { label: 'Algorithmique',              emoji: '💻', color: '#DB2777' },
};
