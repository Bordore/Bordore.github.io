// Para publicar una versión nueva: agregá un objeto al PRINCIPIO de la lista.
window.VERSIONS = [
  {
    id: "Beta 0.13 Build 3",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar", fr: "Jouable", ja: "プレイ可能", ko: "플레이 가능" },
    notes: {
      es: [
        "3 idiomas nuevos: francés, japonés y coreano. Ya son 9, los mismos que la web.",
        "Tutorial guiado para los primeros 15 minutos: 9 objetivos con un premio cada uno.",
        "Motosierra: corta mucho más rápido que el hacha. Gasta nafta y aceite de cadena, y la cadena se afila con lima en el banco de trabajo.",
        "Tractor con carro forestal y grúa con grapo: va solo a las pilas lejanas, carga con la grúa y trae los troncos al acopio.",
        "Mercado vivo: si vendés mucho de golpe, el precio baja y después se recupera.",
        "Estaciones del año: precios y secado distintos, árboles dorados en otoño y pasto seco en verano.",
        "Sonido ambiente: pájaros, grillos y lluvia sobre la chapa.",
        "Accesibilidad: teclas reasignables, tamaño de texto, modo daltonismo y opción de menos movimiento de cámara.",
        "Cintas transportadoras, leña en etapas, embolsadora, mantenimiento (filo, insumos, roturas), camión con balanza, autoelevador, Personal (peones) y gráficos más reales (lonas, madera mojada, niebla, caminos).",
        "El juego pesa menos: las texturas van comprimidas.",
        "Cintas transportadoras como en los juegos de fábricas: un clic marca el inicio y otro el fin, la tirada se ve como fantasma verde o rojo con tramos, metros y costo antes de pagar, con modo recta o codo de 90°, y se engancha sola a cajas, otras cintas, la boca de venta, el leñero, la embolsadora y la caldera.",
        "X dos veces sobre una estructura abre un menú para recolocarla gratis o venderla (devuelve el 75 %).",
        "Cintas mejoradas: curvas reales de 2 m de radio con rodillos que giran, tramos de hasta 5 m que se cobran uno por uno, fantasma ámbar si no alcanza la plata, uniones y desviador con filtro por producto, cintas elevadas con rampas, contador en la boca de venta, avisos de cinta trabada o sin energía y sonido según la carga.",
        "Aserradero de cinta rehecho: se entra caminando, el carro con la sierra se empuja a mano (mantené E en la manija y cada pasada saca una tabla), o anda solo con la mejora \"Aserradero automático\" o un operario; los costaneros se apilan al costado y hay carteles de máquina parada.",
        "Partidora vertical: la cuña baja y parte el tronco en cuartos que se vuelcan, con astillas.",
        "Tajo para leña: la leña partida va a un pallet al lado, que se junta con E o sale por cinta al Kiosco."
      ],
      en: [
        "3 new languages: French, Japanese and Korean. That makes 9, the same as the website.",
        "Guided tutorial for the first 15 minutes: 9 goals, each with a reward.",
        "Chainsaw: cuts much faster than the axe. It uses fuel and chain oil, and you sharpen the chain with a file at the workbench.",
        "Tractor with a forestry trailer and a grapple crane: it drives itself to distant piles, loads with the crane and brings the logs back to the yard.",
        "Living market: sell a lot at once and the price drops, then recovers.",
        "Seasons: different prices and drying, golden trees in autumn and dry grass in summer.",
        "Ambient sound: birds, crickets and rain on the tin roof.",
        "Accessibility: rebindable keys, text size, colorblind mode and a reduced camera motion option.",
        "Conveyor belts, staged firewood, a bagging machine, maintenance (sharpness, supplies, breakdowns), a truck with a scale, a forklift, Staff (workers) and more realistic graphics (tarps, wet wood, fog, paths).",
        "Smaller download: textures are now compressed.",
        "Factory-game-style conveyor belts: one click sets the start and another the end, the whole run shows as a green or red ghost with segments, meters and cost before you pay, with straight or 90° elbow mode, and it snaps on its own to machine crates, other belts, the sales chute, the woodshed, the bagger and the boiler.",
        "Press X twice on a structure to open a menu to move it for free or sell it (75% refund).",
        "Better belts: real 2 m radius curves with spinning rollers, segments up to 5 m charged one by one, an amber ghost when you can't afford it, mergers and a splitter with a product filter, raised belts with ramps, a counter at the sales chute, warnings for jammed or unpowered belts, and sound that follows the load.",
        "Rebuilt band sawmill: you can walk in, push the saw carriage by hand (hold E on the handle; each pass cuts one board), or let it run on its own with the \"Automatic sawmill\" upgrade or an operator; slabs stack at the side and stopped machines show a sign.",
        "Vertical log splitter: the wedge comes down and splits the log into quarters that tip over, with flying chips.",
        "Chopping block: split firewood goes onto a pallet next to it, collected with E or sent by belt to the Kiosk."
      ],
      pt: [
        "3 idiomas novos: francês, japonês e coreano. Agora são 9, os mesmos do site.",
        "Tutorial guiado para os primeiros 15 minutos: 9 objetivos, cada um com um prêmio.",
        "Motosserra: corta muito mais rápido que o machado. Gasta gasolina e óleo de corrente, e a corrente é afiada com lima na bancada.",
        "Trator com carreta florestal e grua com garra: vai sozinho às pilhas distantes, carrega com a grua e traz os troncos ao pátio.",
        "Mercado vivo: se você vender muito de uma vez, o preço cai e depois se recupera.",
        "Estações do ano: preços e secagem diferentes, árvores douradas no outono e grama seca no verão.",
        "Som ambiente: pássaros, grilos e chuva no telhado de zinco.",
        "Acessibilidade: teclas remapeáveis, tamanho do texto, modo daltônico e opção de menos movimento de câmera.",
        "Esteiras transportadoras, lenha em etapas, ensacadora, manutenção (fio, insumos, quebras), caminhão com balança, empilhadeira, Pessoal (peões) e gráficos mais reais (lonas, madeira molhada, neblina, caminhos).",
        "O jogo ficou mais leve: as texturas agora são comprimidas.",
        "Esteiras transportadoras como nos jogos de fábrica: um clique marca o início e outro o fim, o trajeto aparece como fantasma verde ou vermelho com trechos, metros e custo antes de pagar, com modo reto ou cotovelo de 90°, e se encaixa sozinha em caixas, outras esteiras, boca de venda, lenheiro, ensacadora e caldeira.",
        "X duas vezes sobre uma estrutura abre um menu para reposicioná-la de graça ou vendê-la (devolve 75%).",
        "Esteiras melhores: curvas reais de 2 m de raio com roletes que giram, trechos de até 5 m cobrados um a um, fantasma âmbar quando falta dinheiro, junções e desviador com filtro por produto, esteiras elevadas com rampas, contador na boca de venda, avisos de esteira travada ou sem energia e som conforme a carga.",
        "Serraria de fita refeita: dá para entrar andando, o carro com a serra é empurrado à mão (segure E na alavanca; cada passada tira uma tábua) ou anda sozinho com a melhoria \"Serraria automática\" ou um operador; as costaneiras se empilham ao lado e há placas de máquina parada.",
        "Rachador vertical: a cunha desce e racha o tronco em quatro partes que tombam, com lascas.",
        "Cepo para lenha: a lenha rachada vai para um pallet ao lado, recolhido com E ou levado por esteira ao Quiosque."
      ],
      zh: [
        "新增 3 种语言：法语、日语和韩语。现在共 9 种，与官网相同。",
        "前 15 分钟的引导教程：9 个目标，每个都有奖励。",
        "电锯：比斧头快得多。会消耗汽油和链条油，链条要在工作台上用锉刀打磨。",
        "带林业拖车和抓斗吊臂的拖拉机：自动开到远处的原木堆，用吊臂装车，把原木运回堆场。",
        "动态市场：一次卖太多价格会下跌，之后再慢慢恢复。",
        "四季：价格和晾干速度各不相同，秋天树叶金黄，夏天草地干枯。",
        "环境音：鸟鸣、蟋蟀声和雨打铁皮屋顶的声音。",
        "无障碍：按键可重新绑定、文字大小、色盲模式以及减少镜头晃动选项。",
        "传送带、分阶段柴火、装袋机、维护（锋利度、耗材、故障）、带地磅的卡车、叉车、人员（工人），以及更真实的画面（篷布、湿木、雾、道路）。",
        "游戏体积更小：纹理已压缩。",
        "工厂游戏式传送带：点一下设起点、再点一下设终点，付款前整段会以绿色或红色虚影显示段数、米数和费用；有直线和 90° 拐角模式，并会自动连接机器箱子、其他传送带、售卖口、柴火棚、装袋机和锅炉。",
        "在建筑上连按两次 X 打开菜单，可免费重新放置或出售（返还 75%）。",
        "传送带升级：半径 2 米的真实弯道和转动的滚轮，每段最长 5 米并逐段收费，钱不够时显示琥珀色虚影，带产品筛选的合流器和分流器，带坡道的高架传送带，售卖口计数器，卡住或断电提示，以及随负载变化的音效。",
        "重做的带锯锯木厂：可以走进去，手推锯车（在把手上按住 E，每推一次切出一块木板），也可以用“自动锯木厂”升级或操作员让它自动运行；边皮堆在一旁，停机时会显示提示牌。",
        "立式劈木机：楔子落下把原木劈成四块并倒下，木屑飞溅。",
        "劈柴墩：劈好的柴火放到旁边的托盘上，可按 E 收集或用传送带送到小卖部。"
      ],
      ru: [
        "3 новых языка: французский, японский и корейский. Теперь их 9, как и на сайте.",
        "Обучение на первые 15 минут: 9 целей, за каждую награда.",
        "Бензопила: режет намного быстрее топора. Расходует бензин и цепное масло, а цепь затачивается напильником на верстаке.",
        "Трактор с лесовозным прицепом и манипулятором с захватом: сам едет к дальним штабелям, грузит краном и привозит брёвна на склад.",
        "Живой рынок: если продать много сразу, цена падает, а потом восстанавливается.",
        "Времена года: разные цены и скорость сушки, золотые деревья осенью и сухая трава летом.",
        "Фоновые звуки: птицы, сверчки и дождь по жестяной крыше.",
        "Доступность: переназначение клавиш, размер текста, режим для дальтоников и опция уменьшенного движения камеры.",
        "Конвейеры, поэтапная заготовка дров, фасовочная машина, обслуживание (заточка, расходники, поломки), грузовик с весами, погрузчик, Персонал (рабочие) и более реалистичная графика (тенты, мокрое дерево, туман, дороги).",
        "Игра стала легче: текстуры теперь сжаты.",
        "Конвейеры как в играх про заводы: один клик задаёт начало, другой конец, вся линия видна зелёным или красным призраком с числом секций, метрами и ценой до оплаты, есть прямой режим и угол 90°, и лента сама цепляется к ящикам машин, другим лентам, точке продажи, дровянику, фасовщику и котлу.",
        "Двойное нажатие X на постройке открывает меню: бесплатно переставить или продать (возврат 75%).",
        "Улучшенные ленты: настоящие повороты радиусом 2 м с вращающимися роликами, секции до 5 м с оплатой за каждую, янтарный призрак, если не хватает денег, слияния и разветвитель с фильтром по товару, приподнятые ленты с пандусами, счётчик в точке продажи, предупреждения о заторе или отсутствии питания и звук по нагрузке.",
        "Переделанная ленточная пилорама: в неё можно зайти, тележку с пилой толкают вручную (держите E на рукоятке, каждый проход даёт доску), или она работает сама с улучшением «Автоматическая пилорама» или с оператором; горбыль складывается сбоку, а у остановленных машин появляется табличка.",
        "Вертикальный дровокол: клин опускается и раскалывает бревно на четверти, которые падают, летят щепки.",
        "Колода для дров: колотые дрова идут на поддон рядом, их собирают клавишей E или отправляют лентой в киоск."
      ],
      de: [
        "3 neue Sprachen: Französisch, Japanisch und Koreanisch. Damit sind es 9, wie auf der Website.",
        "Geführtes Tutorial für die ersten 15 Minuten: 9 Ziele mit je einer Belohnung.",
        "Kettensäge: schneidet viel schneller als die Axt. Sie verbraucht Benzin und Kettenöl, und die Kette wird an der Werkbank mit der Feile geschärft.",
        "Traktor mit Rückewagen und Greiferkran: fährt selbst zu weit entfernten Stapeln, lädt mit dem Kran und bringt die Stämme zum Lager.",
        "Lebendiger Markt: Wer viel auf einmal verkauft, drückt den Preis, der sich danach wieder erholt.",
        "Jahreszeiten: unterschiedliche Preise und Trocknung, goldene Bäume im Herbst und trockenes Gras im Sommer.",
        "Umgebungsgeräusche: Vögel, Grillen und Regen auf dem Blechdach.",
        "Barrierefreiheit: frei belegbare Tasten, Textgröße, Farbenblind-Modus und Option für weniger Kamerabewegung.",
        "Förderbänder, Brennholz in Stufen, Absackmaschine, Wartung (Schärfe, Verbrauchsmaterial, Defekte), Lkw mit Waage, Gabelstapler, Personal (Arbeiter) und realistischere Grafik (Planen, nasses Holz, Nebel, Wege).",
        "Kleinerer Download: Texturen sind jetzt komprimiert.",
        "Förderbänder wie in Fabrikspielen: Ein Klick setzt den Start, ein zweiter das Ende, die ganze Strecke erscheint als grüner oder roter Geist mit Abschnitten, Metern und Kosten vor dem Bezahlen, mit Gerade- oder 90°-Bogen-Modus, und sie dockt selbst an Maschinenkisten, andere Bänder, die Verkaufsrutsche, den Holzschuppen, die Absackmaschine und den Kessel an.",
        "Zweimal X auf einem Bauwerk öffnet ein Menü, um es kostenlos zu versetzen oder zu verkaufen (75 % zurück).",
        "Bessere Bänder: echte Kurven mit 2 m Radius und drehenden Rollen, Abschnitte bis 5 m, einzeln bezahlt, ein bernsteinfarbener Geist, wenn das Geld nicht reicht, Zusammenführungen und Weiche mit Produktfilter, erhöhte Bänder mit Rampen, Zähler an der Verkaufsrutsche, Warnungen bei Stau oder fehlendem Strom und Sound je nach Last.",
        "Neu gebautes Bandsägewerk: begehbar, den Sägewagen schiebst du von Hand (E am Griff halten, jeder Durchgang ergibt ein Brett), oder er läuft allein mit dem Upgrade \"Automatisches Sägewerk\" oder einem Bediener; Schwarten stapeln sich daneben, und stehende Maschinen zeigen ein Schild.",
        "Vertikaler Holzspalter: Der Keil fährt herunter und spaltet den Stamm in Viertel, die umkippen, mit fliegenden Spänen.",
        "Hackklotz: Gespaltenes Brennholz landet auf einer Palette daneben, die man mit E einsammelt oder per Band zum Kiosk schickt."
      ],
      fr: [
        "3 nouvelles langues : français, japonais et coréen. Cela fait 9, les mêmes que le site.",
        "Tutoriel guidé pour les 15 premières minutes : 9 objectifs avec une récompense chacun.",
        "Tronçonneuse : coupe bien plus vite que la hache. Elle consomme de l'essence et de l'huile de chaîne, et la chaîne s'affûte à la lime sur l'établi.",
        "Tracteur avec remorque forestière et grue à grappin : il va seul jusqu'aux piles éloignées, charge avec la grue et rapporte les troncs au dépôt.",
        "Marché vivant : si vous vendez beaucoup d'un coup, le prix baisse puis remonte.",
        "Saisons : prix et séchage différents, arbres dorés en automne et herbe sèche en été.",
        "Ambiance sonore : oiseaux, grillons et pluie sur la tôle.",
        "Accessibilité : touches réassignables, taille du texte, mode daltonien et option de mouvement de caméra réduit.",
        "Tapis roulants, bois de chauffage par étapes, ensacheuse, entretien (affûtage, consommables, pannes), camion avec pont-bascule, chariot élévateur, Personnel (ouvriers) et graphismes plus réalistes (bâches, bois mouillé, brouillard, chemins).",
        "Le jeu est plus léger : les textures sont désormais compressées.",
        "Tapis roulants comme dans les jeux d'usine : un clic fixe le début et un autre la fin, toute la ligne apparaît en fantôme vert ou rouge avec tronçons, mètres et coût avant de payer, en mode droit ou coude à 90°, et elle se raccorde seule aux caisses des machines, aux autres tapis, à la goulotte de vente, au bûcher, à l'ensacheuse et à la chaudière.",
        "Appuyer deux fois sur X sur une structure ouvre un menu pour la déplacer gratuitement ou la vendre (75 % remboursés).",
        "Tapis améliorés : vraies courbes de 2 m de rayon avec rouleaux qui tournent, tronçons jusqu'à 5 m payés un par un, fantôme ambre quand l'argent manque, jonctions et aiguillage avec filtre par produit, tapis surélevés avec rampes, compteur à la goulotte de vente, alertes de tapis bloqué ou sans énergie, et son selon la charge.",
        "Scierie à ruban refaite : on y entre à pied, on pousse le chariot de scie à la main (maintenez E sur la poignée, chaque passe donne une planche), ou elle tourne seule avec l'amélioration « Scierie automatique » ou un opérateur ; les dosses s'empilent sur le côté et un panneau signale les machines à l'arrêt.",
        "Fendeuse verticale : le coin descend et fend le tronc en quartiers qui basculent, avec des copeaux.",
        "Billot à bûches : le bois fendu va sur une palette à côté, à ramasser avec E ou à envoyer par tapis au Kiosque."
      ],
      ja: [
        "新しく3言語に対応：フランス語、日本語、韓国語。ウェブサイトと同じ9言語になりました。",
        "最初の15分間のガイド付きチュートリアル：9つの目標と、それぞれの報酬。",
        "チェーンソー：斧よりはるかに速く切れます。燃料とチェーンオイルを消費し、チェーンは作業台でヤスリを使って研ぎます。",
        "林業用トレーラーとグラップルクレーン付きのトラクター：遠くの丸太の山まで自動で向かい、クレーンで積み込んで集積場まで運びます。",
        "変動する市場：一度に大量に売ると値段が下がり、その後回復します。",
        "四季：季節ごとに価格と乾燥速度が変化。秋は木々が黄金色に、夏は草が枯れます。",
        "環境音：鳥のさえずり、コオロギの声、トタン屋根に当たる雨音。",
        "アクセシビリティ：キー割り当ての変更、文字サイズ、色覚サポートモード、カメラの揺れを抑えるオプション。",
        "ベルトコンベア、段階的な薪づくり、袋詰め機、メンテナンス（刃の切れ味、消耗品、故障）、計量器付きトラック、フォークリフト、人員（作業員）、そしてよりリアルなグラフィック（シート、濡れた木材、霧、道）。",
        "容量が小さくなりました：テクスチャを圧縮しています。",
        "工場系ゲームのようなベルトコンベア：1回目のクリックで始点、2回目で終点。支払い前に全体が緑か赤のゴーストで表示され、区間数・メートル・費用がわかります。直線モードと90°コーナーモードがあり、機械の箱、他のベルト、販売口、薪置き場、袋詰め機、ボイラーに自動で接続します。",
        "建物の上でXを2回押すとメニューが開き、無料で配置し直すか売却できます（75%返却）。",
        "ベルトの改良：半径2 mの本物のカーブと回転するローラー、最大5 mの区間ごとに支払い、お金が足りないときは琥珀色のゴースト、製品フィルター付きの合流器と分岐器、スロープ付きの高架ベルト、販売口のカウンター、詰まりや電力不足の警告、積載量に応じた音。",
        "バンドソー製材所を作り直し：歩いて中に入れます。のこぎり台車は手で押し（ハンドルでEを長押し、1往復で板1枚）、「自動製材所」アップグレードか作業員がいれば自動で動きます。背板は横に積まれ、停止中の機械には看板が出ます。",
        "縦型薪割り機：くさびが下りて丸太を4つに割り、割れた木が倒れて木くずが飛びます。",
        "薪割り台：割った薪は横のパレットに置かれ、Eで回収するかベルトで売店へ送れます。"
      ],
      ko: [
        "새 언어 3개: 프랑스어, 일본어, 한국어. 이제 웹사이트와 같은 9개 언어입니다.",
        "처음 15분을 위한 안내 튜토리얼: 목표 9개, 목표마다 보상.",
        "전기톱: 도끼보다 훨씬 빨리 자릅니다. 휘발유와 체인 오일을 쓰고, 체인은 작업대에서 줄로 갈아야 합니다.",
        "임업용 트레일러와 집게 크레인이 달린 트랙터: 먼 통나무 더미까지 알아서 가서 크레인으로 싣고 통나무를 야적장으로 가져옵니다.",
        "살아 있는 시장: 한꺼번에 많이 팔면 가격이 내려갔다가 다시 회복됩니다.",
        "계절: 가격과 건조 속도가 달라지고, 가을에는 나무가 금빛으로, 여름에는 풀이 마릅니다.",
        "환경음: 새소리, 귀뚜라미 소리, 양철 지붕에 떨어지는 빗소리.",
        "접근성: 키 재지정, 글자 크기, 색각 이상 모드, 카메라 움직임 줄이기 옵션.",
        "컨베이어 벨트, 단계별 장작 작업, 포장기, 유지 보수(날 상태, 소모품, 고장), 계량대 트럭, 지게차, 인력(일꾼), 더 사실적인 그래픽(방수포, 젖은 나무, 안개, 길).",
        "게임 용량 감소: 텍스처를 압축했습니다.",
        "공장 게임 같은 컨베이어 벨트: 한 번 클릭하면 시작점, 다시 클릭하면 끝점. 결제 전에 전체 구간이 초록색 또는 빨간색 미리보기로 구간 수, 미터, 비용과 함께 표시되며, 직선 모드와 90° 꺾임 모드가 있고, 기계 상자, 다른 벨트, 판매구, 장작 창고, 포장기, 보일러에 자동으로 연결됩니다.",
        "구조물 위에서 X를 두 번 누르면 메뉴가 열려 무료로 다시 배치하거나 판매할 수 있습니다 (75% 환급).",
        "벨트 개선: 반지름 2 m의 실제 곡선과 돌아가는 롤러, 최대 5 m 구간을 하나씩 결제, 돈이 부족하면 호박색 미리보기, 제품 필터가 있는 합류기와 분기기, 경사로가 있는 고가 벨트, 판매구 카운터, 벨트 막힘·전원 없음 경고, 적재량에 따라 달라지는 소리.",
        "다시 만든 띠톱 제재소: 걸어서 들어갈 수 있고, 톱 대차를 손으로 밀거나(손잡이에서 E를 누르고 있으면 한 번 지날 때마다 판재 1장) \"자동 제재소\" 업그레이드나 작업자로 자동 운전합니다. 피죽은 옆에 쌓이고 멈춘 기계에는 안내판이 뜹니다.",
        "수직 장작 패기 기계: 쐐기가 내려와 통나무를 네 조각으로 쪼개고, 조각이 넘어지며 나뭇조각이 튑니다.",
        "장작 패기 받침대: 쪼갠 장작은 옆 팔레트에 쌓이고, E로 모으거나 벨트로 키오스크에 보냅니다."
      ]
    }
  },
  {
    id: "Beta 0.13",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar", fr: "Jouable", ja: "プレイ可能", ko: "플레이 가능" },
    notes: {
      es: [
        "Cuadrilla de tronzado: trabajadores que se ven en el mapa caminan hasta las pilas, tronzan y traen los troncos al hombro (Peón y Cuadrilla ahora son una sola investigación).",
        "Centro de Investigación por dentro: se entra, tiene ventanas de vidrio y un laboratorio de la madera equipado.",
        "Kiosco: precios en pantallas adentro y un pallet fijo para dejar y sacar materiales (los troncos mojados se secan solos).",
        "Cajas de 30 junto a cada máquina: lo producido queda ahí hasta que lo sacás.",
        "Carreta de mano que te sigue, con su propio lugar de carga (el doble que antes).",
        "Bolsillos y cinturón: hasta 7 espacios en la barra rápida.",
        "Pozos con agua en el Cuadrante 3 (bomba y guinche) y una cantera en terrazas en el Cuadrante 4.",
        "Aserradero y playa de clasificación rehechos; hachazo en arco desde el hombro.",
        "Música ambiental tranquila con una radio para prenderla o apagarla, sonido nuevo del hachazo, y no llueve bajo techo.",
        "Farolas: 1 al empezar, 1,5 W cada una. Gráficos en Ultra de entrada cuando la PC lo permite."
      ],
      en: [
        "Chopping crew: workers you can see on the map walk to the piles, chop and carry the logs back on their shoulders (Worker and Crew are now a single research).",
        "Research Center interior: you can walk in, with glass windows and a fully equipped wood lab.",
        "Kiosk: prices on screens inside and a fixed pallet to drop off and pick up materials (wet logs dry on their own).",
        "Crates of 30 next to each machine: output stays there until you take it.",
        "A hand cart that follows you, with its own cargo space (twice as much as before).",
        "Pockets and a belt: up to 7 quick bar slots.",
        "Water wells in Quadrant 3 (pump and winch) and a terraced quarry in Quadrant 4.",
        "Rebuilt sawmill and sorting yard; the axe swing now arcs from the shoulder.",
        "Calm ambient music with a radio to turn it on or off, a new axe sound, and no rain under roofs.",
        "Street lamps: 1 at the start, 1.5 W each. Ultra graphics by default when your PC can handle it."
      ],
      pt: [
        "Equipe de corte: trabalhadores visíveis no mapa caminham até as pilhas, cortam e trazem os troncos no ombro (Peão e Equipe agora são uma só pesquisa).",
        "Centro de Pesquisa por dentro: dá para entrar, com janelas de vidro e um laboratório da madeira equipado.",
        "Quiosque: preços em telas lá dentro e um pallet fixo para deixar e retirar materiais (troncos molhados secam sozinhos).",
        "Caixas de 30 ao lado de cada máquina: a produção fica ali até você retirar.",
        "Carrinho de mão que te segue, com seu próprio espaço de carga (o dobro de antes).",
        "Bolsos e cinto: até 7 espaços na barra rápida.",
        "Poços com água no Quadrante 3 (bomba e guincho) e uma pedreira em terraços no Quadrante 4.",
        "Serraria e pátio de classificação refeitos; machadada em arco a partir do ombro.",
        "Música ambiente tranquila com um rádio para ligar ou desligar, som novo da machadada, e não chove sob teto.",
        "Postes de luz: 1 no início, 1,5 W cada. Gráficos em Ultra por padrão quando o PC aguenta."
      ],
      zh: [
        "伐木队：地图上可见的工人会走到原木堆，砍料后把原木扛回来（雇工和伐木队现在合并为同一项研究）。",
        "研究中心内部：可以进入，有玻璃窗和设备齐全的木材实验室。",
        "小卖部：室内屏幕显示价格，并有固定托盘用于存放和取出材料（湿原木会自行晾干）。",
        "每台机器旁有 30 格箱子：产出会留在那里，直到你取走。",
        "会跟着你走的手推车，有自己的装载空间（是以前的两倍）。",
        "口袋和腰带：快捷栏最多 7 格。",
        "第 3 区有带水的井（水泵和绞车），第 4 区有阶梯式采石场。",
        "锯木厂和分拣场重做；斧头从肩部挥出弧线。",
        "安静的环境音乐，可用收音机开关；新的斧头音效；屋檐下不会淋雨。",
        "路灯：开局 1 盏，每盏 1.5 W。电脑性能允许时默认使用超高画质。"
      ],
      ru: [
        "Бригада рубщиков: рабочие, которых видно на карте, идут к штабелям, рубят и приносят брёвна на плече («Рабочий» и «Бригада» теперь одно исследование).",
        "Исследовательский центр изнутри: в него можно зайти, есть стеклянные окна и оборудованная лаборатория древесины.",
        "Киоск: цены на экранах внутри и постоянный поддон, чтобы оставлять и забирать материалы (мокрые брёвна сохнут сами).",
        "Ящики на 30 у каждой машины: продукция лежит там, пока вы её не заберёте.",
        "Ручная тележка, которая следует за вами, со своим местом для груза (вдвое больше, чем раньше).",
        "Карманы и пояс: до 7 ячеек на панели быстрого доступа.",
        "Колодцы с водой в секторе 3 (насос и лебёдка) и террасный карьер в секторе 4.",
        "Переделаны лесопилка и сортировочная площадка; удар топором идёт дугой от плеча.",
        "Спокойная фоновая музыка с радио, чтобы её включать и выключать, новый звук удара топора, под крышей дождь не идёт.",
        "Фонари: 1 в начале, по 1,5 Вт каждый. Графика Ultra по умолчанию, если ПК позволяет."
      ],
      de: [
        "Holzfällertrupp: Arbeiter, die man auf der Karte sieht, gehen zu den Stapeln, hacken und tragen die Stämme auf der Schulter zurück (Arbeiter und Trupp sind jetzt eine einzige Forschung).",
        "Forschungszentrum von innen: Man kann hineingehen, mit Glasfenstern und einem ausgestatteten Holzlabor.",
        "Kiosk: Preise auf Bildschirmen drinnen und eine feste Palette zum Abladen und Abholen von Material (nasse Stämme trocknen von selbst).",
        "Kisten für 30 neben jeder Maschine: Die Produktion bleibt dort, bis du sie herausnimmst.",
        "Ein Handkarren, der dir folgt, mit eigenem Laderaum (doppelt so viel wie vorher).",
        "Taschen und Gürtel: bis zu 7 Plätze in der Schnellleiste.",
        "Wasserbrunnen in Quadrant 3 (Pumpe und Winde) und ein terrassierter Steinbruch in Quadrant 4.",
        "Sägewerk und Sortierplatz neu gebaut; der Axthieb schwingt im Bogen aus der Schulter.",
        "Ruhige Ambient-Musik mit einem Radio zum Ein- und Ausschalten, neuer Axt-Sound, und unter Dächern regnet es nicht.",
        "Straßenlaternen: 1 zu Beginn, je 1,5 W. Ultra-Grafik standardmäßig, wenn der PC es schafft."
      ],
      fr: [
        "Équipe de tronçonnage : des ouvriers visibles sur la carte marchent jusqu'aux piles, coupent et rapportent les troncs sur l'épaule (Ouvrier et Équipe ne forment plus qu'une seule recherche).",
        "Intérieur du Centre de recherche : on peut y entrer, avec des fenêtres vitrées et un laboratoire du bois équipé.",
        "Kiosque : prix affichés sur des écrans à l'intérieur et une palette fixe pour déposer et reprendre des matériaux (les troncs mouillés sèchent tout seuls).",
        "Caisses de 30 à côté de chaque machine : la production y reste jusqu'à ce que vous la récupériez.",
        "Une charrette à bras qui vous suit, avec son propre espace de chargement (deux fois plus qu'avant).",
        "Poches et ceinture : jusqu'à 7 emplacements dans la barre rapide.",
        "Puits d'eau dans le quadrant 3 (pompe et treuil) et une carrière en terrasses dans le quadrant 4.",
        "Scierie et parc de tri refaits ; le coup de hache part de l'épaule en arc.",
        "Musique d'ambiance calme avec une radio pour l'allumer ou l'éteindre, nouveau son de hache, et il ne pleut plus sous les toits.",
        "Lampadaires : 1 au départ, 1,5 W chacun. Graphismes en Ultra par défaut quand le PC le permet."
      ],
      ja: [
        "伐採班：マップ上に見える作業員が丸太の山まで歩き、切り出して丸太を肩に担いで戻ってきます（「作業員」と「作業班」は1つの研究に統合）。",
        "研究センターの内部：中に入れるようになり、ガラス窓と設備の整った木材ラボがあります。",
        "売店：店内の画面に価格を表示。資材を置いたり取ったりできる固定パレットを設置（濡れた丸太は自然に乾きます）。",
        "各機械の横に30個入りの箱：生産物は取り出すまでそこに残ります。",
        "あなたについてくる手押し車。専用の積載スペース付き（以前の2倍）。",
        "ポケットとベルト：クイックバーが最大7枠に。",
        "エリア3に水の出る井戸（ポンプとウインチ）、エリア4に段々状の採石場。",
        "製材所と仕分け場を作り直し、斧は肩から弧を描いて振るようになりました。",
        "ラジオでオン・オフできる穏やかな環境音楽、新しい斧の音、屋根の下では雨に濡れません。",
        "街灯：最初は1本、1本あたり1.5 W。PCの性能が足りればグラフィックは最初からウルトラ。"
      ],
      ko: [
        "벌목 작업반: 지도에 보이는 일꾼들이 통나무 더미로 걸어가 자르고, 통나무를 어깨에 메고 돌아옵니다 (일꾼과 작업반이 하나의 연구로 통합).",
        "연구 센터 내부: 안으로 들어갈 수 있고, 유리창과 장비를 갖춘 목재 연구실이 있습니다.",
        "키오스크: 안쪽 화면에 가격 표시, 자재를 두고 꺼낼 수 있는 고정 팔레트 (젖은 통나무는 저절로 마릅니다).",
        "각 기계 옆 30칸 상자: 생산물은 꺼낼 때까지 그곳에 남습니다.",
        "당신을 따라오는 손수레, 전용 적재 공간 포함 (이전의 두 배).",
        "주머니와 벨트: 퀵바 최대 7칸.",
        "구역 3에 물이 나오는 우물 (펌프와 윈치), 구역 4에 계단식 채석장.",
        "제재소와 분류장 재제작, 도끼질이 어깨에서 호를 그리며 나갑니다.",
        "라디오로 켜고 끌 수 있는 잔잔한 배경 음악, 새로운 도끼 소리, 지붕 아래에서는 비를 맞지 않습니다.",
        "가로등: 시작 시 1개, 개당 1.5 W. PC 사양이 되면 그래픽이 기본으로 울트라."
      ]
    }
  },
  {
    id: "Beta 0.12 Build 3",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar", fr: "Jouable", ja: "プレイ可能", ko: "플레이 가능" },
    notes: {
      es: [
        "Caballete de descortezar: el tronco pelado vale más y se seca enseguida; la corteza se vende o se quema en la caldera.",
        "Aserradero con rodillos: se empuja a mano o con cinta motorizada y carga automática.",
        "Playa de clasificación con tres corrales por diámetro, que da +15 % a tablas y kits.",
        "Los edificios se pueden mover y desarmar (devuelve el 75 %), y las zonas prohibidas se ven en rojo al colocar.",
        "Tobogán por la barranca y malacate con cable que sube los troncos.",
        "Pedidos de vecinos en un tablón del Kiosco, con premio, reputación y pedidos grandes.",
        "Peones contratables que caminan a las pilas, tronzan y vuelven con troncos al hombro."
      ],
      en: [
        "Debarking trestle: peeled logs are worth more and dry right away; the bark can be sold or burned in the boiler.",
        "Roller sawmill: push logs by hand or use a motorized belt with automatic loading.",
        "Sorting yard with three pens by diameter, giving +15% to boards and kits.",
        "Buildings can be moved and dismantled (75% refund), and forbidden zones show in red while placing.",
        "A log slide down the slope and a cable winch that hauls logs up.",
        "Neighbor orders on a board at the Kiosk, with rewards, reputation and big orders.",
        "Hireable workers who walk to the piles, chop and come back with logs on their shoulders."
      ],
      pt: [
        "Cavalete de descascar: o tronco descascado vale mais e seca na hora; a casca é vendida ou queimada na caldeira.",
        "Serraria com roletes: empurra-se à mão ou com esteira motorizada e carga automática.",
        "Pátio de classificação com três currais por diâmetro, que dá +15% a tábuas e kits.",
        "As construções podem ser movidas e desmontadas (devolve 75%), e as zonas proibidas aparecem em vermelho ao posicionar.",
        "Tobogã pela ribanceira e guincho com cabo que sobe os troncos.",
        "Pedidos dos vizinhos num quadro do Quiosque, com prêmio, reputação e pedidos grandes.",
        "Peões contratáveis que caminham até as pilhas, cortam e voltam com troncos no ombro."
      ],
      zh: [
        "剥皮架：剥皮原木更值钱且立刻变干；树皮可以出售或在锅炉里烧掉。",
        "滚轮锯木厂：可以手推，也可以用电动传送带自动上料。",
        "按直径分为三个围栏的分拣场，木板和套件价格 +15%。",
        "建筑可以移动和拆除（返还 75%），放置时禁止区域显示为红色。",
        "沿山坡的滑道，以及用钢缆把原木拉上来的绞盘。",
        "小卖部的告示板上有邻居订单，带奖励、声望和大订单。",
        "可雇佣的工人会走到原木堆旁砍料，再扛着原木回来。"
      ],
      ru: [
        "Козлы для окорки: окорённое бревно дороже и сразу высыхает; кору можно продать или сжечь в котле.",
        "Лесопилка с роликами: брёвна толкают вручную или подают моторизованной лентой с автозагрузкой.",
        "Сортировочная площадка с тремя загонами по диаметру даёт +15% к доскам и наборам.",
        "Здания можно перемещать и разбирать (возврат 75%), а запретные зоны подсвечиваются красным при установке.",
        "Жёлоб по склону и лебёдка с тросом, которая поднимает брёвна.",
        "Заказы соседей на доске у киоска: награды, репутация и крупные заказы.",
        "Нанимаемые рабочие идут к штабелям, рубят и возвращаются с брёвнами на плече."
      ],
      de: [
        "Entrindungsbock: Geschälte Stämme sind mehr wert und trocknen sofort; die Rinde wird verkauft oder im Kessel verbrannt.",
        "Rollensägewerk: Stämme von Hand schieben oder per motorisiertem Band mit automatischer Beladung.",
        "Sortierplatz mit drei Pferchen nach Durchmesser, gibt +15 % auf Bretter und Bausätze.",
        "Gebäude lassen sich versetzen und abbauen (75 % zurück), Sperrzonen werden beim Platzieren rot angezeigt.",
        "Eine Holzrutsche den Hang hinunter und eine Seilwinde, die Stämme hochzieht.",
        "Aufträge der Nachbarn an einer Tafel am Kiosk, mit Belohnung, Ruf und Großaufträgen.",
        "Anheuerbare Arbeiter gehen zu den Stapeln, hacken und kommen mit Stämmen auf der Schulter zurück."
      ],
      fr: [
        "Chevalet d'écorçage : le tronc écorcé vaut plus et sèche tout de suite ; l'écorce se vend ou se brûle dans la chaudière.",
        "Scierie à rouleaux : on pousse les troncs à la main ou avec un tapis motorisé à chargement automatique.",
        "Parc de tri avec trois enclos par diamètre, qui donne +15 % aux planches et aux kits.",
        "Les bâtiments peuvent être déplacés et démontés (75 % remboursés), et les zones interdites apparaissent en rouge pendant le placement.",
        "Un toboggan le long de la falaise et un treuil à câble qui remonte les troncs.",
        "Commandes des voisins sur un tableau du Kiosque, avec récompenses, réputation et grosses commandes.",
        "Des ouvriers à embaucher qui marchent jusqu'aux piles, coupent et reviennent avec des troncs sur l'épaule."
      ],
      ja: [
        "皮むき台：皮をむいた丸太は高く売れ、すぐに乾きます。樹皮は売るか、ボイラーで燃やせます。",
        "ローラー式製材所：丸太を手で押すか、自動積み込み付きの電動ベルトで送ります。",
        "直径別に3つの囲いがある仕分け場。板材とキットが+15%。",
        "建物を移動・解体できるように（75%返却）。配置中は禁止エリアが赤く表示されます。",
        "崖を下る丸太滑り台と、丸太を引き上げるケーブル式ウインチ。",
        "売店の掲示板に近所の人からの注文。報酬、評判、大口注文あり。",
        "雇える作業員が丸太の山まで歩き、切り出して丸太を肩に担いで戻ってきます。"
      ],
      ko: [
        "껍질 벗기기 작업대: 껍질을 벗긴 통나무는 더 비싸고 바로 마릅니다. 나무껍질은 팔거나 보일러에서 태울 수 있습니다.",
        "롤러 제재소: 통나무를 손으로 밀거나 자동 적재되는 전동 벨트를 사용합니다.",
        "지름별 우리 3개가 있는 분류장, 판재와 키트 +15%.",
        "건물을 옮기고 해체할 수 있으며 (75% 환급), 배치할 때 금지 구역이 빨간색으로 표시됩니다.",
        "절벽을 따라 내려가는 통나무 미끄럼틀과 통나무를 끌어올리는 케이블 윈치.",
        "키오스크 게시판의 이웃 주문: 보상, 평판, 대량 주문.",
        "고용할 수 있는 일꾼들이 통나무 더미로 걸어가 자르고 통나무를 어깨에 메고 돌아옵니다."
      ]
    }
  },
  {
    id: "Beta 0.12 Build 2",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar", fr: "Jouable", ja: "プレイ可能", ko: "플레이 가능" },
    notes: {
      es: [
        "Las manos y brazos de la manivela ahora son los mismos para todo: hacha, troncos, carro y controles.",
        "La manivela da 1 Wh cada 15 s al principio, y los engranajes duplican eso por nivel.",
        "Después de vender, al salir del Kiosco el dron despega con la carga y vuelve vacío.",
        "Tala dirigida: la muesca marca hacia dónde cae el árbol. Antes de caer cruje y tiembla, se inclina despacio y después acelera; al golpear levanta polvo y hojas y sacude la cámara.",
        "Los tocones se sacan a hachazos y dan leña.",
        "El carrito de mano se empuja: cuesta en las subidas, frena fuerte, se vuelca y se endereza, y si vas rápido en bajada se caen troncos.",
        "La válvula de la caldera y la palanca del aserradero se manejan con el mouse.",
        "La tecla Q resalta lo que se puede usar cerca, y hay un cartel fijo con la tecla y la acción."
      ],
      en: [
        "The hands and arms from the crank are now used for everything: hatchet, logs, cart and controls.",
        "The crank gives 1 Wh every 15 s at first, and gears double that per level.",
        "After selling, when you leave the Kiosk the drone takes off with the cargo and comes back empty.",
        "Directional felling: the notch sets where the tree falls. It creaks and shakes, leans slowly, then speeds up; on impact it kicks up dust and leaves and shakes the camera.",
        "Stumps can be chopped out and give firewood.",
        "The hand cart is pushed: it struggles uphill, brakes hard, tips over and can be set upright, and logs fall off if you go fast downhill.",
        "The boiler valve and the sawmill lever are operated with the mouse.",
        "The Q key highlights usable things nearby, and a fixed sign shows the key and the action."
      ],
      pt: [
        "As mãos e braços da manivela agora são os mesmos para tudo: machado, troncos, carrinho e controles.",
        "A manivela dá 1 Wh a cada 15 s no começo, e as engrenagens dobram isso por nível.",
        "Depois de vender, ao sair do Quiosque o drone decola com a carga e volta vazio.",
        "Derrubada dirigida: o entalhe marca para onde a árvore cai. Antes de cair ela range e treme, inclina devagar e depois acelera; ao bater levanta poeira e folhas e sacode a câmera.",
        "Os tocos são arrancados a machadadas e dão lenha.",
        "O carrinho de mão é empurrado: pesa nas subidas, freia forte, tomba e se endireita, e se você descer rápido os troncos caem.",
        "A válvula da caldeira e a alavanca da serraria são operadas com o mouse.",
        "A tecla Q destaca o que pode ser usado por perto, e há uma placa fixa com a tecla e a ação."
      ],
      zh: [
        "手摇曲柄的双手和手臂现在通用于一切：斧头、原木、手推车和各种操作。",
        "手摇曲柄一开始每 15 秒产生 1 Wh，齿轮每升一级翻倍。",
        "卖完货离开小卖部时，无人机会载着货物起飞，然后空着飞回来。",
        "定向伐木：切口决定树倒下的方向。倒下前会嘎吱作响并颤动，先慢慢倾斜再加速；落地时扬起尘土和树叶并震动镜头。",
        "树桩可以用斧头砍掉，并产出柴火。",
        "手推车需要推着走：上坡吃力，刹车很猛，会翻倒也能扶正，下坡太快原木会掉下来。",
        "锅炉阀门和锯木厂拉杆用鼠标操作。",
        "按 Q 键会高亮附近可使用的物品，并有固定提示显示按键和动作。"
      ],
      ru: [
        "Руки от рукоятки теперь используются для всего: топора, брёвен, тачки и управления.",
        "Рукоятка сначала даёт 1 Вт·ч каждые 15 с, а шестерни удваивают это с каждым уровнем.",
        "После продажи, когда вы выходите из киоска, дрон взлетает с грузом и возвращается пустым.",
        "Направленная валка: подпил задаёт, куда упадёт дерево. Перед падением оно трещит и дрожит, медленно кренится, затем ускоряется; при ударе поднимает пыль и листья и трясёт камеру.",
        "Пни можно вырубить топором, они дают дрова.",
        "Ручную тачку нужно толкать: в гору тяжело, тормозит резко, опрокидывается и поднимается, а на быстром спуске брёвна падают.",
        "Вентиль котла и рычаг лесопилки управляются мышью.",
        "Клавиша Q подсвечивает то, что можно использовать рядом, и есть постоянная подсказка с клавишей и действием."
      ],
      de: [
        "Die Hände und Arme der Kurbel werden jetzt für alles genutzt: Beil, Stämme, Karren und Steuerung.",
        "Die Kurbel liefert anfangs 1 Wh alle 15 s, Zahnräder verdoppeln das pro Stufe.",
        "Nach dem Verkauf startet beim Verlassen des Kiosks die Drohne mit der Ladung und kommt leer zurück.",
        "Gezieltes Fällen: Die Kerbe bestimmt, wohin der Baum fällt. Er knarrt und zittert, neigt sich langsam und wird dann schneller; beim Aufprall wirbelt er Staub und Blätter auf und schüttelt die Kamera.",
        "Baumstümpfe lassen sich mit dem Beil entfernen und liefern Brennholz.",
        "Der Handkarren wird geschoben: bergauf schwer, bremst stark, kippt um und lässt sich aufrichten, und bei schneller Talfahrt fallen Stämme herunter.",
        "Das Kesselventil und der Sägewerkshebel werden mit der Maus bedient.",
        "Die Taste Q hebt nutzbare Dinge in der Nähe hervor, und ein festes Schild zeigt Taste und Aktion."
      ],
      fr: [
        "Les mains et les bras de la manivelle servent désormais à tout : hachette, troncs, charrette et commandes.",
        "La manivelle donne 1 Wh toutes les 15 s au début, et les engrenages doublent ce chiffre à chaque niveau.",
        "Après une vente, en sortant du Kiosque, le drone décolle avec la cargaison et revient à vide.",
        "Abattage dirigé : l'entaille décide où tombe l'arbre. Il craque et tremble, penche lentement puis accélère ; à l'impact, il soulève poussière et feuilles et secoue la caméra.",
        "Les souches s'arrachent à coups de hache et donnent du bois de chauffage.",
        "La charrette à bras se pousse : elle peine en montée, freine fort, se renverse et se redresse, et des troncs tombent si vous descendez trop vite.",
        "La vanne de la chaudière et le levier de la scierie se manipulent à la souris.",
        "La touche Q met en évidence ce qui est utilisable à proximité, et un panneau fixe indique la touche et l'action."
      ],
      ja: [
        "クランクの手と腕を、斧・丸太・荷車・操作のすべてで共通に使うようになりました。",
        "クランクは最初15秒ごとに1 Wh、ギアのレベルが上がるごとに倍増します。",
        "売却後、売店を出るとドローンが荷物を積んで飛び立ち、空で戻ってきます。",
        "方向を決めた伐採：受け口で倒れる方向が決まります。倒れる前にきしんで揺れ、ゆっくり傾いてから加速。地面に当たると土ぼこりと葉が舞い、カメラが揺れます。",
        "切り株は斧で掘り起こせ、薪になります。",
        "手押し車は押して運びます：上り坂は重く、ブレーキは強く、横転しても起こせます。下り坂で速すぎると丸太が落ちます。",
        "ボイラーのバルブと製材所のレバーはマウスで操作します。",
        "Qキーで近くの使えるものを強調表示。キーと動作を示す固定の案内も表示されます。"
      ],
      ko: [
        "크랭크의 손과 팔을 이제 도끼, 통나무, 수레, 조작 등 모든 곳에 사용합니다.",
        "크랭크는 처음에 15초마다 1 Wh를 만들고, 기어 레벨마다 두 배가 됩니다.",
        "판매 후 키오스크를 나서면 드론이 화물을 싣고 이륙했다가 빈 채로 돌아옵니다.",
        "방향 벌목: 홈을 파는 위치로 나무가 쓰러질 방향이 정해집니다. 쓰러지기 전 삐걱이며 떨리고, 천천히 기울다가 가속하며, 땅에 부딪히면 먼지와 잎이 날리고 카메라가 흔들립니다.",
        "그루터기는 도끼로 파낼 수 있고 장작이 됩니다.",
        "손수레는 밀어서 움직입니다: 오르막은 힘들고, 브레이크는 세며, 넘어지면 다시 세울 수 있고, 내리막을 빨리 달리면 통나무가 떨어집니다.",
        "보일러 밸브와 제재소 레버는 마우스로 조작합니다.",
        "Q 키로 주변의 사용 가능한 물건을 강조하고, 키와 동작을 알려 주는 고정 안내가 표시됩니다."
      ]
    }
  },
  {
    id: "Beta 0.12",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar", fr: "Jouable", ja: "プレイ可能", ko: "플레이 가능" },
    notes: {
      es: [
        "Barra rápida de 4 espacios y un hacha clavada en un tocón que hay que agarrar. Al principio sale 1 tronco por golpe.",
        "Transporte que se compra: carrito, carretas, carreta a caballo, tractor y camiones.",
        "El Kiosco ahora es una barraca de compra de madera, con terminal de venta, tablón de precios y un dron de carga.",
        "Tótem con las estadísticas y el avance de cada cuadrante.",
        "Pilas triangulares que siguen bajo tierra en una fosa.",
        "Árboles que se pueden talar: caen, dejan troncos en el suelo y no vuelven a aparecer.",
        "Astillas, aserrín y marca del corte al talar, y manivela animada con las manos.",
        "Alambrado entre cuadrantes y un paredón de ladrillo en el borde del mapa.",
        "Centro de Investigación, farolas y banco de baterías realistas. La energía se mide en W y Wh.",
        "Sol, luna con fases, estrellas y sonidos nuevos.",
        "Brazos completos con hombro, codo y antebrazo que se doblan con naturalidad; la manivela se gira parado y con las dos manos.",
        "Tocón de partir leña grande: el hacha se saca y se vuelve a clavar.",
        "Tótem eléctrico con pantalla de estadísticas y cuadrantes al costado del Kiosco.",
        "Se puede entrar al Kiosco, y la terminal de venta está adentro.",
        "Imagen más suave y sin granulado.",
        "Las pilas apoyan sobre la fosa llena de troncos.",
        "Árboles más reales, con raíces, ramas y una copa tupida.",
        "Barra rápida centrada e ícono nuevo del hacha.",
        "Arreglos: no se pueden colocar edificios encima del tótem, del tocón ni de las farolas, y la carga de partidas dañadas es más robusta."
      ],
      en: [
        "4-slot quick bar and a hatchet stuck in a stump that you have to grab. At first you get 1 log per swing.",
        "Buyable transport: hand cart, carts, horse cart, tractor and trucks.",
        "The Kiosk is now a timber yard, with a sales terminal, a price board and a cargo drone.",
        "A totem showing your stats and the progress of each quadrant.",
        "Triangular piles that continue underground in a pit.",
        "Fellable trees: they fall, leave logs on the ground and never grow back.",
        "Wood chips, sawdust and visible cuts when chopping, plus an animated hand crank.",
        "Wire fences between quadrants and a brick wall around the map edge.",
        "Realistic Research Center, street lamps and battery bank. Power is measured in W and Wh.",
        "Sun, moon with phases, stars and new sounds.",
        "Full arms with shoulder, elbow and forearm that bend naturally; you turn the crank standing up with both hands.",
        "A big chopping stump: you pull the hatchet out and stick it back in.",
        "An electric totem with a stats and quadrants screen next to the Kiosk.",
        "You can walk into the Kiosk, and the sales terminal is inside.",
        "Smoother image with no grain.",
        "Piles rest on a pit full of logs.",
        "More realistic trees, with roots, branches and a dense canopy.",
        "Centered quick bar and a new hatchet icon.",
        "Fixes: buildings can't be placed on the totem, the stump or street lamps, and loading damaged saves is more robust."
      ],
      pt: [
        "Barra rápida de 4 espaços e um machado cravado num toco que você precisa pegar. No começo sai 1 tronco por golpe.",
        "Transporte que se compra: carrinho, carroças, carroça a cavalo, trator e caminhões.",
        "O Quiosque agora é uma madeireira de compra, com terminal de venda, quadro de preços e um drone de carga.",
        "Totem com as estatísticas e o progresso de cada quadrante.",
        "Pilhas triangulares que continuam debaixo da terra numa cova.",
        "Árvores que podem ser derrubadas: caem, deixam troncos no chão e não voltam a aparecer.",
        "Lascas, serragem e marca do corte ao golpear, e manivela animada com as mãos.",
        "Alambrado entre quadrantes e um muro de tijolos na borda do mapa.",
        "Centro de Pesquisa, postes de luz e banco de baterias realistas. A energia é medida em W e Wh.",
        "Sol, lua com fases, estrelas e sons novos.",
        "Braços completos com ombro, cotovelo e antebraço que dobram com naturalidade; a manivela é girada em pé e com as duas mãos.",
        "Toco grande de rachar lenha: o machado é retirado e cravado de novo.",
        "Totem elétrico com tela de estatísticas e quadrantes ao lado do Quiosque.",
        "Dá para entrar no Quiosque, e o terminal de venda fica lá dentro.",
        "Imagem mais suave e sem granulação.",
        "As pilhas se apoiam sobre a cova cheia de troncos.",
        "Árvores mais reais, com raízes, galhos e copa densa.",
        "Barra rápida centralizada e novo ícone do machado.",
        "Correções: não dá para colocar construções em cima do totem, do toco nem dos postes, e o carregamento de saves danificados ficou mais robusto."
      ],
      zh: [
        "4 格快捷栏，斧头插在树桩上需要先拔出来。一开始每次挥砍只得到 1 根原木。",
        "可购买的运输工具：手推车、推车、马车、拖拉机和卡车。",
        "小卖部变成了木材收购站，配有售卖终端、价格牌和货运无人机。",
        "显示统计数据和各区域进度的图腾柱。",
        "三角形原木堆，并在地下的坑中继续延伸。",
        "可砍伐的树木：会倒下、在地上留下原木，且不会再长出来。",
        "砍伐时有木屑、锯末和切口痕迹，还有用双手转动的手摇曲柄动画。",
        "区域之间的铁丝网，以及地图边缘的砖墙。",
        "更真实的研究中心、路灯和电池组。电力以 W 和 Wh 计量。",
        "太阳、有月相的月亮、星星以及新音效。",
        "完整的手臂，肩、肘和前臂自然弯曲；站着用双手转动手摇曲柄。",
        "大号劈柴树桩：可以拔出斧头，再重新插回去。",
        "小卖部旁边新增电子图腾柱，带统计和区域进度屏幕。",
        "可以走进小卖部，售卖终端在里面。",
        "画面更柔和，没有噪点。",
        "原木堆坐落在装满原木的坑上。",
        "更真实的树木，有树根、枝干和茂密的树冠。",
        "快捷栏居中，并换上新的斧头图标。",
        "修复：不能再把建筑放在图腾柱、树桩或路灯上，读取损坏存档更稳定。"
      ],
      ru: [
        "Панель быстрого доступа на 4 ячейки и топор, воткнутый в пень, — его нужно взять. Сначала один удар даёт 1 бревно.",
        "Покупной транспорт: тачка, телеги, конная повозка, трактор и грузовики.",
        "Киоск стал лесоскладом с терминалом продажи, доской цен и грузовым дроном.",
        "Тотем со статистикой и прогрессом каждого сектора.",
        "Треугольные штабеля, уходящие под землю в котлован.",
        "Деревья можно рубить: они падают, оставляют брёвна на земле и больше не вырастают.",
        "Щепки, опилки и след разреза при рубке, а также анимированная рукоятка, которую крутят руками.",
        "Сетчатый забор между секторами и кирпичная стена по краю карты.",
        "Реалистичные исследовательский центр, фонари и аккумуляторы. Энергия измеряется в Вт и Вт·ч.",
        "Солнце, луна с фазами, звёзды и новые звуки.",
        "Полноценные руки с плечом, локтем и предплечьем, которые естественно сгибаются; рукоятку крутят стоя двумя руками.",
        "Большая колода для колки дров: топор вынимают и снова вбивают.",
        "Электрический тотем с экраном статистики и секторов рядом с киоском.",
        "В киоск можно зайти, терминал продажи находится внутри.",
        "Более мягкая картинка без зернистости.",
        "Штабеля стоят на котловане, полном брёвен.",
        "Более реалистичные деревья с корнями, ветвями и густой кроной.",
        "Панель быстрого доступа по центру и новый значок топора.",
        "Исправления: здания нельзя ставить на тотем, колоду и фонари, загрузка повреждённых сохранений стала надёжнее."
      ],
      de: [
        "Schnellleiste mit 4 Plätzen und ein Beil, das in einem Baumstumpf steckt und erst gegriffen werden muss. Am Anfang gibt es 1 Stamm pro Schlag.",
        "Kaufbare Transportmittel: Handkarren, Wagen, Pferdewagen, Traktor und Lastwagen.",
        "Der Kiosk ist jetzt ein Holzankauf mit Verkaufsterminal, Preistafel und Lastendrohne.",
        "Ein Totem mit Statistiken und dem Fortschritt jedes Quadranten.",
        "Dreieckige Stapel, die unter der Erde in einer Grube weitergehen.",
        "Fällbare Bäume: Sie stürzen, lassen Stämme am Boden liegen und wachsen nicht nach.",
        "Späne, Sägemehl und sichtbare Schnitte beim Hacken, dazu eine animierte Handkurbel.",
        "Maschendrahtzaun zwischen den Quadranten und eine Backsteinmauer am Kartenrand.",
        "Realistisches Forschungszentrum, Straßenlaternen und Batteriebank. Energie wird in W und Wh gemessen.",
        "Sonne, Mond mit Phasen, Sterne und neue Sounds.",
        "Vollständige Arme mit Schulter, Ellbogen und Unterarm, die sich natürlich beugen; die Kurbel wird im Stehen mit beiden Händen gedreht.",
        "Großer Hackklotz: Das Beil wird herausgezogen und wieder hineingeschlagen.",
        "Elektrisches Totem mit Statistik- und Quadrantenbildschirm neben dem Kiosk.",
        "Man kann den Kiosk betreten, das Verkaufsterminal steht drinnen.",
        "Weicheres Bild ohne Körnung.",
        "Die Stapel liegen auf einer Grube voller Stämme.",
        "Realistischere Bäume mit Wurzeln, Ästen und dichter Krone.",
        "Zentrierte Schnellleiste und neues Beil-Symbol.",
        "Fehlerbehebungen: Gebäude lassen sich nicht mehr auf Totem, Klotz oder Laternen setzen, und beschädigte Spielstände laden robuster."
      ],
      fr: [
        "Barre rapide à 4 emplacements et une hachette plantée dans une souche qu'il faut saisir. Au début, chaque coup donne 1 tronc.",
        "Transport à acheter : brouette, charrettes, charrette à cheval, tracteur et camions.",
        "Le Kiosque est désormais un dépôt d'achat de bois, avec un terminal de vente, un tableau des prix et un drone cargo.",
        "Un totem avec les statistiques et l'avancement de chaque quadrant.",
        "Piles triangulaires qui continuent sous terre dans une fosse.",
        "Arbres abattables : ils tombent, laissent des troncs au sol et ne repoussent jamais.",
        "Copeaux, sciure et entailles visibles en coupant, plus une manivelle animée.",
        "Grillage entre les quadrants et un mur de briques au bord de la carte.",
        "Centre de recherche, lampadaires et banc de batteries réalistes. L'énergie se mesure en W et Wh.",
        "Soleil, lune avec ses phases, étoiles et nouveaux sons.",
        "Bras complets avec épaule, coude et avant-bras qui se plient naturellement ; la manivelle se tourne debout et à deux mains.",
        "Un gros billot de fendage : on retire la hachette et on la replante.",
        "Un totem électrique avec un écran de statistiques et de quadrants à côté du Kiosque.",
        "On peut entrer dans le Kiosque, et le terminal de vente est à l'intérieur.",
        "Image plus douce et sans grain.",
        "Les piles reposent sur une fosse pleine de troncs.",
        "Arbres plus réalistes, avec racines, branches et feuillage dense.",
        "Barre rapide centrée et nouvelle icône de hachette.",
        "Corrections : impossible de placer des bâtiments sur le totem, le billot ou les lampadaires, et le chargement des sauvegardes endommagées est plus robuste."
      ],
      ja: [
        "4枠のクイックバーと、切り株に刺さった手斧（まず手に取る必要あり）。最初は1回の打撃で丸太1本。",
        "購入できる運搬手段：手押し車、荷車、馬車、トラクター、トラック。",
        "売店が木材買取所に。販売端末、価格ボード、貨物ドローン付き。",
        "統計と各エリアの進行状況を表示するトーテム。",
        "地下の穴まで続く三角形の丸太の山。",
        "木を伐採可能に：倒れて地面に丸太を残し、二度と生えてきません。",
        "伐採時の木くず、おがくず、切り口の表現と、アニメーション付きの手回しクランク。",
        "エリア間の金網フェンスと、マップの端のレンガ塀。",
        "リアルな研究センター、街灯、バッテリーバンク。電力は W と Wh で表示。",
        "太陽、満ち欠けする月、星、そして新しいサウンド。",
        "肩・肘・前腕が自然に曲がる腕。クランクは立ったまま両手で回します。",
        "大きな薪割り台：手斧を抜いて、また刺し直せます。",
        "売店の横に、統計とエリアの画面を備えた電子トーテム。",
        "売店の中に入れるようになり、販売端末は店内に。",
        "粒子感のない、より滑らかな映像。",
        "丸太の山が、丸太で満ちた穴の上に載るように。",
        "根、枝、茂った樹冠を持つ、よりリアルな木。",
        "クイックバーを中央に配置し、手斧のアイコンを新しく。",
        "修正：トーテム、薪割り台、街灯の上に建物を置けないように。破損したセーブデータの読み込みもより安定。"
      ],
      ko: [
        "4칸 퀵바와 그루터기에 박힌 손도끼 (먼저 집어야 함). 처음에는 한 번 칠 때 통나무 1개.",
        "구매 가능한 운송 수단: 손수레, 수레, 마차, 트랙터, 트럭.",
        "키오스크가 목재 매입소로 바뀌었습니다: 판매 단말기, 가격표, 화물 드론.",
        "통계와 각 구역의 진행 상황을 보여 주는 토템.",
        "땅속 구덩이까지 이어지는 삼각형 통나무 더미.",
        "벨 수 있는 나무: 쓰러지면 땅에 통나무를 남기고 다시 자라지 않습니다.",
        "벌목 시 나뭇조각, 톱밥, 절단 자국 표현과 애니메이션 손 크랭크.",
        "구역 사이 철망 울타리와 지도 가장자리의 벽돌 담.",
        "사실적인 연구 센터, 가로등, 배터리 뱅크. 전력은 W와 Wh로 측정합니다.",
        "태양, 위상이 바뀌는 달, 별, 새로운 사운드.",
        "어깨, 팔꿈치, 팔뚝이 자연스럽게 굽는 팔. 크랭크는 서서 두 손으로 돌립니다.",
        "커다란 장작 패기 받침대: 손도끼를 뽑았다가 다시 박을 수 있습니다.",
        "키오스크 옆에 통계와 구역 화면이 있는 전자 토템.",
        "키오스크 안으로 들어갈 수 있고, 판매 단말기는 안에 있습니다.",
        "노이즈 없이 더 부드러운 화면.",
        "통나무 더미가 통나무로 가득 찬 구덩이 위에 놓입니다.",
        "뿌리, 가지, 무성한 수관을 가진 더 사실적인 나무.",
        "가운데로 옮긴 퀵바와 새 손도끼 아이콘.",
        "수정: 토템, 받침대, 가로등 위에 건물을 놓을 수 없게 했고, 손상된 세이브 불러오기가 더 안정적입니다."
      ]
    }
  },
  {
    id: "Beta 0.11",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar", fr: "Jouable", ja: "プレイ可能", ko: "플레이 가능" },
    notes: {
      es: [
        "Optimización de rendimiento: el juego corre fluido en PCs con video integrado.",
        "5 niveles de calidad gráfica con detección automática de la PC y una prueba en la pantalla de carga."
      ],
      en: [
        "Performance optimization: the game runs smoothly on PCs with integrated graphics.",
        "5 graphics quality levels with automatic PC detection and a quick test on the loading screen."
      ],
      pt: [
        "Otimização de desempenho: o jogo roda liso em PCs com vídeo integrado.",
        "5 níveis de qualidade gráfica com detecção automática do PC e um teste na tela de carregamento."
      ],
      zh: [
        "性能优化：在集成显卡的电脑上也能流畅运行。",
        "5 档画质，自动检测电脑配置，并在加载画面中进行快速测试。"
      ],
      ru: [
        "Оптимизация: игра плавно работает на ПК со встроенной графикой.",
        "5 уровней качества графики с автоопределением ПК и быстрым тестом на экране загрузки."
      ],
      de: [
        "Leistungsoptimierung: Das Spiel läuft flüssig auf PCs mit integrierter Grafik.",
        "5 Grafikstufen mit automatischer PC-Erkennung und einem kurzen Test im Ladebildschirm."
      ],
      fr: [
        "Optimisation des performances : le jeu tourne de façon fluide sur les PC à graphismes intégrés.",
        "5 niveaux de qualité graphique avec détection automatique du PC et un test rapide sur l'écran de chargement."
      ],
      ja: [
        "パフォーマンス最適化：内蔵グラフィックのPCでも快適に動作。",
        "5段階の画質設定。PCを自動判別し、ロード画面で簡単なテストを実施。"
      ],
      ko: [
        "성능 최적화: 내장 그래픽 PC에서도 부드럽게 실행됩니다.",
        "PC 자동 감지와 로딩 화면의 간단한 테스트를 갖춘 5단계 그래픽 품질."
      ]
    }
  },
  {
    id: "Beta 0.1",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar", fr: "Jouable", ja: "プレイ可能", ko: "플레이 가능" },
    notes: {
      es: [
        "Primer prototipo jugable en primera persona, con las manos visibles.",
        "Tronzado de pilas con la hachita, troncos que ruedan con física y venta en el Kiosco.",
        "Menú principal, guardado de partida y 6 idiomas.",
        "Ajustes de rendimiento gráfico y pantalla de carga cinematográfica."
      ],
      en: [
        "First playable first-person prototype, with visible hands.",
        "Chop log piles with the hatchet, physics-driven rolling logs and selling at the Kiosk.",
        "Main menu, save game and 6 languages.",
        "Graphics performance settings and a cinematic loading screen."
      ],
      pt: [
        "Primeiro protótipo jogável em primeira pessoa, com as mãos visíveis.",
        "Corte de pilhas com a machadinha, troncos que rolam com física e venda no Quiosque.",
        "Menu principal, salvamento de jogo e 6 idiomas.",
        "Configurações de desempenho gráfico e tela de carregamento cinematográfica."
      ],
      zh: [
        "首个可玩的第一人称原型，双手可见。",
        "用小斧头劈砍原木堆，原木会按物理滚落，并可在小卖部出售。",
        "主菜单、存档功能和 6 种语言。",
        "图形性能设置和电影感加载画面。"
      ],
      ru: [
        "Первый играбельный прототип от первого лица с видимыми руками.",
        "Рубка штабелей топориком, брёвна катятся по физике, продажа в киоске.",
        "Главное меню, сохранение игры и 6 языков.",
        "Настройки графики и кинематографичный экран загрузки."
      ],
      de: [
        "Erster spielbarer Prototyp aus der Ego-Perspektive, mit sichtbaren Händen.",
        "Stapel mit dem Beil zerlegen, physikalisch rollende Stämme und Verkauf am Kiosk.",
        "Hauptmenü, Spielstand speichern und 6 Sprachen.",
        "Grafik-Leistungseinstellungen und ein filmischer Ladebildschirm."
      ],
      fr: [
        "Premier prototype jouable à la première personne, avec les mains visibles.",
        "Couper des piles de troncs à la hachette, troncs qui roulent avec la physique et vente au Kiosque.",
        "Menu principal, sauvegarde et 6 langues.",
        "Réglages de performances graphiques et écran de chargement cinématique."
      ],
      ja: [
        "手が見える、初めてのプレイ可能な一人称プロトタイプ。",
        "手斧で丸太の山を切り出し、物理で転がる丸太、売店での販売。",
        "メインメニュー、セーブ機能、6言語対応。",
        "グラフィック性能設定と映画風のロード画面。"
      ],
      ko: [
        "손이 보이는 첫 플레이 가능한 1인칭 프로토타입.",
        "손도끼로 통나무 더미 자르기, 물리로 구르는 통나무, 키오스크 판매.",
        "메인 메뉴, 저장 기능, 6개 언어.",
        "그래픽 성능 설정과 영화 같은 로딩 화면."
      ]
    }
  }
];
