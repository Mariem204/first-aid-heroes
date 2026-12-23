import type { Language } from './i18n'
import type { IconName } from './icons'

/** Hadith rapporté par Mouslim, n° 1631. Ne pas modifier le texte : https://dorar.net/hadith/sharh/783 */
export const hadith = 'إذا مات الإنسان انقطع عنه عمله إلا من ثلاثة: إلا من صدقة جارية، أو علم ينتفع به، أو ولد صالح يدعو له.'

export const reasonIcons: IconName[] = ['clock', 'heart', 'face-calm', 'school']
export const talkIcons: IconName[] = ['phone', 'kit', 'face-mom']

const fr = {
  eyebrow: 'Qui sommes-nous ?',
  title: 'Un savoir qui aide, un bien qui continue',
  intro: 'First Aid Heroes apprend les premiers secours aux enfants, avec des histoires, des quiz et des coloriages. Le site est gratuit, pour tout le monde.',
  charity: {
    title: 'Une sadaqa jariya',
    text: 'Nous avons fait ce site avec l’intention d’une sadaqa jariya : une aumône qui continue, par un savoir utile aux gens. Chaque enfant qui apprend un geste, et chaque personne qu’il aide, fait vivre ce bien.',
    translation: '« Quand l’être humain meurt, ses œuvres s’arrêtent, sauf trois : une aumône continue, un savoir utile, ou un enfant pieux qui prie pour lui. »',
    source: 'Le Prophète ﷺ, rapporté par Mouslim (n° 1631)',
  },
  why: {
    title: 'Pourquoi apprendre les premiers secours ?',
    cards: [
      ['Les premières minutes comptent', 'Avant l’arrivée de l’ambulance, les personnes sur place peuvent déjà aider.'],
      ['Un petit geste change beaucoup', 'Appeler le bon numéro, refroidir une brûlure, appuyer sur une plaie : cela peut éviter le pire.'],
      ['Quand on sait, on a moins peur', 'Un enfant qui a appris reste plus calme et sait qui appeler.'],
      ['Un accident peut arriver partout', 'À la maison, à l’école ou dans la rue. Mieux vaut apprendre avant.'],
    ],
  },
  talk: {
    title: 'Parlons-en en famille',
    text: 'Ce soir, posez-vous ces trois questions :',
    questions: ['Est-ce que tout le monde connaît le 190, le numéro du SAMU ?', 'Où est la trousse de secours à la maison ?', 'Si un adulte se sent mal, qui l’enfant doit-il appeler ?'],
  },
  share: {
    title: 'Partage, et participe au bien',
    text: 'Envoie le site à une famille, à une école ou à des amis. Un geste appris grâce à toi peut aider quelqu’un un jour.',
    message: 'First Aid Heroes : un site gratuit pour apprendre les premiers secours aux enfants, avec des histoires et des jeux. Partage-le, c’est un savoir utile !',
    button: 'Partager', whatsapp: 'WhatsApp', copy: 'Copier le lien', copied: 'Lien copié !', failed: 'Copie ce lien :',
  },
  start: 'Commencer les missions',
}

export type AboutTexts = typeof fr

const en: AboutTexts = {
  eyebrow: 'About us',
  title: 'Knowledge that helps, good that lasts',
  intro: 'First Aid Heroes teaches children first aid through stories, quizzes and coloring pages. The site is free, for everyone.',
  charity: {
    title: 'A sadaqah jariyah',
    text: 'We made this site with the intention of a sadaqah jariyah: a charity that keeps giving, through knowledge that benefits people. Every child who learns a skill, and every person they help, keeps this good alive.',
    translation: '“When a person dies, their deeds come to an end except for three: ongoing charity, beneficial knowledge, or a righteous child who prays for them.”',
    source: 'The Prophet ﷺ, narrated by Muslim (no. 1631)',
  },
  why: {
    title: 'Why learn first aid?',
    cards: [
      ['The first minutes count', 'Before the ambulance arrives, the people nearby can already help.'],
      ['A small action changes a lot', 'Calling the right number, cooling a burn, pressing on a wound: it can prevent the worst.'],
      ['Knowing makes it less scary', 'A child who has learned stays calmer and knows who to call.'],
      ['Accidents can happen anywhere', 'At home, at school or in the street. It is better to learn beforehand.'],
    ],
  },
  talk: {
    title: 'Let’s talk about it as a family',
    text: 'Tonight, ask each other these three questions:',
    questions: ['Does everyone know 190, the ambulance (SAMU) number in Tunisia?', 'Where is the first aid kit at home?', 'If an adult feels unwell, who should the child call?'],
  },
  share: {
    title: 'Share it, and be part of the good',
    text: 'Send the site to a family, a school or friends. Something learned thanks to you may help someone one day.',
    message: 'First Aid Heroes: a free site that teaches children first aid with stories and games. Share it, it is useful knowledge!',
    button: 'Share', whatsapp: 'WhatsApp', copy: 'Copy the link', copied: 'Link copied!', failed: 'Copy this link:',
  },
  start: 'Start the missions',
}

const ar: AboutTexts = {
  eyebrow: 'شكون أحنا',
  title: 'علم يُنتفع بيه، وخير ما يوفاش',
  intro: 'موقع أبطال الإسعافات يعلّم الصغار الإسعافات الأولية بالحكايات والكويزات والتلوين. وهو بلاش، للناس الكل.',
  charity: {
    title: 'صدقة جارية',
    text: 'عملنا الموقع هاذا بنيّة صدقة جارية وعلم يُنتفع بيه. كل طفل يتعلّم حاجة، وكل إنسان يعاونو، يخلّي الخير هاذا يكمّل.',
    translation: '',
    source: 'قال رسول الله ﷺ · رواه مسلم (1631)',
  },
  why: {
    title: 'علاش الإسعافات الأولية مهمة؟',
    cards: [
      ['الدقايق الأولى تفرق', 'قبل ما توصل سيارة الإسعاف، الناس اللي بحذا المصاب ينجّمو يعاونوه.'],
      ['حاجة صغيرة تبدّل برشا', 'تكلّم النومرو الصحيح، تبرّد الحرقة، تنزل على الجرح: هاذا ينجّم يبعّد الأخطر.'],
      ['كي تعرف، تخاف أقل', 'الطفل اللي تعلّم يقعد أهدى، ويعرف شكون يكلّم.'],
      ['الحادث ينجّم يصير في أي بلاصة', 'في الدار، في المدرسة ولا في الشارع. خير نتعلّمو من قبل.'],
    ],
  },
  talk: {
    title: 'هيّا نحكيو عليها في الدار',
    text: 'الليلة، اسألو بعضكم الأسئلة الثلاثة هاذم:',
    questions: ['الناس الكل في الدار يعرفو 190، نومرو الإسعاف؟', 'وين صندوق الإسعافات في الدار؟', 'كان واحد كبير تعب فجأة، الطفل شكون يكلّم؟'],
  },
  share: {
    title: 'شارك الموقع، وشارك في الأجر',
    text: 'ابعث الموقع لعايلة، لمدرسة ولا لأصحابك. حاجة يتعلّمها واحد بسببك تنجّم تعاون إنسان نهار آخر.',
    message: 'أبطال الإسعافات: موقع بلاش يعلّم الصغار الإسعافات الأولية بالحكايات واللعب. شاركوه، صدقة جارية وعلم يُنتفع بيه!',
    button: 'شارك', whatsapp: 'واتساب', copy: 'انسخ الرابط', copied: 'تنسخ الرابط!', failed: 'انسخ الرابط هاذا:',
  },
  start: 'ابدا المهمات',
}

export const aboutTexts: Record<Language, AboutTexts> = { fr, en, ar }
