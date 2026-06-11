/**
 * GameHub — 50款3A游戏数据库 v4.0
 * 真实 Steam CDN 高清海报 + 背景 · 史诗视觉
 * 海报: library_600x900_2x (600x900 2x分辨率)
 * 背景: page_bg_generated_v6b (Steam商店页背景)
 * 非Steam游戏使用 IGDB/官方CDN 或高级渐变备选
 */
const STEAM_CDN = "https://cdn.cloudflare.steamstatic.com/steam";

function steamPoster(appid) {
  return STEAM_CDN + "/apps/" + appid + "/library_600x900_2x.jpg";
}
function steamBg(appid) {
  return STEAM_CDN + "/apps/" + appid + "/page_bg_generated_v6b.jpg";
}
function steamHeader(appid) {
  return STEAM_CDN + "/apps/" + appid + "/header.jpg";
}

const gameDatabase = [
  // ── 1-10: 顶流3A ──
  {
    id:"elden_ring", title:"Elden Ring", appid:1245620,
    themeColor:"#C99D4A", glowShadow:"0 0 40px rgba(201,157,74,0.55)",
    rating:9.6, genre:["动作RPG","开放世界","魂系"], price:"$59.99", releaseYear:2022,
    platforms:["PC","PS5","Xbox Series X"],
    description:"FromSoftware与乔治·R·R·马丁联手打造的史诗级开放世界动作RPG。在广袤的「交界地」中，褪色者踏上成为艾尔登之王的旅途。宏大世界、深度战斗、无尽探索——重新定义开放世界游戏的边界。",
    developer:"FromSoftware", publisher:"Bandai Namco"
  },
  {
    id:"cyberpunk_2077", title:"Cyberpunk 2077", appid:1091500,
    themeColor:"#FCEE0A", glowShadow:"0 0 40px rgba(252,238,10,0.55)",
    rating:8.5, genre:["开放世界","RPG","科幻"], price:"$59.99", releaseYear:2020,
    platforms:["PC","PS5","Xbox Series X"],
    description:"在夜之城的霓虹迷宫中书写属于自己的传奇。化身佣兵V，在肉体改造与数字意识之间寻找生存之道。深度角色扮演融合第一人称射击，未来都市的每个角落都藏着故事。",
    developer:"CD Projekt Red", publisher:"CD Projekt"
  },
  {
    id:"red_dead_redemption_2", title:"Red Dead Redemption 2", appid:1174180,
    themeColor:"#C41218", glowShadow:"0 0 40px rgba(196,18,24,0.55)",
    rating:9.7, genre:["开放世界","动作冒险","西部"], price:"$59.99", releaseYear:2018,
    platforms:["PC","PS4","Xbox One"],
    description:"Rockstar倾力打造的西部荒野史诗。亚瑟·摩根与范德林德帮在美国边疆的末路狂奔，开放世界叙事的绝对巅峰。每一寸土地都在讲述一个关于自由、忠诚与救赎的故事。",
    developer:"Rockstar Games", publisher:"Rockstar Games"
  },
  {
    id:"the_witcher_3", title:"The Witcher 3: Wild Hunt", appid:292030,
    themeColor:"#9B9B9B", glowShadow:"0 0 36px rgba(155,155,155,0.45)",
    rating:9.8, genre:["开放世界","RPG","奇幻"], price:"$39.99", releaseYear:2015,
    platforms:["PC","PS4","Xbox One","Switch"],
    description:"利维亚的杰洛特的终极冒险。在饱受战争蹂躏的黑暗奇幻世界中追寻养女希里，每一次抉择都将在广袤大陆上激起连锁反应。次世代级叙事深度，RPG领域难以逾越的丰碑。",
    developer:"CD Projekt Red", publisher:"CD Projekt"
  },
  {
    id:"god_of_war", title:"God of War", appid:1593500,
    themeColor:"#87CEEB", glowShadow:"0 0 36px rgba(135,206,235,0.50)",
    rating:9.6, genre:["动作冒险","剧情","神话"], price:"$49.99", releaseYear:2018,
    platforms:["PC","PS4"],
    description:"奎托斯与儿子阿特柔斯穿越北欧九界的旅程。一镜到底的叙事手法震撼业界，利维坦之斧的每一次挥砍都饱含力与美。父与子的故事在神话背景下展开，重新定义了动作游戏的叙事高度。",
    developer:"Santa Monica Studio", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"the_last_of_us_part1", title:"The Last of Us Part I", appid:1888930,
    themeColor:"#5C7A46", glowShadow:"0 0 36px rgba(92,122,70,0.50)",
    rating:9.5, genre:["动作冒险","生存","剧情"], price:"$59.99", releaseYear:2022,
    platforms:["PC","PS5"],
    description:"后末日世界中人性的光辉。乔尔与艾莉跨越被虫草菌毁灭的美国，在绝望中寻找希望。叙事驱动型游戏的至高标准，每个场景都在无声地讲述关于失去与守护的故事。",
    developer:"Naughty Dog", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"ghost_of_tsushima", title:"Ghost of Tsushima", appid:2215430,
    themeColor:"#E85D26", glowShadow:"0 0 40px rgba(232,93,38,0.52)",
    rating:9.2, genre:["开放世界","动作冒险","武士"], price:"$59.99", releaseYear:2020,
    platforms:["PC","PS4","PS5"],
    description:"蒙古铁骑踏破对马岛，武士境井仁在绝美风光中化身为「战鬼」。黑泽明式的视觉美学、刀刀入肉的剑戟对决、随风指引的探索系统——东方美学与开放世界的完美交响。",
    developer:"Sucker Punch", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"horizon_zero_dawn", title:"Horizon Zero Dawn", appid:1151640,
    themeColor:"#00B4D8", glowShadow:"0 0 40px rgba(0,180,216,0.52)",
    rating:9.1, genre:["开放世界","动作RPG","科幻"], price:"$49.99", releaseYear:2017,
    platforms:["PC","PS4"],
    description:"机械巨兽统治的后启示录世界。年轻猎手亚萝伊用弓箭与智慧对抗金属巨兽，揭开远古文明消亡的真相。独特的机械生态设计、充满策略的狩猎战斗、令人屏息的壮丽景观。",
    developer:"Guerrilla Games", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"horizon_forbidden_west", title:"Horizon Forbidden West", appid:2420110,
    themeColor:"#FF6B35", glowShadow:"0 0 40px rgba(255,107,53,0.52)",
    rating:9.0, genre:["开放世界","动作RPG","科幻"], price:"$69.99", releaseYear:2022,
    platforms:["PS4","PS5"],
    description:"亚萝伊深入禁忌西部，直面更加致命的机械兽群与正在崩塌的生态系统。PS5性能极限之作，水下探索、飞行坐骑、动态光照——技术力与艺术感的双重巅峰。",
    developer:"Guerrilla Games", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"sekiro", title:"Sekiro: Shadows Die Twice", appid:814380,
    themeColor:"#FF6B35", glowShadow:"0 0 40px rgba(255,107,53,0.52)",
    rating:9.3, genre:["动作冒险","忍者","魂系"], price:"$59.99", releaseYear:2019,
    platforms:["PC","PS4","Xbox One"],
    description:"独臂忍者只狼在战国日本的刀剑传奇。精准格挡、忍义手义肢、立体钩索移动——刀剑交锋的极致快感。2019年TGA年度游戏，重新定义了动作游戏的节奏与深度。",
    developer:"FromSoftware", publisher:"Activision"
  },

  // ── 11-20 ──
  {
    id:"dark_souls_3", title:"Dark Souls III", appid:374320,
    themeColor:"#B8860B", glowShadow:"0 0 36px rgba(184,134,11,0.55)",
    rating:9.2, genre:["动作RPG","黑暗奇幻","魂系"], price:"$59.99", releaseYear:2016,
    platforms:["PC","PS4","Xbox One"],
    description:"传火之旅的终章。在洛斯里克王国的废墟中迎战史诗级Boss——无名王者、奴隶骑士盖尔、薪王们的化身。魂系列集大成之作，黑暗奇幻美学的终极表达。",
    developer:"FromSoftware", publisher:"Bandai Namco"
  },
  {
    id:"death_stranding", title:"Death Stranding", appid:1850570,
    themeColor:"#FF6A13", glowShadow:"0 0 36px rgba(255,106,19,0.52)",
    rating:8.8, genre:["开放世界","科幻","独特"], price:"$59.99", releaseYear:2019,
    platforms:["PC","PS4","PS5"],
    description:"小岛秀夫打造的全新类型——「链结」游戏。山姆·波特·布里吉斯背负着人类最后的希望，在破碎的美国大陆上徒步穿行。每一次跋涉都是关于孤独与连接的哲学思考。",
    developer:"Kojima Productions", publisher:"505 Games"
  },
  {
    id:"ff7_remake", title:"Final Fantasy VII Remake", appid:1462040,
    themeColor:"#00FFFF", glowShadow:"0 0 40px rgba(0,255,255,0.55)",
    rating:9.1, genre:["JRPG","动作","剧情"], price:"$69.99", releaseYear:2020,
    platforms:["PC","PS4","PS5"],
    description:"传奇RPG的重生。克劳德与雪崩组织在米德加的反抗史诗。即时与指令融合的战斗系统、令人落泪的角色刻画、管弦与电子交织的震撼配乐——经典在新世代完美涅槃。",
    developer:"Square Enix", publisher:"Square Enix"
  },
  {
    id:"ff16", title:"Final Fantasy XVI", appid:2515020,
    themeColor:"#DC143C", glowShadow:"0 0 40px rgba(220,20,60,0.55)",
    rating:8.7, genre:["动作RPG","黑暗奇幻","剧情"], price:"$69.99", releaseYear:2023,
    platforms:["PS5"],
    description:"克莱夫·罗斯菲尔德的复仇史诗。系列首次全面转向动作化战斗，召唤兽大战气势磅礴。暗黑成人向叙事、流畅的实时战斗切换、PS5极限性能呈现的视觉奇观。",
    developer:"Square Enix", publisher:"Square Enix"
  },
  {
    id:"spider_man_2", title:"Marvel's Spider-Man 2", appid:2651280,
    themeColor:"#E82127", glowShadow:"0 0 40px rgba(232,33,39,0.55)",
    rating:9.3, genre:["开放世界","动作冒险","超级英雄"], price:"$69.99", releaseYear:2023,
    platforms:["PS5"],
    description:"彼得·帕克与迈尔斯·莫拉莱斯双蛛联手。毒液共生体的黑暗诱惑、纽约市区的极速摆荡、无缝切换双主角——超级英雄游戏的绝对标杆。",
    developer:"Insomniac Games", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"gta5", title:"Grand Theft Auto V", appid:271590,
    themeColor:"#4CAF50", glowShadow:"0 0 40px rgba(76,175,80,0.52)",
    rating:9.7, genre:["开放世界","动作冒险","犯罪"], price:"$29.99", releaseYear:2013,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],
    description:"史上最畅销娱乐产品之一。三主角无缝切换、洛圣都的鲜活世界、GTA Online的持续进化——跨越三个主机世代的传奇，定义了开放世界游戏的商业与文化高度。",
    developer:"Rockstar North", publisher:"Rockstar Games"
  },
  {
    id:"re4_remake", title:"Resident Evil 4 Remake", appid:2050650,
    themeColor:"#8B0000", glowShadow:"0 0 36px rgba(139,0,0,0.55)",
    rating:9.3, genre:["生存恐怖","动作","重制"], price:"$59.99", releaseYear:2023,
    platforms:["PC","PS4","PS5","Xbox Series X"],
    description:"生化危机4的完全重制。里昂·肯尼迪深入西班牙村庄营救总统女儿。越肩视角射击的起源之作，在现代技术下焕发新生。教科书级别的重制——保留经典灵魂，重构游戏体验。",
    developer:"Capcom", publisher:"Capcom"
  },
  {
    id:"re_village", title:"Resident Evil Village", appid:1196590,
    themeColor:"#708090", glowShadow:"0 0 34px rgba(112,128,144,0.45)",
    rating:8.8, genre:["生存恐怖","第一人称","动作"], price:"$39.99", releaseYear:2021,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],
    description:"伊森·温特斯为救回女儿深入神秘村庄。四大贵族各具特色的恐怖领域、迪米特雷斯库城堡的压迫氛围、令人窒息的逃生与反击——生化危机系列最富野心的叙事实验。",
    developer:"Capcom", publisher:"Capcom"
  },
  {
    id:"ac_valhalla", title:"Assassin's Creed Valhalla", appid:2208920,
    themeColor:"#1E90FF", glowShadow:"0 0 36px rgba(30,144,255,0.50)",
    rating:8.2, genre:["开放世界","动作RPG","历史"], price:"$59.99", releaseYear:2020,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],
    description:"维京首领艾沃尔带领氏族从挪威远赴英格兰。建立定居点、结盟撒克逊王国、在暗影中执行刺客任务。北欧神话与历史叙事的宏大交织。",
    developer:"Ubisoft Montreal", publisher:"Ubisoft"
  },
  {
    id:"baldurs_gate_3", title:"Baldur's Gate 3", appid:1086940,
    themeColor:"#FFD700", glowShadow:"0 0 40px rgba(255,215,0,0.55)",
    rating:9.8, genre:["CRPG","奇幻","回合制"], price:"$59.99", releaseYear:2023,
    platforms:["PC","PS5","Xbox Series X"],
    description:"2023年TGA年度游戏。基于D&D第五版规则的史诗级角色扮演。无与伦比的玩家自由度——你几乎可以做任何想象得到的事情。Larian Studios用六年时间打磨的CRPG盛宴。",
    developer:"Larian Studios", publisher:"Larian Studios"
  },

  // ── 21-30 ──
  {
    id:"hogwarts_legacy", title:"Hogwarts Legacy", appid:990080,
    themeColor:"#6B3FA0", glowShadow:"0 0 40px rgba(107,63,160,0.55)",
    rating:8.6, genre:["开放世界","动作RPG","魔法"], price:"$59.99", releaseYear:2023,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"],
    description:"在19世纪的霍格沃茨创造属于自己的巫师传奇。探索禁林、学习咒语、驯服神奇生物。哈利·波特世界观下最完整的游戏化呈现，每个角落都充满魔法世界的细节与惊喜。",
    developer:"Avalanche Software", publisher:"Warner Bros. Games"
  },
  {
    id:"starfield", title:"Starfield", appid:1716740,
    themeColor:"#FF6B35", glowShadow:"0 0 36px rgba(255,107,53,0.48)",
    rating:8.1, genre:["开放世界","RPG","太空科幻"], price:"$69.99", releaseYear:2023,
    platforms:["PC","Xbox Series X"],
    description:"Bethesda倾力25年打造的星际RPG。千颗星球等待探索，自定义飞船自由航行。在浩瀚宇宙中定义自己的星际冒险——是探险家、走私者、还是星际牛仔，一切由你决定。",
    developer:"Bethesda Game Studios", publisher:"Bethesda Softworks"
  },
  {
    id:"doom_eternal", title:"DOOM Eternal", appid:782330,
    themeColor:"#FF0000", glowShadow:"0 0 40px rgba(255,0,0,0.58)",
    rating:9.0, genre:["第一人称射击","动作","科幻"], price:"$39.99", releaseYear:2020,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"],
    description:"毁灭战士再度归来，更快更暴力的FPS战斗交响曲。弹药、护甲、生命值——三位一体的资源循环战斗系统。在地狱大军中杀出血路，金属配乐与血浆四溅的视听盛宴。",
    developer:"id Software", publisher:"Bethesda Softworks"
  },
  {
    id:"halo_infinite", title:"Halo Infinite", appid:1240440,
    themeColor:"#52B848", glowShadow:"0 0 36px rgba(82,184,72,0.52)",
    rating:8.3, genre:["第一人称射击","开放世界","科幻"], price:"$59.99", releaseYear:2021,
    platforms:["PC","Xbox One","Xbox Series X"],
    description:"士官长在Zeta光环上的全新篇章。系列首次引入半开放世界设计，钩爪系统彻底革新战斗与移动方式。经典Halo枪战手感与现代开放世界探索的巧妙融合。",
    developer:"343 Industries", publisher:"Xbox Game Studios"
  },
  {
    id:"gears_5", title:"Gears 5", appid:1097840,
    themeColor:"#0078D4", glowShadow:"0 0 36px rgba(0,120,212,0.52)",
    rating:8.5, genre:["第三人称射击","动作","科幻"], price:"$39.99", releaseYear:2019,
    platforms:["PC","Xbox One","Xbox Series X"],
    description:"凯特·迪亚兹揭开自身身世之谜。半开放世界关卡为经典掩体射击注入全新活力。链锯枪的咆哮、完美的掩体滑步、震撼的巨型Boss战——战争机器系列最富野心的一作。",
    developer:"The Coalition", publisher:"Xbox Game Studios"
  },
  {
    id:"forza_horizon_5", title:"Forza Horizon 5", appid:1551360,
    themeColor:"#FF107B", glowShadow:"0 0 40px rgba(255,16,123,0.55)",
    rating:9.3, genre:["竞速","开放世界","模拟"], price:"$59.99", releaseYear:2021,
    platforms:["PC","Xbox One","Xbox Series X"],
    description:"驰骋在墨西哥的壮丽风光之中。数百辆精心建模的赛车、动态季节与天气系统、丰富多彩的竞速节日活动。当之无愧的开放世界赛车之王，驾驶爱好者的终极游乐场。",
    developer:"Playground Games", publisher:"Xbox Game Studios"
  },
  {
    id:"returnal", title:"Returnal", appid:1649240,
    themeColor:"#8A2BE2", glowShadow:"0 0 36px rgba(138,43,226,0.50)",
    rating:8.7, genre:["Roguelike","第三人称射击","科幻"], price:"$69.99", releaseYear:2021,
    platforms:["PC","PS5"],
    description:"宇航员塞勒涅在外星遗迹中无限循环。Roguelike机制与弹幕射击的完美结合，PS5 DualSense手柄触觉反馈的标杆演示。每一次死亡都是叙事的推进。",
    developer:"Housemarque", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"ratchet_and_clank", title:"Ratchet & Clank: Rift Apart", appid:1895880,
    themeColor:"#FF8C00", glowShadow:"0 0 40px rgba(255,140,0,0.52)",
    rating:8.9, genre:["平台动作","射击","家庭"], price:"$69.99", releaseYear:2021,
    platforms:["PC","PS5"],
    description:"利用PS5超高速SSD实现次元瞬间穿越。瑞奇与蕾薇特在多彩的平行宇宙中阻止邪恶博士。皮克斯级别的画面表现力、丝滑的武器切换、充满想象力的关卡设计。",
    developer:"Insomniac Games", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"control", title:"Control", appid:870780,
    themeColor:"#DC143C", glowShadow:"0 0 36px rgba(220,20,60,0.55)",
    rating:8.6, genre:["动作冒险","超自然","科幻"], price:"$39.99", releaseYear:2019,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],
    description:"联邦控制局局长杰西·法登探索太古屋的诡异走廊。超能力投掷、浮空冲刺、意念护盾——战斗如同舞蹈。新怪谭（New Weird）文学风格在游戏媒介中的极致呈现。",
    developer:"Remedy Entertainment", publisher:"505 Games"
  },
  {
    id:"alan_wake_2", title:"Alan Wake 2", appid:2324650,
    themeColor:"#2F4F4F", glowShadow:"0 0 34px rgba(47,79,79,0.45)",
    rating:9.1, genre:["生存恐怖","心理惊悚","剧情"], price:"$59.99", releaseYear:2023,
    platforms:["PC","PS5","Xbox Series X"],
    description:"作家艾伦·韦克与FBI探员萨加·安德森的双线叙事。光明与黑暗的二元世界、真人影像与游戏渲染的无缝融合。Remedy宇宙的恐怖杰作，TGA年度游戏提名。",
    developer:"Remedy Entertainment", publisher:"Epic Games Publishing"
  },

  // ── 31-40 ──
  {
    id:"dead_space_remake", title:"Dead Space Remake", appid:1693980,
    themeColor:"#00BFFF", glowShadow:"0 0 40px rgba(0,191,255,0.52)",
    rating:9.0, genre:["生存恐怖","科幻","重制"], price:"$69.99", releaseYear:2023,
    platforms:["PC","PS5","Xbox Series X"],
    description:"艾萨克·克拉克重返石村号。完全重制的科幻恐怖经典——策略性截肢战斗、无UI的沉浸式交互、令人窒息的幽闭空间音效。恐怖游戏的金标准在现代技术下全面进化。",
    developer:"Motive Studio", publisher:"Electronic Arts"
  },
  {
    id:"armored_core_6", title:"Armored Core VI", appid:1888160,
    themeColor:"#FF4500", glowShadow:"0 0 40px rgba(255,69,0,0.55)",
    rating:8.7, genre:["机甲动作","射击","科幻"], price:"$59.99", releaseYear:2023,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],
    description:"FromSoftware经典机甲系列重生。高度自由的机甲定制——从头到脚、从武器到推进器，数千种零件搭配。立体高速战斗、令人沉醉的组装乐趣、机甲浪漫的终极表达。",
    developer:"FromSoftware", publisher:"Bandai Namco"
  },
  {
    id:"nier_automata", title:"NieR: Automata", appid:524220,
    themeColor:"#F5F5F5", glowShadow:"0 0 34px rgba(245,245,245,0.42)",
    rating:9.2, genre:["动作RPG","科幻","哲学"], price:"$39.99", releaseYear:2017,
    platforms:["PC","PS4","Xbox One","Switch"],
    description:"2B与9S在机械生命体与人类的代理战争中探寻存在的意义。横尾太郎的哲学叙事巅峰，白金工作室流畅至极的动作设计，以及那首永恒的《Weight of the World》。",
    developer:"PlatinumGames", publisher:"Square Enix"
  },
  {
    id:"monster_hunter_world", title:"Monster Hunter: World", appid:582010,
    themeColor:"#7CFC00", glowShadow:"0 0 36px rgba(124,252,0,0.48)",
    rating:9.1, genre:["动作RPG","狩猎","合作"], price:"$29.99", releaseYear:2018,
    platforms:["PC","PS4","Xbox One"],
    description:"在新大陆的无缝生态系统中狩猎巨型怪物。从大剑到操虫棍，十四种武器各具深度。Capcom史上最畅销作品，与好友并肩狩猎的极致合作体验。",
    developer:"Capcom", publisher:"Capcom"
  },
  {
    id:"persona_5_royal", title:"Persona 5 Royal", appid:1687950,
    themeColor:"#FF0000", glowShadow:"0 0 40px rgba(255,0,0,0.58)",
    rating:9.5, genre:["JRPG","校园","回合制"], price:"$59.99", releaseYear:2020,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"],
    description:"心之怪盗团在扭曲的认知宫殿中改心除恶。时尚到极致的UI设计、令人上瘾的日常与战斗循环、酸爵士风格的原声音乐。日式RPG在21世纪的最强音。",
    developer:"Atlus", publisher:"Sega"
  },
  {
    id:"yakuza_like_a_dragon", title:"Yakuza: Like a Dragon", appid:1235140,
    themeColor:"#DC143C", glowShadow:"0 0 36px rgba(220,20,60,0.52)",
    rating:8.9, genre:["JRPG","开放世界","剧情"], price:"$59.99", releaseYear:2020,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],
    description:"春日一番在横滨异人町的勇者冒险。从街头混混到破产流浪汉，再到挺身而出的英雄。系列首次转型回合制RPG，热血与幽默并存的DQ式战斗演出。",
    developer:"Ryu Ga Gotoku Studio", publisher:"Sega"
  },
  {
    id:"dragons_dogma_2", title:"Dragon's Dogma 2", appid:2054970,
    themeColor:"#DAA520", glowShadow:"0 0 40px rgba(218,165,32,0.52)",
    rating:8.8, genre:["开放世界","动作RPG","奇幻"], price:"$69.99", releaseYear:2024,
    platforms:["PC","PS5","Xbox Series X"],
    description:"觉醒者在平行世界间穿越冒险。创新的随从（Pawn）系统再度进化——AI伙伴真正学会了独立思考与战斗。攀爬巨兽、弱点破坏、魔法连携——动作RPG最纯粹的战斗乐趣。",
    developer:"Capcom", publisher:"Capcom"
  },
  {
    id:"helldivers_2", title:"Helldivers 2", appid:553850,
    themeColor:"#FFD700", glowShadow:"0 0 40px rgba(255,215,0,0.52)",
    rating:8.7, genre:["合作射击","科幻","多人"], price:"$39.99", releaseYear:2024,
    platforms:["PC","PS5"],
    description:"为超级地球而战！第三人称视角的合作射击狂欢。轨道打击从天而降、友军火力制造的混乱笑料、绝地求生的紧张时刻。年度最令人惊喜的多人游戏黑马。",
    developer:"Arrowhead Game Studios", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"metro_exodus", title:"Metro Exodus", appid:412020,
    themeColor:"#228B22", glowShadow:"0 0 34px rgba(34,139,34,0.48)",
    rating:8.6, genre:["第一人称射击","生存","后末日"], price:"$29.99", releaseYear:2019,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],
    description:"阿尔乔姆与斯巴达军团乘坐列车穿越末世俄罗斯。半开放关卡与沉浸式生存体验的完美结合。防毒面具上的水珠、手摇发电的手电筒——极致细节打磨出无与伦比的代入感。",
    developer:"4A Games", publisher:"Deep Silver"
  },
  {
    id:"days_gone", title:"Days Gone", appid:1259420,
    themeColor:"#FF4500", glowShadow:"0 0 36px rgba(255,69,0,0.52)",
    rating:8.0, genre:["开放世界","动作冒险","生存"], price:"$49.99", releaseYear:2019,
    platforms:["PC","PS4"],
    description:"迪肯·圣约翰在丧尸遍地的俄勒冈荒野中寻找失散的妻子。机车文化与壮观的尸潮系统的独特融合——数百只变异体如潮水般涌来的压迫感令人窒息。",
    developer:"Bend Studio", publisher:"Sony Interactive Entertainment"
  },

  // ── 41-50 ──
  {
    id:"it_takes_two", title:"It Takes Two", appid:1426210,
    themeColor:"#FF69B4", glowShadow:"0 0 36px rgba(255,105,180,0.48)",
    rating:9.1, genre:["平台动作","合作","家庭"], price:"$39.99", releaseYear:2021,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"],
    description:"2021年TGA年度游戏。离婚夫妻变身为玩偶在奇幻世界中修复感情。双人合作玩法的创意巅峰——每一关都是全新的游戏机制。必须两人共同游玩的情感体验。",
    developer:"Hazelight Studios", publisher:"Electronic Arts"
  },
  {
    id:"uncharted_4", title:"Uncharted 4: A Thief's End", appid:1659420,
    themeColor:"#1E90FF", glowShadow:"0 0 36px rgba(30,144,255,0.50)",
    rating:9.3, genre:["动作冒险","射击","剧情"], price:"$19.99", releaseYear:2016,
    platforms:["PC","PS4","PS5"],
    description:"内森·德雷克的终极冒险。寻找亨利·艾弗里失落的海盗王国。马达加斯加的飞车追逐、苏格兰的悬崖攀爬——电影化叙事的绝对标杆，为传奇寻宝猎人的故事画上完美句号。",
    developer:"Naughty Dog", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"diablo_4", title:"Diablo IV", appid:2344520,
    themeColor:"#8B0000", glowShadow:"0 0 42px rgba(139,0,0,0.60)",
    rating:8.5, genre:["动作RPG","暗黑奇幻","刷宝"], price:"$69.99", releaseYear:2023,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],
    description:"莉莉丝回归庇护之地。暗黑破坏神系列回归黑暗根源——哥特式血腥美学、广阔的开放世界、深度装备系统。与全球玩家在共享世界中并肩屠魔，无尽刷宝的终极形态。",
    developer:"Blizzard Entertainment", publisher:"Blizzard Entertainment"
  },
  {
    id:"destiny_2", title:"Destiny 2", appid:1085660,
    themeColor:"#6A0DAD", glowShadow:"0 0 36px rgba(106,13,173,0.52)",
    rating:8.3, genre:["多人射击","科幻","刷宝"], price:"Free to Play", releaseYear:2017,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"],
    description:"守护者在太阳系中对抗暗影军团的太空史诗。枪械手感与团队副本体验领先业界——六人突袭Raid是FPS合作玩法的最高难度挑战。庞大的宇宙叙事与深不可测的装备系统。",
    developer:"Bungie", publisher:"Bungie"
  },
  {
    id:"apex_legends", title:"Apex Legends", appid:1172470,
    themeColor:"#FF0000", glowShadow:"0 0 40px rgba(255,0,0,0.58)",
    rating:8.8, genre:["大逃杀","第一人称射击","英雄"], price:"Free to Play", releaseYear:2019,
    platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"],
    description:"泰坦陨落宇宙的大逃杀英雄射击游戏。20支小队争夺冠军，传奇角色各具特色技能。革命性的标记通信系统、业界最流畅的移动射击手感、不断进化的战场叙事。",
    developer:"Respawn Entertainment", publisher:"Electronic Arts"
  },

  // PS/NS独占 — 使用官方高清素材或CDN备选
  {
    id:"bloodborne", title:"Bloodborne", appid:null,
    posterCDN:"https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co1q2v.jpg",
    bgCDN:"https://images.igdb.com/igdb/image/upload/t_screenshot_big_2x/sc647k.jpg",
    themeColor:"#8B0000", glowShadow:"0 0 40px rgba(139,0,0,0.58)",
    rating:9.4, genre:["动作RPG","哥特","魂系"], price:"$19.99", releaseYear:2015,
    platforms:["PS4"],
    description:"在雅南的哥特噩梦中狩猎野兽。快节奏枪反战斗与克苏鲁式恐怖氛围的完美融合。鲜血、月光、诡计——FromSoftware最受推崇的艺术杰作，哥特美学在游戏媒介中的终极呈现。",
    developer:"FromSoftware", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"demons_souls", title:"Demon's Souls", appid:null,
    posterCDN:"https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co2eqm.jpg",
    bgCDN:"https://images.igdb.com/igdb/image/upload/t_screenshot_big_2x/sc5xfx.jpg",
    themeColor:"#4169E1", glowShadow:"0 0 40px rgba(65,105,225,0.55)",
    rating:9.1, genre:["动作RPG","黑暗奇幻","重制"], price:"$69.99", releaseYear:2020,
    platforms:["PS5"],
    description:"魂系列原点之作的PS5完全重制。Bluepoint以颠覆性的画面表现重现柏雷塔尼亚王国的诅咒与黑暗。每一块石砖的纹理、每一缕雾气的流动——次世代重制的绝对标杆。",
    developer:"Bluepoint Games", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"the_last_of_us_part2", title:"The Last of Us Part II", appid:null,
    posterCDN:"https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co1r1i.jpg",
    bgCDN:"https://images.igdb.com/igdb/image/upload/t_screenshot_big_2x/sc5x5m.jpg",
    themeColor:"#8B7355", glowShadow:"0 0 36px rgba(139,115,85,0.48)",
    rating:9.3, genre:["动作冒险","生存","剧情"], price:"$39.99", releaseYear:2020,
    platforms:["PS4","PS5"],
    description:"复仇与宽恕交织的沉重叙事。艾莉在西雅图的残酷生存之旅，挑战玩家对善恶的认知边界。双线叙事结构、登峰造极的动作设计、令人窒息的场景氛围。",
    developer:"Naughty Dog", publisher:"Sony Interactive Entertainment"
  },
  {
    id:"zelda_totk", title:"Zelda: Tears of the Kingdom", appid:null,
    posterCDN:"https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co5srx.jpg",
    bgCDN:"https://images.igdb.com/igdb/image/upload/t_screenshot_big_2x/sc9q2r.jpg",
    themeColor:"#32CD32", glowShadow:"0 0 40px rgba(50,205,50,0.55)",
    rating:9.7, genre:["开放世界","动作冒险","解谜"], price:"$69.99", releaseYear:2023,
    platforms:["Switch"],
    description:"林克在海拉鲁的天空、地表与地底三层世界中展开全新冒险。究极手与余料建造重新定义创造力。玩家自由度与物理模拟的惊世杰作。",
    developer:"Nintendo EPD", publisher:"Nintendo"
  },
  {
    id:"super_mario_odyssey", title:"Super Mario Odyssey", appid:null,
    posterCDN:"https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co1mxz.jpg",
    bgCDN:"https://images.igdb.com/igdb/image/upload/t_screenshot_big_2x/sc8j1k.jpg",
    themeColor:"#FF0000", glowShadow:"0 0 40px rgba(255,0,0,0.55)",
    rating:9.4, genre:["平台动作","冒险","家庭"], price:"$59.99", releaseYear:2017,
    platforms:["Switch"],
    description:"马力欧与帽子伙伴凯皮的环球冒险。帽子附身机制带来无穷创意——附身暴龙、坦克、甚至一根电线杆。3D平台跳跃的至高杰作，任天堂创造力的完美结晶。",
    developer:"Nintendo EPD", publisher:"Nintendo"
  }
,
  {id:"skyrim", title:"The Elder Scrolls V: Skyrim", appid:489830, themeColor:"#87CEEB", glowShadow:"0 0 36px #87CEEB55", rating:9.4, genre:["开放世界","RPG","奇幻"], price:"$39.99", releaseYear:2011, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"Bethesda的开放世界RPG里程碑。龙裔在诺德大地上对抗世界吞噬者奥杜因。无限的任务、深度的角色定制和庞大的MOD社区让天际成为了超越时代的不朽经典。", developer:"Bethesda", publisher:"Bethesda Softworks"  },
  {id:"fallout_4", title:"Fallout 4", appid:377160, themeColor:"#FFD700", glowShadow:"0 0 36px #FFD70055", rating:8.8, genre:["开放世界","RPG","后末日"], price:"$29.99", releaseYear:2015, platforms:["PC","PS4","Xbox One"], description:"在核爆后的波士顿废土上寻找失散的儿子。深度建造系统、动力装甲自定义和庞大的开放世界探索。战争永远不会改变。", developer:"Bethesda", publisher:"Bethesda Softworks"  },
  {id:"mass_effect_le", title:"Mass Effect Legendary Edition", appid:1328670, themeColor:"#FF4500", glowShadow:"0 0 36px #FF450055", rating:9.2, genre:["RPG","科幻","射击"], price:"$59.99", releaseYear:2021, platforms:["PC","PS4","Xbox One"], description:"指挥官薛帕德的银河史诗三部曲完整重制。跨越星系的抉择、深刻的队友羁绊和宏大的太空歌剧叙事。", developer:"BioWare", publisher:"Electronic Arts"  },
  {id:"divinity_original_sin_2", title:"Divinity: Original Sin 2", appid:435150, themeColor:"#DAA520", glowShadow:"0 0 36px #DAA52055", rating:9.3, genre:["CRPG","奇幻","回合制"], price:"$44.99", releaseYear:2017, platforms:["PC","PS4","Xbox One","Switch"], description:"Larian Studios的革命性CRPG。元素连锁反应战斗、深度角色构建和完全自由的叙事选择。多人合作冒险的标杆之作。", developer:"Larian Studios", publisher:"Larian Studios"  },
  {id:"disco_elysium", title:"Disco Elysium", appid:632470, themeColor:"#FF8C00", glowShadow:"0 0 42px #FF8C0088", rating:9.5, genre:["CRPG","剧情","哲学"], price:"$39.99", releaseYear:2019, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"失忆警探在雷瓦科城调查一桩吊尸案。无战斗的纯叙事RPG——思想即是武器，对话即是战场。文学级别的剧本写作和前所未有的内心独白系统。", developer:"ZA/UM", publisher:"ZA/UM"  },
  {id:"persona_4_golden", title:"Persona 4 Golden", appid:1113000, themeColor:"#FFD700", glowShadow:"0 0 36px #FFD70055", rating:9.3, genre:["JRPG","校园","回合制"], price:"$19.99", releaseYear:2012, platforms:["PC","PS Vita","Switch"], description:"高中生们在稻羽市揭开午夜频道的连环杀人谜团。社交链接与人格面具系统完美结合，小镇青春悬疑的日式RPG巅峰。", developer:"Atlus", publisher:"Sega"  },
  {id:"ff14", title:"Final Fantasy XIV Online", appid:39210, themeColor:"#4169E1", glowShadow:"0 0 36px #4169E155", rating:9.2, genre:["MMORPG","奇幻","剧情"], price:"$19.99", releaseYear:2013, platforms:["PC","PS4","PS5"], description:"史上最伟大的MMORPG重生故事。史诗级主线剧情、丰富的职业系统和温暖的玩家社区。", developer:"Square Enix", publisher:"Square Enix"  },
  {id:"kingdom_come", title:"Kingdom Come: Deliverance", appid:379430, themeColor:"#8B4513", glowShadow:"0 0 36px #8B451355", rating:8.5, genre:["开放世界","RPG","历史"], price:"$29.99", releaseYear:2018, platforms:["PC","PS4","Xbox One"], description:"铁匠之子亨利在15世纪波西米亚的复仇之旅。追求极致历史真实感的中世纪RPG——没有魔法，没有龙，只有剑术、炼金和生存。", developer:"Warhorse Studios", publisher:"Deep Silver"  },
  {id:"outer_worlds", title:"The Outer Worlds", appid:578650, themeColor:"#9370DB", glowShadow:"0 0 36px #9370DB55", rating:8.6, genre:["RPG","科幻","第一人称"], price:"$59.99", releaseYear:2019, platforms:["PC","PS4","Xbox One","Switch"], description:"在翡翠鸟星系的太空殖民地中对抗贪婪的企业董事会。黑曜石式的黑色幽默+深度对话树+同伴系统。", developer:"Obsidian", publisher:"Private Division"  },
  {id:"xcom2", title:"XCOM 2", appid:268500, themeColor:"#00FF7F", glowShadow:"0 0 36px #00FF7F55", rating:9.1, genre:["策略","回合制","科幻"], price:"$59.99", releaseYear:2016, platforms:["PC","PS4","Xbox One"], description:"人类反抗外星统治者的游击战争。程序化地图+永久死亡+铁人模式——每一步都可能是一场灾难，每一次胜利都弥足珍贵。", developer:"Firaxis", publisher:"2K"  },
  {id:"civ6", title:"Sid Meier Civilization VI", appid:289070, themeColor:"#DEB887", glowShadow:"0 0 36px #DEB88755", rating:9.0, genre:["策略","历史","回合制"], price:"$59.99", releaseYear:2016, platforms:["PC","PS4","Xbox One","Switch"], description:"从远古时代到信息时代，建立属于自己的文明奇迹。六边形地块+区域规划+伟人系统——再来一回合就天亮了。", developer:"Firaxis", publisher:"2K"  },
  {id:"total_war_warhammer3", title:"Total War: WARHAMMER III", appid:1142710, themeColor:"#8B0000", glowShadow:"0 0 36px #8B000055", rating:8.8, genre:["策略","奇幻","RTS"], price:"$59.99", releaseYear:2022, platforms:["PC"], description:"混沌四神入侵凡世——基斯里夫、震旦天朝与恶魔军团之间的灭世战争。千人规模的史诗即时战斗+回合制战略地图。", developer:"Creative Assembly", publisher:"Sega"  },
  {id:"stellaris", title:"Stellaris", appid:281990, themeColor:"#1E90FF", glowShadow:"0 0 36px #1E90FF55", rating:8.9, genre:["策略","太空科幻","4X"], price:"$39.99", releaseYear:2016, platforms:["PC","PS4","Xbox One"], description:"在银河系中书写属于你的太空史诗。探索、外交、战争或同化——每一局都是一部独一无二的科幻小说。", developer:"Paradox", publisher:"Paradox Interactive"  },
  {id:"crusader_kings_3", title:"Crusader Kings III", appid:1158310, themeColor:"#B8860B", glowShadow:"0 0 36px #B8860B55", rating:9.2, genre:["策略","历史","RPG"], price:"$49.99", releaseYear:2020, platforms:["PC","PS5","Xbox Series X"], description:"中世纪王朝模拟的终极形态。联姻、暗杀、十字军、宗教改革——你的家族就是你的帝国。", developer:"Paradox", publisher:"Paradox Interactive"  },
  {id:"age_of_empires_4", title:"Age of Empires IV", appid:1466860, themeColor:"#CD853F", glowShadow:"0 0 36px #CD853F55", rating:8.5, genre:["RTS","历史","多人"], price:"$39.99", releaseYear:2021, platforms:["PC"], description:"经典RTS系列归来。八个文明、四场战役、全新3D引擎。造城、练兵、征服。", developer:"Relic", publisher:"Xbox Game Studios"  },
  {id:"rimworld", title:"RimWorld", appid:294100, themeColor:"#FF6347", glowShadow:"0 0 36px #FF634755", rating:9.4, genre:["模拟","科幻","生存"], price:"$34.99", releaseYear:2018, platforms:["PC"], description:"边缘世界的殖民地模拟——AI故事生成器。每个殖民者都有独特的背景和特质。火灾、掠夺者、外星虫族——你的故事由混乱定义。", developer:"Ludeon Studios", publisher:"Ludeon Studios"  },
  {id:"hollow_knight", title:"Hollow Knight", appid:367520, themeColor:"#F5F5F5", glowShadow:"0 0 42px #F5F5F588", rating:9.5, genre:["动作冒险","平台","银河城"], price:"$14.99", releaseYear:2017, platforms:["PC","PS4","Xbox One","Switch"], description:"小骑士在圣巢王国的地下迷宫中的史诗旅程。手绘美术风格+精准的战斗+广袤的互联地图——独立游戏史上最受推崇的银河城之一。", developer:"Team Cherry", publisher:"Team Cherry"  },
  {id:"hades", title:"Hades", appid:1145360, themeColor:"#FF4500", glowShadow:"0 0 42px #FF450088", rating:9.7, genre:["Roguelike","动作","神话"], price:"$24.99", releaseYear:2020, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"冥界王子扎格柔斯在逃离冥府的无数次尝试中寻找真相。Supergiant的叙事型Roguelike——每一次死亡都在推进故事。丝滑的战斗+全语音角色+令人上瘾的循环。", developer:"Supergiant Games", publisher:"Supergiant Games"  },
  {id:"celeste", title:"Celeste", appid:504230, themeColor:"#FF69B4", glowShadow:"0 0 36px #FF69B455", rating:9.4, genre:["平台动作","独立","剧情"], price:"$19.99", releaseYear:2018, platforms:["PC","PS4","Xbox One","Switch"], description:"玛德琳攀登塞莱斯特山的旅程——关于焦虑、自我接纳和坚持的平台跳跃杰作。像素级精确的操作+深刻的情感叙事+令人惊叹的配乐。", developer:"Maddy Makes Games", publisher:"Maddy Makes Games"  },
  {id:"dead_cells", title:"Dead Cells", appid:588650, themeColor:"#32CD32", glowShadow:"0 0 36px #32CD3255", rating:9.2, genre:["Roguelike","动作","银河城"], price:"$24.99", releaseYear:2018, platforms:["PC","PS4","Xbox One","Switch"], description:"Roguelike与银河城的完美融合。每一次死亡都是全新的关卡和武器组合。快节奏战斗+流畅移动+无尽的装备搭配。", developer:"Motion Twin", publisher:"Motion Twin"  },
  {id:"ori_wotw", title:"Ori and the Will of the Wisps", appid:1057090, themeColor:"#87CEEB", glowShadow:"0 0 36px #87CEEB55", rating:9.3, genre:["平台动作","冒险","银河城"], price:"$29.99", releaseYear:2020, platforms:["PC","Xbox One","Xbox Series X","Switch"], description:"精灵奥里在尼亚文世界中寻找失散的朋友。电影级别的美术画面、令人落泪的管弦配乐和丝滑流畅的平台跳跃。", developer:"Moon Studios", publisher:"Xbox Game Studios"  },
  {id:"terraria", title:"Terraria", appid:105600, themeColor:"#32CD32", glowShadow:"0 0 42px #32CD3288", rating:9.5, genre:["沙盒","冒险","建造"], price:"$9.99", releaseYear:2011, platforms:["PC","PS4","Xbox One","Switch"], description:"挖掘、战斗、探索、建造——2D沙盒冒险的终极形态。4000+物品、30+Boss、无限的创造可能。十多年的持续免费更新铸就了这部传奇。", developer:"Re-Logic", publisher:"Re-Logic"  },
  {id:"stardew_valley", title:"Stardew Valley", appid:413150, themeColor:"#FF8C00", glowShadow:"0 0 42px #FF8C0088", rating:9.6, genre:["模拟","RPG","农场"], price:"$14.99", releaseYear:2016, platforms:["PC","PS4","Xbox One","Switch"], description:"继承爷爷的农场在星露谷开始新生活。种田、钓鱼、挖矿、恋爱——单人开发的田园牧歌奇迹。治愈了无数疲惫的现代灵魂。", developer:"ConcernedApe", publisher:"ConcernedApe"  },
  {id:"factorio", title:"Factorio", appid:427520, themeColor:"#FF8C00", glowShadow:"0 0 42px #FF8C0088", rating:9.6, genre:["模拟","策略","自动化"], price:"$35.00", releaseYear:2020, platforms:["PC"], description:"建造并维护你的自动化工厂帝国。从手挖铁矿到发射火箭——传送带、机械臂、铁路信号、逻辑电路。The factory must grow。", developer:"Wube Software", publisher:"Wube Software"  },
  {id:"slay_the_spire", title:"Slay the Spire", appid:646570, themeColor:"#2E8B57", glowShadow:"0 0 42px #2E8B5788", rating:9.5, genre:["卡牌","Roguelike","策略"], price:"$24.99", releaseYear:2019, platforms:["PC","PS4","Xbox One","Switch"], description:"攀爬尖塔的卡牌Roguelike。铁甲战士、静默猎手、故障机器人和观者——四个角色、数百张卡牌、无限组合。定义了整个卡牌Roguelike类型。", developer:"Mega Crit", publisher:"Mega Crit"  },
  {id:"subnautica", title:"Subnautica", appid:264710, themeColor:"#00BFFF", glowShadow:"0 0 36px #00BFFF55", rating:9.1, genre:["生存","冒险","科幻"], price:"$29.99", releaseYear:2018, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"在4546B外星海洋星球上迫降求生。建造水下基地、驾驶潜水艇、探索深海裂谷。深海恐惧与探索渴望的奇妙融合。", developer:"Unknown Worlds", publisher:"Unknown Worlds"  },
  {id:"outer_wilds", title:"Outer Wilds", appid:753640, themeColor:"#FF6347", glowShadow:"0 0 42px #FF634788", rating:9.5, genre:["冒险","科幻","解谜"], price:"$24.99", releaseYear:2019, platforms:["PC","PS4","Xbox One"], description:"在22分钟的循环中探索一个袖珍太阳系。每一条线索都通向更深的秘密——知识是唯一的进度系统。", developer:"Mobius Digital", publisher:"Annapurna Interactive"  },
  {id:"titanfall_2", title:"Titanfall 2", appid:1237970, themeColor:"#FF4500", glowShadow:"0 0 36px #FF450055", rating:9.3, genre:["第一人称射击","科幻","动作"], price:"$29.99", releaseYear:2016, platforms:["PC","PS4","Xbox One"], description:"步枪兵杰克·库珀与泰坦BT-7274的羁绊。业界公认的FPS单人战役巅峰——时空穿梭关卡+流畅至极的跑墙枪战。", developer:"Respawn", publisher:"Electronic Arts"  },
  {id:"borderlands_3", title:"Borderlands 3", appid:397540, themeColor:"#FFD700", glowShadow:"0 0 36px #FFD70055", rating:8.5, genre:["第一人称射击","RPG","刷宝"], price:"$59.99", releaseYear:2019, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"四名新秘藏猎人在银河中追寻潘多拉之盒。十亿把枪的刷宝射击狂欢——卡通渲染+黑色幽默+合作混乱。", developer:"Gearbox", publisher:"2K"  },
  {id:"dishonored_2", title:"Dishonored 2", appid:403640, themeColor:"#2F4F4F", glowShadow:"0 0 36px #2F4F4F55", rating:9.1, genre:["潜行","动作","蒸汽朋克"], price:"$39.99", releaseYear:2016, platforms:["PC","PS4","Xbox One"], description:"艾米莉·考德温在卡纳卡城中复仇。双主角+超能力+蒸汽朋克美学——潜行与混乱之间的艺术级关卡设计。机关宅邸是关卡设计的教科书。", developer:"Arkane", publisher:"Bethesda Softworks"  },
  {id:"hitman_3", title:"Hitman 3", appid:1659040, themeColor:"#8B0000", glowShadow:"0 0 36px #8B000055", rating:9.0, genre:["潜行","动作","策略"], price:"$59.99", releaseYear:2021, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"47号特工的世界暗杀三部曲终结篇。从迪拜摩天楼到达特穆尔庄园——每一个场景都是一个精密的暗杀沙盒。创意才是唯一的限制。", developer:"IO Interactive", publisher:"IO Interactive"  },
  {id:"re2_remake", title:"Resident Evil 2 Remake", appid:883710, themeColor:"#00008B", glowShadow:"0 0 36px #00008B55", rating:9.3, genre:["生存恐怖","动作","重制"], price:"$39.99", releaseYear:2019, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"里昂与克莱尔在浣熊市警察局的噩梦。RE引擎带来的次世代恐怖——暴君的脚步声令人窒息。定义了重制的含义。", developer:"Capcom", publisher:"Capcom"  },
  {id:"alien_isolation", title:"Alien: Isolation", appid:214490, themeColor:"#006400", glowShadow:"0 0 36px #00640055", rating:9.0, genre:["生存恐怖","潜行","科幻"], price:"$39.99", releaseYear:2014, platforms:["PC","PS4","Xbox One"], description:"艾伦·雷普利的女儿在空间站上与异形斗智斗勇。异形的AI是游戏史上最令人恐惧的敌人——它学习、适应、猎杀。", developer:"Creative Assembly", publisher:"Sega"  },
  {id:"dmc5", title:"Devil May Cry 5", appid:601150, themeColor:"#DC143C", glowShadow:"0 0 36px #DC143C55", rating:9.2, genre:["动作","华丽","砍杀"], price:"$29.99", releaseYear:2019, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"尼禄、但丁和V在红墓市迎战恶魔之王。RE引擎+三主角+业界最强的实时战斗动画。华丽动作游戏的绝对标杆。", developer:"Capcom", publisher:"Capcom"  },
  {id:"nier_replicant", title:"NieR Replicant ver.1.22", appid:1113560, themeColor:"#F5F5DC", glowShadow:"0 0 36px #F5F5DC55", rating:8.6, genre:["动作RPG","剧情","哲学"], price:"$59.99", releaseYear:2021, platforms:["PC","PS4","Xbox One"], description:"尼尔为了拯救妹妹约娜踏上旅途。横尾太郎的原点之作完全重制——令人心碎的叙事+冈部启一的绝美配乐。", developer:"Toylogic", publisher:"Square Enix"  },
  {id:"tales_of_arise", title:"Tales of Arise", appid:740130, themeColor:"#FF6347", glowShadow:"0 0 36px #FF634755", rating:8.8, genre:["JRPG","动作","奇幻"], price:"$59.99", releaseYear:2021, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"铁面人与Shionne在两个星球之间的解放之旅。虚幻引擎4+空气渲染+流畅的线性动作战斗系统。传说系列25周年的革新之作。", developer:"Bandai Namco", publisher:"Bandai Namco"  },
  {id:"dave_the_diver", title:"Dave the Diver", appid:1868140, themeColor:"#00CED1", glowShadow:"0 0 36px #00CED155", rating:9.0, genre:["冒险","模拟","独立"], price:"$19.99", releaseYear:2023, platforms:["PC","Switch"], description:"白天深海捕鱼，夜晚经营寿司店。像素+3D混合美术+令人上瘾的循环+层出不穷的新机制。2023年最令人惊喜的独立游戏。", developer:"MINTROCKET", publisher:"MINTROCKET"  },
  {id:"vampire_survivors", title:"Vampire Survivors", appid:1794680, themeColor:"#8B0000", glowShadow:"0 0 36px #8B000055", rating:9.2, genre:["动作","Roguelike","独立"], price:"$4.99", releaseYear:2022, platforms:["PC","Xbox One","Xbox Series X"], description:"自动攻击+弹幕清扫+升级构筑——定义了反向弹幕类型。极简操作带来极致的多巴胺冲击。5美元买了500小时的快乐。", developer:"poncle", publisher:"poncle"  },
  {id:"dredge", title:"DREDGE", appid:1562430, themeColor:"#2F4F4F", glowShadow:"0 0 36px #2F4F4F55", rating:8.6, genre:["冒险","恐怖","钓鱼"], price:"$24.99", releaseYear:2023, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"在神秘的群岛上捕鱼——但不要在天黑后逗留。克苏鲁式钓鱼冒险。白天是平静的捕鱼模拟，夜晚是恐怖的心理惊悚。", developer:"Black Salt Games", publisher:"Team17"  },
  {id:"tunic", title:"TUNIC", appid:553420, themeColor:"#32CD32", glowShadow:"0 0 36px #32CD3255", rating:8.9, genre:["动作冒险","解谜","独立"], price:"$29.99", releaseYear:2022, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"小狐狸在等角视角的奇幻世界中冒险。游戏内说明书需要用你自己的智慧来破译——就像小时候看不懂英文却在NES上通关塞尔达的感觉。", developer:"Andrew Shouldice", publisher:"Finji"  },
  {id:"street_fighter_6", title:"Street Fighter 6", appid:1364780, themeColor:"#FF4500", glowShadow:"0 0 36px #FF450055", rating:9.2, genre:["格斗","动作","竞技"], price:"$59.99", releaseYear:2023, platforms:["PC","PS4","PS5","Xbox Series X"], description:"格斗游戏之王的全新时代。Drive系统+现代操作模式+开放世界世界巡游模式。新手友好与竞技深度的完美平衡。", developer:"Capcom", publisher:"Capcom"  },
  {id:"tekken_8", title:"Tekken 8", appid:1778820, themeColor:"#4169E1", glowShadow:"0 0 36px #4169E155", rating:8.9, genre:["格斗","动作","竞技"], price:"$69.99", releaseYear:2024, platforms:["PC","PS5","Xbox Series X"], description:"三岛家的宿命对决在虚幻引擎5中达到高潮。Heat系统+可破坏场景+电影化剧情模式。父子之间的最终决战。", developer:"Bandai Namco", publisher:"Bandai Namco"  },
  {id:"deep_rock_galactic", title:"Deep Rock Galactic", appid:548430, themeColor:"#FFD700", glowShadow:"0 0 36px #FFD70055", rating:9.1, genre:["合作射击","科幻","第一人称"], price:"$29.99", releaseYear:2020, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"矮人矿工在外星洞穴中挖掘矿物对抗虫群。四人合作+全可破坏地形+四种独特职业。Rock and Stone!——最温暖的合作FPS社区。", developer:"Ghost Ship Games", publisher:"Coffee Stain"  },
  {id:"portal_2", title:"Portal 2", appid:620, themeColor:"#00BFFF", glowShadow:"0 0 42px #00BFFF88", rating:9.7, genre:["解谜","第一人称","科幻"], price:"$9.99", releaseYear:2011, platforms:["PC"], description:"Chell在光圈科技的废墟中与Wheatley和GLaDOS再度相遇。传送门枪+凝胶物理+Valve的解谜传奇。最有趣的AI反派和最令人心碎的同伴方块。", developer:"Valve", publisher:"Valve"  },
  {id:"half_life_alyx", title:"Half-Life: Alyx", appid:546560, themeColor:"#FF8C00", glowShadow:"0 0 42px #FF8C0088", rating:9.6, genre:["VR","第一人称射击","科幻"], price:"$59.99", releaseYear:2020, platforms:["PC VR"], description:"Alyx Vance在City 17中对抗联合军。Valve的VR杰作——重力手套+全物理交互。证明了VR不仅仅是噱头。", developer:"Valve", publisher:"Valve"  },
  {id:"mgs5", title:"Metal Gear Solid V: The Phantom Pain", appid:287700, themeColor:"#B8860B", glowShadow:"0 0 36px #B8860B55", rating:9.2, genre:["潜行","开放世界","动作"], price:"$19.99", releaseYear:2015, platforms:["PC","PS4","Xbox One"], description:"Big Boss在阿富汗和非洲建立Diamond Dogs。富尔顿回收系统+伙伴系统+动态天气——小岛秀夫的开放世界潜行沙盒。", developer:"Kojima Productions", publisher:"Konami"  },
  {id:"bioshock_infinite", title:"BioShock Infinite", appid:8870, themeColor:"#87CEEB", glowShadow:"0 0 36px #87CEEB55", rating:9.4, genre:["第一人称射击","剧情","科幻"], price:"$29.99", releaseYear:2013, platforms:["PC","PS4","Xbox One"], description:"Booker DeWitt在天空之城哥伦比亚营救Elizabeth。空中铁轨+异能+多元宇宙。结局至今仍让人心碎。", developer:"Irrational Games", publisher:"2K"  },
  {id:"bioshock", title:"BioShock Remastered", appid:409710, themeColor:"#8B0000", glowShadow:"0 0 36px #8B000055", rating:9.3, genre:["第一人称射击","恐怖","科幻"], price:"$19.99", releaseYear:2016, platforms:["PC","PS4","Xbox One"], description:"海底城市销魂城的乌托邦噩梦。质体超能力+Big Daddy+Little Sister——沉浸式叙事的革命。Would you kindly?", developer:"2K Boston", publisher:"2K"  },
  {id:"hi_fi_rush", title:"Hi-Fi RUSH", appid:1817230, themeColor:"#FF69B4", glowShadow:"0 0 36px #FF69B455", rating:9.2, genre:["动作","节奏","音乐"], price:"$29.99", releaseYear:2023, platforms:["PC","Xbox Series X"], description:"Chai的随身听意外嵌入心脏——整个世界都按节拍律动。卡通渲染+授权摇滚乐+节奏动作战斗。2023年最快乐的游戏。", developer:"Tango Gameworks", publisher:"Bethesda Softworks"  },
  {id:"psychonauts_2", title:"Psychonauts 2", appid:607080, themeColor:"#9370DB", glowShadow:"0 0 36px #9370DB55", rating:9.1, genre:["平台动作","冒险","超现实"], price:"$59.99", releaseYear:2021, platforms:["PC","PS4","Xbox One","Xbox Series X"], description:"Raz在脑洞大开的心理世界中跳跃燃烧。Double Fine的众筹奇迹——创意关卡设计+温暖幽默+深刻的心理主题。", developer:"Double Fine", publisher:"Xbox Game Studios"  },
  {id:"sifu", title:"Sifu", appid:2138710, themeColor:"#FF0000", glowShadow:"0 0 36px #FF000055", rating:8.6, genre:["动作","格斗","功夫"], price:"$39.99", releaseYear:2022, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"功夫学徒的复仇之路——每次死亡都会变老，但每次变老都会变得更强。成龙电影式的环境格斗+精确的出招时机。功夫游戏的巅峰之作。", developer:"Sloclap", publisher:"Sloclap"  },
  {id:"balatro", title:"Balatro", appid:2379780, themeColor:"#FF0000", glowShadow:"0 0 36px #FF000055", rating:9.4, genre:["卡牌","Roguelike","策略"], price:"$14.99", releaseYear:2024, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"扑克牌+小丑牌+疯狂乘数=2024年最让人上瘾的游戏。德州扑克的牌型×Roguelike的构筑×无限的数字爆炸。一张牌改变一切。", developer:"LocalThunk", publisher:"Playstack"  },
  {id:"lies_of_p", title:"Lies of P", appid:1627720, themeColor:"#4169E1", glowShadow:"0 0 36px #4169E155", rating:8.6, genre:["动作RPG","魂系","黑暗奇幻"], price:"$59.99", releaseYear:2023, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"匹诺曹在暗黑蒸汽朋克的克拉特城中寻找Geppetto。谎言系统+义手军团+哥特美学——最好的非FromSoftware魂系游戏。", developer:"Neowiz", publisher:"Neowiz"  },
  {id:"palworld", title:"Palworld", appid:1623730, themeColor:"#FFD700", glowShadow:"0 0 36px #FFD70055", rating:8.2, genre:["生存","开放世界","怪物收集"], price:"$29.99", releaseYear:2024, platforms:["PC","Xbox One","Xbox Series X"], description:"带着可爱的生物伙伴在开放世界中生存、建造、战斗。Pal可以采矿、制造、甚至手持突击步枪。2024年现象级爆款。", developer:"Pocketpair", publisher:"Pocketpair"  },
  {id:"return_of_obra_dinn", title:"Return of the Obra Dinn", appid:653530, themeColor:"#696969", glowShadow:"0 0 42px #69696988", rating:9.5, genre:["解谜","冒险","推理"], price:"$19.99", releaseYear:2018, platforms:["PC","PS4","Xbox One","Switch"], description:"1803年Obra Dinn商船失踪五年后漂流归来。用怀表回溯死亡瞬间——60名船员的身份与死因等待你推理还原。1-bit黑白美术的侦探杰作。", developer:"Lucas Pope", publisher:"3909"  },
  {id:"inscryption", title:"Inscryption", appid:1092790, themeColor:"#8B4513", glowShadow:"0 0 36px #8B451355", rating:9.3, genre:["卡牌","恐怖","解谜"], price:"$19.99", releaseYear:2021, platforms:["PC","PS4","PS5"], description:"在小木屋中与一个阴影中的存在玩卡牌游戏。牺牲松鼠召唤巨狼，在失败时被做成卡片。卡牌Roguelike+逃脱密室+元叙事的多重嵌套杰作。", developer:"Daniel Mullins Games", publisher:"Devolver Digital"  },
  {id:"spiritfarer", title:"Spiritfarer", appid:972660, themeColor:"#9370DB", glowShadow:"0 0 36px #9370DB55", rating:9.2, genre:["模拟","冒险","治愈"], price:"$29.99", releaseYear:2020, platforms:["PC","PS4","Xbox One","Switch"], description:"灵魂摆渡人Stella在神秘海域上照顾逝去的灵魂。建造船只、种植作物、烹饪美食——与每个灵魂告别前完成他们最后的心愿。关于告别与放手的温柔杰作。", developer:"Thunder Lotus", publisher:"Thunder Lotus"  },
  {id:"deathloop", title:"Deathloop", appid:1252330, themeColor:"#FF4500", glowShadow:"0 0 36px #FF450055", rating:8.8, genre:["第一人称射击","动作","时间循环"], price:"$59.99", releaseYear:2021, platforms:["PC","PS5","Xbox Series X"], description:"Colt被困在黑礁岛的时间循环中——必须在一天之内杀死8个目标。Arkane的时尚暗杀沙盒——60年代美学+双主角+入侵模式。", developer:"Arkane Lyon", publisher:"Bethesda Softworks"  },
  {id:"ghostwire_tokyo", title:"Ghostwire: Tokyo", appid:1475810, themeColor:"#00FFFF", glowShadow:"0 0 36px #00FFFF55", rating:8.2, genre:["动作冒险","第一人称","超自然"], price:"$59.99", releaseYear:2022, platforms:["PC","PS5","Xbox Series X"], description:"东京99%的人口消失，超自然访客占领了这座城市。结印施法+都市传说妖怪+霓虹雨夜东京。", developer:"Tango Gameworks", publisher:"Bethesda Softworks"  },
  {id:"gran_turismo_7", title:"Gran Turismo 7", appid:null, posterCDN:"https://images.igdb.com/igdb/image/upload/t_cover_big_2x/co4a0e.jpg", bgCDN:"https://images.igdb.com/igdb/image/upload/t_screenshot_big_2x/sc8y8v.jpg", themeColor:"#FF0000", glowShadow:"0 0 36px #FF000055", rating:8.5, genre:["竞速","模拟","驾驶"], price:"$69.99", releaseYear:2022, platforms:["PS4","PS5"], description:"Polyphony Digital的驾驶模拟圣经。400+辆授权车辆、90+条赛道、动态天气和光线追踪反射。汽车文化的百科全书。", developer:"Polyphony Digital", publisher:"Sony"  },
  {id:"far_cry_5", title:"Far Cry 5", appid:552520, themeColor:"#FF6347", glowShadow:"0 0 36px #FF634755", rating:8.3, genre:["开放世界","第一人称射击","动作"], price:"$59.99", releaseYear:2018, platforms:["PC","PS4","Xbox One"], description:"在蒙大拿希望郡对抗末日邪教伊甸之门。自定义角色+枪械改装+钓鱼狩猎——与好友双人合作解放哨站。", developer:"Ubisoft Montreal", publisher:"Ubisoft"  },
  {id:"watch_dogs_2", title:"Watch Dogs 2", appid:447040, themeColor:"#00FF7F", glowShadow:"0 0 36px #00FF7F55", rating:8.5, genre:["开放世界","黑客","动作"], price:"$49.99", releaseYear:2016, platforms:["PC","PS4","Xbox One"], description:"Marcus与DedSec在旧金山湾区对抗ctOS 2.0。无人机+遥控车+环境骇入——用科技作画布的反叛艺术。", developer:"Ubisoft Montreal", publisher:"Ubisoft"  },
  {id:"hell_let_loose", title:"Hell Let Loose", appid:686810, themeColor:"#808000", glowShadow:"0 0 36px #80800055", rating:8.6, genre:["第一人称射击","二战","战术"], price:"$39.99", releaseYear:2021, platforms:["PC","PS5","Xbox Series X"], description:"50v50的二战大规模战术FPS。指挥官+军官+步兵的指挥链系统——胜利靠的不是枪法，是沟通与后勤。真正的战争是团队的艺术。", developer:"Black Matter", publisher:"Team17"  }
,
  {id:"prey_2017", title:"Prey", appid:480490, themeColor:"#FF6347", glowShadow:"0 0 36px #FF634755", rating:8.8, genre:["第一人称","科幻","沉浸模拟"], price:"$29.99", releaseYear:2017, platforms:["PC","PS4","Xbox One"], description:"塔洛斯一号空间站上的Typhon外星生物对抗。Arkane的沉浸式模拟杰作——变成咖啡杯穿过窗户、用凝胶枪搭建天桥。解决问题的自由度令人惊叹。", developer:"Arkane", publisher:"Bethesda Softworks"  },
  {id:"cuphead", title:"Cuphead", appid:268910, themeColor:"#FFD700", glowShadow:"0 0 36px #FFD70055", rating:9.0, genre:["平台动作","射击","独立"], price:"$19.99", releaseYear:2017, platforms:["PC","PS4","Xbox One","Switch"], description:"复古橡皮管动画风格的弹幕Boss Rush。全手工绘制赛璐璐动画+原创爵士配乐。美丽、残酷且令人欲罢不能。", developer:"Studio MDHR", publisher:"Studio MDHR"  },
  {id:"into_the_breach", title:"Into the Breach", appid:590380, themeColor:"#808080", glowShadow:"0 0 36px #80808055", rating:9.1, genre:["策略","回合制","科幻"], price:"$14.99", releaseYear:2018, platforms:["PC","Switch"], description:"控制机甲小队保护城市免受昆虫巨兽Vek的入侵。每回合都是一个小型解谜——FTL开发商的回合制策略杰作。", developer:"Subset Games", publisher:"Subset Games"  },
  {id:"wasteland_3", title:"Wasteland 3", appid:719040, themeColor:"#B22222", glowShadow:"0 0 36px #B2222255", rating:8.8, genre:["CRPG","后末日","回合制"], price:"$39.99", releaseYear:2020, platforms:["PC","PS4","Xbox One"], description:"沙漠游骑兵在冰冻的科罗拉多废土上建立基地。残酷的道德抉择+战术回合制战斗+黑暗幽默。", developer:"inXile", publisher:"inXile"  },
  {id:"dragon_age_inq", title:"Dragon Age: Inquisition", appid:1222690, themeColor:"#2E8B57", glowShadow:"0 0 36px #2E8B5755", rating:8.8, genre:["RPG","奇幻","开放世界"], price:"$39.99", releaseYear:2014, platforms:["PC","PS4","Xbox One"], description:"审判官在塞达斯大陆上封堵裂隙对抗远古恶魔。宏大的半开放世界+深度队友关系+2014年TGA年度游戏。", developer:"BioWare", publisher:"Electronic Arts"  },
  {id:"pathfinder_wotr", title:"Pathfinder: Wrath of the Righteous", appid:1184370, themeColor:"#DC143C", glowShadow:"0 0 36px #DC143C55", rating:9.0, genre:["CRPG","奇幻","策略"], price:"$49.99", releaseYear:2021, platforms:["PC","PS4","Xbox One"], description:"在恶魔入侵的葛拉利昂世界中领导第五次圣战。神话道途系统——成为天使、巫妖、金龙或恶魔领主。", developer:"Owlcat Games", publisher:"META Publishing"  },
  {id:"pillars_of_eternity_2", title:"Pillars of Eternity II: Deadfire", appid:560130, themeColor:"#00CED1", glowShadow:"0 0 36px #00CED155", rating:8.7, genre:["CRPG","奇幻","冒险"], price:"$39.99", releaseYear:2018, platforms:["PC","PS4","Xbox One"], description:"在亡焰列岛追猎一位流浪之神。航海探索+实时暂停战斗+深度同伴关系——古典CRPG的现代复兴。", developer:"Obsidian", publisher:"Versus Evil"  },
  {id:"scarlet_nexus", title:"Scarlet Nexus", appid:775500, themeColor:"#FF0000", glowShadow:"0 0 36px #FF000055", rating:8.3, genre:["动作RPG","科幻","动漫"], price:"$59.99", releaseYear:2021, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"超脑力者在脑庞克世界中对抗异形怪异。念力投掷+双主角视角+流畅的高速战斗。", developer:"Bandai Namco", publisher:"Bandai Namco"  },
  {id:"chained_echoes", title:"Chained Echoes", appid:1229240, themeColor:"#9370DB", glowShadow:"0 0 36px #9370DB55", rating:9.0, genre:["JRPG","回合制","像素"], price:"$24.99", releaseYear:2022, platforms:["PC","PS4","Xbox One","Switch"], description:"单人开发7年的16-bit风格JRPG奇迹。机甲战斗+天空艇+政治阴谋——致敬Chrono Trigger和FF6的新时代经典。", developer:"Matthias Linda", publisher:"Deck13"  },
  {id:"octopath_traveler_2", title:"Octopath Traveler II", appid:1971650, themeColor:"#DAA520", glowShadow:"0 0 36px #DAA52055", rating:8.8, genre:["JRPG","回合制","像素"], price:"$59.99", releaseYear:2023, platforms:["PC","PS4","PS5","Switch"], description:"八位旅人在索里苏帝亚大陆上的交织旅程。HD-2D美术风格的巅峰——像素+3D光影+电影化运镜。", developer:"Square Enix", publisher:"Square Enix"  },
  {id:"pentiment", title:"Pentiment", appid:1205520, themeColor:"#8B4513", glowShadow:"0 0 36px #8B451355", rating:8.9, genre:["冒险","历史","剧情"], price:"$19.99", releaseYear:2022, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"16世纪巴伐利亚修道院中的手抄本谋杀谜案。中世纪手抄本美术风格+深刻的历史沉浸+令人心碎的抉择。", developer:"Obsidian", publisher:"Xbox Game Studios"  },
  {id:"citizen_sleeper", title:"Citizen Sleeper", appid:1578650, themeColor:"#4169E1", glowShadow:"0 0 36px #4169E155", rating:8.8, genre:["RPG","科幻","剧情"], price:"$19.99", releaseYear:2022, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"一个数字意识在废弃空间站上寻求生存。骰子驱动的赛博朋克叙事——每一天都是五个骰子，每一个选择都在与时间赛跑。", developer:"Jump Over the Age", publisher:"Fellow Traveller"  },
  {id:"sniper_elite_5", title:"Sniper Elite 5", appid:1029690, themeColor:"#8B4513", glowShadow:"0 0 36px #8B451355", rating:8.3, genre:["战术射击","潜行","二战"], price:"$49.99", releaseYear:2022, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"卡尔·费尔伯恩在1944年法国执行秘密狙击任务。招牌X射线击杀镜头+武器深度定制+入侵模式。", developer:"Rebellion", publisher:"Rebellion"  },
  {id:"insurgency_sandstorm", title:"Insurgency: Sandstorm", appid:581320, themeColor:"#A0522D", glowShadow:"0 0 36px #A0522D55", rating:8.7, genre:["第一人称射击","战术","多人"], price:"$29.99", releaseYear:2018, platforms:["PC","PS4","Xbox One"], description:"中东战场的硬核战术FPS。一枪毙命+小队沟通+火力压制——没有小地图没有击杀提示。现代战争残酷现实的无情还原。", developer:"New World", publisher:"Focus Entertainment"  },
  {id:"ready_or_not", title:"Ready or Not", appid:1144200, themeColor:"#2F4F4F", glowShadow:"0 0 36px #2F4F4F55", rating:8.9, genre:["第一人称射击","战术","SWAT"], price:"$39.99", releaseYear:2023, platforms:["PC"], description:"SWAT战术模拟。破门、清房、逮捕嫌犯、解救平民——慢就是快，快就是死。战术手电+防弹盾+破门锤的硬核CQB体验。", developer:"VOID Interactive", publisher:"VOID Interactive"  },
  {id:"warframe", title:"Warframe", appid:230410, themeColor:"#4169E1", glowShadow:"0 0 36px #4169E155", rating:8.6, genre:["动作","科幻","刷宝"], price:"Free to Play", releaseYear:2013, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"Tenno战士在太阳系中对抗Grineer、Corpus和Infested。科幻忍者+深度MOD系统+开放世界平原。十年持续进化的免费游戏奇迹。", developer:"Digital Extremes", publisher:"Digital Extremes"  },
  {id:"payday_3", title:"PAYDAY 3", appid:1272080, themeColor:"#1E90FF", glowShadow:"0 0 36px #1E90FF55", rating:7.5, genre:["合作射击","犯罪","第一人称"], price:"$39.99", releaseYear:2023, platforms:["PC","PS5","Xbox Series X"], description:"Payday帮在纽约重出江湖。四人合作抢劫银行、艺术馆和运钞车——潜行或强攻，你的选择。", developer:"Starbreeze", publisher:"Deep Silver"  },
  {id:"cult_of_the_lamb", title:"Cult of the Lamb", appid:1313140, themeColor:"#FF0000", glowShadow:"0 0 36px #FF000055", rating:8.5, genre:["Roguelike","模拟","独立"], price:"$24.99", releaseYear:2022, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"被献祭的羔羊成为古老邪神的使者。一半Roguelike地牢冒险，一半邪教基地管理——可爱与黑暗的奇妙平衡。", developer:"Massive Monster", publisher:"Devolver Digital"  },
  {id:"la_noire", title:"L.A. Noire", appid:110800, themeColor:"#8B7355", glowShadow:"0 0 36px #8B735555", rating:8.8, genre:["动作冒险","侦探","开放世界"], price:"$19.99", releaseYear:2011, platforms:["PC","PS4","Xbox One","Switch"], description:"Cole Phelps在1947年的洛杉矶调查凶杀、毒品和纵火案。革命性的面部动画技术——审讯时观察嫌疑人的微表情。", developer:"Team Bondi", publisher:"Rockstar Games"  },
  {id:"spec_ops_the_line", title:"Spec Ops: The Line", appid:50300, themeColor:"#DAA520", glowShadow:"0 0 36px #DAA52055", rating:8.7, genre:["第三人称射击","剧情","军事"], price:"$29.99", releaseYear:2012, platforms:["PC"], description:"三角洲部队在沙暴淹没的迪拜展开救援——但一切都不像表面看起来那样。军事射击游戏外表下是对战争和暴力的深刻批判。", developer:"Yager", publisher:"2K"  },
  {id:"dying_light_2", title:"Dying Light 2 Stay Human", appid:534380, themeColor:"#FF8C00", glowShadow:"0 0 36px #FF8C0055", rating:8.0, genre:["开放世界","动作","生存"], price:"$59.99", releaseYear:2022, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"在城市维勒多中跑酷求生。白天探索、夜晚恐怖——感染者变得更加致命。跑酷+战斗+昼夜循环的紧张融合。", developer:"Techland", publisher:"Techland"  },
  {id:"evil_within_2", title:"The Evil Within 2", appid:601430, themeColor:"#DC143C", glowShadow:"0 0 36px #DC143C55", rating:8.5, genre:["生存恐怖","动作","心理惊悚"], price:"$39.99", releaseYear:2017, platforms:["PC","PS4","Xbox One"], description:"塞巴斯蒂安进入STEM世界拯救女儿。半开放关卡+资源管理+怪诞Boss设计——三上真司恐怖美学的现代进化。", developer:"Tango Gameworks", publisher:"Bethesda Softworks"  },
  {id:"until_dawn", title:"Until Dawn", appid:2172010, themeColor:"#800000", glowShadow:"0 0 36px #80000055", rating:8.5, genre:["恐怖","剧情","选择"], price:"$59.99", releaseYear:2015, platforms:["PC","PS4"], description:"八个年轻人在雪山别墅中度过恐怖一夜。蝴蝶效应叙事——任何一个选择都可能决定谁活到最后。", developer:"Supermassive Games", publisher:"Sony"  },
  {id:"rainbow_six_siege", title:"Tom Clancy Rainbow Six Siege", appid:359550, themeColor:"#FFA500", glowShadow:"0 0 36px #FFA50055", rating:8.8, genre:["第一人称射击","战术","多人"], price:"$19.99", releaseYear:2015, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X"], description:"5v5战术围攻——破坏、侦查、团队合作。每一面墙都可以被炸开。持续8年+的更新使其成为竞技FPS的常青树。", developer:"Ubisoft Montreal", publisher:"Ubisoft"  },
  {id:"battlefield_1", title:"Battlefield 1", appid:1238840, themeColor:"#8B4513", glowShadow:"0 0 36px #8B451355", rating:8.7, genre:["第一人称射击","历史","多人"], price:"$39.99", releaseYear:2016, platforms:["PC","PS4","Xbox One"], description:"回到第一次世界大战的硝烟战场。飞艇坠毁、坦克冲锋、骑兵砍杀——寒霜引擎呈现的史诗级全面战争体验。", developer:"DICE", publisher:"Electronic Arts"  },
  {id:"mortal_kombat_1", title:"Mortal Kombat 1", appid:1971870, themeColor:"#FF8C00", glowShadow:"0 0 36px #FF8C0055", rating:8.4, genre:["格斗","动作","血腥"], price:"$69.99", releaseYear:2023, platforms:["PC","PS5","Xbox Series X","Switch"], description:"火神刘康重塑的宇宙——经典角色在新时间线中重生。系列最流畅的战斗系统+Kameo辅助角色+电影化故事模式。", developer:"NetherRealm", publisher:"Warner Bros. Games"  },
  {id:"fifa_23", title:"EA Sports FC 24", appid:2195250, themeColor:"#228B22", glowShadow:"0 0 36px #228B2255", rating:8.0, genre:["体育","足球","模拟"], price:"$69.99", releaseYear:2023, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"世界足球游戏的旗舰新篇章。HyperMotionV技术+女足UT+跨平台联机。足球游戏30年的传承与革新。", developer:"EA Sports", publisher:"Electronic Arts"  },
  {id:"ghost_recon_wildlands", title:"Ghost Recon Wildlands", appid:460930, themeColor:"#228B22", glowShadow:"0 0 36px #228B2255", rating:8.0, genre:["开放世界","战术射击","合作"], price:"$49.99", releaseYear:2017, platforms:["PC","PS4","Xbox One"], description:"幽灵小队在玻利维亚瓦解圣塔布兰卡贩毒集团。广袤的开放世界+四人战术合作+完全自由的行动顺序。", developer:"Ubisoft Paris", publisher:"Ubisoft"  },
  {id:"powerwash_sim", title:"PowerWash Simulator", appid:1290000, themeColor:"#00BFFF", glowShadow:"0 0 36px #00BFFF55", rating:8.4, genre:["模拟","休闲","解压"], price:"$24.99", releaseYear:2022, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"用高压水枪将肮脏的表面冲洗干净。没有分数、没有时间限制——纯粹的清洁满足感。你以为是玩笑，结果玩了50小时。", developer:"FuturLab", publisher:"Square Enix Collective"  },
  {id:"mhr_sunbreak", title:"Monster Hunter Rise: Sunbreak", appid:1446780, themeColor:"#DC143C", glowShadow:"0 0 36px #DC143C55", rating:9.0, genre:["动作RPG","狩猎","合作"], price:"$39.99", releaseYear:2022, platforms:["PC","PS4","PS5","Xbox One","Xbox Series X","Switch"], description:"炎火村的猎人前往埃尔加德王国迎战古龙。翔虫系统+替换技+随从牙猎犬——MH史上最流畅的狩猎体验。", developer:"Capcom", publisher:"Capcom"  },
  {id:"kentucky_route_zero", title:"Kentucky Route Zero", appid:231200, themeColor:"#2F4F4F", glowShadow:"0 0 36px #2F4F4F55", rating:9.0, genre:["冒险","剧情","超现实"], price:"$24.99", releaseYear:2020, platforms:["PC","PS4","Xbox One","Switch"], description:"沿着一条秘密的地下公路穿越魔幻现实主义的美国。极简几何美术+文学级文本+环境叙事。一首关于债务、记忆和消失的交互式诗歌。", developer:"Cardboard Computer", publisher:"Annapurna Interactive"  },
  {id:"kingdom_come", title:"Kingdom Come: Deliverance", appid:379430, themeColor:"#8B4513", glowShadow:"0 0 36px #8B451355", rating:8.5, genre:["开放世界","RPG","历史"], price:"$29.99", releaseYear:2018, platforms:["PC","PS4","Xbox One"], description:"铁匠之子亨利在15世纪波西米亚的复仇之旅。追求极致历史真实感的中世纪RPG。", developer:"Warhorse Studios", publisher:"Deep Silver"  }
];

// 统一获取海报/背景URL
gameDatabase.forEach(function(g) {
  if (g.appid) {
    g.posterSrc = steamPoster(g.appid);
    g.bgSrc = steamBg(g.appid);
    g.headerSrc = steamHeader(g.appid);
  } else {
    g.posterSrc = g.posterCDN || '';
    g.bgSrc = g.bgCDN || '';
  }
  // 渐变备选
  var c = g.themeColor;
  g.posterFallback = "linear-gradient(160deg, #0a0f1a 0%, "+c+"44 35%, "+c+" 100%)";
  g.bgFallback = "linear-gradient(160deg, #0a0f1a 0%, "+c+"55 40%, #0a0f1a 100%)";
});

if (typeof window !== 'undefined') {
  window.gameDatabase = gameDatabase;
  window.steamPoster = steamPoster;
  window.steamBg = steamBg;
}
