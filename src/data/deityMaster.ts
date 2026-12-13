// 御祭神ガイドの「神様ごと」の元データ。
// 神社データの御祭神は神社ごとの表記のままなので、ここの match で同じ神様にまとめる。
// ここにない神様は、一覧の下の「そのほかの神様」に表記ごとで出る（掲載漏れは起きない）。

export type DeityKind = 'myth' | 'nature' | 'imperial' | 'historic';

export const deityKindLabels: Record<DeityKind, string> = {
  myth: '神話の神',
  nature: '自然をつかさどる神',
  imperial: '天皇・皇族',
  historic: '歴史上の人物',
};

export const deityLineages = ['神明', '出雲', '八幡', '稲荷', '天神', '住吉', '諏訪', '熊野', '春日・鹿島', '宗像・厳島', '東照'] as const;

export interface Deity {
  id: string;
  name: string;
  reading: string;
  kind: DeityKind;
  lineage?: (typeof deityLineages)[number];
  role: string;
  /** 神社データの表記（かっこ書きを除いたもの）がこれに当たれば、この神様にまとめる */
  match: RegExp;
  /** deityInsights.ts の解説と唱え言葉を使う神社id */
  insight?: string;
}

export const deities: Deity[] = [
  { id: 'amaterasu', name: '天照大御神', reading: 'あまてらすおおみかみ', kind: 'myth', lineage: '神明', role: '太陽にもたとえられる女神。皇室の祖先神とされます。', match: /^(天照(大|皇)|天照坐|大日[孁霎靈]|天疎向津|撞賢木)/, insight: 'ise-jingu' },
  { id: 'okuninushi', name: '大国主命', reading: 'おおくにぬしのみこと', kind: 'myth', lineage: '出雲', role: '国造りの神。縁結びの神としても知られます。', match: /大国主|大己貴|大穴牟遅|大那牟遅|大穴持|大名持|八千矛|顕国玉/, insight: 'izumo-taisha' },
  { id: 'susanoo', name: '素戔嗚尊', reading: 'すさのおのみこと', kind: 'myth', role: '天照大御神の弟神。八岐大蛇を退治した神話で知られます。', match: /須佐之男|須佐能|素[戔盞]嗚|素戔男|素佐之男|牛頭天王/ },
  { id: 'izanagi', name: '伊弉諾尊', reading: 'いざなぎのみこと', kind: 'myth', role: '伊弉冉尊とともに国生みをしたと伝わる神です。', match: /伊[弉邪射耶]那?[諾]|伊[邪射耶]那[岐伎]/ },
  { id: 'izanami', name: '伊弉冉尊', reading: 'いざなみのみこと', kind: 'myth', role: '伊弉諾尊とともに国生みをしたと伝わる女神です。', match: /伊[弉邪][冉冊]|伊[邪射耶]那美|伊弉弥/ },
  { id: 'sukunahikona', name: '少彦名命', reading: 'すくなひこなのみこと', kind: 'myth', role: '大国主命と国造りをした小さな神。医薬や酒造りの神とされます。', match: /少彦名|少名彦|少名毘古|少彦那/ },
  { id: 'ninigi', name: '瓊瓊杵尊', reading: 'ににぎのみこと', kind: 'myth', role: '天照大御神の孫神。天孫降臨の神話で知られます。', match: /瓊[瓊々]杵|邇邇[芸藝]|ニニギ/ },
  { id: 'konohana', name: '木花咲耶姫命', reading: 'このはなさくやひめのみこと', kind: 'myth', role: '瓊瓊杵尊の后。富士山の神、安産の神として知られます。', match: /木[花華](開|咲|之佐久|佐久)/ },
  { id: 'hohodemi', name: '彦火火出見尊', reading: 'ひこほほでみのみこと', kind: 'myth', role: '「山幸彦」として神話に登場する神です。', match: /火火出見|穂々出見|穂穂手見|火遠理|山幸/ },
  { id: 'toyotama', name: '豊玉姫命', reading: 'とよたまひめのみこと', kind: 'myth', role: '海神の娘で、彦火火出見尊の后とされます。', match: /豊玉[姫毘比]/ },
  { id: 'tamayori', name: '玉依姫命', reading: 'たまよりひめのみこと', kind: 'myth', role: '神武天皇の母とされる女神。賀茂の玉依媛命など、同じ名の神もいます。', match: /玉依[姫毘比日]/ },
  { id: 'sarutahiko', name: '猿田彦大神', reading: 'さるたひこのおおかみ', kind: 'myth', role: '天孫降臨で道案内をした神。「みちひらき」の神とされます。', match: /猿田(彦|毘古)/ },
  { id: 'uzume', name: '天鈿女命', reading: 'あめのうずめのみこと', kind: 'myth', role: '天岩戸の前で舞った女神。芸能の神とされます。', match: /天[之]?(鈿女|宇受[売賣])/ },
  { id: 'omoikane', name: '思兼命', reading: 'おもいかねのみこと', kind: 'myth', role: '天岩戸の神話で知恵を出した神とされます。', match: /思兼/ },
  { id: 'koyane', name: '天児屋根命', reading: 'あめのこやねのみこと', kind: 'myth', lineage: '春日・鹿島', role: '祝詞を唱える神。藤原氏の祖神とされます。', match: /天[児兒]屋根|天之子八根/ },
  { id: 'takemikazuchi', name: '武甕槌命', reading: 'たけみかづちのみこと', kind: 'myth', lineage: '春日・鹿島', role: '国譲りの神話で知られる、武の神です。', match: /武甕槌|建御雷|健甕槌|武甕雷/, insight: 'shiogama-jinja' },
  { id: 'futsunushi', name: '経津主命', reading: 'ふつぬしのみこと', kind: 'myth', lineage: '春日・鹿島', role: '刀剣の神ともされる、武の神です。', match: /経津主/ },
  { id: 'takeminakata', name: '建御名方神', reading: 'たけみなかたのかみ', kind: 'myth', lineage: '諏訪', role: '大国主命の御子神。諏訪の神として信仰されます。', match: /[建健]御名方/ },
  { id: 'kotoshironushi', name: '事代主命', reading: 'ことしろぬしのみこと', kind: 'myth', lineage: '出雲', role: '大国主命の御子神。えびす様として祀られることもあります。', match: /事代主/ },
  { id: 'omononushi', name: '大物主神', reading: 'おおものぬしのかみ', kind: 'myth', role: '三輪山の神として知られます。', match: /大物主/, insight: 'kotohiragu' },
  { id: 'ichikishima', name: '市杵島姫命', reading: 'いちきしまひめのみこと', kind: 'myth', lineage: '宗像・厳島', role: '宗像三女神の一柱。海や芸能の神とされます。', match: /市杵[島嶋]|市寸[島嶋]/, insight: 'itsukushima' },
  { id: 'sumiyoshi', name: '住吉三神', reading: 'すみよしさんじん', kind: 'myth', lineage: '住吉', role: '航海や祓いの神とされる三柱の神です。', match: /[底中表上]筒|住吉(大神|三神|神)/ },
  { id: 'minakanushi', name: '天之御中主神', reading: 'あめのみなかぬしのかみ', kind: 'myth', role: '「古事記」で最初に現れる神です。', match: /天之?御中主/, insight: 'samuhara' },
  { id: 'takamimusubi', name: '高皇産霊神', reading: 'たかみむすびのかみ', kind: 'myth', role: '「むすび」（生み出す力）をつかさどる神です。', match: /高皇産霊|高御産巣日/ },
  { id: 'ukanomitama', name: '宇迦之御魂神（稲荷神）', reading: 'うかのみたまのかみ（いなりのかみ）', kind: 'nature', lineage: '稲荷', role: '穀物の神。「お稲荷さん」として、商売繁盛でも信仰されます。', match: /宇[迦賀][之能乃]?(御)?(魂|霊)|倉稲魂|稲荷/, insight: 'fushimi-inari' },
  { id: 'toyouke', name: '豊受大神', reading: 'とようけのおおかみ', kind: 'nature', lineage: '神明', role: '食べ物をつかさどる神。伊勢の外宮の神として知られます。', match: /豊受|登由宇気|豊宇気/ },
  { id: 'ukemochi', name: '保食神', reading: 'うけもちのかみ', kind: 'nature', role: '食べ物の神です。', match: /保食/ },
  { id: 'oyamatsumi', name: '大山祇神', reading: 'おおやまつみのかみ', kind: 'nature', role: '山をつかさどる神です。', match: /大山([祇津]|積)/ },
  { id: 'oyamakui', name: '大山咋神', reading: 'おおやまくいのかみ', kind: 'nature', role: '比叡山などの山の神として信仰されます。', match: /大山[咋くい]/ },
  { id: 'homusubi', name: '火産霊神', reading: 'ほむすびのかみ', kind: 'nature', role: '火をつかさどる神。火防の神とされます。', match: /火産霊|軻遇突智|迦具土/ },
  { id: 'mizuhanome', name: '罔象女神', reading: 'みづはのめのかみ', kind: 'nature', role: '水をつかさどる女神です。', match: /罔象女|弥都波能売/ },
  { id: 'okami', name: '高龗神', reading: 'たかおかみのかみ', kind: 'nature', role: '水や雨をつかさどる龍神とされます。', match: /高[龗霊靇]神|高龗|闇龗/ },
  { id: 'tsukuyomi', name: '月読命', reading: 'つくよみのみこと', kind: 'myth', role: '天照大御神の弟神。月の神とされます。', match: /月[読讀]|月夜見/ },
  { id: 'kushinada', name: '奇稲田姫命', reading: 'くしなだひめのみこと', kind: 'myth', role: '素戔嗚尊の后。八岐大蛇の神話に登場します。', match: /[奇櫛]稲田|櫛名田|^稲田姫/ },
  { id: 'kumano-fusumi', name: '熊野夫須美大神', reading: 'くまのふすみのおおかみ', kind: 'myth', lineage: '熊野', role: '熊野三山で祀られる神です。', match: /熊野[夫牟]須美/ },
  { id: 'ketsumiko', name: '家都美御子大神', reading: 'けつみみこのおおかみ', kind: 'myth', lineage: '熊野', role: '熊野三山で祀られる神です。', match: /家都美?御子/ },
  { id: 'hayatama', name: '熊野速玉大神', reading: 'くまのはやたまのおおかみ', kind: 'myth', lineage: '熊野', role: '熊野三山で祀られる神です。', match: /熊野速玉|^速玉之?男/ },
  { id: 'sutoku', name: '崇徳天皇', reading: 'すとくてんのう', kind: 'imperial', role: '第75代天皇。譲位後、保元の乱に敗れて讃岐に流されました。', match: /崇徳(天皇|上皇)/ },
  { id: 'jimmu', name: '神武天皇', reading: 'じんむてんのう', kind: 'imperial', role: '初代の天皇と伝えられます。', match: /神武天皇|神日本磐余/ },
  { id: 'yamatotakeru', name: '日本武尊', reading: 'やまとたけるのみこと', kind: 'imperial', role: '各地の遠征の伝説で知られる皇子です。', match: /日本武|倭建|大和武/ },
  { id: 'chuai', name: '仲哀天皇', reading: 'ちゅうあいてんのう', kind: 'imperial', lineage: '八幡', role: '第14代天皇。神功皇后の夫、応神天皇の父とされます。', match: /仲哀|帯中[津日]|足仲彦/ },
  { id: 'jingu', name: '神功皇后', reading: 'じんぐうこうごう', kind: 'imperial', lineage: '八幡', role: '応神天皇の母。安産や子育ての信仰があります。', match: /神功皇后|息長帯|気長足|息長足/ },
  { id: 'ojin', name: '応神天皇（八幡神）', reading: 'おうじんてんのう（はちまんしん）', kind: 'imperial', lineage: '八幡', role: '八幡神として全国で祀られる天皇です。', match: /応神|誉田|品陀和気|八幡/, insight: 'usa-jingu' },
  { id: 'nintoku', name: '仁徳天皇', reading: 'にんとくてんのう', kind: 'imperial', role: '民の暮らしを思いやった逸話で知られる天皇です。', match: /仁徳|大鷦鷯/ },
  { id: 'antoku', name: '安徳天皇', reading: 'あんとくてんのう', kind: 'imperial', role: '壇ノ浦の戦いで、幼くして亡くなった天皇です。', match: /安徳天皇/ },
  { id: 'meiji', name: '明治天皇', reading: 'めいじてんのう', kind: 'imperial', role: '第122代の天皇です。', match: /^明治天皇/, insight: 'meiji-jingu' },
  { id: 'michizane', name: '菅原道真公', reading: 'すがわらのみちざねこう', kind: 'historic', lineage: '天神', role: '平安時代の学者。「天神様」、学問の神として信仰されます。', match: /菅原(朝臣)?道[真眞武]|天満大自在|^菅公/, insight: 'dazaifu-tenmangu' },
  { id: 'hideyoshi', name: '豊臣秀吉公', reading: 'とよとみひでよしこう', kind: 'historic', role: '天下を統一した戦国時代の武将です。', match: /豊臣秀吉|豊国大明神/ },
  { id: 'ieyasu', name: '徳川家康公', reading: 'とくがわいえやすこう', kind: 'historic', lineage: '東照', role: '江戸幕府を開いた武将。「東照宮」に祀られます。', match: /徳川家康|東照(大権現|公)/ },
];

/**
 * カードの並び順（有名な神様から）。神様に公式の順位はないので、
 * 皇祖神の天照大御神を先頭に、神話の系譜と知名度をもとに手で決めている。
 * ここにない神様は最後に並ぶ。
 */
export const deityOrder: string[] = [
  // 皇祖神と国生みの神々
  'amaterasu', 'izanagi', 'izanami', 'tsukuyomi', 'susanoo',
  // 全国で広く祀られる神様
  'okuninushi', 'ojin', 'ukanomitama', 'michizane',
  // よく知られる神様
  'ninigi', 'konohana', 'jimmu', 'yamatotakeru', 'jingu', 'toyouke', 'takemikazuchi', 'futsunushi', 'koyane',
  'ichikishima', 'sumiyoshi', 'takeminakata', 'kotoshironushi', 'sukunahikona', 'sarutahiko', 'omononushi',
  'oyamatsumi', 'kumano-fusumi', 'ketsumiko', 'hayatama', 'oyamakui', 'meiji', 'ieyasu', 'chuai', 'nintoku',
  // そのほか
  'minakanushi', 'takamimusubi', 'kushinada', 'uzume', 'omoikane', 'hohodemi', 'toyotama', 'tamayori',
  'okami', 'mizuhanome', 'homusubi', 'ukemochi', 'antoku', 'sutoku', 'hideyoshi',
];

/** 「〜の御子神」のような表記は、親の神様にまとめない */
export function findDeity(name: string): Deity | undefined {
  if (/御子神|姪子|真名子/.test(name)) return undefined;
  return deities.find((d) => d.match.test(name));
}

/** 御祭神の欄（1項目に複数の神様が書かれていることもある）を、神様ごとの表記に分ける */
export function splitDeityEntry(raw: string): { name: string; reading: string }[] {
  const reading = (raw.match(/[（(]([ぁ-ゖー]+)[）)]/) ?? [])[1] ?? '';
  const names = raw
    // 旧字体をそろえる
    .replace(/應/g, '応')
    .replace(/譽/g, '誉')
    .replace(/册/g, '冊')
    // 「：」「－」「別名」より後ろは説明なので、神名として数えない
    .replace(/(　別名|[：:－]).*$/, '')
    .replace(/[（(〔［【\[][^）)〕］】\]]*[）)〕］】\]]/g, '')
    .replace(/※.*$/, '')
    .split(/[・、／＝/　]|\s+/)
    .map((s) => s.replace(/[（(〔［【\[].*$/, '').replace(/[）)〕］】\]]/g, '').split('。')[0].replace(/ほか$/, '').trim())
    // 神名ではない見出しや説明（右座・下宮・〜を祀る・合祀など）は除く
    .filter((s) => s && !/^(ほか|他|別名|など)/.test(s) && !/^(右座|左座|中座|上宮|中宮|下宮|相殿|配神)$|祀る|合祀/.test(s));
  return names.map((name) => ({ name, reading: names.length === 1 ? reading : '' }));
}
