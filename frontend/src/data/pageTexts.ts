import type { Language } from './i18n'

const fr = {
  common: { home: 'First Aid Heroes, accueil', editAvatar: 'Modifier mon avatar', free: 'GRATUIT', price: '1 TND', xp: 'XP', level: 'Niveau' },
  landing: {
    badge: 'APPRENDS · JOUE · DEVIENS UN HÉROS', titleStart: 'Le monde des petits', titleHero: 'héros', titleEnd: 'commence ici.',
    description: 'Entre dans le monde de First Aid Heroes et découvre les petits gestes courageux qui changent tout.',
    start: 'Commencer l’aventure', explore: 'Découvrir First Aid Heroes',
    world: { eyebrow: 'Bienvenue, explorateur', title: 'Bienvenue dans le monde de First Aid Heroes', text: 'Apprends, joue et deviens un héros en découvrant comment t’aider et aider les autres.' },
    learn: { eyebrow: 'Apprendre', title: 'Apprends à être un héros', text: 'De petits gestes donnent aux héros la confiance pour aider, calmement et sans danger.', cards: [['Premiers secours', 'Apprends quoi faire quand quelqu’un a besoin d’aide.'], ['Sécurité', 'Découvre comment rester en sécurité à la maison, à l’école et dehors.'], ['Aider les autres', 'Apprends à réagir, à rester calme et à aider les autres.']] },
    play: { eyebrow: 'Jouer', title: 'Apprends en jouant', text: 'Quiz, missions de secours, récompenses et niveaux : chaque nouveau geste devient une aventure.', button: 'Commencer à jouer', levelUp: 'Niveau supérieur !', quizTime: 'C’est l’heure du quiz !', rescue: 'Mission de secours' },
    create: { eyebrow: 'À ton image', title: 'Crée ton propre héros', text: 'Choisis ton héros, donne-lui un nom et crée un personnage unique.', button: 'Créer mon héros' },
    coloring: { eyebrow: 'Coloriage', title: 'Colorie ton aventure', text: 'Imprime, colorie et donne vie aux aventures de First Aid Heroes.', button: 'Voir les coloriages' },
    progress: { eyebrow: 'Ta progression', title: 'Chaque bonne action te rend plus fort', text: 'Chaque mission ajoute une étincelle à ton parcours de héros.', steps: ['Niveau 1', 'Niveau 2', 'Niveau 3', 'Héros !'] },
    final: { title: 'Prêt à devenir un First Aid Hero ?', text: 'Apprends. Joue. Aide. Sois un héros.' },
  },
  login: { testAccount: 'Compte test', testPassword: 'mot de passe', wrong: 'Utilise le compte de test indiqué ci-dessus.' },
  createHero: { choose: 'Choisis ton héros', customize: 'Personnalise ton héros', pick: 'Choisis le héros qui te ressemble le plus !', boy: 'Héros', girl: 'Héroïne', chooseOne: 'Choisis un héros', nameQuestion: 'Comment s’appelle ton héros ?', nameLabel: 'Nom du héros', namePlaceholder: 'Donne-lui un nom... ✏️', next: 'Personnaliser mon héros', myHero: 'Mon héros', badgeText: 'Choisis la couleur de son badge.', badgeColor: 'Couleur du badge', save: 'Enregistrer mon héros', editName: 'Modifier le nom' },
  profile: { eyebrow: 'Mon First Aid Hero', edit: 'Modifier mon héros' },
  coloring: {
    title: 'Coloriages d’aventure', description: 'Ton premier coloriage est gratuit. Choisis une autre page à imprimer pour 1 TND.', notice: 'Le paiement sécurisé (1 TND) sera bientôt disponible pour :', preview: 'Aperçu', print: 'Imprimer', buy: 'Acheter · 1 TND', dialog: 'Aperçu avant impression', close: 'Fermer', sheet: 'Coloriage A4', ready: 'Prêt à imprimer ?', printPage: 'IMPRIMER LE COLORIAGE', slogan: 'COLORIE, AIDE, PARTAGE !',
    titles: { 'saves-the-day': 'Le héros à la rescousse', 'rescue-station': 'Le héros au poste de secours', 'helping-friend': 'Aider un ami', 'kit-adventure': 'L’aventure de la trousse de secours', 'ambulance-rescue': 'L’ambulance arrive', 'hero-team': 'L’équipe des héros' } as Record<string, string>,
  },
  mission: { back: 'Retour aux missions', mission: 'Mission', remember: 'À retenir', narrator: 'Narrateur', openSign: 'Ouvrir la langue des signes', closeSign: 'Fermer la langue des signes', signTitle: 'Cette histoire en langue des signes', signSoon: 'La version en langue des signes sera ajoutée ici prochainement.' },
  quiz: {
    title: 'Quiz des héros', description: 'Prêt à tester tes réflexes de super secouriste ?', footer: 'Chaque bonne réponse te rapproche de ton prochain badge ! 🏅',
    missions: { 'defi-du-jour': ['MISSION SPÉCIALE', 'Défi du jour', 'Relève le défi et gagne des XP !'], 'petits-bobos': ['MISSION 1', 'Petits bobos', 'Coupures, bosses, brûlures et petits accidents.'], 'appeler-a-laide': ['MISSION 2', 'J’appelle à l’aide', 'Sais-tu quoi faire quand quelqu’un a besoin d’aide ?'], 'defis-du-heros': ['MISSION 3', 'Défis du héros', 'Des situations surprises pour tester tes réflexes !'] } as Record<string, string[]>,
  },
  game: {
    back: 'Les quiz', question: 'Question', topic: 'Petits bobos', prompt: 'Tom s’est coupé le doigt en bricolant. Quel est le bon réflexe ?', illustration: 'Un enfant avec une petite coupure au doigt', caption: 'Un petit geste peut beaucoup aider',
    answers: { clean: 'Nettoyer la petite plaie', dirt: 'Mettre de la terre dessus', play: 'Continuer à jouer sans rien faire', scratch: 'Gratter la blessure' } as Record<string, string>,
    streak: 'Série de héros', streakText: '3 bonnes réponses d’affilée 🔥', badge: 'Badge presque débloqué !', right: 'Bravo ! 🎉', wrong: 'Presque ! 💪', rightText: 'Excellent réflexe : on nettoie doucement une petite plaie.', wrongText: 'Découvre le bon réflexe : il faut nettoyer doucement la petite plaie.',
  },
  placeholder: { soon: 'Cette page sera développée dans une prochaine étape.', dashboard: 'Mon tableau de bord', about: 'À propos de First Aid Heroes', notFound: 'Page introuvable', notFoundText: 'Cette page n’existe pas ou a été déplacée.' },
}

export type PageTexts = typeof fr

const en: PageTexts = {
  common: { home: 'First Aid Heroes, home', editAvatar: 'Edit my avatar', free: 'FREE', price: '1 TND', xp: 'XP', level: 'Level' },
  landing: {
    badge: 'LEARN · PLAY · BECOME A HERO', titleStart: 'A world of little', titleHero: 'heroes', titleEnd: 'starts here.',
    description: 'Enter the First Aid Heroes world and discover brave little actions that make a big difference.',
    start: 'Start Your Adventure', explore: 'Explore First Aid Heroes',
    world: { eyebrow: 'Welcome, explorer', title: 'Welcome to the World of First Aid Heroes', text: 'Learn, play and become a hero by discovering how to help yourself and others.' },
    learn: { eyebrow: 'Learn', title: 'Learn to Be a Hero', text: 'Small skills give heroes the confidence to help, safely and calmly.', cards: [['First Aid', 'Learn what to do when someone needs help.'], ['Safety', 'Discover how to stay safe at home, school and outside.'], ['Helping Others', 'Learn to react, stay calm and help others.']] },
    play: { eyebrow: 'Play', title: 'Learn Through Play', text: 'Quiz challenges, rescue missions, rewards and levels turn every new skill into an adventure.', button: 'Start Playing', levelUp: 'Level up!', quizTime: 'Quiz time!', rescue: 'Rescue mission' },
    create: { eyebrow: 'Make it yours', title: 'Create Your Own Hero', text: 'Choose your hero, give them a name and create a character that’s uniquely yours.', button: 'Create My Hero' },
    coloring: { eyebrow: 'Coloring', title: 'Color Your Adventure', text: 'Print, color and bring your First Aid Heroes adventures to life.', button: 'Explore Coloring Pages' },
    progress: { eyebrow: 'Your progress', title: 'Every Good Deed Makes You Stronger', text: 'Each mission adds a little more sparkle to your hero journey.', steps: ['Level 1', 'Level 2', 'Level 3', 'Hero!'] },
    final: { title: 'Ready to Become a First Aid Hero?', text: 'Learn. Play. Help. Be a Hero.' },
  },
  login: { testAccount: 'Test account', testPassword: 'password', wrong: 'Use the test account shown above.' },
  createHero: { choose: 'Choose your hero', customize: 'Customize your hero', pick: 'Pick the hero that feels most like you!', boy: 'Hero Boy', girl: 'Hero Girl', chooseOne: 'Choose a hero', nameQuestion: 'What’s your hero’s name?', nameLabel: 'Hero name', namePlaceholder: 'Name your hero... ✏️', next: 'Customize My Hero', myHero: 'My hero', badgeText: 'Choose your hero’s badge color.', badgeColor: 'Badge color', save: 'Save My Hero', editName: 'Edit name' },
  profile: { eyebrow: 'My First Aid Hero', edit: 'Edit My Hero' },
  coloring: {
    title: 'Coloring adventures', description: 'Your first coloring adventure is free. Choose another printable page for 1 TND.', notice: 'Secure checkout (1 TND) will be available soon for:', preview: 'Preview', print: 'Print', buy: 'Buy · 1 TND', dialog: 'Coloring sheet print preview', close: 'Close', sheet: 'A4 coloring sheet', ready: 'Ready to print?', printPage: 'PRINT COLORING PAGE', slogan: 'COLOR, CARE, SHARE!',
    titles: { 'saves-the-day': 'First Aid Hero Saves the Day', 'rescue-station': 'Hero at the Rescue Station', 'helping-friend': 'Helping a Friend', 'kit-adventure': 'First Aid Kit Adventure', 'ambulance-rescue': 'Ambulance Rescue', 'hero-team': 'The Hero Team' },
  },
  mission: { back: 'Back to missions', mission: 'Mission', remember: 'Remember', narrator: 'Narrator', openSign: 'Open sign language', closeSign: 'Close sign language', signTitle: 'This story in sign language', signSoon: 'The sign language version will be added here soon.' },
  quiz: {
    title: 'Heroes’ quiz', description: 'Ready to test your first aid reflexes?', footer: 'Every right answer brings you closer to your next badge! 🏅',
    missions: { 'defi-du-jour': ['SPECIAL MISSION', 'Challenge of the day', 'Take the challenge and earn XP!'], 'petits-bobos': ['MISSION 1', 'Small injuries', 'Cuts, bumps, burns and little accidents.'], 'appeler-a-laide': ['MISSION 2', 'I call for help', 'Do you know what to do when someone needs help?'], 'defis-du-heros': ['MISSION 3', 'Hero challenges', 'Surprise situations to test your reflexes!'] },
  },
  game: {
    back: 'Quizzes', question: 'Question', topic: 'Small injuries', prompt: 'Tom cut his finger while making something. What should he do?', illustration: 'A child with a small cut on a finger', caption: 'A small action can help a lot',
    answers: { clean: 'Clean the small cut', dirt: 'Put dirt on it', play: 'Keep playing and do nothing', scratch: 'Scratch the wound' },
    streak: 'Hero streak', streakText: '3 right answers in a row 🔥', badge: 'Badge almost unlocked!', right: 'Well done! 🎉', wrong: 'Almost! 💪', rightText: 'Great reflex: we gently clean a small cut.', wrongText: 'Here is the right reflex: gently clean the small cut.',
  },
  placeholder: { soon: 'This page is coming soon.', dashboard: 'My dashboard', about: 'About First Aid Heroes', notFound: 'Page not found', notFoundText: 'This page does not exist or has been moved.' },
}

// Arabe tunisien (derja), phrases courtes pour les enfants.
const ar: PageTexts = {
  common: { home: 'First Aid Heroes، الصفحة الرئيسية', editAvatar: 'بدّل البطل متاعي', free: 'بلاش', price: '1 دينار', xp: 'نقطة', level: 'المستوى' },
  landing: {
    badge: 'اتعلّم · العب · ولّي بطل', titleStart: 'من هنا يبدا عالم', titleHero: 'الأبطال', titleEnd: 'الصغار.',
    description: 'ادخل لعالم First Aid Heroes واكتشف حاجات صغيرة وشجاعة تعمل فرق كبير.',
    start: 'ابدا المغامرة', explore: 'اكتشف First Aid Heroes',
    world: { eyebrow: 'مرحبا بيك يا مستكشف', title: 'مرحبا بيك في عالم First Aid Heroes', text: 'اتعلّم والعب وولّي بطل، واكتشف كيفاش تعاون روحك وتعاون غيرك.' },
    learn: { eyebrow: 'اتعلّم', title: 'اتعلّم كيفاش تكون بطل', text: 'حاجات صغيرة تتعلّمها تعطيك الثقة باش تعاون غيرك، بالهداوة ومن غير خطر.', cards: [['الإسعافات الأولية', 'اتعلّم شنوّة تعمل كي يبدا حد محتاج للمعاونة.'], ['السلامة', 'اكتشف كيفاش تحمي روحك في الدار وفي المكتب وفي الشارع.'], ['معاونة الناس', 'اتعلّم كيفاش تتصرّف وتقعد هادي وتعاون غيرك.']] },
    play: { eyebrow: 'العب', title: 'اتعلّم وإنتي تلعب', text: 'كويزات ومهمات إنقاذ وجوائز ومستويات: كل حاجة جديدة تتعلّمها تولّي مغامرة.', button: 'ابدا العب', levelUp: 'طلعت مستوى!', quizTime: 'وقت الكويز!', rescue: 'مهمة إنقاذ' },
    create: { eyebrow: 'على ذوقك', title: 'اصنع البطل متاعك', text: 'اختار البطل متاعك، سمّيه، واعمل شخصية ما كيفها حد.', button: 'اصنع البطل متاعي' },
    coloring: { eyebrow: 'التلوين', title: 'لوّن مغامرتك', text: 'اطبع ولوّن وخلّي مغامرات First Aid Heroes تحيا.', button: 'شوف صور التلوين' },
    progress: { eyebrow: 'تقدّمك', title: 'كل حاجة باهية تعملها تزيدك قوّة', text: 'كل مهمة تكمّلها تقرّبك أكثر باش تولّي بطل.', steps: ['المستوى 1', 'المستوى 2', 'المستوى 3', 'بطل!'] },
    final: { title: 'حاضر باش تولّي بطل الإسعافات الأولية؟', text: 'اتعلّم. العب. عاون. كون بطل.' },
  },
  login: { testAccount: 'حساب للتجربة', testPassword: 'كلمة السر', wrong: 'استعمل حساب التجربة المكتوب الفوق.' },
  createHero: { choose: 'اختار البطل متاعك', customize: 'زيّن البطل متاعك', pick: 'اختار البطل اللي يشبهلك أكثر!', boy: 'البطل', girl: 'البطلة', chooseOne: 'اختار بطل', nameQuestion: 'شنوّة اسم البطل متاعك؟', nameLabel: 'اسم البطل', namePlaceholder: 'سمّي البطل متاعك... ✏️', next: 'زيّن البطل متاعي', myHero: 'البطل متاعي', badgeText: 'اختار لون الشارة متاع البطل.', badgeColor: 'لون الشارة', save: 'سجّل البطل متاعي', editName: 'بدّل الاسم' },
  profile: { eyebrow: 'بطل الإسعافات متاعي', edit: 'بدّل البطل متاعي' },
  coloring: {
    title: 'مغامرات التلوين', description: 'أول صورة تلوين بلاش. اختار صورة أخرى باش تطبعها بدينار.', notice: 'الخلاص الآمن (1 دينار) باش يكون موجود قريب لـ:', preview: 'شوف', print: 'اطبع', buy: 'اشري · 1 دينار', dialog: 'شوف الصورة قبل ما تطبعها', close: 'سكّر', sheet: 'صورة تلوين A4', ready: 'حاضر باش تطبع؟', printPage: 'اطبع صورة التلوين', slogan: 'لوّن، عاون، وشارك!',
    titles: { 'saves-the-day': 'البطل ينقذ الموقف', 'rescue-station': 'البطل في مركز الإسعاف', 'helping-friend': 'نعاون صاحبي', 'kit-adventure': 'مغامرة صندوق الإسعافات', 'ambulance-rescue': 'سيارة الإسعاف جاية', 'hero-team': 'فريق الأبطال' },
  },
  mission: { back: 'ارجع للمهمات', mission: 'المهمة', remember: 'ما تنساش', narrator: 'الراوي', openSign: 'حلّ لغة الإشارات', closeSign: 'سكّر لغة الإشارات', signTitle: 'الحكاية هاذي بلغة الإشارات', signSoon: 'الحكاية بلغة الإشارات باش تتزاد هنا قريب.' },
  quiz: {
    title: 'كويز الأبطال', description: 'حاضر باش تجرّب روحك كمسعف بطل؟', footer: 'كل جواب صحيح يقرّبك للشارة الجاية! 🏅',
    missions: { 'defi-du-jour': ['مهمة خاصة', 'تحدّي اليوم', 'اقبل التحدّي واربح نقاط!'], 'petits-bobos': ['المهمة 1', 'جروح صغيرة', 'جروح وضربات وحروق وحوادث صغيرة.'], 'appeler-a-laide': ['المهمة 2', 'نطلب المعاونة', 'تعرف شنوّة تعمل كي يبدا حد محتاج للمعاونة؟'], 'defis-du-heros': ['المهمة 3', 'تحدّيات البطل', 'مواقف مفاجأة باش تجرّب روحك!'] },
  },
  game: {
    back: 'الكويزات', question: 'السؤال', topic: 'جروح صغيرة', prompt: 'توم جرح صبعو وهو يصنع في حاجة. شنوّة لازمو يعمل؟', illustration: 'طفل عندو جرح صغير في صبعو', caption: 'حاجة صغيرة تنجّم تعاون برشا',
    answers: { clean: 'ينظّف الجرح الصغير', dirt: 'يحطّ عليه التراب', play: 'يكمّل يلعب وما يعمل شي', scratch: 'يحكّ الجرح' },
    streak: 'سلسلة الأبطال', streakText: '3 أجوبة صحاح ورا بعضهم 🔥', badge: 'قريب تربح الشارة!', right: 'برافو! 🎉', wrong: 'قريب! 💪', rightText: 'تصرّف ممتاز: الجرح الصغير ننظّفوه بالشوية.', wrongText: 'التصرّف الصحيح: لازم ننظّفو الجرح الصغير بالشوية.',
  },
  placeholder: { soon: 'الصفحة هاذي باش تحضر قريب.', dashboard: 'الصفحة متاعي', about: 'على First Aid Heroes', notFound: 'الصفحة ما لقيناهاش', notFoundText: 'الصفحة هاذي ما هيش موجودة ولا تبدّلت بلاصتها.' },
}

export const pageTexts: Record<Language, PageTexts> = { fr, en, ar }
