import type { Language } from './i18n'

// Contenu simplifié pour les enfants, d'après le référentiel « Formation aux premiers secours »
// du Croissant-Rouge Tunisien. Les gestes réservés aux adultes formés ne sont pas repris.

export type QuizQuestion = { question: string; answers: [right: string, wrong: string, wrong: string]; why: string }
export type TopicText = { title: string; intro: string; steps: string[]; never: string[]; remember: string; quiz: QuizQuestion[] }

export const topics = [
  { id: 'call', icon: 'phone', accent: 'from-[#4bb9ed] via-[#278ddd] to-[#1667b8]', sheetId: 'lesson-call' },
  { id: 'protect', icon: 'warning', accent: 'from-[#ffc85c] via-[#f29b38] to-[#e76b32]', sheetId: 'lesson-protect' },
  { id: 'wound', icon: 'bandage', accent: 'from-[#ff7d73] via-[#ef4e4b] to-[#cf2c3f]', sheetId: 'lesson-wound' },
  { id: 'nose', icon: 'nose', accent: 'from-[#b58af0] via-[#8d5fdb] to-[#6440b4]', sheetId: 'lesson-nose' },
  { id: 'burn', icon: 'drop', accent: 'from-[#58cfd8] via-[#26a5b8] to-[#167892]', sheetId: 'lesson-burn' },
  { id: 'choking', icon: 'grapes', accent: 'from-[#7bc975] via-[#39a76a] to-[#187e64]', sheetId: 'lesson-choking' },
  { id: 'sting', icon: 'bee', accent: 'from-[#f6c445] via-[#e59f22] to-[#c37512]', sheetId: 'lesson-sting' },
  { id: 'fall', icon: 'bone', accent: 'from-[#f58fb8] via-[#e0609a] to-[#b93f7c]', sheetId: 'lesson-fall' },
  { id: 'bleeding', icon: 'kit', accent: 'from-[#ff8a7a] via-[#e0403f] to-[#a81f35]', sheetId: 'lesson-bleeding' },
  { id: 'unwell', icon: 'stethoscope', accent: 'from-[#8fd6c4] via-[#3fae97] to-[#1f7f73]', sheetId: 'lesson-unwell' },
  { id: 'asleep', icon: 'siren', accent: 'from-[#ffa98a] via-[#f0714d] to-[#c9452f]', sheetId: 'lesson-asleep' },
  { id: 'fire', icon: 'flame', accent: 'from-[#ffc34d] via-[#f77f2b] to-[#dd3f22]', sheetId: 'lesson-fire' },
  { id: 'quake', icon: 'helmet', accent: 'from-[#d9b98c] via-[#b58656] to-[#835a36]', sheetId: 'lesson-quake' },
  { id: 'flood', icon: 'lifebuoy', accent: 'from-[#6cc6f0] via-[#3196cf] to-[#1c649f]', sheetId: 'lesson-flood' },
  { id: 'comfort', icon: 'heart', accent: 'from-[#ffb3cd] via-[#f07ba6] to-[#c94c83]', sheetId: 'lesson-comfort' },
  { id: 'bag', icon: 'backpack', accent: 'from-[#c4a2f2] via-[#9a6ddd] to-[#6d43b5]', sheetId: 'lesson-bag' },
] as const

export type Topic = (typeof topics)[number]
export type TopicId = Topic['id']

const q = (question: string, right: string, wrongOne: string, wrongTwo: string, why: string): QuizQuestion => ({ question, answers: [right, wrongOne, wrongTwo], why })

const fr: Record<TopicId, TopicText> = {
  call: {
    title: 'Appeler les secours', intro: 'Quand c’est grave, un héros prévient vite un adulte. S’il n’y a pas d’adulte, il peut appeler lui-même.',
    steps: ['Cherche un adulte et explique-lui ce qui se passe.', 'Choisis le bon numéro : 190 pour le SAMU, 198 pour la Protection Civile, 197 pour la police, 193 pour la Garde Nationale.', 'Dis où tu es, le plus précisément possible, et ce qui est arrivé.', 'Réponds aux questions et raccroche seulement quand on te le dit.'],
    never: ['Appeler pour faire une blague.', 'Raccrocher avant la fin.'],
    remember: 'Ces numéros sont gratuits. Où ? Quoi ? Combien de personnes ? Voilà ce qu’il faut dire.',
    quiz: [
      q('Quelqu’un est très malade. Quel numéro appelle le SAMU ?', '190', '193', '197', 'Le 190, c’est le SAMU, pour les urgences de santé.'),
      q('Il y a un incendie. Qui appelles-tu ?', 'La Protection Civile, au 198', 'Un copain', 'Personne, j’attends', 'La Protection Civile éteint les incendies et porte secours. Son numéro est le 198.'),
      q('Quand peux-tu raccrocher ?', 'Quand la personne des secours me le dit', 'Tout de suite après avoir dit bonjour', 'Dès que j’ai peur', 'Les secours ont parfois d’autres questions ou des conseils à te donner.'),
    ],
  },
  protect: {
    title: 'D’abord, se protéger', intro: 'Avant d’aider, un héros s’arrête et regarde. S’il se blesse aussi, il ne peut plus aider !',
    steps: ['Arrête-toi et reste à distance.', 'Regarde autour : voitures, feu, fumée, fil électrique, odeur de gaz ?', 'Préviens les autres pour qu’ils ne s’approchent pas.', 'Appelle un adulte : c’est lui qui coupe le courant ou écarte le danger.'],
    never: ['Courir sur la route pour aider quelqu’un.', 'Toucher une personne en contact avec l’électricité.', 'Entrer dans une pièce pleine de fumée.'],
    remember: 'Je m’arrête, je regarde, j’appelle. Ma sécurité passe en premier.',
    quiz: [
      q('Tu vois un accident sur la route. Que fais-tu en premier ?', 'Je reste à l’abri et j’appelle un adulte', 'Je cours au milieu de la route', 'Je m’approche pour prendre une photo', 'Une autre voiture peut arriver. On reste d’abord en sécurité.'),
      q('Quelqu’un touche un fil électrique abîmé. Que fais-tu ?', 'Je ne le touche pas et je crie pour appeler un adulte', 'Je le tire par la main', 'Je lui verse de l’eau', 'Le courant peut passer jusqu’à toi. Un adulte doit d’abord couper l’électricité.'),
      q('Ça sent le gaz à la maison. Que fais-tu ?', 'Je sors et je préviens un adulte', 'J’allume la lumière pour voir', 'J’allume une bougie', 'Une petite étincelle peut provoquer une explosion, même celle d’un interrupteur.'),
    ],
  },
  wound: {
    title: 'Une petite coupure', intro: 'Une petite coupure ou un genou écorché, ça arrive ! Voici comment bien s’en occuper.',
    steps: ['Préviens un adulte et lavez-vous les mains avec du savon.', 'Rince la plaie sous l’eau du robinet pour enlever la saleté.', 'Sèche doucement la peau tout autour.', 'Mets un pansement propre, puis lave-toi encore les mains.'],
    never: ['Mettre de la terre ou gratter la plaie.', 'Retirer un objet planté dans la peau.', 'Toucher le sang d’une autre personne avec les mains nues.'],
    remember: 'Si ça saigne beaucoup, on appuie fort avec un tissu propre et on appelle les secours.',
    quiz: [
      q('Tu as une petite écorchure au genou. Que fais-tu ?', 'Je la rince à l’eau du robinet', 'Je mets de la terre dessus', 'Je la gratte', 'L’eau enlève la saleté et une grande partie des microbes.'),
      q('Un morceau de verre est planté dans la peau. Que fais-tu ?', 'Je n’y touche pas et j’appelle un adulte', 'Je le retire vite', 'J’appuie dessus', 'Si on le retire, la blessure peut s’aggraver et saigner plus.'),
      q('Une plaie saigne beaucoup. Que faut-il faire ?', 'Appuyer fort avec un tissu propre et appeler les secours', 'Attendre que ça passe', 'Mettre un tout petit pansement et jouer', 'Appuyer sans relâcher aide à arrêter le sang en attendant les secours.'),
    ],
  },
  nose: {
    title: 'Le nez qui saigne', intro: 'Un nez qui saigne, ça impressionne, mais le plus souvent ce n’est pas grave. Reste calme !',
    steps: ['Assieds-toi.', 'Penche la tête en avant, puis mouche-toi.', 'Pince tes narines avec deux doigts et respire par la bouche.', 'Garde le nez pincé 10 minutes, sans lâcher, avec un adulte près de toi.'],
    never: ['Pencher la tête en arrière.', 'S’allonger.', 'Lâcher toutes les minutes pour regarder.'],
    remember: 'Si ça ne s’arrête pas, si ça recommence ou si c’est après un coup, un adulte demande l’avis d’un médecin.',
    quiz: [
      q('Ton nez saigne. Comment mets-tu ta tête ?', 'Penchée en avant', 'Penchée en arrière', 'Posée sur l’oreiller, allongé', 'Tête en avant, tu n’avales pas le sang.'),
      q('Combien de temps faut-il pincer le nez ?', '10 minutes sans lâcher', '10 secondes', 'Toute la nuit', 'Il faut 10 minutes, sans relâcher, pour que le sang s’arrête.'),
      q('Après 10 minutes, ça saigne encore. Que fais-tu ?', 'Un adulte demande l’avis d’un médecin', 'Je retourne jouer au ballon', 'Je ne le dis à personne', 'Un saignement qui ne s’arrête pas doit être vu par un médecin.'),
    ],
  },
  burn: {
    title: 'Une brûlure', intro: 'Four, thé bouillant, soleil… Pour une brûlure, l’amie du héros, c’est l’eau du robinet !',
    steps: ['Éloigne-toi de ce qui brûle et appelle un adulte.', 'Fais couler tout de suite de l’eau tempérée, ni chaude ni glacée, sur la brûlure.', 'Laisse couler l’eau longtemps, jusqu’à ce que la douleur se calme.', 'Un adulte demande l’avis d’un médecin, car tu es un enfant.'],
    never: ['Mettre de la glace, du dentifrice ou du beurre.', 'Percer une cloque.', 'Arracher un vêtement collé à la peau.'],
    remember: 'Vite, de l’eau ! Si la brûlure est grande, ou au visage ou sur les mains, on appelle le 190.',
    quiz: [
      q('Tu t’es brûlé le doigt. Que fais-tu tout de suite ?', 'Je le mets sous l’eau tempérée du robinet', 'Je mets du dentifrice', 'Je souffle dessus et j’attends', 'L’eau refroidit la peau, calme la douleur et limite la brûlure.'),
      q('Une cloque apparaît. Que fais-tu ?', 'Je la laisse et je la montre à un adulte', 'Je la perce', 'Je la frotte', 'La cloque protège la peau. Si on la perce, les microbes peuvent entrer.'),
      q('Où ne faut-il pas jouer pour éviter les brûlures ?', 'Près du four et des casseroles', 'Dans sa chambre', 'Dans le jardin', 'Dans la cuisine, une casserole chaude peut se renverser.'),
    ],
  },
  choking: {
    title: 'Quand quelqu’un s’étouffe', intro: 'Un aliment ou un petit jouet peut bloquer l’air dans la gorge. Il faut réagir vite.',
    steps: ['Demande : « Tu peux parler ? »', 'Si la personne parle ou tousse, dis-lui de continuer à tousser et reste près d’elle.', 'Si elle ne peut plus parler, tousser ou respirer, crie très fort pour appeler un adulte.', 'Faites appeler le 190 pendant qu’un adulte qui connaît les gestes l’aide.'],
    never: ['Taper dans le dos d’une personne qui tousse encore bien.', 'Mettre une bille, une pièce ou un petit jouet dans la bouche.', 'Courir ou rire la bouche pleine.'],
    remember: 'Je mange assis, je mâche bien, et les petits objets restent loin de la bouche.',
    quiz: [
      q('Ton ami avale de travers et tousse fort. Que fais-tu ?', 'Je lui dis de continuer à tousser et je reste avec lui', 'Je lui tape très fort dans le dos', 'Je lui donne un gâteau', 'S’il tousse, l’air passe encore. La toux peut faire sortir l’aliment.'),
      q('Il ne peut plus parler ni respirer. Que fais-tu ?', 'Je crie pour appeler un adulte tout de suite', 'J’attends un peu', 'Je lui dis d’aller dormir', 'C’est très urgent : un adulte doit l’aider et on appelle le 190.'),
      q('Comment manger sans danger ?', 'Assis, en mâchant bien', 'En courant', 'En sautant sur le lit', 'Quand on bouge ou qu’on rit, un morceau peut se coincer.'),
    ],
  },
  sting: {
    title: 'Piqûres et morsures', intro: 'Abeille, chien, scorpion… On s’éloigne calmement et on prévient toujours un adulte.',
    steps: ['Éloigne-toi doucement de l’animal.', 'Montre la piqûre ou la morsure à un adulte.', 'Piqûre d’abeille : l’adulte retire le dard sans l’écraser et met du froid, enveloppé dans un tissu.', 'Morsure de chien ou de chat : on lave à l’eau et au savon, puis on va toujours voir un médecin.'],
    never: ['Sucer ou couper une morsure de serpent.', 'Embêter un animal qui mange ou qui dort.', 'Cacher une morsure, même petite.'],
    remember: 'Piqûre dans la bouche, mal à respirer, serpent ou scorpion : on reste calme, sans bouger, et on appelle le 190.',
    quiz: [
      q('Un chien t’a mordu un tout petit peu. Que fais-tu ?', 'Je le dis à un adulte et on va chez le médecin', 'Je le cache', 'Je mets juste un autocollant', 'Une morsure peut transmettre la rage, une maladie très grave. Le médecin peut te protéger.'),
      q('Une abeille t’a piqué. Qu’est-ce qui calme la douleur ?', 'Du froid enveloppé dans un tissu', 'Gratter très fort', 'Mettre de la terre', 'Le froid diminue la douleur et le gonflement.'),
      q('Un serpent ou un scorpion a piqué quelqu’un. Que faut-il faire ?', 'Il reste calme sans bouger et on appelle le 190', 'On aspire le venin', 'Il court jusqu’à la maison', 'Quand on bouge, le venin se répand plus vite. Aspirer est dangereux.'),
    ],
  },
  fall: {
    title: 'Après une chute', intro: 'Vélo, escalier, football… Après une chute, le secret du héros, c’est de ne pas bouger ce qui fait mal.',
    steps: ['Demande : « Où as-tu mal ? »', 'Dis à la personne de ne pas bouger la partie qui fait mal.', 'Appelle un adulte, qui appellera les secours si besoin.', 'Reste près d’elle, parle-lui doucement et couvre-la si elle a froid.'],
    never: ['Tirer sur un bras ou une jambe qui fait mal.', 'Relever quelqu’un qui a mal au dos, au cou ou à la tête.', 'Cacher un coup sur la tête.'],
    remember: 'Après un coup sur la tête, si la personne vomit, a très sommeil ou ne répond plus, on appelle le 190.',
    quiz: [
      q('Ton ami tombe et son bras lui fait très mal. Que fais-tu ?', 'Je lui dis de ne pas le bouger et j’appelle un adulte', 'Je tire sur son bras', 'Je lui dis de jouer quand même', 'Si l’os est abîmé, bouger peut aggraver la blessure.'),
      q('Quelqu’un est tombé et a mal au dos. Que fais-tu ?', 'Je le laisse où il est et j’appelle de l’aide', 'Je l’aide à se lever vite', 'Je le fais marcher', 'Le dos et le cou sont fragiles. On ne déplace pas la personne.'),
      q('Tu t’es cogné la tête, mais ça va. Que fais-tu ?', 'Je le dis quand même à un adulte', 'Je n’en parle pas', 'Je recommence', 'Un problème peut apparaître plus tard. Un adulte doit te surveiller.'),
    ],
  },
  bleeding: {
    title: 'Quand ça saigne beaucoup', intro: 'Si le sang coule fort et ne s’arrête pas, chaque minute compte. Le geste à retenir : appuyer !',
    steps: ['Crie pour appeler un adulte et faites appeler le 190.', 'La personne blessée s’allonge et appuie fort sur sa plaie avec un tissu propre.', 'Si elle n’y arrive pas, un adulte appuie à sa place, avec des gants ou un sac propre sur la main.', 'On continue d’appuyer, sans lâcher, jusqu’à l’arrivée des secours. Parle-lui pour la rassurer.'],
    never: ['Lâcher pour regarder si ça saigne encore.', 'Retirer un objet planté dans la plaie.', 'Toucher le sang avec les mains nues.'],
    remember: 'Ça saigne beaucoup ? On s’allonge, on appuie fort, on appelle le 190.',
    quiz: [
      q('Comment savoir si un saignement est grave ?', 'Un mouchoir est plein de sang en quelques secondes', 'Il y a une toute petite goutte', 'La peau est un peu rose', 'Si le sang remplit vite un mouchoir et ne s’arrête pas, c’est une urgence.'),
      q('Quel geste aide à arrêter le sang ?', 'Appuyer fort sur la plaie sans lâcher', 'Souffler sur la plaie', 'Secouer le bras', 'Appuyer sans relâcher empêche le sang de sortir.'),
      q('La personne blessée a la tête qui tourne. Comment l’installer ?', 'Allongée', 'Debout', 'En train de marcher', 'Allongée, elle ne risque pas de tomber et son corps résiste mieux.'),
    ],
  },
  unwell: {
    title: 'Quelqu’un se sent mal', intro: 'Tout pâle, en sueur, mal au ventre ou à la poitrine : c’est un malaise. Ton rôle : le repos et l’alerte.',
    steps: ['Dis à la personne d’arrêter ce qu’elle fait et de s’allonger. Si elle respire mal, elle reste assise.', 'Appelle un adulte tout de suite.', 'Demande : « Où as-tu mal ? Depuis quand ? Est-ce la première fois ? »', 'L’adulte appelle le 190 et répète tes informations. Reste près d’elle et rassure-la.'],
    never: ['Lui donner un médicament toi-même.', 'La laisser seule.', 'Lui dire de continuer à jouer ou à courir.'],
    remember: 'Bouche de travers, bras tout faible, mots bizarres ou douleur dans la poitrine : on appelle le 190 tout de suite.',
    quiz: [
      q('Ton camarade est tout pâle et transpire. Que fais-tu ?', 'Je le fais s’allonger et j’appelle un adulte', 'Je lui dis de courir un peu', 'Je lui donne un médicament', 'Le repos évite une chute, et l’adulte saura demander un avis médical.'),
      q('Une personne a du mal à respirer. Comment l’installer ?', 'Assise', 'À plat ventre', 'La tête en bas', 'Assise, elle respire plus facilement.'),
      q('Papi parle bizarrement et sa bouche est de travers. Que faut-il faire ?', 'Appeler le 190 tout de suite', 'Attendre demain', 'Lui faire faire du sport', 'Ces signes soudains sont une grande urgence : il faut vite des médecins.'),
    ],
  },
  asleep: {
    title: 'Une personne ne répond plus', intro: 'Elle est par terre, comme endormie, mais ne se réveille pas ? Un héros vérifie, crie et appelle.',
    steps: ['Regarde d’abord s’il n’y a pas de danger autour.', 'Parle-lui fort : « Tu m’entends ? Ouvre les yeux ! » et serre-lui doucement la main.', 'Elle ne répond pas ? Crie « À l’aide ! » pour qu’un adulte vienne.', 'Appelez le 190, mettez le haut-parleur et faites exactement ce que les secours disent.'],
    never: ['Lui donner à boire ou à manger.', 'Croire qu’elle dort et s’en aller.', 'Lui verser de l’eau ou la secouer fort.'],
    remember: 'Je parle, je serre la main, je crie à l’aide, on appelle le 190.',
    quiz: [
      q('Mamie est par terre. Comment savoir si elle t’entend ?', 'Je lui parle et je lui serre la main', 'Je lui verse de l’eau', 'Je m’en vais sans rien dire', 'Si elle t’entend, elle peut ouvrir les yeux ou serrer ta main.'),
      q('Elle ne répond pas. Que fais-tu ?', 'Je crie à l’aide et on appelle le 190', 'Je la laisse dormir', 'Je lui donne à boire', 'Une personne qui ne répond pas a besoin de secours très vite.'),
      q('Pourquoi ne faut-il pas lui donner à boire ?', 'Elle pourrait s’étouffer', 'Elle n’aime pas l’eau', 'Le verre est trop petit', 'Quand on ne réagit plus, on ne peut pas bien avaler.'),
    ],
  },
  fire: {
    title: 'Au feu !', intro: 'Le feu et la fumée vont très vite. Le plus important : sortir, puis appeler.',
    steps: ['Préviens tout le monde : crie « Au feu ! »', 'Sors vite, sans rien emporter. S’il y a de la fumée, avance tout près du sol.', 'Prends l’escalier et ferme les portes derrière toi si tu peux.', 'Une fois dehors, avec un adulte, appelez la Protection Civile au 198.'],
    never: ['Se cacher sous le lit ou dans un placard.', 'Prendre l’ascenseur.', 'Retourner à l’intérieur, même pour un jouet.'],
    remember: 'Je sors, j’appelle le 198, je ne retourne jamais dedans.',
    quiz: [
      q('Il y a le feu à la maison. Que fais-tu ?', 'Je sors vite et je préviens tout le monde', 'Je me cache sous mon lit', 'Je cherche mes jouets', 'Si tu te caches, les pompiers auront du mal à te trouver.'),
      q('Il y a de la fumée. Comment avances-tu ?', 'Tout près du sol', 'Debout en courant', 'En sautant', 'La fumée monte : l’air est meilleur près du sol.'),
      q('Tu es dehors, mais ton doudou est resté dedans. Que fais-tu ?', 'Je reste dehors et je le dis aux pompiers', 'Je retourne le chercher', 'J’envoie mon petit frère', 'On ne retourne jamais dans une maison en feu. Ta vie est plus précieuse.'),
    ],
  },
  quake: {
    title: 'Quand la terre tremble', intro: 'Un séisme secoue tout pendant quelques secondes. On ne court pas : on s’abrite.',
    steps: ['À l’intérieur : reste dedans et glisse-toi sous une table solide.', 'Éloigne-toi des fenêtres et des meubles qui peuvent tomber.', 'Dehors : va dans un endroit dégagé, loin des murs et des fils électriques.', 'Quand ça s’arrête, sors calmement avec un adulte, par l’escalier. La terre peut trembler encore.'],
    never: ['Courir dehors pendant les secousses.', 'Prendre l’ascenseur.', 'Allumer une bougie ou une allumette après.'],
    remember: 'Pendant : sous la table. Après : dehors, loin des murs.',
    quiz: [
      q('La terre tremble et tu es en classe. Où te mets-tu ?', 'Sous une table solide', 'Près de la fenêtre', 'Dans l’ascenseur', 'La table te protège des objets qui tombent.'),
      q('La terre tremble et tu es dehors. Que fais-tu ?', 'Je m’éloigne des murs et des fils électriques', 'Je me colle contre un mur', 'Je rentre vite dans une maison', 'Des morceaux de mur, des tuiles ou des fils peuvent tomber.'),
      q('Après la secousse, pourquoi faut-il rester prudent ?', 'La terre peut trembler encore', 'Il va neiger', 'Il est l’heure de dormir', 'Après un séisme, il y a souvent d’autres petites secousses.'),
    ],
  },
  flood: {
    title: 'L’eau monte !', intro: 'Après une grosse pluie, un oued ou une rue peut se remplir très vite. L’eau est plus forte que toi !',
    steps: ['Va en hauteur : à l’étage ou sur une colline, avec un adulte.', 'Reste loin des oueds, des ponts et des rues inondées.', 'Un adulte coupe l’électricité et le gaz si c’est sans danger.', 'Écoutez les consignes et attendez les secours en faisant signe depuis en haut.'],
    never: ['Marcher, jouer ou nager dans l’eau qui coule.', 'Traverser un oued en voiture ou à pied.', 'Toucher un appareil électrique mouillé.'],
    remember: 'L’eau monte ? Moi aussi : je vais en hauteur et j’attends les secours.',
    quiz: [
      q('L’eau entre dans la maison. Où vas-tu ?', 'À l’étage, avec un adulte', 'À la cave', 'Dans la rue inondée', 'Plus on est haut, plus on est loin de l’eau.'),
      q('La route est couverte d’eau. Que fait-on ?', 'On ne la traverse pas', 'On traverse en courant', 'On y joue', 'On ne voit pas les trous, et le courant peut emporter même une voiture.'),
      q('Ton ballon est tombé dans l’oued qui coule fort. Que fais-tu ?', 'Je le laisse et je m’éloigne', 'Je vais le chercher', 'Je me penche pour l’attraper', 'Un ballon se remplace. Le courant peut t’emporter en un instant.'),
    ],
  },
  comfort: {
    title: 'Rassurer quelqu’un', intro: 'Pas besoin de super-pouvoir : une voix douce, c’est déjà du secours !',
    steps: ['Mets-toi à sa hauteur et dis ton prénom.', 'Parle doucement et explique : « Un adulte arrive, je reste avec toi. »', 'Écoute, sans te moquer. Pleurer, c’est normal.', 'Propose-lui ta main. Respirez ensemble, lentement.'],
    never: ['Se moquer ou filmer.', 'Dire « Ce n’est rien » quand la personne a mal.', 'La forcer à parler ou à bouger.'],
    remember: 'Toi aussi, tu as eu peur ? Parles-en à un adulte. Même les héros en ont besoin.',
    quiz: [
      q('Un enfant pleure après une chute. Que lui dis-tu ?', '« Je reste avec toi, un adulte arrive »', '« Arrête de pleurer ! »', '« Tu es un bébé »', 'Une présence calme et gentille aide à avoir moins peur.'),
      q('Quelqu’un s’est fait mal et tes amis veulent filmer. Que fais-tu ?', 'Je leur dis d’arrêter et d’aller chercher de l’aide', 'Je filme aussi', 'Je ris avec eux', 'Une personne blessée a besoin de respect et d’aide, pas d’une vidéo.'),
      q('Après un accident, tu fais des cauchemars. Que fais-tu ?', 'J’en parle à un adulte de confiance', 'Je garde ça pour moi', 'J’ai honte', 'Avoir peur après est normal. En parler fait du bien.'),
    ],
  },
  bag: {
    title: 'Le sac d’urgence', intro: 'Un héros se prépare avant ! Avec ta famille, remplis un sac prêt à emporter.',
    steps: ['Mettez de l’eau et de la nourriture qui se garde longtemps.', 'Ajoutez une lampe, une radio et un sifflet pour appeler les secours.', 'Ajoutez une trousse de secours, une couverture et les médicaments de la famille, rangés par un adulte.', 'Choisissez ensemble un lieu de rendez-vous et apprends par cœur le numéro d’un parent.'],
    never: ['Prendre des choses dans le sac pour jouer.', 'Toucher aux médicaments, aux ciseaux ou aux allumettes.', 'Oublier de vérifier les dates avec un adulte.'],
    remember: 'Eau, lampe, radio, sifflet, trousse, couverture : le sac est prêt !',
    quiz: [
      q('À quoi sert le sifflet dans le sac ?', 'À appeler les secours de loin', 'À jouer à l’arbitre', 'À réveiller le chat', 'Le son d’un sifflet porte plus loin que la voix.'),
      q('Que met-on dans le sac d’urgence ?', 'De l’eau, une lampe et une trousse de secours', 'Une console et des bonbons', 'Un vase', 'On choisit ce qui aide à boire, à voir et à se soigner.'),
      q('Pourquoi choisir un lieu de rendez-vous en famille ?', 'Pour se retrouver si on est séparés', 'Pour jouer à cache-cache', 'Pour acheter du pain', 'Après une catastrophe, le téléphone peut ne plus marcher.'),
    ],
  },
}

const en: Record<TopicId, TopicText> = {
  call: {
    title: 'Calling for help', intro: 'When it is serious, a hero quickly tells an adult. If there is no adult, the hero can make the call.',
    steps: ['Find an adult and explain what is happening.', 'Choose the right number: 190 for the ambulance (SAMU), 198 for Civil Protection, 197 for the police, 193 for the National Guard.', 'Say exactly where you are and what happened.', 'Answer the questions and hang up only when you are told to.'],
    never: ['Call as a joke.', 'Hang up too early.'],
    remember: 'These numbers are free. Where? What? How many people? That is what you need to say.',
    quiz: [
      q('Someone is very ill. Which number calls the ambulance (SAMU) in Tunisia?', '190', '193', '197', '190 is the SAMU, for health emergencies.'),
      q('There is a fire. Who do you call?', 'Civil Protection, on 198', 'A friend', 'Nobody, I wait', 'Civil Protection puts out fires and rescues people. Their number is 198.'),
      q('When can you hang up?', 'When the emergency worker tells me to', 'Right after saying hello', 'As soon as I feel scared', 'They may have more questions or advice for you.'),
    ],
  },
  protect: {
    title: 'Safety first', intro: 'Before helping, a hero stops and looks. If heroes get hurt too, they cannot help!',
    steps: ['Stop and keep your distance.', 'Look around: cars, fire, smoke, electric wire, smell of gas?', 'Warn others so they stay away.', 'Call an adult: they turn off the power or remove the danger.'],
    never: ['Run into the road to help someone.', 'Touch a person who is in contact with electricity.', 'Go into a room full of smoke.'],
    remember: 'I stop, I look, I call. My safety comes first.',
    quiz: [
      q('You see a road accident. What do you do first?', 'Stay somewhere safe and call an adult', 'Run into the middle of the road', 'Get closer to take a photo', 'Another car could come. First, stay safe.'),
      q('Someone is touching a damaged electric wire. What do you do?', 'I don’t touch them and I shout for an adult', 'I pull their hand', 'I pour water on them', 'The current could reach you. An adult must turn off the power first.'),
      q('It smells of gas at home. What do you do?', 'I go outside and tell an adult', 'I turn on the light to see', 'I light a candle', 'A tiny spark can cause an explosion, even from a light switch.'),
    ],
  },
  wound: {
    title: 'A small cut', intro: 'Small cuts and scraped knees happen! Here is how to take care of them.',
    steps: ['Tell an adult and both wash your hands with soap.', 'Rinse the cut under tap water to remove the dirt.', 'Gently dry the skin around it.', 'Put on a clean plaster, then wash your hands again.'],
    never: ['Put dirt on the cut or scratch it.', 'Pull out an object stuck in the skin.', 'Touch someone else’s blood with bare hands.'],
    remember: 'If it bleeds a lot, press hard with a clean cloth and call for help.',
    quiz: [
      q('You scraped your knee a little. What do you do?', 'Rinse it under tap water', 'Put dirt on it', 'Scratch it', 'Water removes dirt and many of the germs.'),
      q('A piece of glass is stuck in the skin. What do you do?', 'Leave it and call an adult', 'Pull it out quickly', 'Press on it', 'Pulling it out can make the wound worse and bleed more.'),
      q('A wound is bleeding a lot. What should be done?', 'Press hard with a clean cloth and call for help', 'Wait for it to stop', 'Put on a tiny plaster and play', 'Pressing without letting go helps stop the blood until help arrives.'),
    ],
  },
  nose: {
    title: 'Nosebleeds', intro: 'A nosebleed looks scary, but most of the time it is not serious. Stay calm!',
    steps: ['Sit down.', 'Lean your head forward, then blow your nose.', 'Pinch your nostrils with two fingers and breathe through your mouth.', 'Keep pinching for 10 minutes without letting go, with an adult near you.'],
    never: ['Tip your head back.', 'Lie down.', 'Let go every minute to check.'],
    remember: 'If it does not stop, comes back, or started after a knock, an adult asks a doctor.',
    quiz: [
      q('Your nose is bleeding. How do you hold your head?', 'Leaning forward', 'Tipped back', 'On a pillow, lying down', 'With your head forward, you don’t swallow the blood.'),
      q('How long should you pinch your nose?', '10 minutes without letting go', '10 seconds', 'All night', 'It takes 10 minutes of steady pinching to stop the blood.'),
      q('After 10 minutes it is still bleeding. What now?', 'An adult asks a doctor', 'I go back to playing ball', 'I tell nobody', 'A nosebleed that does not stop should be checked by a doctor.'),
    ],
  },
  burn: {
    title: 'Burns', intro: 'Oven, hot tea, sunshine… For a burn, a hero’s best friend is tap water!',
    steps: ['Move away from the heat and call an adult.', 'Straight away, run lukewarm water, not hot and not icy, over the burn.', 'Keep the water running for a long time, until the pain eases.', 'An adult asks a doctor, because you are a child.'],
    never: ['Put on ice, toothpaste or butter.', 'Pop a blister.', 'Pull off clothes stuck to the skin.'],
    remember: 'Quick, water! If the burn is big, or on the face or hands, call 190.',
    quiz: [
      q('You burned your finger. What do you do right away?', 'Hold it under lukewarm tap water', 'Put toothpaste on it', 'Blow on it and wait', 'Water cools the skin, eases the pain and limits the burn.'),
      q('A blister appears. What do you do?', 'Leave it and show an adult', 'Pop it', 'Rub it', 'The blister protects the skin. If you pop it, germs can get in.'),
      q('Where should you not play, to avoid burns?', 'Near the oven and saucepans', 'In your bedroom', 'In the garden', 'In the kitchen, a hot pan can tip over.'),
    ],
  },
  choking: {
    title: 'When someone chokes', intro: 'Food or a small toy can block the air in the throat. We must act fast.',
    steps: ['Ask: “Can you talk?”', 'If the person talks or coughs, tell them to keep coughing and stay close.', 'If they cannot talk, cough or breathe, shout loudly for an adult.', 'Have someone call 190 while an adult who knows what to do helps.'],
    never: ['Hit the back of someone who is still coughing well.', 'Put marbles, coins or small toys in your mouth.', 'Run or laugh with your mouth full.'],
    remember: 'I sit down to eat, I chew well, and small objects stay away from my mouth.',
    quiz: [
      q('Your friend’s food goes down the wrong way and they cough hard. What do you do?', 'Tell them to keep coughing and stay with them', 'Hit them very hard on the back', 'Give them a cake', 'If they cough, air still gets through. Coughing can push the food out.'),
      q('They can no longer talk or breathe. What do you do?', 'Shout for an adult right away', 'Wait a little', 'Tell them to go to sleep', 'This is very urgent: an adult must help and someone calls 190.'),
      q('How do you eat safely?', 'Sitting down and chewing well', 'While running', 'While jumping on the bed', 'When you move or laugh, a piece can get stuck.'),
    ],
  },
  sting: {
    title: 'Stings and bites', intro: 'Bee, dog, scorpion… Move away calmly and always tell an adult.',
    steps: ['Move slowly away from the animal.', 'Show the sting or bite to an adult.', 'Bee sting: the adult removes the stinger without squashing it and applies something cold wrapped in a cloth.', 'Dog or cat bite: wash it with soap and water, then always see a doctor.'],
    never: ['Suck or cut a snake bite.', 'Bother an animal that is eating or sleeping.', 'Hide a bite, even a small one.'],
    remember: 'Sting in the mouth, trouble breathing, snake or scorpion: stay calm, keep still and call 190.',
    quiz: [
      q('A dog bit you just a little. What do you do?', 'Tell an adult and go to the doctor', 'Hide it', 'Just put a sticker on it', 'A bite can pass on rabies, a very serious disease. The doctor can protect you.'),
      q('A bee stung you. What eases the pain?', 'Something cold wrapped in a cloth', 'Scratching very hard', 'Putting dirt on it', 'Cold reduces pain and swelling.'),
      q('A snake or scorpion has stung someone. What should be done?', 'They stay calm and still, and we call 190', 'Suck out the venom', 'They run home', 'Moving spreads the venom faster. Sucking it is dangerous.'),
    ],
  },
  fall: {
    title: 'After a fall', intro: 'Bike, stairs, football… After a fall, the hero’s secret is not to move the part that hurts.',
    steps: ['Ask: “Where does it hurt?”', 'Tell the person not to move the part that hurts.', 'Call an adult, who will call for help if needed.', 'Stay close, talk gently and cover them if they are cold.'],
    never: ['Pull on an arm or leg that hurts.', 'Lift someone whose back, neck or head hurts.', 'Hide a knock on the head.'],
    remember: 'After a knock on the head, if the person vomits, is very sleepy or stops answering, call 190.',
    quiz: [
      q('Your friend falls and their arm hurts a lot. What do you do?', 'Tell them not to move it and call an adult', 'Pull on their arm', 'Tell them to keep playing', 'If the bone is damaged, moving can make it worse.'),
      q('Someone fell and their back hurts. What do you do?', 'Leave them where they are and call for help', 'Help them stand up fast', 'Make them walk', 'The back and neck are fragile. Do not move the person.'),
      q('You bumped your head but feel fine. What do you do?', 'I still tell an adult', 'I keep it to myself', 'I do it again', 'A problem can appear later. An adult should keep an eye on you.'),
    ],
  },
  bleeding: {
    title: 'Heavy bleeding', intro: 'If blood flows fast and does not stop, every minute counts. The move to remember: press!',
    steps: ['Shout for an adult and have someone call 190.', 'The injured person lies down and presses hard on the wound with a clean cloth.', 'If they cannot, an adult presses for them, with gloves or a clean bag over the hand.', 'Keep pressing, without letting go, until help arrives. Talk to them and reassure them.'],
    never: ['Let go to check whether it is still bleeding.', 'Pull out an object stuck in the wound.', 'Touch the blood with bare hands.'],
    remember: 'Bleeding a lot? Lie down, press hard, call 190.',
    quiz: [
      q('How can you tell that bleeding is serious?', 'A tissue fills with blood in a few seconds', 'There is one tiny drop', 'The skin is a little pink', 'If blood quickly fills a tissue and does not stop, it is an emergency.'),
      q('What helps to stop the blood?', 'Pressing hard on the wound without letting go', 'Blowing on the wound', 'Shaking the arm', 'Steady pressure keeps the blood from coming out.'),
      q('The injured person feels dizzy. What position is best?', 'Lying down', 'Standing up', 'Walking around', 'Lying down, they cannot fall and their body copes better.'),
    ],
  },
  unwell: {
    title: 'Someone feels unwell', intro: 'Very pale, sweating, pain in the tummy or chest: the person is unwell. Your job: rest and alert.',
    steps: ['Tell the person to stop what they are doing and lie down. If breathing is hard, they stay sitting.', 'Call an adult right away.', 'Ask: “Where does it hurt? Since when? Is it the first time?”', 'The adult calls 190 and passes on what you learned. Stay close and reassure the person.'],
    never: ['Give them medicine yourself.', 'Leave them alone.', 'Tell them to keep playing or running.'],
    remember: 'Crooked mouth, very weak arm, strange words or chest pain: call 190 right away.',
    quiz: [
      q('Your classmate is very pale and sweating. What do you do?', 'Have them lie down and call an adult', 'Tell them to run a little', 'Give them medicine', 'Resting prevents a fall, and the adult can ask for medical advice.'),
      q('Someone finds it hard to breathe. What position is best?', 'Sitting', 'Flat on their tummy', 'Head down', 'Breathing is easier when sitting.'),
      q('Grandpa speaks strangely and his mouth is crooked. What should be done?', 'Call 190 right away', 'Wait until tomorrow', 'Make him exercise', 'These sudden signs are a big emergency: doctors are needed fast.'),
    ],
  },
  asleep: {
    title: 'Someone does not answer', intro: 'They are on the floor, as if asleep, but won’t wake up? A hero checks, shouts and calls.',
    steps: ['First look around for any danger.', 'Speak loudly: “Can you hear me? Open your eyes!” and gently squeeze their hand.', 'No answer? Shout “Help!” so an adult comes.', 'Call 190, turn on the speaker and do exactly what the emergency team says.'],
    never: ['Give them food or drink.', 'Think they are just sleeping and walk away.', 'Pour water on them or shake them hard.'],
    remember: 'I talk, I squeeze the hand, I shout for help, we call 190.',
    quiz: [
      q('Grandma is on the floor. How do you know if she hears you?', 'I talk to her and squeeze her hand', 'I pour water on her', 'I leave without a word', 'If she hears you, she may open her eyes or squeeze your hand.'),
      q('She does not answer. What do you do?', 'Shout for help and we call 190', 'Let her sleep', 'Give her a drink', 'Someone who does not answer needs help very quickly.'),
      q('Why must you not give her a drink?', 'She could choke', 'She does not like water', 'The glass is too small', 'A person who does not react cannot swallow properly.'),
    ],
  },
  fire: {
    title: 'Fire!', intro: 'Fire and smoke move very fast. The most important thing: get out, then call.',
    steps: ['Warn everyone: shout “Fire!”', 'Get out fast and take nothing with you. If there is smoke, stay close to the floor.', 'Use the stairs and close doors behind you if you can.', 'Once outside, with an adult, call Civil Protection on 198.'],
    never: ['Hide under the bed or in a cupboard.', 'Take the lift.', 'Go back inside, even for a toy.'],
    remember: 'I get out, I call 198, I never go back in.',
    quiz: [
      q('There is a fire at home. What do you do?', 'Get out fast and warn everyone', 'Hide under my bed', 'Look for my toys', 'If you hide, firefighters will struggle to find you.'),
      q('There is smoke. How do you move?', 'Close to the floor', 'Standing up and running', 'Jumping', 'Smoke rises: the air is better near the floor.'),
      q('You are outside but your teddy is still inside. What do you do?', 'Stay outside and tell the firefighters', 'Go back to get it', 'Send my little brother', 'Never go back into a burning house. Your life is worth more.'),
    ],
  },
  quake: {
    title: 'When the ground shakes', intro: 'An earthquake shakes everything for a few seconds. Don’t run: take cover.',
    steps: ['Indoors: stay inside and get under a strong table.', 'Keep away from windows and furniture that could fall.', 'Outdoors: go to an open space, far from walls and electric wires.', 'When it stops, leave calmly with an adult, using the stairs. The ground may shake again.'],
    never: ['Run outside while it is shaking.', 'Take the lift.', 'Light a candle or a match afterwards.'],
    remember: 'During: under the table. After: outside, far from walls.',
    quiz: [
      q('The ground shakes and you are in class. Where do you go?', 'Under a strong table', 'Next to the window', 'Into the lift', 'The table protects you from falling objects.'),
      q('The ground shakes and you are outside. What do you do?', 'Move away from walls and electric wires', 'Press against a wall', 'Quickly enter a house', 'Pieces of wall, tiles or wires can fall.'),
      q('After the shaking, why must you stay careful?', 'The ground may shake again', 'It is going to snow', 'It is bedtime', 'Smaller shakes often follow an earthquake.'),
    ],
  },
  flood: {
    title: 'The water is rising!', intro: 'After heavy rain, a river bed or a street can fill up very fast. Water is stronger than you!',
    steps: ['Go up high: upstairs or onto a hill, with an adult.', 'Stay away from rivers, bridges and flooded streets.', 'An adult turns off the electricity and gas if it is safe.', 'Listen to the instructions and wait for help, waving from up high.'],
    never: ['Walk, play or swim in flowing water.', 'Cross a flooded river bed by car or on foot.', 'Touch a wet electrical device.'],
    remember: 'Water rising? So am I: I go up high and wait for help.',
    quiz: [
      q('Water is coming into the house. Where do you go?', 'Upstairs, with an adult', 'To the basement', 'Into the flooded street', 'The higher you are, the further you are from the water.'),
      q('The road is covered with water. What do we do?', 'We do not cross it', 'We run across', 'We play in it', 'You can’t see the holes, and the current can carry away even a car.'),
      q('Your ball fell into a fast river. What do you do?', 'Leave it and move away', 'Go in to get it', 'Lean over to catch it', 'A ball can be replaced. The current can sweep you away in a moment.'),
    ],
  },
  comfort: {
    title: 'Comforting someone', intro: 'No superpower needed: a gentle voice is already first aid!',
    steps: ['Get down to their level and say your name.', 'Speak softly and explain: “An adult is coming, I’m staying with you.”', 'Listen, without making fun. Crying is normal.', 'Offer your hand. Breathe slowly together.'],
    never: ['Make fun or film.', 'Say “It’s nothing” when the person is in pain.', 'Force them to talk or move.'],
    remember: 'Were you scared too? Talk to an adult. Even heroes need it.',
    quiz: [
      q('A child is crying after a fall. What do you say?', '“I’m staying with you, an adult is coming”', '“Stop crying!”', '“You’re a baby”', 'A calm and kind person nearby makes things less scary.'),
      q('Someone is hurt and your friends want to film. What do you do?', 'Tell them to stop and get help', 'Film too', 'Laugh with them', 'An injured person needs respect and help, not a video.'),
      q('After an accident you have nightmares. What do you do?', 'Talk to an adult I trust', 'Keep it to myself', 'Feel ashamed', 'Being scared afterwards is normal. Talking helps.'),
    ],
  },
  bag: {
    title: 'The emergency bag', intro: 'Heroes get ready early! With your family, pack a bag that is ready to go.',
    steps: ['Pack water and food that keeps for a long time.', 'Add a torch, a radio and a whistle to call for help.', 'Add a first aid kit, a blanket and the family’s medicines, packed by an adult.', 'Choose a meeting place together and learn a parent’s phone number by heart.'],
    never: ['Take things out of the bag to play.', 'Touch the medicines, scissors or matches.', 'Forget to check the dates with an adult.'],
    remember: 'Water, torch, radio, whistle, first aid kit, blanket: the bag is ready!',
    quiz: [
      q('What is the whistle in the bag for?', 'Calling for help from far away', 'Playing referee', 'Waking the cat', 'A whistle carries further than your voice.'),
      q('What goes in the emergency bag?', 'Water, a torch and a first aid kit', 'A game console and sweets', 'A vase', 'We choose things that help us drink, see and treat wounds.'),
      q('Why choose a family meeting place?', 'To find each other if we are separated', 'To play hide-and-seek', 'To buy bread', 'After a disaster, phones may stop working.'),
    ],
  },
}

const ar: Record<TopicId, TopicText> = {
  call: {
    title: 'كيفاش نكلّمو الإسعاف', intro: 'كي تبدا الحاجة خطيرة، البطل يعيّط فيسع لحد كبير. كان ما فمّا حتى حد كبير، ينجّم يكلّم هو.',
    steps: ['لوّج على حد كبير وقلّو شنوّة صاير.', 'اختار النومرو الصحيح: 190 للإسعاف (SAMU)، 198 للحماية المدنية، 197 للشرطة، 193 للحرس الوطني.', 'قول وين إنتي بالضبط وشنوّة صار.', 'جاوب على الأسئلة وما تسكّر التليفون كان كي يقولولك.'],
    never: ['تكلّمهم باش تفدلك.', 'تسكّر التليفون قبل ما تكمّل.'],
    remember: 'النوامر هاذم بلاش. وين؟ شنوّة صار؟ قدّاش من واحد؟ هاذا اللي لازمك تقولو.',
    quiz: [
      q('فمّا واحد مريض برشا. شنوّة نومرو الإسعاف (SAMU)؟', '190', '193', '197', '190 هو نومرو الإسعاف، للحالات الصحية المستعجلة.'),
      q('شعلت النار. شكون تكلّم؟', 'الحماية المدنية على 198', 'صاحبي', 'حتى حد، نستنّى', 'الحماية المدنية تطفّي النار وتنقذ الناس. النومرو متاعها 198.'),
      q('وقتاش تنجّم تسكّر التليفون؟', 'كي يقولولي سكّر', 'طول بعد ما نقول عسلامة', 'كي نخاف', 'ينجّمو يسألوك أسئلة أخرى ولا يعطيوك نصايح.'),
    ],
  },
  protect: {
    title: 'أول حاجة: احمي روحك', intro: 'قبل ما يعاون، البطل يوقف ويشوف. كان يتجرح هو زادة، ما عادش ينجّم يعاون!',
    steps: ['اوقف وابقى بعيد شوية.', 'شوف بحذاك: كراهب، نار، دخّان، خيط ضو، ريحة غاز؟', 'نبّه الناس باش ما يقربوش.', 'عيّط لحد كبير: هو اللي يقصّ الضو ولا يبعّد الخطر.'],
    never: ['تجري في وسط الكياس باش تعاون حد.', 'تمسّ واحد شادّو الضو.', 'تدخل لبيت معبّية بالدخّان.'],
    remember: 'نوقف، نشوف، ونعيّط. سلامتي هي الأولى.',
    quiz: [
      q('شفت حادث في الكياس. شنوّة تعمل أول حاجة؟', 'نقعد في بلاصة آمنة ونعيّط لحد كبير', 'نجري لوسط الكياس', 'نقرب باش ناخو تصويرة', 'تنجّم تجي كرهبة أخرى. أول حاجة نحميو رواحنا.'),
      q('فمّا واحد يمسّ في خيط ضو مقصوص. شنوّة تعمل؟', 'ما نمسّوش ونصيح باش يجي حد كبير', 'نجبدو من يدّو', 'نصبّ عليه الماء', 'الضو ينجّم يوصللك إنتي زادة. لازم حد كبير يقصّ الضو أول.'),
      q('شمّيت ريحة غاز في الدار. شنوّة تعمل؟', 'نخرج ونقول لحد كبير', 'نشعّل الضو باش نشوف', 'نشعّل شمعة', 'شرارة صغيرة تنجّم تعمل انفجار، حتى متاع زرّ الضو.'),
    ],
  },
  wound: {
    title: 'جرح صغير', intro: 'جرح صغير ولا ركبة مكشوطة، حاجة تصير! هاو كيفاش نتلهاو بيها.',
    steps: ['قول لحد كبير واغسلو يديكم بالصابون.', 'اغسل الجرح بماء السبّالة باش تنحّي الوسخ.', 'نشّف الجلدة اللي بحذاه بالشوية.', 'حطّ فاصمة نظيفة، ومن بعد عاود اغسل يديك.'],
    never: ['تحطّ التراب ولا تحكّ الجرح.', 'تنحّي حاجة داخلة في الجلدة.', 'تمسّ دم واحد آخر بيديك من غير قفّازات.'],
    remember: 'كان الدم يسيل برشا، نعفسو بالقوي بقماشة نظيفة ونكلّمو الإسعاف.',
    quiz: [
      q('ركبتك تكشطت شوية. شنوّة تعمل؟', 'نغسلها بماء السبّالة', 'نحطّ عليها التراب', 'نحكّها', 'الماء ينحّي الوسخ وبرشا جراثيم.'),
      q('فمّا قزاز داخل في الجلدة. شنوّة تعمل؟', 'ما نمسّوش ونعيّط لحد كبير', 'ننحّيه فيسع', 'نعفس عليه', 'كان ننحّيوه، الجرح ينجّم يولّي أخطر ويسيل أكثر.'),
      q('الجرح يسيل برشا. شنوّة لازم نعملو؟', 'نعفسو بالقوي بقماشة نظيفة ونكلّمو الإسعاف', 'نستنّاوه يوفى وحدو', 'نحطّو فاصمة صغيرة ونلعبو', 'كي نعفسو من غير ما نسيّبو، نعاونو الدم باش يوقف حتى يجي الإسعاف.'),
    ],
  },
  nose: {
    title: 'كي الخشم يسيل بالدم', intro: 'الدم من الخشم يخوّف، أما في أغلب الوقت ما هوش خطير. اقعد هادي!',
    steps: ['اقعد على كرسي.', 'ميّل راسك للقدّام، ومن بعد امخط.', 'شدّ خشمك بصوابعك الزوز وتنفّس من فمّك.', 'ابقى شادّو 10 دقايق من غير ما تسيّب، ومعاك حد كبير.'],
    never: ['تميّل راسك لتالي.', 'تتكّى.', 'تسيّب كل دقيقة باش تشوف.'],
    remember: 'كان الدم ما وقفش، ولا عاود، ولا جا بعد ضربة، حد كبير يسأل الطبيب.',
    quiz: [
      q('خشمك يسيل بالدم. كيفاش تحطّ راسك؟', 'نميّلو للقدّام', 'نميّلو لتالي', 'نتكّى على المخدّة', 'كي راسك للقدّام، ما تبلعش الدم.'),
      q('قدّاش من وقت لازم تشدّ خشمك؟', '10 دقايق من غير ما نسيّب', '10 ثواني', 'الليل الكل', 'لازم 10 دقايق من غير ما تسيّب باش الدم يوقف.'),
      q('بعد 10 دقايق مازال يسيل. شنوّة نعملو؟', 'حد كبير يسأل الطبيب', 'نرجع نلعب بالكورة', 'ما نقول لحتى حد', 'الدم اللي ما يوقفش لازم يشوفو الطبيب.'),
    ],
  },
  burn: {
    title: 'الحروق', intro: 'فور، تاي سخون، شمس… في الحروق، صاحب البطل هو ماء السبّالة!',
    steps: ['ابعد على الحاجة السخونة وعيّط لحد كبير.', 'طول حطّ الحرق تحت ماء السبّالة، لا سخون لا مثلّج.', 'خلّي الماء يجري برشا وقت، حتى الوجيعة تنقص.', 'حد كبير يسأل الطبيب، على خاطرك مازلت صغير.'],
    never: ['تحطّ الثلج ولا معجون السنين ولا الزبدة.', 'تفقّع النفّاخة.', 'تنحّي حوايج لاصقين في الجلدة.'],
    remember: 'فيسع، الماء! كان الحرق كبير، ولا في الوجه ولا في اليدين، نكلّمو 190.',
    quiz: [
      q('حرقت صبعك. شنوّة تعمل طول؟', 'نحطّو تحت ماء السبّالة الفاتر', 'نحطّ عليه معجون السنين', 'ننفخ عليه ونستنّى', 'الماء يبرّد الجلدة وينقّص الوجيعة وما يخلّيش الحرق يكبر.'),
      q('طلعت نفّاخة. شنوّة تعمل؟', 'نخلّيها ونورّيها لحد كبير', 'نفقّعها', 'نحكّها', 'النفّاخة تحمي الجلدة. كان تفقّعها، الجراثيم تنجّم تدخل.'),
      q('وين ما لازمكش تلعب باش ما تتحرقش؟', 'بحذا الفور والطناجر', 'في بيتي', 'في الجنينة', 'في الكوجينة، طنجرة سخونة تنجّم تتقلب.'),
    ],
  },
  choking: {
    title: 'كي حد يشرق', intro: 'ماكلة ولا لعبة صغيرة تنجّم تسكّر الهواء في القرجومة. لازم نتصرّفو فيسع.',
    steps: ['اسألو: «تنجّم تحكي؟»', 'كان يحكي ولا يكحّ، قلّو يكمّل يكحّ وابقى بحذاه.', 'كان ما عادش ينجّم يحكي ولا يكحّ ولا يتنفّس، صيح بالقوي باش يجي حد كبير.', 'خلّيو واحد يكلّم 190، وحد كبير يعرف شنوّة يعمل يعاونو.'],
    never: ['تضرب على ظهر واحد مازال يكحّ مليح.', 'تحطّ في فمّك كعبة بيّة ولا فلوس ولا لعبة صغيرة.', 'تجري ولا تضحك وفمّك معبّي.'],
    remember: 'ناكل وأنا قاعد، نمضغ مليح، والحاجات الصغار بعيدة على فمّي.',
    quiz: [
      q('صاحبك شرق وقاعد يكحّ بالقوي. شنوّة تعمل؟', 'نقلّو كمّل كحّ ونقعد بحذاه', 'نضربو بالقوي على ظهرو', 'نعطيه قاطو', 'مادام يكحّ، الهواء مازال يتعدّى. الكحّة تنجّم تخرّج الماكلة.'),
      q('ما عادش ينجّم يحكي ولا يتنفّس. شنوّة تعمل؟', 'نصيح طول باش يجي حد كبير', 'نستنّى شوية', 'نقلّو امشي ارقد', 'هاذي حاجة مستعجلة برشا: حد كبير لازم يعاونو ونكلّمو 190.'),
      q('كيفاش ناكلو من غير خطر؟', 'قاعدين ونمضغو مليح', 'وأحنا نجريو', 'وأحنا ننقّزو على الفرش', 'كي نتحرّكو ولا نضحكو، الماكلة تنجّم توحل.'),
    ],
  },
  sting: {
    title: 'اللسعات والعضّات', intro: 'نحلة، كلب، عقرب… نبعدو بالهداوة وديما نقولو لحد كبير.',
    steps: ['ابعد على الحيوان بالشوية.', 'ورّي اللسعة ولا العضّة لحد كبير.', 'لسعة نحلة: حد كبير ينحّي الشوكة من غير ما يعفسها ويحطّ حاجة باردة ملفوفة في قماشة.', 'عضّة كلب ولا قطّوس: نغسلوها بالماء والصابون، وديما نمشيو للطبيب.'],
    never: ['تمصّ ولا تقصّ عضّة حنش.', 'تقلّق حيوان ياكل ولا راقد.', 'تخبّي عضّة، حتى لو كانت صغيرة.'],
    remember: 'لسعة في الفمّ، صعوبة في التنفّس، حنش ولا عقرب: نقعدو هاديين، ما نتحرّكوش، ونكلّمو 190.',
    quiz: [
      q('كلب عضّك شوية. شنوّة تعمل؟', 'نقول لحد كبير ونمشيو للطبيب', 'نخبّيها', 'نحطّ عليها ستيكر برك', 'العضّة تنجّم تعطيك داء الكلب، مرض خطير برشا. الطبيب ينجّم يحميك.'),
      q('نحلة لسعتك. شنوّة ينقّص الوجيعة؟', 'حاجة باردة ملفوفة في قماشة', 'نحكّ بالقوي', 'نحطّ التراب', 'البارد ينقّص الوجيعة والنفخة.'),
      q('حنش ولا عقرب لسع واحد. شنوّة لازم نعملو؟', 'يقعد هادي وما يتحرّكش ونكلّمو 190', 'نمصّو السمّ', 'يجري للدار', 'كي يتحرّك، السمّ يمشي أسرع في البدن. والمصّ خطير.'),
    ],
  },
  fall: {
    title: 'كي حد يطيح', intro: 'بسكلات، دروج، كورة… كي حد يطيح، سرّ البطل: ما نحرّكوش البلاصة اللي توجع.',
    steps: ['اسألو: «وين توجع فيك؟»', 'قلّو ما يحرّكش البلاصة اللي توجع.', 'عيّط لحد كبير، وهو يكلّم الإسعاف كان يلزم.', 'ابقى بحذاه، احكي معاه بالشوية، وغطّيه كان بردان.'],
    never: ['تجبد يد ولا ساق توجع.', 'توقّف واحد ظهرو ولا رقبتو ولا راسو يوجعو فيه.', 'تخبّي ضربة على الراس.'],
    remember: 'بعد ضربة على الراس، كان يتقيّا ولا فيه النعاس برشا ولا ما عادش يجاوب، نكلّمو 190.',
    quiz: [
      q('صاحبك طاح ويدّو توجع فيه برشا. شنوّة تعمل؟', 'نقلّو ما تحرّكهاش ونعيّط لحد كبير', 'نجبدلو يدّو', 'نقلّو كمّل العب', 'كان العظم تضرّ، الحركة تنجّم تزيد الجرح.'),
      q('واحد طاح وظهرو يوجع فيه. شنوّة تعمل؟', 'نخلّيه في بلاصتو ونطلب المعاونة', 'نوقّفو فيسع', 'نخلّيه يمشي', 'الظهر والرقبة حسّاسين. ما نحرّكوهش من بلاصتو.'),
      q('ضربت راسك أما لاباس عليك. شنوّة تعمل؟', 'نقول لحد كبير على كل حال', 'ما نقول شي', 'نعاودها', 'المشكلة تنجّم تظهر من بعد. لازم حد كبير يردّ بالو عليك.'),
    ],
  },
  bleeding: {
    title: 'كي الدم يسيل برشا', intro: 'كان الدم يسيل بالقوي وما يوقفش، كل دقيقة تفرق. الحركة اللي لازم تحفظها: اعفس!',
    steps: ['صيح باش يجي حد كبير وخلّيو واحد يكلّم 190.', 'المجروح يتكّى ويعفس بالقوي على الجرح بقماشة نظيفة.', 'كان ما ينجّمش، حد كبير يعفس في بلاصتو، بقفّازات ولا بساشية نظيفة على يدّو.', 'يكمّلو يعفسو من غير ما يسيّبو حتى يجي الإسعاف. احكي معاه وطمّنو.'],
    never: ['تسيّب باش تشوف كان مازال يسيل.', 'تنحّي حاجة داخلة في الجرح.', 'تمسّ الدم بيديك عريانين.'],
    remember: 'الدم يسيل برشا؟ يتكّى، نعفسو بالقوي، ونكلّمو 190.',
    quiz: [
      q('كيفاش تعرف اللي الدم اللي يسيل خطير؟', 'الكلينكس يتعبّى بالدم في ثواني', 'فمّا قطرة صغيرة برك', 'الجلدة حمرا شوية', 'كان الدم يعبّي الكلينكس فيسع وما يوقفش، هاذي حالة مستعجلة.'),
      q('شنوّة يعاون باش الدم يوقف؟', 'نعفسو بالقوي على الجرح من غير ما نسيّبو', 'ننفخو على الجرح', 'ننفضو اليد', 'كي نعفسو من غير ما نسيّبو، الدم ما عادش يخرج.'),
      q('المجروح داير بيه راسو. كيفاش نحطّوه؟', 'متكّي', 'واقف', 'يمشي', 'كي يتكّى ما يطيحش وبدنو يستحمل أكثر.'),
    ],
  },
  unwell: {
    title: 'كي حد يدوخ ولا يمرض', intro: 'وجهو أصفر، يعرق، كرشو ولا صدرو يوجع: موش لاباس عليه. دورك إنتي: خلّيه يرتاح ونبّه الكبار.',
    steps: ['قلّو يوقف اللي يعمل فيه ويتكّى. كان صعيب عليه يتنفّس، يقعد قاعد.', 'عيّط لحد كبير طول.', 'اسألو: «وين يوجعك؟ من وقتاش؟ أول مرة؟»', 'حد كبير يكلّم 190 ويقوللهم اللي قالو. ابقى بحذاه وطمّنو.'],
    never: ['تعطيه دواء وحدك.', 'تخلّيه وحدو.', 'تقلّو كمّل العب ولا اجري.'],
    remember: 'فمّو معوّج، يدّو فاشلة، كلامو موش مفهوم ولا صدرو يوجع: نكلّمو 190 طول.',
    quiz: [
      q('صاحبك وجهو أصفر ويعرق. شنوّة تعمل؟', 'نخلّيه يتكّى ونعيّط لحد كبير', 'نقلّو اجري شوية', 'نعطيه دواء', 'كي يرتاح ما يطيحش، والكبير يعرف يسأل الطبيب.'),
      q('واحد صعيب عليه يتنفّس. كيفاش نحطّوه؟', 'قاعد', 'متكّي على كرشو', 'راسو لوطى', 'كي يبدا قاعد، التنفّس أسهل.'),
      q('جدّي يحكي بالغريب وفمّو معوّج. شنوّة لازم نعملو؟', 'نكلّمو 190 طول', 'نستنّاو لغدوة', 'نخلّيوه يعمل الرياضة', 'العلامات هاذم كي يجيو فجأة حالة مستعجلة برشا: لازم الأطبّاء فيسع.'),
    ],
  },
  asleep: {
    title: 'واحد ما عادش يجاوب', intro: 'طايح على القاعة كاينّو راقد، أما ما يفيقش؟ البطل يثبّت، يصيح ويكلّم الإسعاف.',
    steps: ['قبل كل شي شوف كان فمّا خطر بحذاك.', 'احكي معاه بالقوي: «تسمع فيّ؟ حلّ عينيك!» وشدّلو يدّو بالشوية.', 'ما جاوبش؟ صيح «عاونوني!» باش يجي حد كبير.', 'كلّمو 190، حلّو الهوبارلور، واعملو بالضبط اللي يقولولكم عليه.'],
    never: ['تعطيه ياكل ولا يشرب.', 'تقول راقد وتمشي وتخلّيه.', 'تصبّ عليه الماء ولا تنفضو بالقوي.'],
    remember: 'نحكي معاه، نشدّلو يدّو، نصيح، ونكلّمو 190.',
    quiz: [
      q('جدّتي طايحة على القاعة. كيفاش تعرف كان تسمعك؟', 'نحكي معاها ونشدّلها يدّها', 'نصبّ عليها الماء', 'نمشي من غير ما نقول شي', 'كان تسمعك، تنجّم تحلّ عينيها ولا تزيّر على يدّك.'),
      q('ما جاوبتكش. شنوّة تعمل؟', 'نصيح باش يعاونوني ونكلّمو 190', 'نخلّيها ترقد', 'نعطيها تشرب', 'اللي ما يجاوبش لازمو الإسعاف فيسع فيسع.'),
      q('علاش ما نعطيوهاش تشرب؟', 'على خاطرها تنجّم تشرق', 'على خاطرها ما تحبّش الماء', 'على خاطر الكاس صغير', 'اللي ما عادش يجاوب ما ينجّمش يبلع مليح.'),
    ],
  },
  fire: {
    title: 'النار!', intro: 'النار والدخّان يمشيو فيسع برشا. أهمّ حاجة: اخرج، ومن بعد كلّم.',
    steps: ['نبّه الناس الكل: صيح «النار!»', 'اخرج فيسع وما تهزّ معاك شي. كان فمّا دخّان، امشي قريب للقاعة.', 'اهبط من الدروج وسكّر البيبان وراك كان تنجّم.', 'كي تولّي البرّا، مع حد كبير، كلّمو الحماية المدنية على 198.'],
    never: ['تتخبّى تحت الفرش ولا في الخزانة.', 'تاخو الأسنسور.', 'ترجع للداخل، حتى على لعبة.'],
    remember: 'نخرج، نكلّم 198، وعمري ما نرجع للداخل.',
    quiz: [
      q('شعلت النار في الدار. شنوّة تعمل؟', 'نخرج فيسع وننبّه الناس الكل', 'نتخبّى تحت الفرش', 'نلوّج على لعبي', 'كان تتخبّى، البومبية يصعب عليهم يلقاوك.'),
      q('فمّا دخّان. كيفاش تمشي؟', 'قريب للقاعة', 'واقف ونجري', 'ننقّز', 'الدخّان يطلع لفوق: الهواء أحسن قريب للقاعة.'),
      q('إنتي البرّا والدبدوب متاعك بقى الداخل. شنوّة تعمل؟', 'نقعد البرّا ونقول للبومبية', 'نرجع نجيبو', 'نبعث خويا الصغير', 'عمرنا ما نرجعو لدار تتحرق. حياتك أغلى.'),
    ],
  },
  quake: {
    title: 'كي الأرض ترعش', intro: 'الزلزال يرعّش كل شي لثواني. ما نجريوش: نتخبّاو في بلاصة تحمينا.',
    steps: ['الداخل: ما تخرجش، وادخل تحت طاولة صحيحة.', 'ابعد على الشبابك والموبيليا اللي تنجّم تطيح.', 'البرّا: امشي لبلاصة واسعة، بعيد على الحيوط وخيوط الضو.', 'كي توقف، اخرج بالهداوة مع حد كبير، من الدروج. الأرض تنجّم تعاود ترعش.'],
    never: ['تجري للبرّا وقت اللي الأرض ترعش.', 'تاخو الأسنسور.', 'تشعّل شمعة ولا وقيد من بعد.'],
    remember: 'وقتها: تحت الطاولة. من بعد: البرّا، بعيد على الحيوط.',
    quiz: [
      q('الأرض ترعش وإنتي في القسم. وين تمشي؟', 'تحت طاولة صحيحة', 'بحذا الشبّاك', 'في الأسنسور', 'الطاولة تحميك من الحاجات اللي تطيح.'),
      q('الأرض ترعش وإنتي البرّا. شنوّة تعمل؟', 'نبعد على الحيوط وخيوط الضو', 'نلصق في الحيط', 'ندخل فيسع لدار', 'ينجّم يطيح حجر ولا قرميد ولا خيوط الضو.'),
      q('كي توقف الرعشة، علاش لازم نردّو بالنا؟', 'الأرض تنجّم تعاود ترعش', 'باش يطيح الثلج', 'جا وقت الرقاد', 'بعد الزلزال، ساعات يجيو رعشات أخرى أصغر.'),
    ],
  },
  flood: {
    title: 'الماء طالع!', intro: 'بعد مطر قوية، الواد ولا الكياس ينجّم يتعبّى فيسع. الماء أقوى منّك!',
    steps: ['اطلع لبلاصة عالية: للطابق الفوقاني ولا لربوة، مع حد كبير.', 'ابعد على الواد والقناطر والكياسات المعبّية بالماء.', 'حد كبير يقصّ الضو والغاز كان ما فمّاش خطر.', 'اسمعو التعليمات واستنّاو الإسعاف وشيّرو من الفوق.'],
    never: ['تمشي ولا تلعب ولا تعوم في ماء يجري.', 'تقصّ الواد بالكرهبة ولا على ساقيك.', 'تمسّ ماكينة ضو مبلولة.'],
    remember: 'الماء طالع؟ أنا زادة نطلع: نمشي لبلاصة عالية ونستنّى الإسعاف.',
    quiz: [
      q('الماء داخل للدار. وين تمشي؟', 'للطابق الفوقاني مع حد كبير', 'للكاف', 'للكياس المعبّي بالماء', 'قدّ ما تطلع، قدّ ما تبعد على الماء.'),
      q('الكياس مغطّي بالماء. شنوّة نعملو؟', 'ما نقصّوهش', 'نقصّوه نجريو', 'نلعبو فيه', 'ما نشوفوش الحفر، والماء ينجّم يهزّ حتى كرهبة.'),
      q('كورتك طاحت في واد يجري بالقوي. شنوّة تعمل؟', 'نخلّيها ونبعد', 'نمشي نجيبها', 'نطلّ باش نشدّها', 'الكورة تتعوّض. الماء ينجّم يهزّك في لحظة.'),
    ],
  },
  comfort: {
    title: 'كيفاش نطمّنو حد', intro: 'ما يلزمكش قوّة خارقة: كلمة حنينة هي وحدها إسعاف!',
    steps: ['اهبط لمستواه وقلّو اسمك.', 'احكي بالشوية وفسّرلو: «حد كبير جاي، وأنا قاعد معاك.»', 'اسمعو وما تضحكش عليه. البكاء حاجة عادية.', 'مدّلو يدّك. اتنفّسو مع بعضكم بالشوية.'],
    never: ['تضحك عليه ولا تصوّر.', 'تقلّو «ما فيك شي» وهو موجوع.', 'تفرض عليه يحكي ولا يتحرّك.'],
    remember: 'إنتي زادة خفت؟ احكي مع حد كبير. حتى الأبطال يحتاجو هاذا.',
    quiz: [
      q('طفل يبكي بعد ما طاح. شنوّة تقلّو؟', '«أنا قاعد معاك، حد كبير جاي»', '«يزّي من البكاء!»', '«إنتي بيبي»', 'كي يبدا معاه واحد هادي وحنين، الخوف ينقص.'),
      q('واحد توجّع وصحابك يحبّو يصوّروه. شنوّة تعمل؟', 'نقوللهم يوقفو ويجيبو شكون يعاون', 'نصوّر أنا زادة', 'نضحك معاهم', 'المجروح يلزمو الاحترام والمعاونة، موش فيديو.'),
      q('بعد حادث، ولّيت تحلم أحلام تخوّف. شنوّة تعمل؟', 'نحكي مع حد كبير نثق فيه', 'نخبّيها في قلبي', 'نحشم', 'عادي تخاف من بعد. كي تحكي ترتاح.'),
    ],
  },
  bag: {
    title: 'ساك الطوارئ', intro: 'البطل يحضّر روحو قبل! مع عايلتك، حضّرو ساك تهزّوه وقت اللي يلزم.',
    steps: ['حطّو الماء وماكلة تقعد برشا وقت.', 'زيدو لمبة، راديو وصفّارة باش تعيّطو للإسعاف.', 'زيدو صندوق إسعافات، غطاء ودواء العايلة، يرتّبهم حد كبير.', 'اختارو مع بعضكم بلاصة تتقابلو فيها، واحفظ نومرو ماما ولا بابا.'],
    never: ['تاخو حاجات من الساك باش تلعب.', 'تمسّ الدواء ولا المقصّ ولا الوقيد.', 'تنسى تثبّت في التواريخ مع حد كبير.'],
    remember: 'ماء، لمبة، راديو، صفّارة، صندوق إسعافات، غطاء: الساك حاضر!',
    quiz: [
      q('علاش نحطّو صفّارة في الساك؟', 'باش نعيّطو للإسعاف من بعيد', 'باش نلعبو حَكَم', 'باش نفيّقو القطّوس', 'صوت الصفّارة يوصل أبعد من صوتك.'),
      q('شنوّة نحطّو في ساك الطوارئ؟', 'ماء ولمبة وصندوق إسعافات', 'كونسول وحلوى', 'فاز متاع نوّار', 'نختارو اللي يعاونّا نشربو ونشوفو ونداويو.'),
      q('علاش العايلة تختار بلاصة تتقابل فيها؟', 'باش نتلقاو كان تفرّقنا', 'باش نلعبو الغمّيضة', 'باش نشريو الخبز', 'بعد كارثة، التليفون ينجّم ما يخدمش.'),
    ],
  },
}

export const topicTexts: Record<Language, Record<TopicId, TopicText>> = { fr, en, ar }
