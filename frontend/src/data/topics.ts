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
}

export const topicTexts: Record<Language, Record<TopicId, TopicText>> = { fr, en, ar }
