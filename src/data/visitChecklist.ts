/**
 * 「はじめての参拝ガイド」（トップページ #guide）の、参拝スタイル別の持ち物・マナーチェックの内容。
 * 表示は src/components/VisitChecklist.astro。作法は同じセクションの6ステップと食い違わないようにする。
 */
import type { Lang } from '../lib/content';

export type StyleKey = 'first' | 'goshuin' | 'family';

interface StyleText {
  name: string;
  items: string[];
  manners: string[];
  /** 関連ページ（言語の接頭辞を除いたパス） */
  links: { path: string; label: string }[];
}

export const styleOrder: { key: StyleKey; icon: string }[] = [
  { key: 'first', icon: '⛩️' },
  { key: 'goshuin', icon: '📕' },
  { key: 'family', icon: '🎒' },
];

export const checklist: Record<Lang, {
  heading: string;
  lead: string;
  groupLabel: string;
  itemsHeading: string;
  mannersHeading: string;
  progress: (done: number, total: number) => string;
  complete: string;
  reset: string;
  note: string;
  styles: Record<StyleKey, StyleText>;
}> = {
  ja: {
    heading: '参拝スタイル別 持ち物＆マナーチェック',
    lead: '参拝のスタイルを選んで、出かける前にチェックしましょう。',
    groupLabel: '参拝スタイルを選ぶ',
    itemsHeading: '持ち物',
    mannersHeading: 'マナー・確認',
    progress: (d, n) => `${n}項目中${d}項目をチェック`,
    complete: '準備ができました。気をつけていってらっしゃい。',
    reset: 'チェックを外す',
    note: 'チェックはこのページを開いている間だけ残ります。作法や受付の方法は、各神社の案内にしたがってください。',
    styles: {
      first: {
        name: '初参拝',
        items: ['お賽銭用の小銭', 'ハンカチや手ぬぐい（手水のあとに）', '歩きやすい靴（石段や玉砂利のある神社もあります）', '祈祷を受ける場合の初穂料（のし袋に入れると丁寧です）'],
        manners: ['鳥居の前で一礼してくぐる', '参道は中央を避けて歩く', '手水舎で手と口を清める', '二礼二拍手一礼（神社の案内がある場合はそれに従う）', '撮影できない場所の掲示を確認する', '帰りの鳥居で向き直って一礼する'],
        links: [{ path: '/guides/jinja-sanpai-guide/', label: 'はじめての神社参拝ガイド' }],
      },
      goshuin: {
        name: '御朱印集め',
        items: ['御朱印帳', '御朱印の初穂料（お釣りが出ないように小銭を用意）', '御朱印帳を入れる袋やカバー', '書き置きの御朱印を持ち帰るクリアファイル', 'お賽銭用の小銭'],
        manners: ['先に参拝をすませてから授与所へ向かう', '受付時間と授与の方法（直書き・書き置き）を確認する', '書いてほしいページを開いてお願いする', '書いていただく間は静かに待つ'],
        links: [{ path: '/guides/goshuin-nyumon/', label: '御朱印入門ガイド' }, { path: '/guides/goshuincho-erabikata/', label: '御朱印帳の選び方' }],
      },
      family: {
        name: '子連れ・旅行',
        items: ['お賽銭用の小銭（子どもの分も）', 'ハンカチ・ウェットティッシュ', '飲み物と、季節に合わせた暑さ・寒さ対策', '歩きやすい靴と雨具', '抱っこひも（石段や玉砂利ではベビーカーが使いにくいことがあります）', '七五三やお宮参りで祈祷を受ける場合の初穂料'],
        manners: ['参拝時間と授与所の受付時間を出発前に確認する', '交通手段・駐車場・段差やトイレの場所を調べる', '祈祷は予約が必要かを確認する', '社殿の前や参道では走らないように声をかける', '帰りの鳥居で一緒に一礼する'],
        links: [{ path: '/travel/', label: '旅行先から探す' }],
      },
    },
  },
  en: {
    heading: 'Packing & Manners Checklist by Visit Style',
    lead: 'Pick your visit style and tick things off before you go.',
    groupLabel: 'Choose a visit style',
    itemsHeading: 'What to bring',
    mannersHeading: 'Manners & checks',
    progress: (d, n) => `${d} of ${n} checked`,
    complete: 'You are all set. Enjoy your visit.',
    reset: 'Clear checks',
    note: 'Checks stay only while this page is open. Follow each shrine’s own guidance on etiquette and reception.',
    styles: {
      first: {
        name: 'First visit',
        items: ['Coins for the offering', 'A handkerchief or small towel (for after purification)', 'Comfortable shoes (some shrines have stone steps or gravel)', 'A fee (hatsuhoryo) if you request a prayer ceremony, ideally in an envelope'],
        manners: ['Bow once before passing through the torii', 'Walk to the side of the approach, not down the middle', 'Rinse hands and mouth at the temizuya', 'Two bows, two claps, one bow (follow the shrine’s own instructions if posted)', 'Check signs for places where photos are not allowed', 'Turn and bow once at the torii as you leave'],
        links: [{ path: '/guides/jinja-sanpai-guide/', label: 'First-time shrine visit guide' }],
      },
      goshuin: {
        name: 'Collecting goshuin',
        items: ['A goshuin book (goshuincho)', 'Small change for the goshuin fee, so no change is needed', 'A pouch or cover for your book', 'A clear file to carry pre-written sheets home', 'Coins for the offering'],
        manners: ['Worship first, then go to the reception office', 'Check reception hours and whether it is written in your book or given as a sheet', 'Hand over your book open to the page you want used', 'Wait quietly while it is being written'],
        links: [{ path: '/guides/goshuin-nyumon/', label: 'Goshuin for Beginners' }, { path: '/guides/goshuincho-erabikata/', label: 'Choosing a goshuin book' }],
      },
      family: {
        name: 'With kids / traveling',
        items: ['Coins for the offering (for children too)', 'Handkerchief and wet wipes', 'Drinks and protection from heat or cold', 'Comfortable shoes and rain gear', 'A baby carrier (strollers can be hard on steps and gravel)', 'A fee for a prayer ceremony such as Shichi-Go-San or a baby’s first visit'],
        manners: ['Check shrine and reception office hours before leaving', 'Look up transport, parking, steps and restrooms', 'Check whether a ceremony needs a reservation', 'Remind children not to run near the halls or on the approach', 'Bow together at the torii as you leave'],
        links: [{ path: '/travel/', label: 'Find by destination' }],
      },
    },
  },
  zh: {
    heading: '依參拜方式的攜帶物品與禮儀清單',
    lead: '選擇您的參拜方式，出發前逐項確認。',
    groupLabel: '選擇參拜方式',
    itemsHeading: '攜帶物品',
    mannersHeading: '禮儀與確認事項',
    progress: (d, n) => `已勾選${d}／${n}項`,
    complete: '準備完成，祝您參拜順利。',
    reset: '清除勾選',
    note: '勾選狀態只在開啟本頁面期間保留。參拜禮儀與受理方式請依各神社的指示。',
    styles: {
      first: {
        name: '初次參拜',
        items: ['投香油錢用的零錢', '手帕或小毛巾（手水之後使用）', '好走的鞋子（有些神社有石階或碎石路）', '若要接受祈禱，需準備初穗料（裝入信封較為得體）'],
        manners: ['穿過鳥居前先一鞠躬', '參道上避開正中央行走', '在手水舍洗手漱口', '二禮二拍手一禮（神社另有指示時請依指示）', '確認禁止攝影場所的告示', '離開時在鳥居處回身一鞠躬'],
        links: [{ path: '/guides/jinja-sanpai-guide/', label: '初次神社參拜指南' }],
      },
      goshuin: {
        name: '收集御朱印',
        items: ['御朱印帳', '御朱印的初穗料（備妥零錢，避免找零）', '收納御朱印帳的袋子或書套', '攜帶紙本御朱印回家的透明資料夾', '投香油錢用的零錢'],
        manners: ['先完成參拜，再前往授與所', '確認受理時間與授與方式（直接書寫或預寫紙本）', '翻開想請對方書寫的頁面再遞交', '書寫期間安靜等候'],
        links: [{ path: '/guides/goshuin-nyumon/', label: '御朱印入門指南' }, { path: '/guides/goshuincho-erabikata/', label: '御朱印帳的挑選方法' }],
      },
      family: {
        name: '親子・旅行',
        items: ['投香油錢用的零錢（孩子的份也要）', '手帕與濕紙巾', '飲料，以及依季節準備的防暑或保暖用品', '好走的鞋子與雨具', '嬰兒背帶（石階與碎石路可能不便推嬰兒車）', '七五三或初次參拜等祈禱所需的初穗料'],
        manners: ['出發前確認參拜時間與授與所受理時間', '查詢交通方式、停車場、階梯與洗手間位置', '確認祈禱是否需要預約', '提醒孩子不要在社殿前或參道上奔跑', '離開時在鳥居處一起鞠躬'],
        links: [{ path: '/travel/', label: '依旅遊地點尋找' }],
      },
    },
  },
  es: {
    heading: 'Lista de objetos y modales según tu visita',
    lead: 'Elige tu tipo de visita y marca cada punto antes de salir.',
    groupLabel: 'Elige un tipo de visita',
    itemsHeading: 'Qué llevar',
    mannersHeading: 'Modales y comprobaciones',
    progress: (d, n) => `${d} de ${n} marcados`,
    complete: 'Todo listo. Disfruta de tu visita.',
    reset: 'Quitar marcas',
    note: 'Las marcas se conservan solo mientras la página está abierta. Sigue las indicaciones de cada santuario sobre modales y horarios.',
    styles: {
      first: {
        name: 'Primera visita',
        items: ['Monedas para la ofrenda', 'Un pañuelo o toalla pequeña (para después de purificarte)', 'Calzado cómodo (algunos santuarios tienen escalones o grava)', 'Una cuota (hatsuhoryo) si pides una ceremonia de oración, mejor en un sobre'],
        manners: ['Inclínate una vez antes de cruzar el torii', 'Camina por un lado del acceso, no por el centro', 'Enjuaga manos y boca en el temizuya', 'Dos reverencias, dos palmadas, una reverencia (sigue las indicaciones del santuario si las hay)', 'Revisa los carteles sobre lugares donde no se pueden hacer fotos', 'Al salir, gírate e inclínate una vez en el torii'],
        links: [{ path: '/guides/jinja-sanpai-guide/', label: 'Guía para tu primera visita' }],
      },
      goshuin: {
        name: 'Coleccionar goshuin',
        items: ['Un libro de goshuin (goshuincho)', 'Monedas para la cuota del goshuin, para no necesitar cambio', 'Una funda para el libro', 'Una carpeta transparente para llevar hojas ya escritas', 'Monedas para la ofrenda'],
        manners: ['Reza primero y después ve a la oficina', 'Comprueba el horario y si lo escriben en tu libro o te dan una hoja', 'Entrega el libro abierto por la página que quieres usar', 'Espera en silencio mientras lo escriben'],
        links: [{ path: '/guides/goshuin-nyumon/', label: 'Goshuin para principiantes' }, { path: '/guides/goshuincho-erabikata/', label: 'Cómo elegir un libro de goshuin' }],
      },
      family: {
        name: 'Con niños / de viaje',
        items: ['Monedas para la ofrenda (también para los niños)', 'Pañuelo y toallitas húmedas', 'Bebidas y protección contra el calor o el frío', 'Calzado cómodo y ropa de lluvia', 'Un portabebés (el cochecito puede ser difícil en escalones y grava)', 'La cuota de una ceremonia como Shichi-Go-San o la primera visita del bebé'],
        manners: ['Comprueba los horarios del santuario y de la oficina antes de salir', 'Consulta transporte, aparcamiento, escalones y aseos', 'Comprueba si la ceremonia necesita reserva', 'Recuerda a los niños que no corran junto a los pabellones ni en el acceso', 'Inclinaos juntos en el torii al salir'],
        links: [{ path: '/travel/', label: 'Buscar por destino' }],
      },
    },
  },
  fr: {
    heading: 'Liste des affaires et des usages selon votre visite',
    lead: 'Choisissez votre type de visite et cochez chaque point avant de partir.',
    groupLabel: 'Choisissez un type de visite',
    itemsHeading: 'À emporter',
    mannersHeading: 'Usages et vérifications',
    progress: (d, n) => `${d} sur ${n} cochés`,
    complete: 'Tout est prêt. Bonne visite.',
    reset: 'Tout décocher',
    note: 'Les cases restent cochées tant que la page est ouverte. Suivez les consignes de chaque sanctuaire pour les usages et les horaires.',
    styles: {
      first: {
        name: 'Première visite',
        items: ['Des pièces pour l’offrande', 'Un mouchoir ou une petite serviette (après la purification)', 'Des chaussures confortables (certains sanctuaires ont des marches ou du gravier)', 'Une participation (hatsuhoryo) pour une cérémonie de prière, idéalement sous enveloppe'],
        manners: ['S’incliner une fois avant de passer le torii', 'Marcher sur le côté de l’allée, pas au milieu', 'Se rincer les mains et la bouche au temizuya', 'Deux saluts, deux claquements de mains, un salut (suivre les consignes du sanctuaire s’il y en a)', 'Vérifier les panneaux sur les lieux où les photos sont interdites', 'Se retourner et saluer une fois au torii en partant'],
        links: [{ path: '/guides/jinja-sanpai-guide/', label: 'Guide de la première visite' }],
      },
      goshuin: {
        name: 'Collection de goshuin',
        items: ['Un carnet de goshuin (goshuincho)', 'De la monnaie pour le goshuin, afin d’éviter le rendu', 'Une pochette ou une couverture pour le carnet', 'Une chemise transparente pour rapporter les feuilles déjà calligraphiées', 'Des pièces pour l’offrande'],
        manners: ['Prier d’abord, puis aller au bureau d’accueil', 'Vérifier les horaires et le mode de remise (dans le carnet ou sur feuille)', 'Remettre le carnet ouvert à la page souhaitée', 'Attendre en silence pendant la calligraphie'],
        links: [{ path: '/guides/goshuin-nyumon/', label: 'Le goshuin pour débutants' }, { path: '/guides/goshuincho-erabikata/', label: 'Choisir son carnet de goshuin' }],
      },
      family: {
        name: 'En famille / en voyage',
        items: ['Des pièces pour l’offrande (pour les enfants aussi)', 'Mouchoir et lingettes', 'Boissons et protection contre la chaleur ou le froid', 'Chaussures confortables et vêtements de pluie', 'Un porte-bébé (la poussette passe mal sur les marches et le gravier)', 'La participation pour une cérémonie comme Shichi-Go-San ou la première visite d’un bébé'],
        manners: ['Vérifier les horaires du sanctuaire et du bureau avant de partir', 'Se renseigner sur l’accès, le parking, les marches et les toilettes', 'Vérifier si la cérémonie demande une réservation', 'Rappeler aux enfants de ne pas courir près des pavillons ni dans l’allée', 'Saluer ensemble au torii en partant'],
        links: [{ path: '/travel/', label: 'Chercher par destination' }],
      },
    },
  },
  ko: {
    heading: '참배 스타일별 준비물·매너 체크',
    lead: '참배 스타일을 고르고, 출발 전에 하나씩 확인해 보세요.',
    groupLabel: '참배 스타일 고르기',
    itemsHeading: '준비물',
    mannersHeading: '매너·확인 사항',
    progress: (d, n) => `${n}개 중 ${d}개 체크`,
    complete: '준비가 끝났습니다. 즐거운 참배 되세요.',
    reset: '체크 해제',
    note: '체크 상태는 이 페이지를 열어 둔 동안에만 유지됩니다. 참배 예절과 접수 방법은 각 신사의 안내를 따라 주세요.',
    styles: {
      first: {
        name: '첫 참배',
        items: ['새전용 동전', '손수건이나 작은 수건(데미즈 후에 사용)', '걷기 편한 신발(돌계단이나 자갈길이 있는 신사도 있습니다)', '기도를 받을 경우의 하쓰호료(봉투에 넣으면 정중합니다)'],
        manners: ['도리이 앞에서 한 번 절하고 지나가기', '참배길은 가운데를 피해 걷기', '데미즈야에서 손과 입을 씻기', '두 번 절, 두 번 박수, 한 번 절(신사의 안내가 있으면 따르기)', '촬영 금지 장소 안내 확인하기', '돌아갈 때 도리이에서 돌아서서 한 번 절하기'],
        links: [{ path: '/guides/jinja-sanpai-guide/', label: '처음 가는 신사 참배 가이드' }],
      },
      goshuin: {
        name: '고슈인 모으기',
        items: ['고슈인초', '고슈인 하쓰호료(거스름돈이 필요 없도록 동전 준비)', '고슈인초를 넣을 주머니나 커버', '미리 써 둔 고슈인을 담아 갈 클리어 파일', '새전용 동전'],
        manners: ['먼저 참배를 마친 뒤 접수처로 가기', '접수 시간과 방식(직접 써 주기·미리 쓴 종이) 확인하기', '써 주길 원하는 페이지를 펼쳐서 건네기', '써 주시는 동안 조용히 기다리기'],
        links: [{ path: '/guides/goshuin-nyumon/', label: '고슈인 입문 가이드' }, { path: '/guides/goshuincho-erabikata/', label: '고슈인초 고르는 법' }],
      },
      family: {
        name: '아이 동반·여행',
        items: ['새전용 동전(아이 몫도)', '손수건·물티슈', '음료와 계절에 맞는 더위·추위 대비', '걷기 편한 신발과 우비', '아기띠(돌계단과 자갈길에서는 유모차가 불편할 수 있습니다)', '시치고산·첫 참배 등 기도를 받을 경우의 하쓰호료'],
        manners: ['출발 전에 참배 시간과 접수처 운영 시간 확인하기', '교통편·주차장·계단과 화장실 위치 알아보기', '기도에 예약이 필요한지 확인하기', '본전 앞이나 참배길에서 뛰지 않도록 알려 주기', '돌아갈 때 도리이에서 함께 절하기'],
        links: [{ path: '/travel/', label: '여행지로 찾기' }],
      },
    },
  },
};
