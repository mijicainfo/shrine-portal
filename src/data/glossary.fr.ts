export interface GlossaryTerm {
  term: string;
  icon: string;
  reading: string;
  category: string;
  description: string;
}

export const glossaryTermsFr: GlossaryTerm[] = [
  {
    term: 'Jinja',
    icon: '⛩️',
    reading: '神社 / jinja',
    category: 'Suffixes de Noms de Sanctuaires',
    description:
      'Le terme le plus fondamental et le plus courant désignant un lieu consacré à un kami. « Jingu » et « Taisha » sont eux aussi, au sens large, des sanctuaires shinto — ils ne se distinguent que par leur shagō (la façon dont leur nom est formé).',
  },
  {
    term: 'Jingu',
    icon: '👑',
    reading: '神宮 / jingū',
    category: 'Suffixes de Noms de Sanctuaires',
    description:
      'Un shagō réservé aux sanctuaires ayant des liens particulièrement étroits avec la famille impériale. On le retrouve souvent dans les sanctuaires vénérant une divinité ancestrale impériale ou un empereur, comme Ise Jingu (Amaterasu Omikami) ou Meiji Jingu (l\'empereur Meiji). Par convention, « Jingu » employé seul désigne souvent Ise Jingu.',
  },
  {
    term: 'Taisha',
    icon: '🏯',
    reading: '大社 / taisha',
    category: 'Suffixes de Noms de Sanctuaires',
    description:
      'Un shagō signifiant « grand sanctuaire », traditionnellement réservé aux sanctuaires de grande envergure ayant rassemblé une ferveur particulière. Avant-guerre, seul Izumo Taisha portait officiellement ce nom ; depuis l\'après-guerre, de nombreux autres sanctuaires influents à travers le pays, comme Suwa Taisha ou Sumiyoshi Taisha, ont eux aussi adopté l\'appellation « Taisha ».',
  },
  {
    term: 'Gu',
    icon: '👑',
    reading: '宮 / gū',
    category: 'Suffixes de Noms de Sanctuaires',
    description:
      'Comme « Jingu », un shagō souvent employé pour les sanctuaires liés à la famille impériale, ou ceux qui vénèrent une figure historique déifiée. Le Toshogu, qui vénère Tokugawa Ieyasu, ou les Tenmangu évoqués plus loin, en sont des exemples.',
  },
  {
    term: 'Hachimangu',
    icon: '🏹',
    reading: '八幡宮 / hachimangū',
    category: 'Suffixes de Noms de Sanctuaires',
    description:
      'Les sanctuaires vénérant Hachiman, divinité de la fortune militaire et de la victoire. Avec plus de 40 000 sanctuaires à travers le Japon, il s\'agit de la lignée la plus nombreuse du pays. Tsurugaoka Hachimangu ou Usa Jingu (le sanctuaire principal de tous les Hachimangu, bien qu\'il porte le nom de « Jingu ») en sont des exemples représentatifs.',
  },
  {
    term: 'Tenmangu et Tenjin',
    icon: '📚',
    reading: '天満宮・天神 / tenmangū, tenjin',
    category: 'Suffixes de Noms de Sanctuaires',
    description:
      'Les sanctuaires vénérant Sugawara no Michizane, déifié sous le nom de « Tenjin-sama », divinité du savoir et des études. Dazaifu Tenmangu et Kitano Tenmangu sont particulièrement célèbres, et accueillent une affluence de visiteurs venus prier pour la réussite aux examens durant la saison des concours.',
  },
  {
    term: 'Inari Jinja',
    icon: '🦊',
    reading: '稲荷神社 / inari jinja',
    category: 'Suffixes de Noms de Sanctuaires',
    description:
      'Les sanctuaires vénérant Inari, divinité des récoltes abondantes et de la prospérité des affaires. Ils se distinguent par leurs statues de renards, messagers (shinshi) de la divinité, et leurs tunnels de torii vermillon appelés « senbon torii » ; Fushimi Inari Taisha en est le sanctuaire principal.',
  },
  {
    term: 'Shinto',
    icon: '⛩️',
    reading: '神道 / shintō',
    category: 'Shintoïsme',
    description:
      'La croyance ancestrale du Japon. Sans fondateur ni texte sacré précis, elle vénère les phénomènes naturels eux-mêmes — montagnes, mer, vent et pluie — ainsi que les ancêtres, en tant que kami, et accorde une grande importance à la pureté et à l\'harmonie avec la nature. Plutôt qu\'une religion où l\'on choisit d\'« y croire ou non » comme le bouddhisme, il s\'est transmis comme une coutume et une culture profondément ancrées dans la vie quotidienne.',
  },
  {
    term: 'Otera',
    icon: '🪷',
    reading: 'お寺 / otera',
    category: 'Shintoïsme',
    description:
      'Un lieu de culte fondé sur les enseignements du bouddhisme, où l\'on vénère des statues de bouddha et où les moines pratiquent ascèse et rituels. Alors que le sanctuaire (jinja) vénère les kami du shinto, le temple vénère les bouddhas, objets de la foi bouddhiste — telle est la différence entre les deux. Au Japon, sanctuaires et temples ont parfois coexisté sur un même site au fil d\'une longue histoire ; ce lien est présenté dans l\'entrée suivante, « Shinbutsu Shugo et Shinbutsu Bunri ».',
  },
  {
    term: 'Shinbutsu Shugo et Shinbutsu Bunri',
    icon: '☯️',
    reading: '神仏習合・神仏分離 / shinbutsu shūgō, shinbutsu bunri',
    category: 'Shintoïsme',
    description:
      'Le processus par lequel le shintoïsme et le bouddhisme, fusionnés au fil des siècles, en sont venus à mêler leurs pratiques — un bouddha vénéré dans un sanctuaire, ou un torii devant un temple bouddhiste — est appelé « shinbutsu shūgō ». L\'édit de séparation du shinto et du bouddhisme (shinbutsu bunri), promulgué en 1868 (1re année de l\'ère Meiji), a séparé institutionnellement sanctuaires et temples, mais les traces de ce lien ancien restent visibles aujourd\'hui dans de nombreux sanctuaires à travers le pays.',
  },
  {
    term: 'Ujiko',
    icon: '🏘️',
    reading: '氏子 / ujiko',
    category: 'Shintoïsme',
    description:
      'Les habitants vivant aux abords d\'un sanctuaire qui vénère leur ujigami, et qui soutiennent ce sanctuaire au sein de la communauté locale. Ils participent souvent à l\'organisation des fêtes et à l\'entretien du sanctuaire — en somme, le lien vivant entre le sanctuaire et son quartier.',
  },
  {
    term: 'Sukeisha',
    icon: '🙏',
    reading: '崇敬者 / sūkeisha',
    category: 'Shintoïsme',
    description:
      'Contrairement aux ujiko, ces fidèles ne résident pas nécessairement à proximité du sanctuaire, mais lui vouent une dévotion personnelle et viennent parfois de loin pour s\'y recueillir ou y faire des offrandes. Plus un sanctuaire est réputé à l\'échelle nationale, plus il tend à compter de nombreux sūkeisha.',
  },
  {
    term: 'Kegare et Harai',
    icon: '💧',
    reading: '穢れ・祓い / kegare, harai',
    category: 'Shintoïsme',
    description:
      'Dans le shintoïsme, les impuretés que l\'on croit s\'accumuler sur le corps et l\'esprit au fil de la vie quotidienne sont appelées « kegare », et l\'acte de les éliminer, « harai ». Les ablutions au Temizuya, le passage sous l\'anneau du Chinowa Kuguri ou les rites de purification (oharai) accomplis par un prêtre sont autant de pratiques destinées à purifier ces impuretés.',
  },
  {
    term: 'Naorai',
    icon: '🍶',
    reading: '直会 / naorai',
    category: 'Shintoïsme',
    description:
      'Le rite qui suit une cérémonie shinto, au cours duquel les participants partagent le saké sacré (omiki) et les offrandes alimentaires (shinsen) présentés au kami. Partager ce repas avec la divinité est censé permettre de recevoir une part de sa puissance.',
  },
  {
    term: 'Onmyodo',
    icon: '☯️',
    reading: '陰陽道 / onmyōdō',
    category: 'Shintoïsme',
    description:
      'Un système de divination et de sorcellerie né au Japon à l\'époque de Heian, à partir de la pensée chinoise du yin-yang et des cinq éléments importée de la Chine antique. Il s\'appuyait sur l\'astronomie, le calendrier, la géomancie et la divination des présages fastes et néfastes, et jouait un rôle central dans les cérémonies de la cour impériale ainsi que dans les décisions politiques. Bien que distinct du shintoïsme à proprement parler, il en partage de nombreux éléments — comme le harai ou les barrières spirituelles (kekkai) — et les deux traditions se sont mutuellement influencées.',
  },
  {
    term: 'Onmyoji',
    icon: '🔮',
    reading: '陰陽師 / onmyōji',
    category: 'Shintoïsme',
    description:
      'Les spécialistes de l\'onmyōdō. Sous l\'époque de Heian, ils appartenaient à l\'Onmyōryō, le bureau de la cour impériale chargé de ces arts, et se consacraient à l\'observation astronomique, à l\'élaboration du calendrier, ainsi qu\'à la divination et aux rites d\'exorcisme contre le malheur. Abe no Seimei, le plus célèbre d\'entre eux, est vénéré à Seimei Jinja, à Kyoto, un sanctuaire qui aurait été fondé en hommage à ses mérites.',
  },
  {
    term: 'Torii',
    icon: '⛩️',
    reading: '鳥居 / torii',
    category: 'Architecture & Terrain',
    description:
      'Un portail marquant la frontière entre le sacré et le monde ordinaire. Situé à l\'entrée d\'un sanctuaire, le franchir est considéré comme un premier pas dans l\'espace sacré des kami.',
  },
  {
    term: 'Sando',
    icon: '🚶',
    reading: '参道 / sandō',
    category: 'Architecture & Terrain',
    description:
      'L\'allée qui mène du torii jusqu\'au bâtiment principal. Son centre est considéré comme le passage réservé aux kami eux-mêmes, si bien que les visiteurs marchent traditionnellement légèrement sur le côté, par courtoisie.',
  },
  {
    term: 'Honden',
    icon: '🏛️',
    reading: '本殿 / honden',
    category: 'Architecture & Terrain',
    description:
      'Le bâtiment le plus sacré d\'un sanctuaire, où réside le kami. Dans la plupart des sanctuaires, les visiteurs ordinaires ne peuvent pas pénétrer à l\'intérieur du honden.',
  },
  {
    term: 'Haiden',
    icon: '🛕',
    reading: '拝殿 / haiden',
    category: 'Architecture & Terrain',
    description:
      'Le pavillon où les visiteurs viennent présenter leurs respects, situé devant le honden. C\'est ici que l\'on dépose une pièce et que l\'on joint les paumes.',
  },
  {
    term: 'Temizuya',
    icon: '💧',
    reading: '手水舎 / temizuya, chōzuya',
    category: 'Architecture & Terrain',
    description:
      'Un pavillon d\'eau destiné à la purification des mains et de la bouche avant le culte. La forme correcte consiste à puiser de l\'eau avec la louche, à se rincer les deux mains puis la bouche, purifiant ainsi le corps et l\'esprit avant de s\'approcher du bâtiment principal.',
  },
  {
    term: 'Shimenawa',
    icon: '🪢',
    reading: '注連縄 / shimenawa',
    category: 'Architecture & Terrain',
    description:
      'Une corde marquant la frontière entre le sacré et le monde ordinaire. Enroulée autour de lieux sacrés et d\'arbres sacrés, elle est dite agir comme une barrière contre les impuretés.',
  },
  {
    term: 'Komainu',
    icon: '🦁',
    reading: '狛犬 / komainu',
    category: 'Architecture & Terrain',
    description:
      'Une paire de statues de lions-chiens généralement placées devant le bâtiment du sanctuaire. Elles servent de figures gardiennes repoussant le mal, l\'une représentée bouche ouverte (« a ») et l\'autre bouche fermée (« un »).',
  },
  {
    term: 'Chinju no Mori',
    icon: '🌲',
    reading: '鎮守の杜 / chinju no mori',
    category: 'Architecture & Terrain',
    description:
      'La forêt sacrée entourant ou jouxtant le terrain d\'un sanctuaire. Longtemps protégées en tant que demeure des kami, ces forêts préservent une verdure luxuriante même au cœur des villes.',
  },
  {
    term: 'Nirei Nihakushu Ichirei (Deux Révérences, Deux Battements de Mains, Une Révérence)',
    icon: '🙏',
    reading: '二礼二拍手一礼 / nirei nihakushu ichirei',
    category: 'Étiquette de Visite',
    description:
      'La forme standard de culte dans la plupart des sanctuaires : deux révérences profondes, deux battements de mains, puis une dernière révérence. Certains sanctuaires suivent une forme différente.',
  },
  {
    term: 'Kito (Cérémonie de prière)',
    icon: '📜',
    reading: '祈祷 / kitō',
    category: 'Étiquette de Visite',
    description:
      'Cérémonie au cours de laquelle un prêtre shintô transmet votre souhait aux kami ; on l’appelle aussi gokigan ou shoden sanpai. En général, on en fait la demande à l’accueil en versant une offrande telle que le hatsuho-ryo, puis on entre dans le sanctuaire pour la purification et la lecture du norito, avant d’offrir un rameau tamagushi. On prie contre le mauvais sort, pour un accouchement sans encombre, pour Shichi-Go-San, la sécurité routière, etc. Le montant et les modalités varient selon le sanctuaire.',
  },
  {
    term: 'Hatsuho-ryo',
    icon: '💴',
    reading: '初穂料 / hatsuho-ryō',
    category: 'Étiquette de Visite',
    description:
      'L\'offrande ou les frais versés à un sanctuaire. Le terme vient de la coutume d\'offrir le premier riz récolté de l\'année (hatsuho). Il est utilisé pour les prières, les bénédictions et le goshuin.',
  },
  {
    term: 'Goshuin',
    icon: '🖋️',
    reading: '御朱印 / goshuin',
    category: 'Étiquette de Visite',
    description:
      'Un tampon délivré comme preuve de visite, comportant généralement le nom du sanctuaire, un sceau et la date. À l\'origine preuve d\'une offrande de sutra, il est aujourd\'hui courant d\'apporter un goshuincho (carnet de tampons) pour en recevoir un au bureau du sanctuaire.',
  },
  {
    term: 'Goshintai',
    icon: '✨',
    reading: '御神体 / goshintai',
    category: 'Étiquette de Visite',
    description:
      'L\'objet physique — miroir, épée, montagne ou pierre — censé abriter le kami. Conservé au plus profond du honden, il n\'est presque jamais vu par les visiteurs ordinaires.',
  },
  {
    term: 'Yaoyorozu no Kami',
    icon: '🌌',
    reading: '八百万の神 / yaoyorozu no kami',
    category: 'Divinités & Croyances',
    description:
      'Un terme collectif désignant les innombrables divinités vénérées dans le shintoïsme. Il reflète la vision religieuse ancienne du Japon, dans laquelle les phénomènes naturels, les plantes, les animaux et même des figures historiques peuvent être vénérés comme des kami.',
  },
  {
    term: 'Ujigami',
    icon: '🏘️',
    reading: '氏神 / ujigami',
    category: 'Divinités & Croyances',
    description:
      'Désignant à l\'origine la divinité ancestrale d\'un clan, le terme désigne aujourd\'hui couramment le kami protecteur de la région où l\'on habite — en somme, sa « divinité locale ».',
  },
  {
    term: 'Ubusunagami',
    icon: '👶',
    reading: '産土神 / ubusunagami',
    category: 'Divinités & Croyances',
    description:
      'La divinité protectrice de la terre où une personne est née. Censée veiller sur cette personne tout au long de sa vie, c\'est la divinité derrière des coutumes comme la visite au sanctuaire (omiyamairi) pour les nouveau-nés.',
  },
  {
    term: 'Guji',
    icon: '👘',
    reading: '宮司 / gūji',
    category: 'Divinités & Croyances',
    description:
      'Le prêtre shinto le plus haut placé d\'un sanctuaire donné, responsable de la conduite des rites et de la supervision générale du sanctuaire.',
  },
  {
    term: 'Shikinen Sengu',
    icon: '🏗️',
    reading: '式年遷宮 / shikinen sengū',
    category: 'Fêtes & Autres',
    description:
      'La pratique consistant à reconstruire périodiquement les bâtiments d\'un sanctuaire à neuf et à y transférer le kami. À Ise Jingu, cela a lieu tous les vingt ans, et permet aussi de transmettre les techniques architecturales et les traditions à la génération suivante.',
  },
  {
    term: 'Kannazuki / Kamiarizuki',
    icon: '🗓️',
    reading: '神無月・神在月 / kannazuki, kamiarizuki',
    category: 'Fêtes & Autres',
    description:
      'Noms de l\'ancien dixième mois lunaire. Comme tous les kami du Japon seraient réunis à Izumo durant ce mois, on l\'appelle « Kamiarizuki » (« le mois avec les dieux ») dans la région d\'Izumo, et « Kannazuki » (« le mois sans dieux ») partout ailleurs.',
  },
  {
    term: 'Reitaisai',
    icon: '🎊',
    reading: '例大祭 / reitaisai',
    category: 'Fêtes & Autres',
    description:
      'La fête annuelle la plus importante d\'un sanctuaire, célébrée à date fixe chaque année. Elle est souvent liée à une date associée à la fondation du sanctuaire ou à son kami vénéré, et attire de nombreux visiteurs.',
  },
  {
    term: 'Kagura-den',
    icon: '🕺',
    reading: '神楽殿 / kagura-den',
    category: 'Architecture & Terrain',
    description:
      'Le pavillon dédié aux représentations de kagura (danses et musiques sacrées) offertes aux kami. Des mariages et des bénédictions y sont parfois célébrés ; on le trouve généralement à proximité du haiden.',
  },
  {
    term: 'Chigi et Katsuogi',
    icon: '🏯',
    reading: '千木・鰹木 / chigi, katsuogi',
    category: 'Architecture & Terrain',
    description:
      'Les chigi sont les pièces décoratives qui se croisent aux deux extrémités du toit du honden, tandis que les katsuogi sont les pièces en forme de rondins disposées horizontalement au sommet du toit. Leur forme varie selon les sanctuaires et indiquerait même le genre du kami vénéré.',
  },
  {
    term: 'Tamagaki',
    icon: '🚧',
    reading: '玉垣 / tamagaki',
    category: 'Architecture & Terrain',
    description:
      'La clôture ou palissade entourant le honden ou le domaine sacré. Elle marque la frontière entre le lieu sacré et le reste du terrain, et porte parfois les noms des donateurs qui ont financé sa construction.',
  },
  {
    term: 'Shamusho',
    icon: '🏢',
    reading: '社務所 / shamusho',
    category: 'Architecture & Terrain',
    description:
      'Le bâtiment administratif d\'un sanctuaire. C\'est généralement ici, ou au bureau des授与 (授与所), que l\'on reçoit le goshuin et les amulettes, et que l\'on s\'inscrit pour une bénédiction.',
  },
  {
    term: 'Goshinboku',
    icon: '🌳',
    reading: '御神木 / goshinboku',
    category: 'Architecture & Terrain',
    description:
      'Un arbre sacré du terrain, censé abriter un kami. Il est souvent entouré d\'un shimenawa, et nombre d\'entre eux sont des arbres majestueux vieux de plusieurs siècles.',
  },
  {
    term: 'Saisen',
    icon: '🪙',
    reading: '賽銭 / saisen',
    category: 'Étiquette de Visite',
    description:
      'L\'offrande d\'argent déposée dans le tronc dédié lors du culte. Elle est offerte en signe de gratitude ou pour accompagner un vœu ; il n\'existe pas de montant fixé, bien que certains privilégient une pièce de cinq yens pour son homophone évoquant le lien (go-en).',
  },
  {
    term: 'Seichu',
    icon: '🎯',
    reading: '正中 / seichū',
    category: 'Étiquette de Visite',
    description:
      'La partie centrale du sando, l\'allée menant au sanctuaire. Considérée comme le passage réservé aux kami, il est de bon usage pour les visiteurs de l\'éviter en marchant légèrement sur le côté.',
  },
  {
    term: 'Tamagushi Hoten',
    icon: '🌿',
    reading: '玉串奉奠 / tamagushi hōten',
    category: 'Étiquette de Visite',
    description:
      'Le geste, lors d\'un culte cérémoniel comme une bénédiction, consistant à offrir devant le kami un tamagushi — une branche de sakaki ornée de bandes de papier shide. Il se pratique en suivant les indications du prêtre shinto.',
  },
  {
    term: 'Shinshoku',
    icon: '📿',
    reading: '神職 / shinshoku',
    category: 'Divinités & Croyances',
    description:
      'Le terme général désignant les personnes au service d\'un sanctuaire qui célèbrent les rites et cérémonies shinto. Le guji désigne le prêtre le plus haut placé d\'un sanctuaire, tandis que shinshoku s\'emploie pour désigner les prêtres shinto en général.',
  },
  {
    term: 'Miko',
    icon: '💃',
    reading: '巫女 / miko',
    category: 'Divinités & Croyances',
    description:
      'Une femme au service d\'un sanctuaire, qui participe aux offrandes de kagura, assiste les prêtres shinto et délivre amulettes et goshuin. Sa tenue traditionnelle, une robe blanche et un hakama écarlate (hibakama), est largement reconnaissable.',
  },
  {
    term: 'Saijin',
    icon: '🕊️',
    reading: '祭神 / saijin',
    category: 'Divinités & Croyances',
    description:
      'Le ou les kami vénérés dans un sanctuaire donné. Lorsqu\'un sanctuaire honore plusieurs divinités, celle qui occupe la place centrale est appelée « shusaijin ».',
  },
  {
    term: 'Shinshi',
    icon: '🐴',
    reading: '神使 / shinshi',
    category: 'Divinités & Croyances',
    description:
      'Un animal considéré comme le messager d\'un kami. Le renard des sanctuaires Inari, le bœuf des sanctuaires Tenman-gū ou le singe du sanctuaire Hie-jinja en sont des exemples, chaque sanctuaire ayant son propre messager.',
  },
  {
    term: 'Sessha et Massha',
    icon: '⛩️',
    reading: '摂社・末社 / sessha, massha',
    category: 'Divinités & Croyances',
    description:
      'Les petits sanctuaires annexes situés sur le terrain d\'un sanctuaire principal ou à ses abords. Ils honorent souvent des kami étroitement liés au kami principal, ou des divinités vénérées de longue date sur ce site.',
  },
  {
    term: 'Hatsumode',
    icon: '🎍',
    reading: '初詣 / hatsumōde',
    category: 'Fêtes & Autres',
    description:
      'La coutume de se rendre pour la première fois de l\'année dans un sanctuaire ou un temple, pour prier pour la sécurité et le bonheur durant l\'année à venir. La plupart des sanctuaires connaissent une affluence particulièrement importante entre le réveillon du Nouvel An et les trois premiers jours de janvier.',
  },
  {
    term: 'Shichi-Go-San',
    icon: '🎏',
    reading: '七五三 / shichi-go-san',
    category: 'Fêtes & Autres',
    description:
      'Une cérémonie où l\'on célèbre la croissance des enfants de trois, cinq et sept ans en les emmenant au sanctuaire. Elle se déroule généralement autour du 15 novembre, et l\'on peut voir dans tout le Japon des familles habillées de leurs plus beaux vêtements pour l\'occasion.',
  },
  {
    term: 'Mikoshi',
    icon: '🏮',
    reading: '神輿 / mikoshi',
    category: 'Fêtes & Autres',
    description:
      'Un palanquin sacré transportant l\'esprit d\'un kami lors des processions de festival. Porté à travers les rues par des porteurs, il est censé répandre la puissance du kami dans le quartier.',
  },
  {
    term: 'Chinowa Kuguri',
    icon: '⭕',
    reading: '茅の輪くぐり / chinowa kuguri',
    category: 'Fêtes & Autres',
    description:
      'Un rite de purification consistant à traverser un grand anneau tressé de roseaux (chigaya) afin de se débarrasser des impuretés accumulées durant les six derniers mois. Il est célébré dans de nombreux sanctuaires à l\'occasion du Nagoshi no Harae, fin juin.',
  },
  {
    term: 'Omamori',
    icon: '🧧',
    reading: '御守り / omamori',
    category: 'Amulettes et Porte-bonheur',
    description:
      'Une amulette protectrice censée porter chance et exaucer les vœux grâce à la bénédiction du kami. On en trouve pour la santé, la réussite aux examens, l\'amour et bien d\'autres domaines encore.',
  },
  {
    term: 'Ema',
    icon: '📝',
    reading: '絵馬 / ema',
    category: 'Amulettes et Porte-bonheur',
    description:
      'Une petite plaquette de bois sur laquelle on inscrit un vœu ou un message de gratitude avant de l\'offrir au sanctuaire. La coutume serait issue d\'une simplification de l\'ancienne offrande de chevaux vivants aux kami.',
  },
  {
    term: 'Omikuji',
    icon: '🎋',
    reading: 'おみくじ / omikuji',
    category: 'Amulettes et Porte-bonheur',
    description:
      'Un billet de papier prédisant la fortune. Il indique un degré de chance — du grand bonheur au malheur — accompagné de conseils détaillés sur l\'amour, le travail ou la santé ; on le noue généralement à une branche d\'arbre ou un support prévu à cet effet dans l\'enceinte du sanctuaire.',
  },
  {
    term: 'Ofuda',
    icon: '📄',
    reading: '御札 / ofuda',
    category: 'Amulettes et Porte-bonheur',
    description:
      'Une tablette de papier ou de bois censée abriter la puissance sacrée du kami. On la place généralement sur un autel domestique (kamidana) ou en hauteur dans la maison, pour prier la sécurité du foyer ou la prospérité des affaires.',
  },
  {
    term: 'Hamaya',
    icon: '🏹',
    reading: '破魔矢 / hamaya',
    category: 'Amulettes et Porte-bonheur',
    description:
      'Une flèche décorative censée repousser le mal et le malheur. Particulièrement appréciée comme porte-bonheur du Nouvel An, elle est généralement placée en hauteur dans la maison ou près de l\'entrée.',
  },
];

export const glossaryCategoriesFr = [...new Set(glossaryTermsFr.map((t) => t.category))];
