import type { MissionLevel } from '../types/missionTypes'
import type { Language } from './i18n'
import { missionLevels } from './levels'

// Le texte français de levels.ts sert de clé : [anglais, arabe tunisien].
const dictionary: Record<string, readonly [string, string]> = {
  '7 min': ['7 min', '7 دقايق'],
  'Les premiers réflexes': ['First reflexes', 'أول حاجات نعملوها'],
  'Un héros sait garder son calme.': ['A hero knows how to stay calm.', 'البطل يعرف كيفاش يقعد هادي.'],
  'Appeler les secours': ['Calling for help', 'نكلّمو الإسعاف'],
  'Savoir qui appeler et quoi dire.': ['Know who to call and what to say.', 'اعرف شكون تكلّم وشنوّة تقول.'],
  'Petite brûlure': ['Small burn', 'حرق صغير'],
  'Les bons gestes pour bien réagir.': ['The right steps to react well.', 'الحاجات الصحيحة اللي لازم نعملوها.'],
  'Une blessure': ['An injury', 'جرح'],
  'Protéger et soigner avec les bons réflexes.': ['Protect and care with the right reflexes.', 'نحميو ونداويو بالطريقة الصحيحة.'],
  'Malaise': ['Feeling unwell', 'كي حد يدوخ'],
  'Être prêt dans toutes les situations.': ['Be ready for every situation.', 'كون حاضر في كل موقف.'],

  'Youssef rentre de l’école et trouve un papier sur le sol. À l’intérieur, il découvre les numéros qui peuvent aider en cas d’urgence.': ['Youssef comes home from school and finds a paper on the floor. On it, he discovers the numbers that can help in an emergency.', 'يوسف روّح من المكتب ولقى ورقة في القاعة. فيها النوامر اللي تعاوننا كي تصير حاجة خطيرة.'],
  'Youssef vient de rentrer de l’école. Il pose son sac près de la porte et remarque un petit papier sur le sol.': ['Youssef has just come home from school. He puts his bag by the door and notices a small paper on the floor.', 'يوسف توّا روّح من المكتب. حطّ كرطابلتو بحذا الباب وشاف ورقة صغيرة في القاعة.'],
  'Tiens... c’est quoi ce papier ?': ['Hey... what is this paper?', 'آه... شنوّة الورقة هاذي؟'],
  'C’est une liste avec les numéros d’urgence. Ils servent à appeler l’aide quand il y a un vrai danger.': ['It is a list of emergency numbers. We use them to call for help when there is real danger.', 'هاذي ورقة فيها نوامر الطوارئ. نكلّموهم باش يعاونونا كي يبدا فمّا خطر بالحق.'],
  'À retenir': ['Remember', 'ما تنساش'],
  'Ces appels sont gratuits. On les utilise seulement quand il y a une vraie urgence et qu’il faut une aide rapide.': ['These calls are free. We only use them in a real emergency, when help is needed quickly.', 'المكالمات هاذي بلاش. نستعملوهم كان كي تبدا فمّا حاجة خطيرة بالحق ونستحقّو معاونة فيسع.'],
  'Ce que Youssef a appris': ['What Youssef learned', 'شنوّة تعلّم يوسف'],
  'Youssef': ['Youssef', 'يوسف'],
  'Maman': ['Mum', 'ماما'],
  'SAMU': ['SAMU (ambulance)', 'الإسعاف (SAMU)'],
  'Police': ['Police', 'الشرطة'],
  'Protection Civile': ['Civil Protection', 'الحماية المدنية'],
  'Garde Nationale': ['National Guard', 'الحرس الوطني'],
  'Pour une urgence médicale.': ['For a medical emergency.', 'كي حد يبدا مريض برشا ولا مجروح.'],
  'Pour contacter la police.': ['To contact the police.', 'باش تكلّم الشرطة.'],
  'Pour les secours et les interventions.': ['For rescue and interventions.', 'للإنقاذ والتدخّل.'],
  'Pour contacter la Garde Nationale.': ['To contact the National Guard.', 'باش تكلّم الحرس الوطني.'],

  'Un petit accident peut arriver vite. Le bon réflexe est de rester calme, demander de l’aide et appeler la bonne personne.': ['A small accident can happen fast. The right reflex is to stay calm, ask for help and call the right person.', 'حادث صغير ينجّم يصير فيسع. التصرّف الصحيح: نقعدو هاديين، نطلبو المعاونة، ونكلّمو الشخص المناسب.'],
  'Lina joue dans le jardin quand elle entend un cri. Son cousin s’est fait mal au genou.': ['Lina is playing in the garden when she hears a cry. Her cousin has hurt his knee.', 'لينا كانت تلعب في الجنينة وسمعت حد يصيح. ولد عمّها ضرب ركبتو.'],
  'Tu vas bien ? On va demander de l’aide à un adulte.': ['Are you okay? Let’s ask an adult for help.', 'لاباس عليك؟ توّا نطلبو المعاونة من حد كبير.'],
  'Oui, on appelle le bon service et on reste calme.': ['Yes, we call the right service and stay calm.', 'إيه، نكلّمو النومرو الصحيح ونقعدو هاديين.'],
  'Le bon réflexe': ['The right reflex', 'التصرّف الصحيح'],
  'On cherche d’abord un adulte ou une personne responsable. Si la blessure est grave ou si la personne ne va pas bien, on appelle les secours.': ['First, find an adult or a responsible person. If the injury is serious or the person is unwell, call the emergency services.', 'أول حاجة نلوّجو على حد كبير ولا شخص مسؤول. كان الجرح خطير ولا الشخص ما هوش لاباس، نكلّمو الإسعاف.'],
  'Quand il faut une aide médicale rapide.': ['When medical help is needed quickly.', 'كي نستحقّو طبيب ولا إسعاف فيسع.'],
  'Quand il faut de l’aide pour un danger ou un incident.': ['When help is needed for a danger or an incident.', 'كي يبدا فمّا خطر ولا مشكلة ونستحقّو معاونة.'],
  'Ce que Lina a appris': ['What Lina learned', 'شنوّة تعلّمت لينا'],
  'Lina': ['Lina', 'لينا'],
  'Adulte': ['Adult', 'واحد كبير'],
  'Rester calme': ['Stay calm', 'نقعدو هاديين'],
  'On ne panique pas.': ['We don’t panic.', 'ما نتخلعوش.'],
  'Demander de l’aide': ['Ask for help', 'نطلبو المعاونة'],
  'On appelle un adulte.': ['We call an adult.', 'نعيّطو لحد كبير.'],
  'Appeler le bon service': ['Call the right service', 'نكلّمو النومرو الصحيح'],
  'On choisit le bon numéro.': ['We choose the right number.', 'نختارو النومرو المناسب.'],
}

export function getMissionLevels(language: Language): MissionLevel[] {
  if (language === 'fr') return missionLevels
  const index = language === 'en' ? 0 : 1
  const localize = (value: unknown): unknown => {
    if (typeof value === 'string') return dictionary[value]?.[index] ?? value
    if (Array.isArray(value)) return value.map(localize)
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item)]))
    return value
  }
  return localize(missionLevels) as MissionLevel[]
}
