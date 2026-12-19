// Para publicar una versión nueva: agregá un objeto al PRINCIPIO de la lista.
window.VERSIONS = [
  {
    id: "Beta 0.13",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar" },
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
      ]
    }
  },
  {
    id: "Beta 0.12 Build 3",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar" },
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
      ]
    }
  },
  {
    id: "Beta 0.12 Build 2",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar" },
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
      ]
    }
  },
  {
    id: "Beta 0.12",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar" },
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
      ]
    }
  },
  {
    id: "Beta 0.11",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar" },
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
      ]
    }
  },
  {
    id: "Beta 0.1",
    date: "2026-12",
    status: { es: "Jugable", en: "Playable", pt: "Jogável", zh: "可玩", ru: "Играбельна", de: "Spielbar" },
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
      ]
    }
  }
];
