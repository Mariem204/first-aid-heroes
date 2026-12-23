import type { Language } from './i18n'
import type { TopicId } from './topics'

type LessonPhoto = { image: string; author: string; license: string; licenseUrl: string; source: string; caption: Record<Language, string> }

const files = import.meta.glob<string>('../assets/photos/*.webp', { eager: true, import: 'default' })
const photo = (id: TopicId, author: string, license: string, licenseUrl: string, source: string, fr: string, en: string, ar: string): LessonPhoto => ({ image: files[`../assets/photos/${id}.webp`], author, license, licenseUrl, source, caption: { fr, en, ar } })

/** Vraies photos libres de droits (Wikimedia Commons), réduites. Garder l'auteur et la licence affichés : c'est obligatoire. */
export const lessonPhotos: Record<TopicId, LessonPhoto> = {
  call: photo('call', 'Ministère de l\'Intérieur - Tunisie', 'CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0', 'https://commons.wikimedia.org/wiki/File:Ambulance_SAMU-SMUR_Tunis.png',
    'L’ambulance du SAMU en Tunisie. On l’appelle au 190.', 'The SAMU ambulance in Tunisia. The number is 190.', 'سيارة الإسعاف (SAMU) في تونس. النومرو متاعها 190.'),
  protect: photo('protect', 'Shixart1985', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0', 'https://commons.wikimedia.org/wiki/File:Electrical_outlet_and_plug_on_a_white_wall_in_a_home_setting.jpg',
    'Une prise électrique : on n’y met jamais les doigts ni un objet.', 'An electrical socket: never put your fingers or an object in it.', 'بريز متاع الضو: عمرنا ما ندخّلو فيها صوابعنا ولا حاجة أخرى.'),
  wound: photo('wound', 'Shixart1985', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0', 'https://commons.wikimedia.org/wiki/File:Child_washing_hands_closeup.jpg',
    'Avant et après avoir soigné une plaie, on se lave les mains.', 'Wash your hands before and after taking care of a cut.', 'قبل وبعد ما نداويو الجرح، نغسلو يدينا.'),
  nose: photo('nose', 'NIAID', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0', 'https://commons.wikimedia.org/wiki/File:Tissue_(46057881222).jpg',
    'Un mouchoir pour essuyer le sang, puis on pince le nez.', 'A tissue to wipe the blood, then pinch the nose.', 'كلينكس باش نمسحو الدم، ومن بعد نشدّو الخشم.'),
  burn: photo('burn', 'Shixart1985', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0', 'https://commons.wikimedia.org/wiki/File:Child_washes_hands_under_running_water_in_modern_kitchen_sink.jpg',
    'L’eau du robinet coule doucement sur la peau.', 'Tap water runs gently over the skin.', 'ماء السبّالة يجري بالشوية على الجلدة.'),
  choking: photo('choking', 'Famartin', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'https://commons.wikimedia.org/wiki/File:2021-07-11_13_07_30_Red_table_grapes_in_the_Franklin_Farm_section_of_Oak_Hill,_Fairfax_County,_Virginia.jpg',
    'Le raisin rond peut boucher la gorge : pour les petits, on le coupe en longueur.', 'Round grapes can block the throat: for little ones, cut them lengthwise.', 'كعبة العنب المدوّرة تنجّم تسكّر القرجومة: للصغار نقصّوها بالطول.'),
  sting: photo('sting', 'Carl Ramirez', 'CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0', 'https://commons.wikimedia.org/wiki/File:Apis_mellifera_462762849.jpg',
    'Une abeille cherche du nectar. Si on la laisse tranquille, elle ne pique pas, le plus souvent.', 'A bee looking for nectar. If you leave it alone, it usually won’t sting.', 'نحلة تلوّج على الرحيق. كان تخلّيها في حالها، في أغلب الوقت ما تلسعكش.'),
  fall: photo('fall', 'pixlaw', 'CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0', 'https://commons.wikimedia.org/wiki/File:Broken_right_hand_in_orange_cast.jpg',
    'Quand un os est cassé, le médecin met un plâtre pour qu’il ne bouge plus.', 'When a bone is broken, the doctor puts on a cast to keep it still.', 'كي يتكسر العظم، الطبيب يحطّ الجبس باش ما يتحرّكش.'),
  bleeding: photo('bleeding', 'Fiver, der Hellseher', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'https://commons.wikimedia.org/wiki/File:Autoverbandskasten_mit_Inhalt.jpg',
    'Des compresses et des bandages propres, comme dans une trousse de secours.', 'Clean dressings and bandages, like those in a first aid kit.', 'ضمادات وفاصمات نظاف، كيما في صندوق الإسعافات.'),
  unwell: photo('unwell', 'Jacek Halicki', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'https://commons.wikimedia.org/wiki/File:2023_Stetoskop.jpg',
    'Le stéthoscope : le médecin écoute ton cœur et ta respiration.', 'A stethoscope: the doctor listens to your heart and breathing.', 'السمّاعة: الطبيب يسمع بيها قلبك وتنفّسك.'),
  asleep: photo('asleep', 'DrFO.Jr.Tn', 'CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0', 'https://commons.wikimedia.org/wiki/File:Ambulance_SAMU_(poste_de_commandement_mobile)_-_SAMU_01_-_Tunis.jpg',
    'Une ambulance du SAMU à Tunis, la nuit. Les secours viennent à toute heure.', 'A SAMU ambulance in Tunis at night. Help comes at any hour.', 'سيارة إسعاف في تونس في الليل. الإسعاف يجي في أي وقت.'),
  fire: photo('fire', 'khaled abdelmoumen', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0', 'https://commons.wikimedia.org/wiki/File:Camion_des_pompiers_de_Bizerte.jpg',
    'Un camion de pompiers à Bizerte. On appelle la Protection Civile au 198.', 'A fire engine in Bizerte. Call Civil Protection on 198.', 'كميون البومبية في بنزرت. نكلّمو الحماية المدنية على 198.'),
  quake: photo('quake', 'Douglas P Perkins', 'CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0', 'https://commons.wikimedia.org/wiki/File:Kawauchi_ES_6th_grade_classroom_2.jpg',
    'Dans une classe, les tables solides servent d’abri.', 'In a classroom, strong tables are a good shelter.', 'في القسم، الطاولات الصحاح يحميونا.'),
  flood: photo('flood', 'Youssefbensaad', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'https://commons.wikimedia.org/wiki/File:Tunis_tempete_Harry_01.jpg',
    'Une rue de Tunis couverte d’eau après la tempête. On ne marche pas dedans.', 'A street in Tunis covered with water after a storm. Do not walk in it.', 'نهج في تونس معبّي بالماء بعد العاصفة. ما نمشيوش فيه.'),
  comfort: photo('comfort', 'Shixart1985', 'CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0', 'https://commons.wikimedia.org/wiki/File:Children_hold_hands_in_a_bright_room_filled_with_toys_during_a_playtime_moment.jpg',
    'Tenir la main de quelqu’un, c’est déjà l’aider.', 'Holding someone’s hand is already helping.', 'كي تشدّ يد واحد، راك تعاون فيه.'),
  bag: photo('bag', 'Isabel Calderon 98', 'CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0', 'https://commons.wikimedia.org/wiki/File:6._Mochila_de_emergencias.jpg',
    'Un vrai sac d’urgence, bien rempli.', 'A real emergency bag, fully packed.', 'ساك طوارئ بالحق، معبّي ومرتّب.'),
}
