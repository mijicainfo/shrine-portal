/**
 * 楽天トラベルのキーワード検索語の上書き（日本語版の神社ごと）。
 *
 * 既定は「都道府県＋市区町村」（例: 神奈川県鎌倉市）。ただし宿の件数が少ない地域・
 * 検索語が誤解される地域は、実機（楽天トラベルのキーワード検索）で件数を確かめて、ここで上書きする。
 *   - 値が「神社名 都道府県市区町村」＝神社名つきの検索で10件以上ある神社（神社名で絞れる）
 *   - 値が「都道府県 市区町村」「語幹 県略称」＝空白で区切ったAND検索（同名の別地域が混ざらない）
 *   - 値が「都道府県」だけ＝市区町村では10件未満のため、都道府県全体で探す
 * キー = 「神社名 都道府県市区町村」（神社名は括弧書きもそのまま、市区町村は括弧書きを除く。
 *        buildAccommodationRakutenUrl が組み立てる値）。キーがない神社は「都道府県市区町村」で検索する。
 * 新しい神社を追加したら AGENTS.md の「Rakuten Travel result check」の手順で件数を確認し、10件未満ならここに追記する。
 * 生成日: 2026-12-06 / 全429神社を確認（件数はコメント右）。
 */
export const rakutenQueryOverrides: Record<string, string> = {
  "赤羽八幡神社 東京都赤羽": "東京都 赤羽", // 29件 akabane-hachiman-jinja
  "赤間神宮 山口県下関市": "赤間神宮 山口県下関市", // 12件 akama-jingu
  "天岩戸神社 宮崎県高千穂町": "宮崎県 高千穂町", // 25件 amanoiwato-jinja
  "穴守稲荷神社 東京都羽田": "東京都 羽田", // 27件 anamori-inari-jinja
  "青井阿蘇神社 熊本県人吉市": "青井阿蘇神社 熊本県人吉市", // 13件 aoi-aso-jinja
  "青島神社 宮崎県宮崎市": "青島神社 宮崎県宮崎市", // 12件 aoshima-jinja
  "有明山神社 長野県安曇野市": "長野県 安曇野市", // 12件 ariakeyama-jinja
  "阿蘇神社 熊本県阿蘇市": "阿蘇神社 熊本県阿蘇市", // 14件 aso-jinja
  "愛宕神社（京都） 京都府右京区": "京都府 右京区", // 17件 atago-jinja-kyoto
  "愛宕神社（野田） 千葉県野田市": "千葉県", // 26件 atago-jinja-noda
  "熱田神宮 愛知県名古屋市熱田区": "愛知県 名古屋市", // 28件 atsuta-jingu
  "弁天神社 北海道鹿追町": "北海道", // 21件 benten-jinja-shikaribetsu
  "秩父神社 埼玉県秩父市": "秩父神社 埼玉県秩父市", // 14件 chichibu-jinja
  "太宰府天満宮 福岡県太宰府市": "太宰府天満宮 福岡県太宰府市", // 13件 dazaifu-tenmangu
  "道明寺天満宮 大阪府藤井寺市": "藤井寺 大阪", // 22件 domyoji-tenmangu
  "布多天神社 東京都調布市": "調布 東京", // 19件 fuda-tenjinsha
  "藤森神社 京都府伏見区": "京都府 伏見区", // 26件 fujinomori-jinja
  "伏見稲荷大社 京都府京都市伏見区": "伏見稲荷大社 京都府京都市伏見区", // 30件 fushimi-inari
  "源九郎稲荷神社 奈良県大和郡山市": "大和郡山 奈良", // 28件 genkuro-inari-jinja
  "御香宮神社 京都府伏見区": "京都府 伏見区", // 26件 gokonomiya-jinja
  "五所駒瀧神社 茨城県筑西市": "茨城県 筑西市", // 11件 goshokomagataki-jinja
  "箱根神社 神奈川県箱根町": "神奈川県 箱根町", // 29件 hakone-jinja
  "箱根元宮 神奈川県箱根町": "神奈川県 箱根町", // 29件 hakone-mototsumiya
  "平安神宮 京都府京都市左京区": "平安神宮 京都府京都市左京区", // 25件 heian-jingu
  "東伏見稲荷神社 東京都西東京市": "西東京市", // 4件 higashi-fushimi-inari-jinja (12/7 住所確認で差し替え)
  "英彦山神宮 福岡県添田町": "福岡県", // 28件 hikosan-jingu
  "飛瀧神社 和歌山県那智勝浦町": "和歌山県 那智勝浦町", // 25件 hiro-jinja
  "寳登山神社 埼玉県長瀞町": "埼玉県 長瀞町", // 11件 hodosan-jinja
  "北海道神宮 北海道札幌市中央区": "北海道神宮 北海道札幌市中央区", // 12件 hokkaido-jingu
  "穂高神社 長野県安曇野市": "長野県 安曇野市", // 12件 hotaka-jinja
  "池袋氷川神社 東京都池袋": "東京都 池袋", // 30件 ikebukuro-hikawa-jinja
  "生根神社 大阪府大阪市住吉区": "大阪府 大阪市", // 26件 ikune-jinja
  "稲毛浅間神社 千葉県稲毛": "千葉県", // 26件 inage-sengen-jinja
  "伊佐爾波神社 愛媛県道後温泉": "愛媛県 道後温泉", // 29件 isaniwa-jinja
  "伊佐須美神社 福島県会津美里町": "福島県", // 25件 isasumi-jinja
  "伊勢神宮 三重県伊勢市": "伊勢神宮 三重県伊勢市", // 30件 ise-jingu
  "石室神社 静岡県南伊豆町": "静岡県 南伊豆町", // 24件 ishimuro-jinja
  "厳島神社 広島県廿日市市": "厳島神社 広島県廿日市市", // 30件 itsukushima
  "石清水八幡宮 京都府八幡市": "京都府 長岡京", // 30件 iwashimizu-hachimangu (12/6 エリア確認で差し替え)
  "伊弉諾神宮 兵庫県淡路市": "伊弉諾神宮 兵庫県淡路市", // 11件 izanagi-jingu
  "出雲大社 島根県出雲市": "出雲大社 島根県出雲市", // 30件 izumo-taisha
  "金蛇水神社 宮城県岩沼市": "宮城県", // 29件 kanahebisui-jinja
  "鹿島神宮 茨城県鹿嶋市": "鹿嶋 茨城", // 26件 kashima-jingu
  "春日大社 奈良県奈良市": "春日大社 奈良県奈良市", // 30件 kasuga-taisha
  "片埜神社 大阪府枚方市": "枚方 大阪", // 28件 katano-jinja
  "刈田嶺神社（遠刈田温泉の里宮） 宮城県遠刈田温泉": "宮城県 遠刈田温泉", // 26件 kattamine-jinja
  "気多大社 石川県羽咋市": "羽咋 石川", // 28件 keta-taisha
  "来宮神社 静岡県熱海市": "来宮神社 静岡県熱海市", // 29件 kinomiya-jinja
  "霧島神宮 鹿児島県霧島市": "霧島神宮 鹿児島県霧島市", // 28件 kirishima-jingu
  "北野天満宮 京都府京都市上京区": "北野天満宮 京都府京都市上京区", // 19件 kitano-tenmangu
  "清洲山王宮日吉神社 愛知県清須市": "愛知県", // 26件 kiyosu-sannogu-hiyoshi-jinja
  "誉田八幡宮 大阪府羽曳野市": "大阪府", // 26件 konda-hachimangu
  "金刀比羅宮 香川県琴平町": "香川県 琴平町", // 26件 kotohiragu
  "熊野速玉大社 和歌山県新宮市": "熊野速玉大社 和歌山県新宮市", // 10件 kumano-hayatama-taisha
  "熊野本宮大社 和歌山県田辺市": "熊野本宮大社 和歌山県田辺市", // 15件 kumano-hongu-taisha
  "熊野皇大神社 長野県軽井沢町": "長野県 軽井沢町", // 29件 kumano-kotai-jinja
  "熊野那智大社 和歌山県那智勝浦町": "和歌山県 那智勝浦町", // 25件 kumano-nachi-taisha
  "久能山東照宮 静岡県静岡市": "久能山東照宮 静岡県静岡市", // 14件 kunozan-toshogu
  "九頭龍神社（本宮・新宮） 神奈川県箱根町": "神奈川県 箱根町", // 29件 kuzuryu-jinja-hakone
  "麻賀多神社（佐倉市鏑木町） 千葉県佐倉市": "千葉県 佐倉", // 30件 makata-jinja-sakura (12/6 エリア確認で差し替え)
  "宮地嶽神社 福岡県福津市": "福岡県", // 28件 miyajidake-jinja
  "元乃隅神社 山口県長門市": "元乃隅神社 山口県長門市", // 10件 motonosumi-jinja
  "武蔵野八幡宮 東京都武蔵野市": "東京都 武蔵野市", // 13件 musashino-hachimangu (12/6 エリア確認で差し替え)
  "妙義神社 群馬県富岡市": "群馬県 富岡", // 30件 myogi-jinja (12/6 エリア確認で差し替え)
  "長田神社 兵庫県神戸市長田区": "兵庫県 神戸市", // 29件 nagata-jinja-kobe
  "波上宮 沖縄県那覇市": "波上宮 沖縄県那覇市", // 13件 naminoue-jinja
  "南宮大社 岐阜県垂井町": "岐阜県", // 26件 nangu-taisha
  "梨木神社 京都府上京区": "京都府 上京区", // 19件 nashinoki-jinja
  "日光東照宮 栃木県日光市": "日光東照宮 栃木県日光市", // 30件 nikko-toshogu
  "丹生都比売神社 和歌山県かつらぎ町": "和歌山県", // 27件 niutsuhime-jinja
  "一之宮貫前神社 群馬県富岡市": "群馬県 富岡", // 30件 nukisaki-jinja (12/6 エリア確認で差し替え)
  "大洗磯前神社 茨城県大洗町": "茨城県 大洗町", // 25件 oarai-isosaki-jinja
  "荻窪白山神社 東京都荻窪": "東京都 荻窪", // 29件 ogikubo-hakusan-jinja
  "御釜神社 宮城県塩竈市": "宮城県", // 29件 okama-jinja
  "大川上美良布神社 高知県香美市": "高知県", // 30件 ookawakami-birafu-jinja
  "大魚神社（海中鳥居） 佐賀県太良町": "太良 佐賀", // 30件 oouo-jinja
  "大阪天満宮 大阪府大阪市北区": "大阪天満宮 大阪府大阪市北区", // 14件 osaka-tenmangu
  "尾張大國霊神社 愛知県稲沢市": "愛知県", // 26件 owari-okunitama-jinja
  "尾山神社 石川県金沢市": "尾山神社 石川県金沢市", // 21件 oyama-jinja-kanazawa
  "雄山神社 前立社壇 富山県立山町": "立山 富山", // 29件 oyama-jinja-toyama
  "離宮八幡宮 京都府乙訓郡大山崎町": "京都府", // 27件 rikyu-hachimangu
  "六甲比命神社 兵庫県神戸市灘区": "灘区 兵庫", // 10件 rokko-hime-jinja
  "前玉神社 埼玉県行田市": "埼玉県", // 29件 sakitama-jinja
  "幸宮神社（幸手） 埼玉県幸手市": "埼玉県", // 29件 satte-sachinomiya-jinja
  "石神井氷川神社 東京都練馬区": "東京都", // 26件 shakujii-hikawa-jinja
  "鹽竈神社 宮城県塩竈市": "宮城県", // 29件 shiogama-jinja
  "白瀑神社 秋田県能代市": "秋田県 能代市", // 12件 shirataki-jinja-happo
  "志波彦神社 宮城県塩竈市": "宮城県", // 29件 shiwahiko-jinja
  "水天宮 東京都中央区": "水天宮 東京都中央区", // 11件 suitengu-tokyo
  "住吉大社 大阪府大阪市住吉区": "大阪府 大阪市", // 26件 sumiyoshi-taisha
  "諏訪神社 長崎県長崎市": "諏訪神社 長崎県長崎市", // 11件 suwa-jinja-nagasaki
  "諏訪大社 長野県諏訪市": "諏訪大社 長野県諏訪市", // 13件 suwa-taisha
  "多賀大社 滋賀県多賀町": "多賀 滋賀", // 13件 taga-taisha
  "田縣神社 愛知県小牧市": "愛知県 小牧市", // 10件 tagata-jinja
  "高千穂神社 宮崎県高千穂町": "宮崎県 高千穂町", // 25件 takachiho-jinja
  "武田神社 山梨県甲府市": "武田神社 山梨県甲府市", // 11件 takeda-jinja
  "竹駒神社 宮城県岩沼市": "宮城県", // 29件 takekoma-jinja
  "玉敷神社 埼玉県加須市": "加須 埼玉", // 10件 tamashiki-jinja
  "龍田大社 奈良県三郷町": "奈良県", // 29件 tatsuta-taisha
  "天河大辨財天社 奈良県天川村": "奈良県 天川村", // 20件 tenkawa-daibenzaitensha
  "天祖諏訪神社 東京都大井町": "東京都 大井町", // 18件 tenso-suwa-jinja
  "砥鹿神社 愛知県豊川市": "豊川 愛知", // 29件 toga-jinja-toyokawa
  "戸隠神社 中社 長野県長野市": "戸隠神社 中社 長野県長野市", // 16件 togakushi-jinja
  "所澤神明社 埼玉県所沢市": "所沢 埼玉", // 23件 tokorosawa-shinmeisha
  "調神社 埼玉県さいたま市浦和区": "埼玉県 さいたま市", // 24件 tsuki-jinja
  "綱神社 栃木県益子町": "益子 栃木", // 26件 tsuna-jinja-mashiko
  "鶴岡八幡宮 神奈川県鎌倉市": "鶴岡八幡宮 神奈川県鎌倉市", // 13件 tsurugaoka-hachimangu
  "鵜戸神宮 宮崎県日南市": "鵜戸神宮 宮崎県日南市", // 14件 udo-jingu
  "上杉神社 山形県米沢市": "上杉神社 山形県米沢市", // 11件 uesugi-jinja
  "彌彦神社 新潟県西蒲原郡弥彦村": "弥彦村 新潟", // 10件 yahiko-jinja
  "柳澤神社 奈良県大和郡山市": "大和郡山 奈良", // 28件 yanagisawa-jinja
  "八坂神社 京都府京都市東山区": "八坂神社 京都府京都市東山区", // 28件 yasaka-jinja
  "八坂神社（守谷） 茨城県守谷市": "茨城県", // 26件 yasaka-jinja-moriya
  "八ツ屋神明社 愛知県大府市": "大府 愛知", // 15件 yatsuya-shinmeisha
  "祐徳稲荷神社 佐賀県鹿島市": "佐賀県", // 28件 yutoku-inari-jinja
  "弓弦羽神社 兵庫県神戸市東灘区": "兵庫県 神戸市", // 29件 yuzuruha-jinja
  "伊香保神社 群馬県渋川市": "伊香保温泉", // 82件 ikaho-jinja
  "恋木神社 福岡県筑後市": "筑後 福岡", // 74件 koinoki-jinja
};
