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
  dannoura: {
    ja: '赤い旗の平氏の船と、白い帆の源氏の船が、渦を巻くせまい海で向かい合う',
    en: 'Taira ships with red banners and Genji ships with white sails face each other on a narrow, swirling strait',
    zh: '掛著紅旗的平家船隊與張著白帆的源氏船隊，在漩渦翻湧的狹窄海峽中對峙',
    es: 'Los barcos de los Taira, con estandartes rojos, y los de los Genji, con velas blancas, se enfrentan en un estrecho lleno de remolinos',
    fr: 'Les navires des Taira, aux bannières rouges, et ceux des Genji, aux voiles blanches, se font face dans un détroit aux eaux tourbillonnantes',
    ko: '붉은 깃발의 헤이시 배와 흰 돛의 겐지 배가 소용돌이치는 좁은 바다에서 마주 선 모습',
  },
  genko: {
    ja: '石の壁の陰で、兜の武士が弓を引き、沖には元の大船団が迫る',
    en: 'Behind a stone wall, a helmeted warrior draws his bow as the great Yuan fleet closes in offshore',
    zh: '石牆之後，戴盔的武士拉弓備戰，海面上元朝大船隊逼近',
    es: 'Tras un muro de piedra, un guerrero con casco tensa su arco mientras la gran flota de los Yuan se acerca',
    fr: 'Derrière un mur de pierre, un guerrier casqué bande son arc tandis que l’immense flotte des Yuan approche',
    ko: '돌담 뒤에서 투구를 쓴 무사가 활을 당기고, 앞바다에는 원나라의 대함대가 다가온다',
  },
  onin: {
    ja: '夕焼けの丘の上で、燃える京の町を母と娘が寄り添って見つめる',
    en: 'On a hill at dusk, a mother and daughter stand close as they watch Kyoto burning',
    zh: '暮色中的山丘上，母女相依望著燃燒的京都',
    es: 'En una colina al atardecer, una madre y su hija contemplan juntas cómo arde Kioto',
    fr: 'Sur une colline au crépuscule, une mère et sa fille, serrées l’une contre l’autre, regardent Kyoto brûler',
    ko: '노을 진 언덕에서 어머니와 딸이 기대어 불타는 교토를 바라보는 모습',
  },
  honnoji: {
    ja: '夜明け、水色の旗を立てた軍勢が、煙の上がる本能寺を取り囲む',
    en: 'At dawn, troops carrying pale blue banners surround Honnoji as smoke rises',
    zh: '黎明時分，舉著水藍色旗幟的軍隊包圍了濃煙升起的本能寺',
    es: 'Al amanecer, tropas con estandartes celestes rodean el templo Honnoji mientras se alza el humo',
    fr: 'À l’aube, des troupes aux bannières bleu pâle encerclent le Honnoji d’où monte la fumée',
    ko: '새벽, 하늘색 깃발을 세운 군사들이 연기가 오르는 혼노지를 에워싼 모습',
  },
  'kaitai-shinsho': {
    ja: '行灯のそばで、医者たちが西洋の解剖書の骨の図を指さして驚く',
    en: 'By lamplight, doctors point in astonishment at the skeletons drawn in a Western anatomy book',
    zh: '燈籠旁，醫者們指著西洋解剖書上的骨骼圖，滿臉驚訝',
    es: 'A la luz de una lámpara, unos médicos señalan asombrados los esqueletos de un libro de anatomía occidental',
    fr: 'À la lueur d’une lanterne, des médecins désignent avec stupeur les squelettes d’un livre d’anatomie occidental',
    ko: '등불 곁에서 의사들이 서양 해부학 책의 뼈 그림을 가리키며 놀라는 모습',
  },
  kurofune: {
    ja: '浜に立つ侍が腕を組み、煙を吐いて沖に現れた黒い蒸気船を見つめる',
    en: 'A samurai stands on the shore with arms folded, watching black steamships trailing smoke offshore',
    zh: '武士抱臂站在海灘上，凝視海面上噴著黑煙的黑色蒸汽船',
    es: 'Un samurái, de pie en la playa y de brazos cruzados, observa los barcos de vapor negros que humean mar adentro',
    fr: 'Debout sur la plage, les bras croisés, un samouraï observe les navires à vapeur noirs qui fument au large',
    ko: '해변에 선 무사가 팔짱을 끼고 연기를 뿜으며 앞바다에 나타난 검은 증기선을 바라보는 모습',
  },
  kenpo: {
    ja: '雪の町を、号外を掲げた新聞売りの少年が走る',
    en: 'A newsboy runs through a snowy street holding up an extra edition',
    zh: '賣報少年高舉號外，奔跑在積雪的街道上',
    es: 'Un muchacho vendedor de periódicos corre por una calle nevada alzando una edición extraordinaria',
    fr: 'Un jeune vendeur de journaux court dans une rue enneigée en brandissant une édition spéciale',
    ko: '눈 덮인 거리를 신문팔이 소년이 호외를 치켜들고 달리는 모습',
  },
  haisen: {
    ja: '夏の日、少女と大人たちがラジオの前に座り、放送を聞いている',
    en: 'On a summer day, a girl and the grown-ups kneel before a radio, listening to the broadcast',
    zh: '夏日裡，少女和大人們跪坐在收音機前聽廣播',
    es: 'Un día de verano, una niña y los mayores, sentados ante una radio, escuchan la emisión',
    fr: 'Un jour d’été, une jeune fille et des adultes, assis devant un poste de radio, écoutent l’émission',
    ko: '여름날, 소녀와 어른들이 라디오 앞에 앉아 방송을 듣는 모습',
  },
  gendai: {
    ja: 'ランドセルの少年が鳥居のそばを歩き、町と新幹線の向こうに富士山がそびえる',
    en: 'A boy with a school backpack walks past a torii gate, with a town, a Shinkansen and Mount Fuji beyond',
    zh: '背著雙肩書包的男孩走過鳥居旁，遠方是城鎮、新幹線和富士山',
    es: 'Un niño con mochila escolar pasa junto a un torii; más allá, la ciudad, un tren Shinkansen y el monte Fuji',
    fr: 'Un garçon avec son cartable passe près d’un torii ; au loin, la ville, un Shinkansen et le mont Fuji',
    ko: '책가방을 멘 소년이 도리이 곁을 걷고, 마을과 신칸센 너머로 후지산이 솟아 있는 모습',
  },
  isshi: {
    ja: '大雨の朝の宮殿で、槍を握る中大兄と弓を持つ鎌足が、柱の陰に身を潜める',
    en: 'On a morning of heavy rain, Naka no Oe with a spear and Kamatari with a bow crouch behind a palace pillar',
    zh: '大雨的早晨，持槍的中大兄與持弓的鎌足潛伏在宮殿的柱子後方',
    es: 'En una mañana de lluvia torrencial, Naka no Oe, con una lanza, y Kamatari, con un arco, se ocultan tras una columna del palacio',
    fr: 'Par un matin de pluie battante, Naka no Oe, une lance à la main, et Kamatari, avec son arc, se cachent derrière un pilier du palais',
    ko: '큰비가 내리는 아침, 창을 쥔 나카노오에와 활을 든 가마타리가 궁전 기둥 뒤에 몸을 숨긴 모습',
  },
  michinaga: {
    ja: '満月の夜の宴で、道長が庇のきわに立って月を見上げ、杯を手にした実資が座って見つめる',
    en: 'At a banquet on a full-moon night, Michinaga stands at the edge of the veranda gazing at the moon while Sanesuke sits watching, cup in hand',
    zh: '滿月之夜的宴席上，道長站在廊邊仰望明月，實資手持酒杯坐著凝視',
    es: 'En un banquete una noche de luna llena, Michinaga, de pie al borde de la galería, contempla la luna mientras Sanesuke lo observa sentado, con una copa en la mano',
    fr: 'Lors d’un banquet par une nuit de pleine lune, Michinaga, debout au bord de la galerie, contemple la lune tandis que Sanesuke l’observe, assis, une coupe à la main',
    ko: '보름달이 뜬 밤의 연회에서 미치나가가 툇마루 끝에 서서 달을 올려다보고, 사네스케가 술잔을 든 채 앉아 바라보는 모습',
  },
};

export function historyImage(id: string, lang: Lang) {
  const file = files[`../assets/history/${id}.jpg`];
  return file && alts[id] ? { src: file.default, alt: alts[id][lang] } : undefined;
}
