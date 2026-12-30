// 日本の歴史の章イラスト。章を足すときは src/assets/history/<章のid>.jpg を置き、下に6言語の説明を書く。
import type { ImageMetadata } from 'astro';
import type { Lang } from '../lib/content';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/history/*.jpg', { eager: true });

const alts: Record<string, Record<Lang, string>> = {
  shinwa: {
    ja: '天の浮橋から矛を海に差し入れ、しずくから島が生まれるのを見つめる二柱の神',
    en: 'Two deities on a heavenly bridge dip a spear into the sea as an island forms from the falling drops',
    zh: '兩位神明在天浮橋上將矛探入海中，水滴化為島嶼',
    es: 'Dos divinidades en un puente celestial hunden una lanza en el mar y de las gotas nace una isla',
    fr: 'Sur un pont céleste, deux divinités plongent une lance dans la mer ; une île naît des gouttes',
    ko: '하늘의 다리에서 두 신이 창을 바다에 담그자 떨어진 물방울에서 섬이 생겨나는 모습',
  },
  zenya: {
    ja: '舟の上で、蛇のつまみが付いた金の印を手のひらにのせて見つめる倭の使い',
    en: 'Aboard a boat, an envoy from Wa cradles a small gold seal with a snake-shaped knob',
    zh: '倭國使者在船上捧著蛇鈕金印細看',
    es: 'A bordo de una barca, un enviado de Wa sostiene un pequeño sello de oro con un tirador en forma de serpiente',
    fr: 'À bord d’une barque, un envoyé de Wa tient un petit sceau d’or surmonté d’un serpent',
    ko: '배 위에서 뱀 모양 손잡이가 달린 금도장을 두 손에 올려놓고 바라보는 왜의 사신',
  },
  himiko: {
    ja: '夜明けの海を、こぎ手たちと木の舟で渡る倭の使い',
    en: 'An envoy from Wa crosses the sea at daybreak in a wooden boat with a crew of rowers',
    zh: '黎明時分，倭國使者與槳手們乘木船渡海',
    es: 'Un enviado de Wa cruza el mar al amanecer en una barca de madera con sus remeros',
    fr: 'Au lever du jour, un envoyé de Wa traverse la mer sur une barque en bois avec ses rameurs',
    ko: '새벽 바다를 노꾼들과 함께 나무배로 건너는 왜의 사신',
  },
  daibutsu: {
    ja: '大仏開眼の日。僧が大きな筆で瞳を入れ、人々は筆につながる青いひもを握り、若い職人が見上げる',
    en: 'The eye-opening of the Great Buddha: a monk paints the pupils with a giant brush, people hold the blue cord tied to it, and a young craftsman looks up',
    zh: '大佛開眼之日：僧人以巨筆點睛，眾人手握繫於筆上的青色長繩，年輕工匠抬頭仰望',
    es: 'La apertura de ojos del Gran Buda: un monje pinta las pupilas con un pincel gigante, la gente sostiene el cordón azul atado a él y un joven artesano mira hacia arriba',
    fr: 'L’ouverture des yeux du Grand Bouddha : un moine peint les pupilles avec un pinceau géant, la foule tient le cordon bleu qui y est attaché et un jeune artisan lève les yeux',
    ko: '대불 개안식 날. 승려가 큰 붓으로 눈동자를 그려 넣고, 사람들은 붓에 이어진 푸른 끈을 잡고, 젊은 장인이 올려다본다',
  },
};

export function historyImage(id: string, lang: Lang) {
  const file = files[`../assets/history/${id}.jpg`];
  return file && alts[id] ? { src: file.default, alt: alts[id][lang] } : undefined;
}
