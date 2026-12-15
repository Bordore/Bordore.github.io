// Para publicar una versión nueva: agregá un objeto al PRINCIPIO de la lista.
window.VERSIONS = [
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
