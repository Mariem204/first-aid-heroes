import type { IconName } from './icons'
import type { Language } from './i18n'
import { topicTexts, type TopicId } from './topics'

// Chaque mission est une petite histoire animée : décor + personnages 3D + texte lu à voix haute.
// Les gestes viennent de topics.ts : une correction là-bas change aussi la vidéo.

export type PlaceName = 'home' | 'kitchen' | 'school' | 'park' | 'street'
export type PoseName =
  | 'lina-wave' | 'lina-hold' | 'lina-phone' | 'lina-stop' | 'lina-press' | 'lina-nose' | 'lina-reach' | 'lina-point'
  | 'youssef-idle' | 'youssef-wave' | 'youssef-hurt' | 'youssef-worry' | 'youssef-nose' | 'youssef-cough'
  | 'mom-phone' | 'mom-hurt' | 'mom-idle' | 'granny-worry' | 'granny-idle' | 'granny-asleep'
export type Speaker = 'narrator' | 'lina' | 'youssef' | 'mom' | 'granny'
export type StoryEffect = 'shake' | 'water' | 'smoke' | 'rain'
export type StoryProp = { icon: IconName; label?: string }
export type StoryScene = { speaker: Speaker; text: string; place: PlaceName; left?: PoseName; right?: PoseName; props: StoryProp[]; effect?: StoryEffect }

type Shot = { left?: PoseName; right?: PoseName; props?: (IconName | StoryProp)[]; place?: PlaceName; effect?: StoryEffect }
type Plot = { place: PlaceName; friend: Exclude<Speaker, 'narrator' | 'lina'>; open: Shot; line: Shot; steps: [Shot, Shot, Shot, Shot]; end: Shot }

const numbers: StoryProp[] = [{ icon: 'ambulance', label: '190' }, { icon: 'rescue', label: '198' }, { icon: 'police', label: '197' }, { icon: 'shield', label: '193' }]
const samu: StoryProp = { icon: 'ambulance', label: '190' }

const plots: Record<TopicId, Plot> = {
  call: { place: 'home', friend: 'youssef', open: { right: 'youssef-idle', props: ['note'] }, line: { left: 'lina-wave', right: 'youssef-worry', props: ['note'] }, steps: [
    { left: 'lina-point', right: 'mom-idle' }, { left: 'lina-hold', props: numbers }, { left: 'lina-phone', props: ['station'] }, { left: 'lina-phone', right: 'youssef-idle', props: ['phone'] }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['star'] } },
  protect: { place: 'street', friend: 'youssef', open: { right: 'youssef-worry', props: ['police'] }, line: { left: 'lina-stop', right: 'youssef-worry', props: ['warning'] }, steps: [
    { left: 'lina-stop', right: 'youssef-idle', props: ['warning'] }, { left: 'lina-point', props: ['police', 'flame', 'cloud', 'bolt'] }, { left: 'lina-stop', props: ['megaphone'] }, { left: 'lina-point', right: 'mom-phone' }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['shield'] } },
  wound: { place: 'park', friend: 'youssef', open: { right: 'youssef-hurt' }, line: { left: 'lina-hold', right: 'youssef-hurt' }, steps: [
    { left: 'lina-point', right: 'mom-idle', props: ['drop'], place: 'kitchen' }, { left: 'lina-reach', right: 'youssef-worry', props: ['drop'], place: 'kitchen' }, { left: 'lina-reach', right: 'youssef-idle', props: ['heart'], place: 'kitchen' }, { left: 'lina-point', right: 'youssef-idle', props: ['bandage'], place: 'kitchen' }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['bandage'] } },
  nose: { place: 'school', friend: 'youssef', open: { right: 'youssef-nose' }, line: { left: 'lina-hold', right: 'youssef-nose', props: ['nose'] }, steps: [
    { left: 'lina-point', right: 'youssef-worry' }, { left: 'lina-point', right: 'youssef-nose', props: ['nose'] }, { left: 'lina-nose', right: 'youssef-nose' }, { left: 'lina-nose', right: 'mom-idle', props: [{ icon: 'clock', label: '10 min' }] }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['star'] } },
  burn: { place: 'kitchen', friend: 'youssef', open: { right: 'youssef-worry', props: ['flame'] }, line: { left: 'lina-stop', right: 'youssef-hurt', props: ['flame'] }, steps: [
    { left: 'lina-stop', right: 'mom-idle', props: ['warning'] }, { left: 'lina-reach', right: 'youssef-hurt', props: ['drop'] }, { left: 'lina-point', right: 'youssef-worry', props: ['drop', 'clock'] }, { left: 'lina-hold', right: 'mom-phone', props: ['face-doctor'] }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['drop'] } },
  choking: { place: 'home', friend: 'youssef', open: { right: 'youssef-idle', props: ['grapes'] }, line: { left: 'lina-hold', right: 'youssef-cough', props: ['grapes'] }, steps: [
    { left: 'lina-reach', right: 'youssef-cough' }, { left: 'lina-hold', right: 'youssef-cough', props: ['heart'] }, { left: 'lina-point', props: ['megaphone'] }, { left: 'lina-hold', right: 'mom-phone', props: [samu] }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['star'] } },
  sting: { place: 'park', friend: 'youssef', open: { right: 'youssef-worry', props: ['bee', 'flower'] }, line: { left: 'lina-hold', right: 'youssef-hurt', props: ['bee'] }, steps: [
    { left: 'lina-stop', right: 'youssef-worry', props: ['bee'] }, { right: 'mom-idle', left: 'youssef-hurt' }, { left: 'lina-hold', right: 'mom-idle', props: ['bee'] }, { left: 'lina-point', props: ['drop', 'face-doctor'] }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['flower'] } },
  fall: { place: 'park', friend: 'youssef', open: { right: 'youssef-hurt', props: ['helmet-red'] }, line: { left: 'lina-hold', right: 'youssef-hurt' }, steps: [
    { left: 'lina-reach', right: 'youssef-hurt', props: ['bone'] }, { left: 'lina-stop', right: 'youssef-hurt' }, { left: 'lina-point', right: 'mom-phone', props: [samu] }, { left: 'lina-reach', right: 'youssef-idle', props: ['heart'] }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['helmet-red'] } },
  bleeding: { place: 'kitchen', friend: 'mom', open: { right: 'mom-hurt' }, line: { left: 'lina-hold', right: 'mom-hurt', props: ['warning'] }, steps: [
    { left: 'lina-phone', right: 'granny-worry', props: [samu] }, { left: 'lina-press', right: 'mom-hurt', props: ['kit'] }, { left: 'lina-point', right: 'granny-idle', props: ['kit'] }, { left: 'lina-hold', right: 'mom-hurt', props: ['ambulance', 'heart'] }], end: { left: 'lina-wave', right: 'mom-idle', props: ['bandage'] } },
  unwell: { place: 'home', friend: 'granny', open: { right: 'granny-worry' }, line: { left: 'lina-hold', right: 'granny-worry' }, steps: [
    { left: 'lina-reach', right: 'granny-worry', props: ['heart'] }, { left: 'lina-point', right: 'mom-idle', props: ['megaphone'] }, { left: 'lina-hold', right: 'granny-worry', props: ['stethoscope', 'clock'] }, { left: 'lina-hold', right: 'mom-phone', props: [samu] }], end: { left: 'lina-wave', right: 'granny-idle', props: ['heart'] } },
  asleep: { place: 'home', friend: 'granny', open: { right: 'granny-asleep' }, line: { left: 'lina-hold', right: 'granny-asleep' }, steps: [
    { left: 'lina-stop', right: 'granny-asleep', props: ['warning'] }, { left: 'lina-reach', right: 'granny-asleep', props: ['megaphone'] }, { left: 'lina-point', right: 'mom-idle', props: ['megaphone'] }, { left: 'lina-hold', right: 'mom-phone', props: [samu] }], end: { left: 'lina-wave', right: 'granny-idle', props: ['heart'] } },
  fire: { place: 'kitchen', friend: 'youssef', open: { right: 'youssef-worry', props: ['flame'], effect: 'smoke' }, line: { left: 'lina-stop', right: 'youssef-worry', props: ['flame'], effect: 'smoke' }, steps: [
    { left: 'lina-point', props: ['megaphone', 'flame'], effect: 'smoke' }, { left: 'lina-point', right: 'youssef-worry', place: 'home', effect: 'smoke' }, { left: 'lina-point', right: 'youssef-idle', place: 'home' }, { left: 'lina-hold', right: 'mom-phone', props: [{ icon: 'rescue', label: '198' }], place: 'street' }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['rescue'], place: 'street' } },
  quake: { place: 'school', friend: 'youssef', open: { right: 'youssef-worry', effect: 'shake' }, line: { left: 'lina-stop', right: 'youssef-worry', effect: 'shake' }, steps: [
    { left: 'lina-point', right: 'youssef-worry', props: ['table'], effect: 'shake' }, { left: 'lina-stop', props: ['warning'], effect: 'shake' }, { left: 'lina-point', props: ['tree'], place: 'park' }, { left: 'lina-hold', right: 'mom-idle', place: 'park' }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['table'], place: 'park' } },
  flood: { place: 'street', friend: 'youssef', open: { right: 'youssef-worry', props: ['cloud'], effect: 'rain' }, line: { left: 'lina-stop', right: 'youssef-worry', effect: 'water' }, steps: [
    { left: 'lina-point', right: 'mom-idle', place: 'park', effect: 'rain' }, { left: 'lina-stop', props: ['warning'], effect: 'water' }, { left: 'lina-hold', right: 'mom-idle', props: ['bolt'], place: 'home' }, { left: 'lina-wave', right: 'youssef-wave', props: ['megaphone', 'rescue'], place: 'park' }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['lifebuoy'], place: 'park' } },
  comfort: { place: 'school', friend: 'youssef', open: { right: 'youssef-worry' }, line: { left: 'lina-hold', right: 'youssef-worry' }, steps: [
    { left: 'lina-wave', right: 'youssef-worry' }, { left: 'lina-hold', right: 'youssef-worry', props: ['face-teacher'] }, { left: 'lina-hold', right: 'youssef-worry', props: ['heart'] }, { left: 'lina-reach', right: 'youssef-idle', props: ['heart'] }], end: { left: 'lina-wave', right: 'youssef-wave', props: ['heart'] } },
  bag: { place: 'home', friend: 'mom', open: { right: 'mom-idle', props: ['backpack'] }, line: { left: 'lina-hold', right: 'mom-idle', props: ['backpack'] }, steps: [
    { left: 'lina-point', props: ['drop', 'grapes', 'backpack'] }, { left: 'lina-point', props: ['megaphone', 'bolt', 'backpack'] }, { left: 'lina-point', right: 'mom-idle', props: ['kit'] }, { left: 'lina-phone', right: 'mom-phone', props: ['tree'] }], end: { left: 'lina-wave', right: 'mom-idle', props: ['backpack'] } },
}

// Pour chaque mission : [début raconté, réplique du personnage, fin heureuse].
type Lines = [open: string, line: string, end: string]

const lines: Record<Language, { never: string } & Record<TopicId, Lines>> = {
  fr: {
    never: 'Attention ! Voici ce qu’on ne fait jamais.',
    call: ['Youssef rentre de l’école. Sur la table, il trouve une feuille avec plein de numéros.', 'Lina, c’est quoi, tous ces numéros ?', 'Merci Lina ! Maintenant, je sais qui appeler.'],
    protect: ['Dans la rue, un garçon est tombé de son vélo, au milieu de la route. Youssef veut courir vers lui.', 'Vite, je cours l’aider !', 'J’ai compris ! D’abord je me protège, ensuite j’aide.'],
    wound: ['Youssef joue au ballon. Oups ! Il glisse et tombe sur le genou.', 'Aïe ! Mon genou est écorché.', 'Merci Lina ! Mon genou est tout propre.'],
    nose: ['En classe, Youssef sent quelque chose couler. Son nez saigne !', 'Oh non, mon nez saigne ! J’ai peur.', 'Ça y est, ça ne coule plus !'],
    burn: ['Dans la cuisine, une casserole est encore très chaude. Youssef la touche.', 'Aïe ! Ma main ! Ça brûle !', 'Ouf, l’eau m’a fait du bien. Je ne touche plus la casserole !'],
    choking: ['Youssef mange du raisin en riant. Tout à coup, il se met à tousser très fort.', 'Kof, kof ! Le raisin est passé de travers !', 'Ça va mieux ! Maintenant, je mange assis et sans rire.'],
    sting: ['Youssef sent une jolie fleur. Mais une abeille était déjà dessus !', 'Aïe ! L’abeille m’a piqué !', 'J’ai déjà moins mal. Je laisse les abeilles tranquilles !'],
    fall: ['Youssef roule à vélo dans le parc. La roue glisse, et il tombe.', 'Aïe ! J’ai très mal au bras !', 'Le docteur a soigné mon bras. Et j’avais mon casque !'],
    bleeding: ['Un verre se casse dans la cuisine. Maman s’est coupé la main, et le sang coule fort.', 'Lina, ça saigne beaucoup !', 'Bravo Lina ! Grâce à toi, les secours m’ont vite soignée.'],
    unwell: ['Grand-mère raconte une histoire. Soudain, elle s’arrête. Elle est toute pâle.', 'Je ne me sens pas bien. J’ai la tête qui tourne.', 'Merci ma petite Lina. Tu es restée avec moi, et je vais mieux.'],
    asleep: ['Lina entre dans le salon. Grand-mère est par terre, les yeux fermés.', 'Grand-mère ? Grand-mère, tu m’entends ?', 'Les secours sont venus très vite. Merci d’avoir appelé à l’aide !'],
    fire: ['Dans la cuisine, un torchon a pris feu. La fumée monte vite !', 'Au feu ! Je vais chercher mon jouet !', 'Tout le monde est dehors. Un jouet, ça se remplace. Pas nous !'],
    quake: ['À l’école, les tables bougent toutes seules. La terre tremble !', 'Tout bouge ! Je veux courir dehors !', 'C’est fini. La table nous a bien protégés.'],
    flood: ['Il pleut très fort depuis ce matin. L’eau commence à monter dans la rue.', 'Regarde Lina ! On va jouer dans l’eau ?', 'Vu d’en haut, l’eau est très forte ! Heureusement, on est à l’abri.'],
    comfort: ['Dans la cour, Youssef ne trouve plus sa maman. Il a envie de pleurer.', 'Je suis tout seul. J’ai peur.', 'Merci d’être restée avec moi. Je n’ai plus peur !'],
    bag: ['Aujourd’hui, la famille de Lina prépare un sac très spécial.', 'Lina, tu m’aides à préparer le sac d’urgence ?', 'Bravo ! Notre famille est prête.'],
  },
  en: {
    never: 'Careful! Here is what we never do.',
    call: ['Youssef comes home from school. On the table, he finds a sheet full of numbers.', 'Lina, what are all these numbers?', 'Thank you, Lina! Now I know who to call.'],
    protect: ['In the street, a boy has fallen off his bike, in the middle of the road. Youssef wants to run to him.', 'Quick, I’ll run and help him!', 'I get it! First I stay safe, then I help.'],
    wound: ['Youssef is playing ball. Oops! He slips and falls on his knee.', 'Ouch! I scraped my knee.', 'Thank you, Lina! My knee is all clean.'],
    nose: ['In class, Youssef feels something running. His nose is bleeding!', 'Oh no, my nose is bleeding! I’m scared.', 'Look, it has stopped!'],
    burn: ['In the kitchen, a pan is still very hot. Youssef touches it.', 'Ouch! My hand! It burns!', 'Phew, the water really helped. I won’t touch the pan again!'],
    choking: ['Youssef is eating grapes and laughing. Suddenly, he starts coughing very hard.', 'Cough, cough! The grape went down the wrong way!', 'I feel better! From now on I sit down to eat, and no laughing.'],
    sting: ['Youssef smells a pretty flower. But a bee was already on it!', 'Ouch! The bee stung me!', 'It hurts less already. I will leave bees alone!'],
    fall: ['Youssef is riding his bike in the park. The wheel slips, and he falls.', 'Ouch! My arm really hurts!', 'The doctor took care of my arm. And I was wearing my helmet!'],
    bleeding: ['A glass breaks in the kitchen. Mum has cut her hand, and it is bleeding fast.', 'Lina, it’s bleeding a lot!', 'Well done, Lina! Thanks to you, help came quickly.'],
    unwell: ['Grandma is telling a story. Suddenly, she stops. She is very pale.', 'I don’t feel well. My head is spinning.', 'Thank you, little Lina. You stayed with me, and I feel better.'],
    asleep: ['Lina walks into the living room. Grandma is on the floor, with her eyes closed.', 'Grandma? Grandma, can you hear me?', 'Help came very fast. Thank you for calling for help!'],
    fire: ['In the kitchen, a cloth has caught fire. Smoke is rising fast!', 'Fire! I’m going to get my toy!', 'Everyone is outside. A toy can be replaced. We can’t!'],
    quake: ['At school, the tables are moving on their own. The ground is shaking!', 'Everything is moving! I want to run outside!', 'It’s over. The table protected us.'],
    flood: ['It has been raining hard since this morning. Water is starting to rise in the street.', 'Look, Lina! Shall we play in the water?', 'From up here, you can see how strong the water is! Luckily, we are safe.'],
    comfort: ['In the playground, Youssef can’t find his mum. He feels like crying.', 'I’m all alone. I’m scared.', 'Thank you for staying with me. I’m not scared anymore!'],
    bag: ['Today, Lina’s family is packing a very special bag.', 'Lina, will you help me pack the emergency bag?', 'Well done! Our family is ready.'],
  },
  ar: {
    never: 'ردّ بالك! هاو شنوّة عمرنا ما نعملو.',
    call: ['يوسف روّح من المكتب. لقى على الطاولة ورقة فيها برشا نوامر.', 'لينا، شنوّة النوامر هاذم الكل؟', 'يعيّشك لينا! توّا نعرف شكون نكلّم.'],
    protect: ['في الشارع، طفل طاح من البسكلات في وسط الكياس. يوسف يحبّ يجري ليه.', 'فيسع، نجري نعاونو!', 'فهمت! أول حاجة نحمي روحي، ومن بعد نعاون.'],
    wound: ['يوسف يلعب بالكورة. أوبس! زلق وطاح على ركبتو.', 'آي! ركبتي تكشطت.', 'يعيّشك لينا! ركبتي ولّات نظيفة.'],
    nose: ['في القسم، يوسف حسّ حاجة تسيل. خشمو يسيل بالدم!', 'يا لينا، خشمي يسيل بالدم! خايف.', 'هاو وقف، ما عادش يسيل!'],
    burn: ['في الكوجينة، الطنجرة مازالت سخونة برشا. يوسف مسّها.', 'آي! يدّي! تحرق فيّ!', 'الحمد لله، الماء ريّحني. ما عادش نمسّ الطنجرة!'],
    choking: ['يوسف ياكل في العنب ويضحك. فجأة، ولّى يكحّ بالقوي.', 'كح، كح! شرقت بالعنب!', 'توّا خير! من اليوم ناكل وأنا قاعد وما نضحكش.'],
    sting: ['يوسف يشمّ في نوّارة مزيانة. أما كانت فوقها نحلة!', 'آي! النحلة لسعتني!', 'الوجيعة نقصت. ما عادش نقلّق النحل!'],
    fall: ['يوسف راكب على البسكلات في الجنينة. العجلة زلقت وطاح.', 'آي! يدّي توجع فيّ برشا!', 'الطبيب داوالي يدّي. ومليح اللي كنت لابس الكاسك!'],
    bleeding: ['كاس تكسّر في الكوجينة. ماما قصّت يدّها والدم يسيل بالقوي.', 'لينا، الدم يسيل برشا!', 'برافو لينا! بفضلك الإسعاف جا فيسع وداواني.'],
    unwell: ['ميمتي تحكي في حكاية. فجأة سكتت، ووجهها ولّى أصفر.', 'ماني لاباس. راسي يدور بيّ.', 'يعيّشك يا لينا. قعدت معايا، وتوّا ولّيت خير.'],
    asleep: ['لينا دخلت للصالة. لقات ميمتها طايحة على القاعة وعينيها مسكّرين.', 'ميمتي؟ ميمتي، تسمع فيّ؟', 'الإسعاف جا فيسع. يعيّشك على خاطرك عيّطت للمعاونة!'],
    fire: ['في الكوجينة، شعلت النار في منديلة. الدخّان طالع فيسع!', 'النار! ماشي نجيب لعبتي!', 'أحنا الكل البرّا. اللعبة تتعوّض، أما أحنا لا!'],
    quake: ['في المكتب، الطواول تتحرّك وحدها. الأرض ترعش!', 'كل شي يتحرّك! نحبّ نجري للبرّا!', 'وفات. الطاولة حماتنا.'],
    flood: ['المطر تصبّ بالقوي من الصباح. الماء بدا يطلع في الشارع.', 'شوف لينا! نمشيو نلعبو في الماء؟', 'من الفوق، الماء يبان قوي برشا! الحمد لله أحنا في بلاصة آمنة.'],
    comfort: ['في ساحة المكتب، يوسف ما لقاش أمّو. جاتو البكية.', 'أنا وحدي. خايف.', 'يعيّشك على خاطرك قعدت معايا. ما عادش خايف!'],
    bag: ['اليوم، عايلة لينا تحضّر في ساك مهمّ برشا.', 'لينا، تعاونني نحضّر ساك الطوارئ؟', 'برافو! عايلتنا حاضرة.'],
  },
}

export function getStory(topicId: TopicId, language: Language): StoryScene[] {
  const plot = plots[topicId]
  const lesson = topicTexts[language][topicId]
  const [open, line, end] = lines[language][topicId]
  const scene = (speaker: Speaker, text: string, { props = [], ...shot }: Shot): StoryScene => ({
    speaker, text, place: plot.place, ...shot, props: props.map((prop) => (typeof prop === 'string' ? { icon: prop } : prop)),
  })
  return [
    scene('narrator', open, plot.open),
    // Dans « asleep », c'est Lina qui parle : grand-mère ne répond pas.
    scene(topicId === 'asleep' ? 'lina' : plot.friend, line, plot.line),
    ...lesson.steps.map((step, index) => scene('lina', step, plot.steps[index])),
    scene('lina', [lines[language].never, ...lesson.never].join(' '), { left: 'lina-stop', props: ['cross'], place: plot.end.place ?? plot.place }),
    scene(plot.friend, end, plot.end),
    scene('lina', lesson.remember, { left: 'lina-wave', props: ['star'], place: plot.end.place ?? plot.place }),
  ]
}

/** Image de couverture d'une mission : son décor et le personnage à aider. */
export const storyCover = (topicId: TopicId): { place: PlaceName; pose: PoseName } => ({ place: plots[topicId].place, pose: topicId === 'asleep' ? 'lina-hold' : plots[topicId].line.right ?? 'lina-wave' })

const images = import.meta.glob<string>('../assets/story/*.webp', { eager: true, query: '?url', import: 'default' })
export const storyImage = (name: PlaceName | PoseName | `${PoseName}-talk`) => images[`../assets/story/${name}.webp`]

// Vraies voix et vidéos d'interprète : il suffit de déposer les fichiers (voir les README de ces dossiers).
const voices = import.meta.glob<string>('../assets/voices/*/*.{mp3,m4a}', { eager: true, query: '?url', import: 'default' })
export function voiceRecording(language: Language, topicId: TopicId, scene: number): string | undefined {
  const path = `../assets/voices/${language}/${topicId}-${scene + 1}`
  return voices[`${path}.mp3`] ?? voices[`${path}.m4a`]
}

const signClips = import.meta.glob<string>('../assets/sign/*.mp4', { eager: true, query: '?url', import: 'default' })
export const signClip = (topicId: TopicId, scene: number): string | undefined => signClips[`../assets/sign/${topicId}-${scene + 1}.mp4`]
