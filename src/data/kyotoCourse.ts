/**
 * 京都の旅行ページ（日本語版）の半日参拝コース。
 * 徒歩の分数は地図の徒歩ルートによる目安。神社の時間は公式の案内で確認できたことだけを書く。
 */
export const kyotoCourse = {
  id: 'higashiyama-okazaki-course',
  title: '京都の神社を半日で巡る（東山・岡崎）',
  confirmedOn: '2026-12-31',
  start: '市バス「岡崎神社前」',
  goal: '京阪「祇園四条」駅',
  total: '約2時間〜2時間30分（参拝と移動）',
  departure: '9時30分ごろ（遅くとも13時ごろまで）',
  stops: [
    {
      id: 'okazaki-jinja',
      name: '岡崎神社',
      legBefore: '市バス「岡崎神社前」下車すぐ（徒歩約1〜3分）',
      stay: '約20分',
      see: '手水舎の「子授けうさぎ」（黒御影石の像）',
      hours: '公式案内で確認できず',
      goshuin: '受付時間・初穂料・授与形式とも公式案内で確認できず',
      official: 'https://okazakijinja.jp/',
    },
    {
      id: 'heian-jingu',
      name: '平安神宮',
      legBefore: '徒歩約11分（約800m）',
      stay: '約30〜40分（神苑も見る場合はさらに約30分・別料金）',
      see: '朱塗りの社殿',
      hours: '11月〜2月 6:00〜17:00／3月〜9月 6:00〜18:00／10月 6:00〜17:30',
      goshuin: '通常の受付時間・初穂料・授与形式は公式案内で確認できず',
      official: 'https://www.heianjingu.or.jp/visit/worship/',
    },
    {
      id: 'yasaka-jinja',
      name: '八坂神社',
      legBefore: '徒歩約22分（約1.6km・神宮道経由）',
      stay: '約30分',
      see: '朱塗りの西楼門',
      hours: '24時間',
      goshuin: '授与所（通常9:00〜17:00）。本社の手書き朱印500円。御朱印帳への直書きは9:00〜16:00、以降は紙での授与',
      official: 'https://www.yasaka-jinja.or.jp/sanpai/',
    },
  ],
  legAfter: '京阪「祇園四条」駅まで徒歩約5分（阪急「京都河原町」駅は約8分）',
  reasons: [
    '八坂神社は境内が24時間開いているので、遅れても参拝できるよう最後に置いています。帰りの駅も近くです。',
    '平安神宮は冬（11月〜2月）の閉門が17時と早めです。',
    '八坂神社の御朱印帳への直書きは16時までです。13時ごろまでに出発すると余裕があります。',
  ],
  newYear: {
    heading: '2027年の正月（1月1日〜15日）に歩く方へ',
    items: [
      '平安神宮の閉門：1/1は19:00、2・3日は18:30、4・5日は17:30、6日以降は17:00（1月の土日祝は17:30）。新春限定御朱印は1/1〜1/15、各500円。',
      '八坂神社は1/1〜1/15の間、御朱印帳への直書きがなく特別用紙のみ。授与所は1/1 0:00〜19:30、1/2・3 8:00〜18:30、1/4〜8 9:00〜17:30、1/9・10 9:00〜18:30。12/27〜1/15は現金のみ。',
      '岡崎神社の2027年の正月の時間は公式案内で確認できず。',
      '初詣の時期は混雑して、所要時間が大きく延びることがあります。',
    ],
  },
  sources: [
    { label: '岡崎神社 公式（アクセス）', url: 'https://okazakijinja.jp/access/' },
    { label: '京都観光Navi（岡﨑神社）', url: 'https://ja.kyoto.travel/tourism/single01.php?category_id=7&tourism_id=246' },
    { label: '平安神宮 公式（参拝時間）', url: 'https://www.heianjingu.or.jp/visit/worship/' },
    {
      label: '平安神宮 公式（2027年の初詣開門時間）',
      url: 'https://www.heianjingu.or.jp/news_list/%e4%bb%a4%e5%92%8c%ef%bc%99%e5%b9%b4%e3%80%80%e5%88%9d%e8%a9%a3%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/',
    },
    {
      label: '八坂神社 公式（年末年始のご案内）',
      url: 'https://www.yasaka-jinja.or.jp/news/%e3%80%90%e4%bb%a4%e5%92%8c9%e5%b9%b4%e5%ba%a6%e3%80%91%e5%b9%b4%e6%9c%ab%e5%b9%b4%e5%a7%8b%e3%81%ae%e3%81%94%e6%a1%88%e5%86%85/',
    },
    { label: '八坂神社 公式（アクセス）', url: 'https://www.yasaka-jinja.or.jp/access/' },
  ],
};
