import type { Language } from './i18n'

const fr = {
  common: { siteName: ['First Aid', 'Heroes'], home: 'First Aid Heroes, accueil', free: 'GRATUIT', xp: 'pièces', level: 'Niveau' },
  landing: {
    badge: 'APPRENDS · JOUE · DEVIENS UN HÉROS', titleStart: 'Le monde des petits', titleHero: 'héros', titleEnd: 'commence ici.',
    description: 'Entre dans le monde de First Aid Heroes et découvre les petits gestes courageux qui changent tout.',
    start: 'Commencer l’aventure',
    world: { eyebrow: 'Bienvenue, explorateur', title: 'Bienvenue dans le monde de First Aid Heroes', text: 'Apprends, joue et deviens un héros en découvrant comment t’aider et aider les autres.' },
    learn: { eyebrow: 'Apprendre', title: 'Apprends à être un héros', text: 'De petits gestes donnent aux héros la confiance pour aider, calmement et sans danger.', cards: [['Premiers secours', 'Apprends quoi faire quand quelqu’un a besoin d’aide.'], ['Sécurité', 'Découvre comment rester en sécurité à la maison, à l’école et dehors.'], ['Aider les autres', 'Apprends à réagir, à rester calme et à aider les autres.']] },
    play: { eyebrow: 'Jouer', title: 'Apprends en jouant', text: 'Quiz, missions de secours, récompenses et niveaux : chaque nouveau geste devient une aventure.', button: 'Commencer à jouer', levelUp: 'Niveau supérieur !', quizTime: 'C’est l’heure du quiz !', rescue: 'Mission de secours' },
    create: { eyebrow: 'À ton image', title: 'Crée ton propre héros', text: 'Choisis ton héros, donne-lui un nom et crée un personnage unique.', button: 'Créer mon héros' },
    coloring: { eyebrow: 'Coloriage', title: 'Colorie ton aventure', text: 'Imprime, colorie et donne vie aux aventures de First Aid Heroes.', button: 'Voir les coloriages' },
    progress: { eyebrow: 'Ta progression', title: 'Chaque bonne action te rend plus fort', text: 'Chaque mission ajoute une étincelle à ton parcours de héros.', steps: ['Niveau 1', 'Niveau 2', 'Niveau 3', 'Héros !'] },
    final: { title: 'Prêt à devenir un First Aid Hero ?', text: 'Apprends. Joue. Aide. Sois un héros.' },
  },
  login: { testAccount: 'Compte test', testPassword: 'mot de passe', wrong: 'Email ou mot de passe incorrect.', tooMany: 'Trop d’essais. Attends un quart d’heure.' },
  account: { guest: 'Sans compte, ton avancement n’est pas gardé.', emailTaken: 'Cet email a déjà un compte.', logOut: 'Se déconnecter' },
  createHero: { nameQuestion: 'Comment s’appelle ton héros ?', namePlaceholder: 'Donne-lui un nom', myHero: 'Mon héros', save: 'Continuer', previous: 'Héros précédents', following: 'Héros suivants' },
  shop: { title: 'La boutique des héros', why: 'Regarde les histoires et réussis les quiz pour gagner des pièces. Avec tes pièces, achète des héros et des accessoires !', coins: 'Mes pièces', tabs: { hero: 'Héros', head: 'Casques', eyes: 'Lunettes', bag: 'Sacs', pet: 'Copains' }, buy: 'Acheter', free: 'Gratuit', owned: 'À moi', missing: 'Il te manque', earn: 'Gagner des pièces', open: 'La boutique' },
  profile: { eyebrow: 'Mon First Aid Hero', edit: 'Modifier mon héros', next: 'Prochain héros :' },
  coloring: {
    title: 'Coloriages d’aventure', description: 'Tous les coloriages sont gratuits. Choisis, imprime et sors tes crayons !', name: 'Mon prénom :', preview: 'Aperçu', print: 'Imprimer', dialog: 'Aperçu avant impression', close: 'Fermer', sheet: 'Coloriage A4', ready: 'Prêt à imprimer ?', printPage: 'IMPRIMER LE COLORIAGE', slogan: 'COLORIE, AIDE, PARTAGE !',
    titles: { 'saves-the-day': 'Le héros à la rescousse', 'rescue-station': 'Le héros au poste de secours', 'helping-friend': 'Aider un ami', 'kit-adventure': 'L’aventure de la trousse de secours', 'ambulance-rescue': 'L’ambulance arrive', 'hero-team': 'L’équipe des héros', 'lesson-call': 'J’appelle les secours', 'lesson-protect': 'Je me protège d’abord', 'lesson-wound': 'Je lave et je protège', 'lesson-nose': 'Je pince mon nez', 'lesson-burn': 'De l’eau sur la brûlure', 'lesson-choking': 'Je mange assis', 'lesson-sting': 'Attention à l’abeille', 'lesson-fall': 'Je ne bouge pas mon bras', 'lesson-bleeding': 'J’appuie fort', 'lesson-unwell': 'Je me repose', 'lesson-asleep': 'Tu m’entends ?', 'lesson-fire': 'Au feu, je sors !', 'lesson-quake': 'Vite, sous la table', 'lesson-flood': 'Je monte en hauteur', 'lesson-comfort': 'Je reste avec toi', 'lesson-bag': 'Mon sac est prêt' } as Record<string, string>,
  },
  mission: { back: 'Toutes les missions', mission: 'Mission', next: 'Mission suivante :', watch: 'Regarde l’histoire', story: 'Histoire', quiz: 'Quiz', points: 'Mes pièces', locked: 'Mission fermée', lockedText: 'Regarde l’histoire et réussis au moins une question du quiz de cette mission pour ouvrir la suivante :', lockedAfter: 'Termine d’abord la mission', opened: 'Bravo, une nouvelle mission est ouverte !', watchToOpen: 'Regarde aussi l’histoire jusqu’au bout pour ouvrir la mission suivante.', medals: 'Missions réussies', watched: 'Histoires vues' },
  player: { play: 'Lire l’histoire', pause: 'Pause', again: 'Revoir', previous: 'Scène précédente', next: 'Scène suivante', scene: 'Scène', soundOn: 'Remettre la voix', soundOff: 'Couper la voix', signs: 'Langue des signes', signsSoon: 'L’interprète en langue des signes arrive bientôt. En attendant, suis les images et le texte.', fullscreen: 'Plein écran', done: 'Bravo ! Maintenant, joue au quiz.', noVoice: 'Cet appareil n’a pas de voix pour cette langue : lis le texte sous l’image.', names: { lina: 'Lina', youssef: 'Youssef', mom: 'Maman', granny: 'Grand-mère' } },
  quiz: {
    title: 'Quiz des héros', description: 'Prêt à tester tes réflexes de super secouriste ?', footer: 'Chaque bonne réponse te rapproche de ton prochain badge !',
    daily: { eyebrow: 'MISSION SPÉCIALE', title: 'Défi du jour', description: '5 questions surprises sur toutes les missions !' }, quizLabel: 'QUIZ', count: '3 questions', play: 'Jouer', stars: 'étoiles',
  },
  game: { musicOff: 'Couper la musique', musicOn: 'Mettre la musique', back: 'Les quiz', question: 'Question', time: 'Temps restant', right: 'Bravo !', wrong: 'Presque !', timeUp: 'Temps écoulé !', next: 'Question suivante', result: 'Voir mon résultat', finished: 'Quiz terminé !', perfect: 'Parfait, tu es un vrai héros !', score: 'Bonnes réponses :', again: 'Rejouer', lesson: 'Revoir la mission', alreadyEarned: 'Pièces déjà gagnées pour ce quiz.' },
  lessons: { steps: 'Ce que je fais', never: 'Ce que je ne fais jamais', remember: 'À retenir', yourTurn: 'À toi de jouer !', quiz: 'Faire le quiz', color: 'Colorier', photo: 'En vrai, ça ressemble à ça', source: 'Leçons simplifiées pour les enfants, d’après le référentiel « Formation aux premiers secours » du Croissant-Rouge Tunisien. Elles sont à lire avec un adulte et ne remplacent pas une formation.' },
  placeholder: { soon: 'Cette page sera développée dans une prochaine étape.', dashboard: 'Mon tableau de bord', notFound: 'Page introuvable', notFoundText: 'Cette page n’existe pas ou a été déplacée.' },
}

export type PageTexts = typeof fr

const en: PageTexts = {
  common: { siteName: ['First Aid', 'Heroes'], home: 'First Aid Heroes, home', free: 'FREE', xp: 'coins', level: 'Level' },
  landing: {
    badge: 'LEARN · PLAY · BECOME A HERO', titleStart: 'A world of little', titleHero: 'heroes', titleEnd: 'starts here.',
    description: 'Enter the First Aid Heroes world and discover brave little actions that make a big difference.',
    start: 'Start Your Adventure',
    world: { eyebrow: 'Welcome, explorer', title: 'Welcome to the World of First Aid Heroes', text: 'Learn, play and become a hero by discovering how to help yourself and others.' },
    learn: { eyebrow: 'Learn', title: 'Learn to Be a Hero', text: 'Small skills give heroes the confidence to help, safely and calmly.', cards: [['First Aid', 'Learn what to do when someone needs help.'], ['Safety', 'Discover how to stay safe at home, school and outside.'], ['Helping Others', 'Learn to react, stay calm and help others.']] },
    play: { eyebrow: 'Play', title: 'Learn Through Play', text: 'Quiz challenges, rescue missions, rewards and levels turn every new skill into an adventure.', button: 'Start Playing', levelUp: 'Level up!', quizTime: 'Quiz time!', rescue: 'Rescue mission' },
    create: { eyebrow: 'Make it yours', title: 'Create Your Own Hero', text: 'Choose your hero, give them a name and create a character that’s uniquely yours.', button: 'Create My Hero' },
    coloring: { eyebrow: 'Coloring', title: 'Color Your Adventure', text: 'Print, color and bring your First Aid Heroes adventures to life.', button: 'Explore Coloring Pages' },
    progress: { eyebrow: 'Your progress', title: 'Every Good Deed Makes You Stronger', text: 'Each mission adds a little more sparkle to your hero journey.', steps: ['Level 1', 'Level 2', 'Level 3', 'Hero!'] },
    final: { title: 'Ready to Become a First Aid Hero?', text: 'Learn. Play. Help. Be a Hero.' },
  },
  login: { testAccount: 'Test account', testPassword: 'password', wrong: 'Wrong email or password.', tooMany: 'Too many attempts. Wait fifteen minutes.' },
  account: { guest: 'Without an account, your progress is not saved.', emailTaken: 'This email already has an account.', logOut: 'Log out' },
  createHero: { nameQuestion: 'What’s your hero’s name?', namePlaceholder: 'Name your hero', myHero: 'My hero', save: 'Continue', previous: 'Previous heroes', following: 'More heroes' },
  shop: { title: 'The hero shop', why: 'Watch the stories and answer the quizzes to earn coins. Use your coins to buy heroes and accessories!', coins: 'My coins', tabs: { hero: 'Heroes', head: 'Helmets', eyes: 'Glasses', bag: 'Bags', pet: 'Friends' }, buy: 'Buy', free: 'Free', owned: 'Mine', missing: 'You still need', earn: 'Earn coins', open: 'The shop' },
  profile: { eyebrow: 'My First Aid Hero', edit: 'Edit My Hero', next: 'Next hero:' },
  coloring: {
    title: 'Coloring adventures', description: 'Every coloring page is free. Pick one, print it and grab your crayons!', name: 'My name:', preview: 'Preview', print: 'Print', dialog: 'Coloring sheet print preview', close: 'Close', sheet: 'A4 coloring sheet', ready: 'Ready to print?', printPage: 'PRINT COLORING PAGE', slogan: 'COLOR, CARE, SHARE!',
    titles: { 'saves-the-day': 'First Aid Hero Saves the Day', 'rescue-station': 'Hero at the Rescue Station', 'helping-friend': 'Helping a Friend', 'kit-adventure': 'First Aid Kit Adventure', 'ambulance-rescue': 'Ambulance Rescue', 'hero-team': 'The Hero Team', 'lesson-call': 'I call for help', 'lesson-protect': 'Safety first', 'lesson-wound': 'I wash and protect', 'lesson-nose': 'I pinch my nose', 'lesson-burn': 'Water on the burn', 'lesson-choking': 'I sit down to eat', 'lesson-sting': 'Watch out for the bee', 'lesson-fall': 'I keep my arm still', 'lesson-bleeding': 'I press hard', 'lesson-unwell': 'Time to rest', 'lesson-asleep': 'Can you hear me?', 'lesson-fire': 'Fire! I get out', 'lesson-quake': 'Quick, under the table', 'lesson-flood': 'I go up high', 'lesson-comfort': 'I stay with you', 'lesson-bag': 'My bag is ready' },
  },
  mission: { back: 'All missions', mission: 'Mission', next: 'Next mission:', watch: 'Watch the story', story: 'Story', quiz: 'Quiz', points: 'My coins', locked: 'Mission locked', lockedText: 'Watch the story and get at least one quiz question right in this mission to open the next one:', lockedAfter: 'First complete mission', opened: 'Well done, a new mission is open!', watchToOpen: 'Watch the story to the end too, to open the next mission.', medals: 'Missions complete', watched: 'Stories watched' },
  player: { play: 'Play the story', pause: 'Pause', again: 'Watch again', previous: 'Previous scene', next: 'Next scene', scene: 'Scene', soundOn: 'Turn the voice on', soundOff: 'Turn the voice off', signs: 'Sign language', signsSoon: 'The sign language interpreter is coming soon. For now, follow the pictures and the text.', fullscreen: 'Full screen', done: 'Well done! Now play the quiz.', noVoice: 'This device has no voice for this language: read the text below the picture.', names: { lina: 'Lina', youssef: 'Youssef', mom: 'Mum', granny: 'Grandma' } },
  quiz: {
    title: 'Heroes’ quiz', description: 'Ready to test your first aid reflexes?', footer: 'Every right answer brings you closer to your next badge!',
    daily: { eyebrow: 'SPECIAL MISSION', title: 'Challenge of the day', description: '5 surprise questions from all the missions!' }, quizLabel: 'QUIZ', count: '3 questions', play: 'Play', stars: 'stars',
  },
  game: { musicOff: 'Turn the music off', musicOn: 'Turn the music on', back: 'Quizzes', question: 'Question', time: 'Time left', right: 'Well done!', wrong: 'Almost!', timeUp: 'Time’s up!', next: 'Next question', result: 'See my result', finished: 'Quiz complete!', perfect: 'Perfect, you are a real hero!', score: 'Right answers:', again: 'Play again', lesson: 'Review the mission', alreadyEarned: 'You already earned the coins for this quiz.' },
  lessons: { steps: 'What I do', never: 'What I never do', remember: 'Remember', yourTurn: 'Your turn!', quiz: 'Take the quiz', color: 'Color', photo: 'What it looks like in real life', source: 'Lessons simplified for children, based on the Tunisian Red Crescent’s first aid training reference guide. Read them with an adult; they do not replace training.' },
  placeholder: { soon: 'This page is coming soon.', dashboard: 'My dashboard', notFound: 'Page not found', notFoundText: 'This page does not exist or has been moved.' },
}

// Arabe tunisien (derja), phrases courtes pour les enfants.
const ar: PageTexts = {
  common: { siteName: ['أبطال', 'الإسعافات'], home: 'أبطال الإسعافات، الصفحة الرئيسية', free: 'بلاش', xp: 'نقطة', level: 'المستوى' },
  landing: {
    badge: 'اتعلّم · العب · ولّي بطل', titleStart: 'من هنا يبدا عالم', titleHero: 'الأبطال', titleEnd: 'الصغار.',
    description: 'ادخل لعالم أبطال الإسعافات واكتشف حاجات صغيرة وشجاعة تعمل فرق كبير.',
    start: 'ابدا المغامرة',
    world: { eyebrow: 'مرحبا بيك يا مستكشف', title: 'مرحبا بيك في عالم أبطال الإسعافات', text: 'اتعلّم والعب وولّي بطل، واكتشف كيفاش تعاون روحك وتعاون غيرك.' },
    learn: { eyebrow: 'اتعلّم', title: 'اتعلّم كيفاش تكون بطل', text: 'حاجات صغيرة تتعلّمها تعطيك الثقة باش تعاون غيرك، بالهداوة ومن غير خطر.', cards: [['الإسعافات الأولية', 'اتعلّم شنوّة تعمل كي يبدا حد محتاج للمعاونة.'], ['السلامة', 'اكتشف كيفاش تحمي روحك في الدار وفي المكتب وفي الشارع.'], ['معاونة الناس', 'اتعلّم كيفاش تتصرّف وتقعد هادي وتعاون غيرك.']] },
    play: { eyebrow: 'العب', title: 'اتعلّم وإنتي تلعب', text: 'كويزات ومهمات إنقاذ وجوائز ومستويات: كل حاجة جديدة تتعلّمها تولّي مغامرة.', button: 'ابدا العب', levelUp: 'طلعت مستوى!', quizTime: 'وقت الكويز!', rescue: 'مهمة إنقاذ' },
    create: { eyebrow: 'على ذوقك', title: 'اصنع البطل متاعك', text: 'اختار البطل متاعك، سمّيه، واعمل شخصية ما كيفها حد.', button: 'اصنع البطل متاعي' },
    coloring: { eyebrow: 'التلوين', title: 'لوّن مغامرتك', text: 'اطبع ولوّن وخلّي مغامرات أبطال الإسعافات تحيا.', button: 'شوف صور التلوين' },
    progress: { eyebrow: 'تقدّمك', title: 'كل حاجة باهية تعملها تزيدك قوّة', text: 'كل مهمة تكمّلها تقرّبك أكثر باش تولّي بطل.', steps: ['المستوى 1', 'المستوى 2', 'المستوى 3', 'بطل!'] },
    final: { title: 'حاضر باش تولّي بطل الإسعافات الأولية؟', text: 'اتعلّم. العب. عاون. كون بطل.' },
  },
  login: { testAccount: 'حساب للتجربة', testPassword: 'كلمة السر', wrong: 'الإيميل ولا كلمة السر غالطين.', tooMany: 'برشا محاولات. استنّى ربع ساعة.' },
  account: { guest: 'من غير حساب، تقدّمك ما يتسجّلش.', emailTaken: 'الإيميل هاذا عندو حساب.', logOut: 'اخرج من الحساب' },
  createHero: { nameQuestion: 'شنوّة اسم البطل متاعك؟', namePlaceholder: 'سمّي البطل متاعك', myHero: 'البطل متاعي', save: 'كمّل', previous: 'الأبطال اللي قبل', following: 'أبطال أخرين' },
  shop: { title: 'مغازة الأبطال', why: 'اتفرّج في الحكايات وجاوب في الكويز باش تربح نقاط. بالنقاط متاعك، اشري أبطال وحاجات يلبسوهم!', coins: 'النقاط متاعي', tabs: { hero: 'الأبطال', head: 'للراس', eyes: 'المرايات', bag: 'السيكان', pet: 'الأصحاب' }, buy: 'اشري', free: 'بلاش', owned: 'متاعي', missing: 'مازالك', earn: 'اربح نقاط', open: 'المغازة' },
  profile: { eyebrow: 'بطل الإسعافات متاعي', edit: 'بدّل البطل متاعي', next: 'البطل الجاي:' },
  coloring: {
    title: 'مغامرات التلوين', description: 'صور التلوين الكل بلاش. اختار، اطبع، وخرّج أقلامك!', name: 'اسمي:', preview: 'شوف', print: 'اطبع', dialog: 'شوف الصورة قبل ما تطبعها', close: 'سكّر', sheet: 'صورة تلوين A4', ready: 'حاضر باش تطبع؟', printPage: 'اطبع صورة التلوين', slogan: 'لوّن، عاون، وشارك!',
    titles: { 'saves-the-day': 'البطل ينقذ الموقف', 'rescue-station': 'البطل في مركز الإسعاف', 'helping-friend': 'نعاون صاحبي', 'kit-adventure': 'مغامرة صندوق الإسعافات', 'ambulance-rescue': 'سيارة الإسعاف جاية', 'hero-team': 'فريق الأبطال', 'lesson-call': 'نكلّم الإسعاف', 'lesson-protect': 'نحمي روحي أول', 'lesson-wound': 'نغسل الجرح ونحميه', 'lesson-nose': 'نشدّ خشمي', 'lesson-burn': 'الماء على الحرق', 'lesson-choking': 'ناكل وأنا قاعد', 'lesson-sting': 'ردّ بالك من النحلة', 'lesson-fall': 'ما نحرّكش يدّي', 'lesson-bleeding': 'نعفس بالقوي', 'lesson-unwell': 'نرتاح شوية', 'lesson-asleep': 'تسمع فيّ؟', 'lesson-fire': 'النار، نخرج!', 'lesson-quake': 'فيسع، تحت الطاولة', 'lesson-flood': 'نطلع لبلاصة عالية', 'lesson-comfort': 'أنا قاعد معاك', 'lesson-bag': 'الساك متاعي حاضر' },
  },
  mission: { back: 'المهمات الكل', mission: 'المهمة', next: 'المهمة الجاية:', watch: 'اتفرّج في الحكاية', story: 'الحكاية', quiz: 'الكويز', points: 'النقاط متاعي', locked: 'المهمة مسكّرة', lockedText: 'اتفرّج في الحكاية وجاوب صحيح على سؤال في الكويز متاع المهمة هاذي، باش تتحلّ اللي بعدها:', lockedAfter: 'كمّل قبل المهمة', opened: 'برافو، اتحلّت مهمة جديدة!', watchToOpen: 'اتفرّج زادة في الحكاية للآخر باش تتحلّ المهمة الجاية.', medals: 'مهمات كمّلتهم', watched: 'حكايات شفتهم' },
  player: { play: 'شغّل الحكاية', pause: 'وقّف', again: 'عاود اتفرّج', previous: 'المشهد اللي قبل', next: 'المشهد الجاي', scene: 'المشهد', soundOn: 'رجّع الصوت', soundOff: 'نحّي الصوت', signs: 'لغة الإشارات', signsSoon: 'سيأتي مترجم لغة الإشارة قريبًا. تابع الآن الصور والنص.', fullscreen: 'الشاشة الكل', done: 'أحسنت! والآن العب الاختبار.', noVoice: 'الجهاز هاذا ما فيهش صوت باللغة هاذي: اقرا الكتيبة تحت الصورة.', names: { lina: 'لينا', youssef: 'يوسف', mom: 'الأم', granny: 'الجدة' } },
  quiz: {
    title: 'كويز الأبطال', description: 'حاضر باش تجرّب روحك كمسعف بطل؟', footer: 'كل جواب صحيح يقرّبك للشارة الجاية!',
    daily: { eyebrow: 'مهمة خاصة', title: 'تحدّي اليوم', description: '5 أسئلة مفاجأة من المهمات الكل!' }, quizLabel: 'كويز', count: '3 أسئلة', play: 'العب', stars: 'نجوم',
  },
  game: { musicOff: 'نحّي الموسيقى', musicOn: 'شغّل الموسيقى', back: 'الكويزات', question: 'السؤال', time: 'الوقت اللي بقى', right: 'برافو!', wrong: 'قريب!', timeUp: 'وفى الوقت!', next: 'السؤال الجاي', result: 'شوف النتيجة', finished: 'كمّلت الكويز!', perfect: 'ممتاز، إنتي بطل بالحق!', score: 'الأجوبة الصحيحة:', again: 'عاود العب', lesson: 'راجع المهمة', alreadyEarned: 'النقاط متاع الكويز هاذا ربحتهم قبل.' },
  lessons: { steps: 'شنوّة نعمل', never: 'شنوّة عمري ما نعمل', remember: 'ما تنساش', yourTurn: 'توّا دورك!', quiz: 'اعمل الكويز', color: 'لوّن', photo: 'هكّا تبان في الحقيقة', source: 'دروس مبسّطة للأطفال، مأخوذة من دليل التكوين في الإسعافات الأولية متاع الهلال الأحمر التونسي. اقراها مع حد كبير، وهي ما تعوّضش التكوين.' },
  placeholder: { soon: 'الصفحة هاذي باش تحضر قريب.', dashboard: 'الصفحة متاعي', notFound: 'الصفحة ما لقيناهاش', notFoundText: 'الصفحة هاذي ما هيش موجودة ولا تبدّلت بلاصتها.' },
}

export const pageTexts: Record<Language, PageTexts> = { fr, en, ar }
