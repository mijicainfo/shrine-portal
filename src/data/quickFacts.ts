/**
 * 神社詳細ページ（日本語版）の「参拝早見欄」。公式の案内で確認できたことだけを短く書く。
 * 確認できなかった項目は「公式案内で確認できず」と書く（推測で埋めない）。
 * 直したら confirmedOn を、その日に公式ページを見直した日付にする。
 */
export interface QuickFacts {
  /** 公式ページを確認した日（YYYY-MM-DD） */
  confirmedOn: string;
  hours: string[];
  access: string[];
  goshuin: string[];
  /** 情報源についての補足（神社の公式サイトがない場合など） */
  sourceNote?: string;
  sources: { label: string; url: string }[];
}

export const quickFacts: Record<string, QuickFacts> = {
  'hitsuji-jinja-nagoya': {
    confirmedOn: '2026-12-31',
    hours: ['境内に入れる時間：公式案内で確認できず'],
    access: [
      '地下鉄上飯田線「上飯田駅」3番出口から北西へ徒歩約10分',
      '参拝者用の駐車場なし',
      '正月の交通規制（周辺が歩行者専用）：12/31 22:00〜1/1 18:00、1/2・3 8:00〜18:00（2027年）',
    ],
    goshuin: [
      '社務所は、年末年始などを除く平常時の火・水・金が不在',
      '授与時間 9:00〜15:30（名鉄の2027年1月のハイキング案内）',
      '受付場所・初穂料・直書き／書き置きの別：公式案内で確認できず',
    ],
    sourceNote: '神社の公式サイトは確認できないため、名古屋市の観光情報と名鉄の案内を参照しています。',
    sources: [
      { label: '名古屋コンシェルジュ（名古屋市の観光情報）', url: 'https://www.nagoya-info.jp/spot/detail/176/' },
      { label: '正月の交通規制（名古屋コンシェルジュ）', url: 'https://www.nagoya-info.jp/news/detail/1485/' },
      { label: '名鉄のハイキング案内', url: 'https://www.meitetsu.co.jp/hiking/railroad/detail/data2/1288698_8045.html' },
    ],
  },
  'sakuradasan-jinja': {
    confirmedOn: '2026-12-31',
    hours: ['境内に入れる時間：公式案内で確認できず'],
    access: [
      '車：東北自動車道 築館ICから約30分、若柳金成ICから約25分',
      'バス：栗原市民バス岩ケ崎線「有賀沢」停留所から徒歩約15分（約1km・地図による目安）。くりこま高原駅から約35分',
      'バスは土日祝が1日3往復、12/31〜1/3は運休',
      '駐車場：公式案内で確認できず',
    ],
    goshuin: ['受付場所・受付時間・初穂料・直書き／書き置きの別：公式案内で確認できず'],
    sourceNote: '神社の公式サイトは確認できないため、栗原市と栗原市観光物産協会の案内を参照しています。',
    sources: [
      { label: '櫻田山神社（栗原市観光物産協会）', url: 'https://visit-kurihara.travel/spots/95' },
      { label: '岩ケ崎線の時刻表（栗原市・PDF）', url: 'https://www.kuriharacity.jp/w010/010/010/020/001/iwagasaki.pdf' },
      { label: '栗原市民バスについて（栗原市）', url: 'https://www.kuriharacity.jp/w010/010/010/020/001/PAGE000000000000005567.html' },
    ],
  },
  'yabo-tenmangu': {
    confirmedOn: '2026-12-31',
    hours: ['参拝時間 10:00〜16:00（ご祈祷の受付は15:30まで）', '正月はお札場の時間が長くなります（元日は0:00〜18:00）'],
    access: [
      'JR南武線「谷保駅」から徒歩約3分',
      '国立駅・府中駅・聖蹟桜ヶ丘駅からはバス約10分「谷保天神」下車すぐ',
      '駐車場 約30台（2027年1/1〜3、1/9〜11は有料）',
    ],
    goshuin: [
      '初穂料 500円',
      '受付場所・御朱印だけの受付時間：公式の記載なし（お札場は通常9:00〜16:50）',
      '2027年1/1〜2/3は書き置きのみ（御朱印帳への直接書きは休止）',
    ],
    sources: [
      { label: '谷保天満宮 公式（参拝時間・交通）', url: 'https://www.yabotenmangu.or.jp/about/' },
      { label: '公式 お札・お守り・御朱印', url: 'https://www.yabotenmangu.or.jp/ofuda_omamori/' },
      {
        label: '公式 令和9年 正月の御参拝について',
        url: 'https://www.yabotenmangu.or.jp/2026/12/21/%e4%bb%a4%e5%92%8c%ef%bc%99%e5%b9%b4%e3%80%80%e6%ad%a3%e6%9c%88%e3%81%ae%e5%be%a1%e5%8f%82%e6%8b%9d%e3%81%ab%e3%81%a4%e3%81%84%e3%81%a6/',
      },
    ],
  },
  'hitsuji-jinja-annaka': {
    confirmedOn: '2026-12-31',
    hours: ['無人の社です。境内に入れる時間：公式案内で確認できず'],
    access: [
      'JR信越線「磯部駅」北口から徒歩約30〜40分（約2.5km）',
      '2027年1/1〜3・9〜11は交通規制。磯部駅南口⇔羊神社⇔咲前神社の無料シャトルバス（9:00〜12:00、13:00〜17:30）',
      '周辺の住宅街は道が狭いため、車で入らないでください',
    ],
    goshuin: [
      '羊神社では授与なし。咲前神社（安中市鷺宮3308）で受けます',
      '受付 9:00〜16:00。兼務社の御朱印は初穂料300円（直書き・書き置きに対応。書き手が不在の場合あり）',
      '咲前神社の授与所の正月時間：1/1〜3 8:30〜17:00、1/4〜31 9:00〜17:00',
    ],
    sources: [
      { label: '咲前神社 公式（羊神社）', url: 'https://www.sakisaki.net/pages/45/' },
      { label: '公式 御朱印', url: 'https://www.sakisaki.net/pages/55/' },
      { label: '公式 正月の交通規制・シャトルバス', url: 'https://www.sakisaki.net/pages/17/detail=1/b_id=40/r_id=52' },
      { label: '公式 年末年始の授与所の時間', url: 'https://www.sakisaki.net/pages/17/detail=1/b_id=40/r_id=50' },
    ],
  },
  'yasaka-jinja': {
    confirmedOn: '2026-12-31',
    hours: ['境内は24時間参拝できます'],
    access: [
      '京阪「祇園四条駅」から徒歩約5分、阪急「京都河原町駅」から徒歩約8分',
      '市バス「祇園」下車すぐ',
      '境内に駐車場なし',
    ],
    goshuin: [
      '授与所で受付（通常9:00〜17:00）。本社の手書き朱印は初穂料500円',
      '御朱印帳への直書きは通常9:00〜16:00（以降は紙での授与）',
      '2027年1/1〜1/15は直書きなし（特別用紙のみ）。授与所は1/1 0:00〜19:30、1/2・3 8:00〜18:30、1/4〜8 9:00〜17:30、1/9・10 9:00〜18:30',
    ],
    sources: [
      { label: '八坂神社 公式（参拝）', url: 'https://www.yasaka-jinja.or.jp/sanpai/' },
      { label: '公式 アクセス', url: 'https://www.yasaka-jinja.or.jp/access/' },
      { label: '公式 授与品・御朱印', url: 'https://www.yasaka-jinja.or.jp/prize_all/' },
      {
        label: '公式 年末年始のご案内',
        url: 'https://www.yasaka-jinja.or.jp/news/%e3%80%90%e4%bb%a4%e5%92%8c9%e5%b9%b4%e5%ba%a6%e3%80%91%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/',
      },
    ],
  },
};
