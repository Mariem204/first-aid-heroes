import type { Language } from '../i18n'

const fr = {
  nav: { toAdults: 'Espace adultes', toKids: 'Espace enfants', account: 'Mon compte', home: 'Accueil', lessons: 'Leçons', quiz: 'Quiz', stories: 'Histoires vécues', live: 'Quiz en direct', cases: 'Cas vécus', admin: 'Admin' },
  home: {
    eyebrow: 'Espace adultes', title: 'Les bons gestes, leçon par leçon', text: 'Fais le quiz d’une leçon pour ouvrir la suivante.',
    parts: { prepare: 'Se préparer', rescue: 'Les premiers secours' }, chapter: 'Leçon', best: 'Meilleur score',
    numbers: [['190', 'SAMU'], ['198', 'Protection civile'], ['197', 'Police'], ['193', 'Garde nationale']],
    liveTitle: 'Joue avec ton groupe', liveText: 'Crée un quiz, partage le code et jouez ensemble.',
    casesTitle: 'Cas vécus', casesText: 'Raconte ce qui est arrivé et comment tu as réagi.',
    source: 'D’après le référentiel « Formation aux premiers secours » du Croissant-Rouge Tunisien. Ces leçons ne remplacent pas une formation avec un formateur.',
  },
  lesson: { signs: 'Reconnaître', never: 'À ne jamais faire', remember: 'À retenir', quiz: 'Faire le quiz', next: 'Leçon suivante', back: 'Toutes les leçons' },
  quiz: { question: 'Question', right: 'Bonne réponse !', wrong: 'Pas tout à fait.', next: 'Suivant', result: 'Voir le résultat', score: 'Ton score', again: 'Recommencer', review: 'Revoir la leçon' },
  landing: {
    badge: 'Premiers secours pour les grands', title: 'Le jour où ça arrive, tu sauras quoi faire.', text: 'Des leçons courtes et des quiz pour apprendre les gestes qui sauvent, à ton rythme.', start: 'Commencer à apprendre', quiz: 'Tester mes réflexes', numbers: 'Les numéros à connaître',
    howTitle: 'Comment ça marche ?', steps: [['Lis la leçon', 'Les gestes, étape par étape.'], ['Réponds au quiz', 'Deux bonnes réponses sur quatre suffisent.'], ['Ouvre la suivante', 'Tu avances une leçon après l’autre.']],
    rulesTitle: 'Trois mots à retenir', rules: [['Protéger', 'Éloigne le danger, et pense d’abord à ta sécurité.'], ['Alerter', 'Appelle le 190 ou le 198 et dis où tu es.'], ['Secourir', 'Fais les gestes que tu connais, sans quitter la personne.']],
    together: 'Apprendre ensemble', finalTitle: 'Prêt à commencer ?', progress: 'Leçons réussies',
  },
  lock: { title: 'Leçon fermée', text: 'Réussis au moins deux questions du quiz de cette leçon pour ouvrir la suivante :', after: 'Termine d’abord la leçon', opened: 'Bravo, une nouvelle leçon est ouverte !', retry: 'Il faut au moins deux bonnes réponses pour ouvrir la leçon suivante.' },
  account: { passed: 'Leçons réussies', perfect: 'Quiz sans faute', answers: 'Bonnes réponses', progress: 'Mon avancement', next: 'Continuer', done: 'Bravo, tu as réussi toutes les leçons !', scores: 'Mes scores', todo: 'À faire', activity: 'Mes activités', premium: { none: 'Option Premium', requested: 'Ta demande Premium est envoyée.', active: 'Premium est actif sur ton compte.' } },
  quizzes: { title: 'Quiz des grands', text: 'Prêt à tester tes réflexes ?', mixTitle: 'Le grand mélange', mixText: 'Dix questions au hasard, sur toutes les leçons.', play: 'Jouer', back: 'Tous les quiz' },
  kidCases: {
    title: 'Histoires vécues', text: 'Quelqu’un s’est fait mal et tu as aidé ? Raconte ton histoire aux autres héros !', open: 'Lire les histoires', urgent: 'Quelqu’un a besoin d’aide maintenant ? Appelle vite un adulte, ou le 190.', tell: 'Raconte ton histoire', reaction: 'Qu’est-ce que tu as fait ?', privacy: 'Demande à un parent de lire avec toi. N’écris pas de nom ni d’adresse : ton histoire sera publiée sans ton nom.',
    login: 'Demande à un parent de se connecter avec son email pour raconter ton histoire.', sent: 'Merci, héros ! Ton histoire sera visible quand un adulte de l’équipe l’aura lue.', mine: 'Mes histoires', empty: 'Pas encore d’histoire. Raconte la première !', reply: 'La réponse de l’équipe',
  },
  live: {
    title: 'Quiz en direct', text: 'Entre le code affiché par l’animateur.', code: 'Code à 6 chiffres', name: 'Ton surnom', nameHelp: 'Un surnom, pas ton nom complet.', join: 'Rejoindre',
    kidsLink: 'Tu as un code ? Rejoins un quiz en direct', create: 'Créer un quiz', createText: 'Choisis des questions pour enfants ou adultes, puis partage le code.', premium: 'Premium',
    premiumTitle: 'Créer un quiz est une option Premium', premiumText: 'Fais une demande : l’administrateur active l’option sur ton compte. Rejoindre un quiz reste gratuit pour tous.', premiumAsk: 'Demander Premium', premiumWait: 'Ta demande est envoyée. L’administrateur va y répondre.', refresh: 'Vérifier',
    login: 'Se connecter', loginText: 'Connecte-toi avec un compte par email.',
    quizTitle: 'Titre du quiz', defaultTitle: 'Mon quiz premiers secours', suggestions: 'Questions proposées', kids: 'Enfants', adults: 'Adultes', suggest: 'Choisir 10 questions pour moi', selected: 'questions choisies', limit: '30 questions au maximum.',
    own: 'Ajouter ma question', ownQuestion: 'Question', ownRight: 'Bonne réponse', ownWrong: 'Mauvaise réponse', add: 'Ajouter', remove: 'Retirer',
    save: 'Enregistrer et lancer', myQuizzes: 'Mes quiz', launch: 'Lancer', delete: 'Supprimer', deleteAsk: 'Supprimer ce quiz pour toujours ?', count: 'questions', timer: '30 secondes par question',
    shareCode: 'Le code du quiz', shareText: 'Rejoins mon quiz premiers secours avec le code', copy: 'Copier le lien', copied: 'Lien copié !', whatsapp: 'WhatsApp', players: 'joueurs', waiting: 'En attente des joueurs…', start: 'Commencer',
    waitStart: 'Tu es dans la partie ! L’animateur va commencer.', answered: 'réponses reçues', showAnswer: 'Voir la réponse', next: 'Question suivante', ranking: 'Voir le classement', sent: 'Réponse envoyée. On attend les autres…', right: 'Bravo !', wrong: 'Raté !', noAnswer: 'Temps écoulé !', points: 'points', rank: 'Ta place', watch: 'Regarde le classement :', end: 'Classement final', quit: 'Terminer la partie', quitAsk: 'Terminer la partie pour tout le monde ?', kick: 'Retirer', home: 'Retour', time: 'Temps restant',
  },
  cases: {
    title: 'Cas vécus', text: 'Qu’est-il arrivé ? Comment as-tu réagi ? Chaque histoire aide les autres à mieux réagir.', urgent: 'Une urgence maintenant ? N’écris pas ici : appelle le 190 (SAMU) ou le 198 (Protection civile).',
    tell: 'Raconter un cas', chapter: 'Sujet', other: 'Autre', situation: 'Que s’est-il passé ?', reaction: 'Comment as-tu réagi ?', privacy: 'N’écris ni nom, ni adresse, ni détail qui permet de reconnaître la victime.', anonymous: 'Publier sans mon nom', send: 'Envoyer', sent: 'Merci ! Ton cas sera visible quand l’administrateur l’aura relu.',
    login: 'Connecte-toi avec un compte par email pour raconter un cas.', mine: 'Mes cas', published: 'Les histoires partagées', empty: 'Aucune histoire publiée pour le moment. Raconte la première !', anonymousName: 'Anonyme', reply: 'Réponse de l’administrateur', status: { pending: 'En attente', published: 'Publié', hidden: 'Non publié' },
  },
  admin: { kids: 'Petits', adults: 'Grands', title: 'Administration', forbidden: 'Cette page est réservée à l’administrateur.', cases: 'Cas reçus', noCases: 'Aucun cas reçu.', reply: 'Ta réponse', publish: 'Répondre et publier', hide: 'Ne pas publier', delete: 'Supprimer', deleteAsk: 'Supprimer ce cas pour toujours ?', saved: 'Enregistré', members: 'Membres', noMembers: 'Aucun membre.', requested: 'Demande Premium', activate: 'Activer Premium', deactivate: 'Retirer Premium' },
  errors: {
    offline: 'Le serveur ne répond pas. Réessaie dans un moment.', server: 'Un problème est arrivé. Réessaie.', invalid: 'Vérifie les champs : il manque quelque chose ou un texte est trop long.', login_required: 'Reconnecte-toi pour continuer.', premium_required: 'Cette option demande Premium.', forbidden: 'Tu n’as pas accès à cette action.', not_found: 'Introuvable.',
    unknown_game: 'Aucune partie avec ce code. Vérifie les 6 chiffres.', unknown_player: 'Tu n’es plus dans cette partie.', already_started: 'La partie a déjà commencé.', game_full: 'La partie est complète.', name_taken: 'Ce surnom est déjà pris.', no_players: 'Il faut au moins un joueur.', too_late: 'Trop tard pour cette question.', too_many: 'Trop d’essais. Attends quelques minutes.', too_many_quizzes: 'Tu as déjà 100 quiz : supprimes-en un.',
  } as Record<string, string>,
}

export type AdultTexts = typeof fr

const en: AdultTexts = {
  nav: { toAdults: 'Adults’ area', toKids: 'Kids’ area', account: 'My account', home: 'Home', lessons: 'Lessons', quiz: 'Quiz', stories: 'Real stories', live: 'Live quiz', cases: 'Real cases', admin: 'Admin' },
  home: {
    eyebrow: 'Adults’ area', title: 'The right actions, lesson by lesson', text: 'Take a lesson’s quiz to open the next one.',
    parts: { prepare: 'Being prepared', rescue: 'First aid' }, chapter: 'Lesson', best: 'Best score',
    numbers: [['190', 'SAMU (ambulance)'], ['198', 'Civil Protection'], ['197', 'Police'], ['193', 'National Guard']],
    liveTitle: 'Play with your group', liveText: 'Create a quiz, share the code and play together.',
    casesTitle: 'Real cases', casesText: 'Tell us what happened and how you reacted.',
    source: 'Based on the Tunisian Red Crescent’s first aid training reference guide. These lessons do not replace training with an instructor.',
  },
  lesson: { signs: 'How to recognise it', never: 'Never do this', remember: 'Remember', quiz: 'Take the quiz', next: 'Next lesson', back: 'All lessons' },
  quiz: { question: 'Question', right: 'Correct!', wrong: 'Not quite.', next: 'Next', result: 'See the result', score: 'Your score', again: 'Start again', review: 'Review the lesson' },
  landing: {
    badge: 'First aid for grown-ups', title: 'When it happens, you will know what to do.', text: 'Short lessons and quizzes to learn life-saving actions at your own pace.', start: 'Start learning', quiz: 'Test my reflexes', numbers: 'Numbers to know',
    howTitle: 'How does it work?', steps: [['Read the lesson', 'The actions, step by step.'], ['Answer the quiz', 'Two right answers out of four are enough.'], ['Open the next one', 'You move forward one lesson at a time.']],
    rulesTitle: 'Three words to remember', rules: [['Protect', 'Remove the danger, and think of your own safety first.'], ['Alert', 'Call 190 or 198 and say where you are.'], ['Help', 'Do what you know how to do, and stay with the person.']],
    together: 'Learn together', finalTitle: 'Ready to start?', progress: 'Lessons passed',
  },
  lock: { title: 'Lesson locked', text: 'Get at least two questions right in this lesson’s quiz to open the next one:', after: 'First complete lesson', opened: 'Well done, a new lesson is open!', retry: 'You need at least two right answers to open the next lesson.' },
  account: { passed: 'Lessons passed', perfect: 'Perfect quizzes', answers: 'Right answers', progress: 'My progress', next: 'Continue', done: 'Well done, you have passed every lesson!', scores: 'My scores', todo: 'To do', activity: 'My activities', premium: { none: 'Premium feature', requested: 'Your Premium request has been sent.', active: 'Premium is active on your account.' } },
  quizzes: { title: 'Grown-ups’ quiz', text: 'Ready to test your reflexes?', mixTitle: 'The big mix', mixText: 'Ten random questions from all the lessons.', play: 'Play', back: 'All quizzes' },
  kidCases: {
    title: 'Real stories', text: 'Did someone get hurt and you helped? Tell your story to the other heroes!', open: 'Read the stories', urgent: 'Does someone need help right now? Call a grown-up quickly, or 190.', tell: 'Tell your story', reaction: 'What did you do?', privacy: 'Ask a parent to read it with you. Do not write names or addresses: your story will be published without your name.',
    login: 'Ask a parent to log in with their email to tell your story.', sent: 'Thank you, hero! Your story will be visible once a grown-up from the team has read it.', mine: 'My stories', empty: 'No stories yet. Tell the first one!', reply: 'The team’s reply',
  },
  live: {
    title: 'Live quiz', text: 'Enter the code shown by the host.', code: '6-digit code', name: 'Your nickname', nameHelp: 'A nickname, not your full name.', join: 'Join',
    kidsLink: 'Got a code? Join a live quiz', create: 'Create a quiz', createText: 'Choose questions for kids or adults, then share the code.', premium: 'Premium',
    premiumTitle: 'Creating a quiz is a Premium feature', premiumText: 'Send a request: the administrator turns it on for your account. Joining a quiz stays free for everyone.', premiumAsk: 'Request Premium', premiumWait: 'Your request has been sent. The administrator will answer it.', refresh: 'Check',
    login: 'Log in', loginText: 'Log in with an email account.',
    quizTitle: 'Quiz title', defaultTitle: 'My first aid quiz', suggestions: 'Suggested questions', kids: 'Kids', adults: 'Adults', suggest: 'Pick 10 questions for me', selected: 'questions chosen', limit: '30 questions at most.',
    own: 'Add my own question', ownQuestion: 'Question', ownRight: 'Right answer', ownWrong: 'Wrong answer', add: 'Add', remove: 'Remove',
    save: 'Save and launch', myQuizzes: 'My quizzes', launch: 'Launch', delete: 'Delete', deleteAsk: 'Delete this quiz forever?', count: 'questions', timer: '30 seconds per question',
    shareCode: 'Quiz code', shareText: 'Join my first aid quiz with the code', copy: 'Copy the link', copied: 'Link copied!', whatsapp: 'WhatsApp', players: 'players', waiting: 'Waiting for players…', start: 'Start',
    waitStart: 'You’re in! The host is about to start.', answered: 'answers received', showAnswer: 'Show the answer', next: 'Next question', ranking: 'See the ranking', sent: 'Answer sent. Waiting for the others…', right: 'Well done!', wrong: 'Missed!', noAnswer: 'Time’s up!', points: 'points', rank: 'Your rank', watch: 'Ranking:', end: 'Final ranking', quit: 'End the game', quitAsk: 'End the game for everyone?', kick: 'Remove', home: 'Back', time: 'Time left',
  },
  cases: {
    title: 'Real cases', text: 'What happened? How did you react? Every story helps others react better.', urgent: 'An emergency right now? Don’t write here: call 190 (SAMU) or 198 (Civil Protection).',
    tell: 'Share a case', chapter: 'Topic', other: 'Other', situation: 'What happened?', reaction: 'How did you react?', privacy: 'Do not write names, addresses or details that could identify the casualty.', anonymous: 'Publish without my name', send: 'Send', sent: 'Thank you! Your case will be visible once the administrator has reviewed it.',
    login: 'Log in with an email account to share a case.', mine: 'My cases', published: 'Shared stories', empty: 'No stories published yet. Share the first one!', anonymousName: 'Anonymous', reply: 'Administrator’s reply', status: { pending: 'Pending', published: 'Published', hidden: 'Not published' },
  },
  admin: { kids: 'Kids', adults: 'Adults', title: 'Administration', forbidden: 'This page is for the administrator only.', cases: 'Cases received', noCases: 'No cases received.', reply: 'Your reply', publish: 'Reply and publish', hide: 'Do not publish', delete: 'Delete', deleteAsk: 'Delete this case forever?', saved: 'Saved', members: 'Members', noMembers: 'No members.', requested: 'Premium request', activate: 'Turn on Premium', deactivate: 'Remove Premium' },
  errors: {
    offline: 'The server is not responding. Try again in a moment.', server: 'Something went wrong. Try again.', invalid: 'Check the fields: something is missing or too long.', login_required: 'Log in again to continue.', premium_required: 'This feature needs Premium.', forbidden: 'You do not have access to this action.', not_found: 'Not found.',
    unknown_game: 'No game with this code. Check the 6 digits.', unknown_player: 'You are no longer in this game.', already_started: 'The game has already started.', game_full: 'The game is full.', name_taken: 'This nickname is taken.', no_players: 'At least one player is needed.', too_late: 'Too late for this question.', too_many: 'Too many attempts. Wait a few minutes.', too_many_quizzes: 'You already have 100 quizzes: delete one.',
  },
}

const ar: AdultTexts = {
  nav: { toAdults: 'فضاء الكبار', toKids: 'فضاء الصغار', account: 'حسابي', home: 'الرئيسية', lessons: 'الدروس', quiz: 'الكويز', stories: 'حكايات صارت', live: 'كويز مباشر', cases: 'حالات صارت', admin: 'الإدارة' },
  home: {
    eyebrow: 'فضاء الكبار', title: 'التصرّفات الصحيحة، درس بدرس', text: 'اعمل الكويز متاع الدرس باش يتحلّ اللي بعدو.',
    parts: { prepare: 'نحضّرو أرواحنا', rescue: 'الإسعافات الأولية' }, chapter: 'الدرس', best: 'أحسن نتيجة',
    numbers: [['190', 'الإسعاف'], ['198', 'الحماية المدنية'], ['197', 'الشرطة'], ['193', 'الحرس الوطني']],
    liveTitle: 'العب مع المجموعة متاعك', liveText: 'اصنع كويز، شارك الكود والعبو مع بعضكم.',
    casesTitle: 'حالات صارت', casesText: 'احكي شنوّة صار وكيفاش تصرّفت.',
    source: 'حسب دليل التكوين في الإسعافات الأولية متاع الهلال الأحمر التونسي. الدروس هاذي ما تعوّضش التكوين مع مكوّن.',
  },
  lesson: { signs: 'كيفاش تعرفها', never: 'عمرك ما تعمل', remember: 'ما تنساش', quiz: 'اعمل الكويز', next: 'الدرس الجاي', back: 'الدروس الكل' },
  quiz: { question: 'السؤال', right: 'جواب صحيح!', wrong: 'موش بالضبط.', next: 'اللي بعدو', result: 'شوف النتيجة', score: 'النتيجة متاعك', again: 'عاود', review: 'راجع الدرس' },
  landing: {
    badge: 'الإسعافات الأولية للكبار', title: 'نهار اللي تصير، باش تعرف شنوّة تعمل.', text: 'دروس قصيرة وكويزات باش تتعلّم التصرّفات اللي تنقذ الحياة، على راحتك.', start: 'ابدا اتعلّم', quiz: 'جرّب روحك', numbers: 'نوامر لازم تعرفهم',
    howTitle: 'كيفاش تمشي؟', steps: [['اقرا الدرس', 'التصرّفات، خطوة بخطوة.'], ['جاوب على الكويز', 'يكفي زوز أجوبة صحاح من أربعة.'], ['حلّ الدرس الجاي', 'تتقدّم درس بعد درس.']],
    rulesTitle: 'ثلاثة كلمات ما تنساهمش', rules: [['احمي', 'بعّد الخطر، وفكّر في سلامتك إنتي قبل.'], ['بلّغ', 'كلّم 190 ولا 198 وقول وين إنتي.'], ['أسعف', 'اعمل اللي تعرفو، وما تخلّيش المصاب وحدو.']],
    together: 'نتعلّمو مع بعضنا', finalTitle: 'حاضر باش تبدا؟', progress: 'دروس ناجحة',
  },
  lock: { title: 'الدرس مسكّر', text: 'جاوب صحيح على زوز أسئلة على الأقل في كويز الدرس هاذا، باش يتحلّ اللي بعدو:', after: 'كمّل قبل الدرس', opened: 'برافو، اتحلّ درس جديد!', retry: 'يلزم زوز أجوبة صحاح على الأقل باش يتحلّ الدرس الجاي.' },
  account: { passed: 'دروس ناجحة', perfect: 'كويزات من غير غلطة', answers: 'أجوبة صحيحة', progress: 'وين وصلت', next: 'كمّل', done: 'برافو، نجحت في الدروس الكل!', scores: 'النتائج متاعي', todo: 'مازال', activity: 'النشاطات متاعي', premium: { none: 'ميزة Premium', requested: 'طلب Premium متاعك تبعث.', active: 'Premium مفعّلة في حسابك.' } },
  quizzes: { title: 'كويز الكبار', text: 'حاضر باش تجرّب روحك؟', mixTitle: 'الخلطة الكبيرة', mixText: 'عشرة أسئلة بالزهر، من الدروس الكل.', play: 'العب', back: 'الكويزات الكل' },
  kidCases: {
    title: 'حكايات صارت', text: 'فمّا شكون توجع وإنتي عاونتو؟ احكي حكايتك للأبطال الأخرين!', open: 'اقرا الحكايات', urgent: 'فمّا شكون محتاج معاونة توّا؟ عيّط فيسع لحد كبير، ولا كلّم 190.', tell: 'احكي حكايتك', reaction: 'شنوّة عملت؟', privacy: 'قول لبابا ولا ماما يقراو معاك. ما تكتبش أسامي ولا عناوين: حكايتك تتنشر من غير اسمك.',
    login: 'قول لبابا ولا ماما يدخلو بالإيميل متاعهم باش تحكي حكايتك.', sent: 'يعيّشك يا بطل! حكايتك باش تبان بعد ما يقراها حد كبير من الفريق.', mine: 'الحكايات متاعي', empty: 'مازال ما فمّا حتى حكاية. احكي الأولى!', reply: 'جواب الفريق',
  },
  live: {
    title: 'كويز مباشر', text: 'اكتب الكود اللي عند المنشّط.', code: 'كود بـ6 أرقام', name: 'اسم اللعب متاعك', nameHelp: 'اسم مستعار، موش اسمك الكامل.', join: 'ادخل العب',
    kidsLink: 'عندك كود؟ ادخل لكويز مباشر', create: 'اصنع كويز', createText: 'اختار أسئلة للصغار ولا للكبار، ومن بعد شارك الكود.', premium: 'Premium',
    premiumTitle: 'صنع الكويز ميزة Premium', premiumText: 'اعمل طلب، والمسؤول على الموقع يفعّلها في حسابك. الدخول لكويز يقعد بلاش للناس الكل.', premiumAsk: 'اطلب Premium', premiumWait: 'طلبك تبعث. المسؤول باش يجاوبك.', refresh: 'ثبّت',
    login: 'ادخل لحسابك', loginText: 'ادخل بحساب عندو إيميل.',
    quizTitle: 'عنوان الكويز', defaultTitle: 'كويز الإسعافات متاعي', suggestions: 'أسئلة مقترحة', kids: 'صغار', adults: 'كبار', suggest: 'اختارلي 10 أسئلة', selected: 'أسئلة مختارة', limit: '30 سؤال على الأكثر.',
    own: 'زيد سؤال من عندك', ownQuestion: 'السؤال', ownRight: 'الجواب الصحيح', ownWrong: 'جواب غالط', add: 'زيد', remove: 'نحّي',
    save: 'سجّل وابدا', myQuizzes: 'الكويزات متاعي', launch: 'ابدا', delete: 'فسّخ', deleteAsk: 'تفسّخ الكويز هاذا للأبد؟', count: 'أسئلة', timer: '30 ثانية لكل سؤال',
    shareCode: 'كود الكويز', shareText: 'ادخل للكويز متاعي في الإسعافات بالكود', copy: 'انسخ الرابط', copied: 'تنسخ الرابط!', whatsapp: 'واتساب', players: 'لاعبين', waiting: 'نستنّاو في اللاعبين…', start: 'ابدا',
    waitStart: 'دخلت للّعبة! المنشّط باش يبدا.', answered: 'أجوبة وصلت', showAnswer: 'شوف الجواب', next: 'السؤال الجاي', ranking: 'شوف الترتيب', sent: 'جوابك تبعث. نستنّاو في الآخرين…', right: 'برافو!', wrong: 'غالط!', noAnswer: 'وفى الوقت!', points: 'نقطة', rank: 'ترتيبك', watch: 'الترتيب:', end: 'الترتيب النهائي', quit: 'كمّل اللعبة', quitAsk: 'توفّي اللعبة للناس الكل؟', kick: 'نحّي', home: 'ارجع', time: 'الوقت اللي باقي',
  },
  cases: {
    title: 'حالات صارت', text: 'شنوّة صار؟ كيفاش تصرّفت؟ كل حكاية تعاون غيرك باش يتصرّف خير.', urgent: 'حالة مستعجلة توّا؟ ما تكتبش هنا: كلّم 190 (الإسعاف) ولا 198 (الحماية المدنية).',
    tell: 'احكي حالة', chapter: 'الموضوع', other: 'حاجة أخرى', situation: 'شنوّة صار؟', reaction: 'كيفاش تصرّفت؟', privacy: 'ما تكتبش أسامي ولا عناوين ولا حاجة تعرّف بالمصاب.', anonymous: 'انشر من غير اسمي', send: 'ابعث', sent: 'يعيّشك! حكايتك باش تبان بعد ما يقراها المسؤول.',
    login: 'ادخل بحساب عندو إيميل باش تحكي حالة.', mine: 'الحالات متاعي', published: 'الحكايات المنشورة', empty: 'مازال ما فمّا حتى حكاية. احكي الأولى!', anonymousName: 'من غير اسم', reply: 'جواب المسؤول', status: { pending: 'في الانتظار', published: 'منشورة', hidden: 'موش منشورة' },
  },
  admin: { kids: 'صغار', adults: 'كبار', title: 'الإدارة', forbidden: 'الصفحة هاذي للمسؤول على الموقع أكهو.', cases: 'الحالات اللي وصلت', noCases: 'ما وصلت حتى حالة.', reply: 'جوابك', publish: 'جاوب وانشر', hide: 'ما تنشرش', delete: 'فسّخ', deleteAsk: 'تفسّخ الحالة هاذي للأبد؟', saved: 'تسجّل', members: 'الأعضاء', noMembers: 'ما فمّا حتى عضو.', requested: 'طلب Premium', activate: 'فعّل Premium', deactivate: 'نحّي Premium' },
  errors: {
    offline: 'السرفور ما يجاوبش. عاود بعد شوية.', server: 'صارت مشكلة. عاود.', invalid: 'ثبّت في الخانات: ناقصة حاجة ولا نص طويل برشا.', login_required: 'عاود ادخل لحسابك باش تكمّل.', premium_required: 'الميزة هاذي يلزمها Premium.', forbidden: 'ما عندكش الحق تعمل هاذا.', not_found: 'ما لقيناهاش.',
    unknown_game: 'ما فمّا حتى لعبة بالكود هاذا. ثبّت في الـ6 أرقام.', unknown_player: 'ما عادكش في اللعبة هاذي.', already_started: 'اللعبة بدات.', game_full: 'اللعبة معبّية.', name_taken: 'الاسم هاذا مستعمل.', no_players: 'يلزم لاعب واحد على الأقل.', too_late: 'فات الوقت على السؤال هاذا.', too_many: 'برشا محاولات. استنّى دقايق.', too_many_quizzes: 'عندك 100 كويز: فسّخ واحد.',
  },
}

export const adultTexts: Record<Language, AdultTexts> = { fr, en, ar }
export const errorText = (language: Language, code: string) => adultTexts[language].errors[code] ?? adultTexts[language].errors.server
