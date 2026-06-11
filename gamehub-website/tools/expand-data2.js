// Batch 2: 85 more games → ~200 total
var fs = require('fs');
var data = fs.readFileSync('js/data.js', 'utf8');

var newGames = [
  {id:'prey_2017',title:'Prey',appid:480490,themeColor:'#FF6347',rating:8.8,genre:['第一人称','科幻','沉浸模拟'],price:'$29.99',releaseYear:2017,platforms:['PC','PS4','Xbox One'],description:'塔洛斯一号空间站上的Typhon外星生物对抗。Arkane的沉浸式模拟杰作——变成咖啡杯穿过窗户、用凝胶枪搭建天桥。解决问题的自由度令人惊叹。',developer:'Arkane',publisher:'Bethesda Softworks'},
  {id:'cuphead',title:'Cuphead',appid:268910,themeColor:'#FFD700',rating:9.0,genre:['平台动作','射击','独立'],price:'$19.99',releaseYear:2017,platforms:['PC','PS4','Xbox One','Switch'],description:'复古橡皮管动画风格的弹幕Boss Rush。全手工绘制赛璐璐动画+原创爵士配乐。美丽、残酷且令人欲罢不能。',developer:'Studio MDHR',publisher:'Studio MDHR'},
  {id:'into_the_breach',title:'Into the Breach',appid:590380,themeColor:'#808080',rating:9.1,genre:['策略','回合制','科幻'],price:'$14.99',releaseYear:2018,platforms:['PC','Switch'],description:'控制机甲小队保护城市免受昆虫巨兽Vek的入侵。每回合都是一个小型解谜——FTL开发商的回合制策略杰作。',developer:'Subset Games',publisher:'Subset Games'},
  {id:'wasteland_3',title:'Wasteland 3',appid:719040,themeColor:'#B22222',rating:8.8,genre:['CRPG','后末日','回合制'],price:'$39.99',releaseYear:2020,platforms:['PC','PS4','Xbox One'],description:'沙漠游骑兵在冰冻的科罗拉多废土上建立基地。残酷的道德抉择+战术回合制战斗+黑暗幽默。',developer:'inXile',publisher:'inXile'},
  {id:'dragon_age_inq',title:'Dragon Age: Inquisition',appid:1222690,themeColor:'#2E8B57',rating:8.8,genre:['RPG','奇幻','开放世界'],price:'$39.99',releaseYear:2014,platforms:['PC','PS4','Xbox One'],description:'审判官在塞达斯大陆上封堵裂隙对抗远古恶魔。宏大的半开放世界+深度队友关系+2014年TGA年度游戏。',developer:'BioWare',publisher:'Electronic Arts'},
  {id:'pathfinder_wotr',title:'Pathfinder: Wrath of the Righteous',appid:1184370,themeColor:'#DC143C',rating:9.0,genre:['CRPG','奇幻','策略'],price:'$49.99',releaseYear:2021,platforms:['PC','PS4','Xbox One'],description:'在恶魔入侵的葛拉利昂世界中领导第五次圣战。神话道途系统——成为天使、巫妖、金龙或恶魔领主。',developer:'Owlcat Games',publisher:'META Publishing'},
  {id:'pillars_of_eternity_2',title:'Pillars of Eternity II: Deadfire',appid:560130,themeColor:'#00CED1',rating:8.7,genre:['CRPG','奇幻','冒险'],price:'$39.99',releaseYear:2018,platforms:['PC','PS4','Xbox One'],description:'在亡焰列岛追猎一位流浪之神。航海探索+实时暂停战斗+深度同伴关系——古典CRPG的现代复兴。',developer:'Obsidian',publisher:'Versus Evil'},
  {id:'scarlet_nexus',title:'Scarlet Nexus',appid:775500,themeColor:'#FF0000',rating:8.3,genre:['动作RPG','科幻','动漫'],price:'$59.99',releaseYear:2021,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X'],description:'超脑力者在脑庞克世界中对抗异形怪异。念力投掷+双主角视角+流畅的高速战斗。',developer:'Bandai Namco',publisher:'Bandai Namco'},
  {id:'chained_echoes',title:'Chained Echoes',appid:1229240,themeColor:'#9370DB',rating:9.0,genre:['JRPG','回合制','像素'],price:'$24.99',releaseYear:2022,platforms:['PC','PS4','Xbox One','Switch'],description:'单人开发7年的16-bit风格JRPG奇迹。机甲战斗+天空艇+政治阴谋——致敬Chrono Trigger和FF6的新时代经典。',developer:'Matthias Linda',publisher:'Deck13'},
  {id:'octopath_traveler_2',title:'Octopath Traveler II',appid:1971650,themeColor:'#DAA520',rating:8.8,genre:['JRPG','回合制','像素'],price:'$59.99',releaseYear:2023,platforms:['PC','PS4','PS5','Switch'],description:'八位旅人在索里苏帝亚大陆上的交织旅程。HD-2D美术风格的巅峰——像素+3D光影+电影化运镜。',developer:'Square Enix',publisher:'Square Enix'},
  {id:'pentiment',title:'Pentiment',appid:1205520,themeColor:'#8B4513',rating:8.9,genre:['冒险','历史','剧情'],price:'$19.99',releaseYear:2022,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X','Switch'],description:'16世纪巴伐利亚修道院中的手抄本谋杀谜案。中世纪手抄本美术风格+深刻的历史沉浸+令人心碎的抉择。',developer:'Obsidian',publisher:'Xbox Game Studios'},
  {id:'citizen_sleeper',title:'Citizen Sleeper',appid:1578650,themeColor:'#4169E1',rating:8.8,genre:['RPG','科幻','剧情'],price:'$19.99',releaseYear:2022,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X','Switch'],description:'一个数字意识在废弃空间站上寻求生存。骰子驱动的赛博朋克叙事——每一天都是五个骰子，每一个选择都在与时间赛跑。',developer:'Jump Over the Age',publisher:'Fellow Traveller'},
  {id:'sniper_elite_5',title:'Sniper Elite 5',appid:1029690,themeColor:'#8B4513',rating:8.3,genre:['战术射击','潜行','二战'],price:'$49.99',releaseYear:2022,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X'],description:'卡尔·费尔伯恩在1944年法国执行秘密狙击任务。招牌X射线击杀镜头+武器深度定制+入侵模式。',developer:'Rebellion',publisher:'Rebellion'},
  {id:'insurgency_sandstorm',title:'Insurgency: Sandstorm',appid:581320,themeColor:'#A0522D',rating:8.7,genre:['第一人称射击','战术','多人'],price:'$29.99',releaseYear:2018,platforms:['PC','PS4','Xbox One'],description:'中东战场的硬核战术FPS。一枪毙命+小队沟通+火力压制——没有小地图没有击杀提示。现代战争残酷现实的无情还原。',developer:'New World',publisher:'Focus Entertainment'},
  {id:'ready_or_not',title:'Ready or Not',appid:1144200,themeColor:'#2F4F4F',rating:8.9,genre:['第一人称射击','战术','SWAT'],price:'$39.99',releaseYear:2023,platforms:['PC'],description:'SWAT战术模拟。破门、清房、逮捕嫌犯、解救平民——慢就是快，快就是死。战术手电+防弹盾+破门锤的硬核CQB体验。',developer:'VOID Interactive',publisher:'VOID Interactive'},
  {id:'warframe',title:'Warframe',appid:230410,themeColor:'#4169E1',rating:8.6,genre:['动作','科幻','刷宝'],price:'Free to Play',releaseYear:2013,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X','Switch'],description:'Tenno战士在太阳系中对抗Grineer、Corpus和Infested。科幻忍者+深度MOD系统+开放世界平原。十年持续进化的免费游戏奇迹。',developer:'Digital Extremes',publisher:'Digital Extremes'},
  {id:'payday_3',title:'PAYDAY 3',appid:1272080,themeColor:'#1E90FF',rating:7.5,genre:['合作射击','犯罪','第一人称'],price:'$39.99',releaseYear:2023,platforms:['PC','PS5','Xbox Series X'],description:'Payday帮在纽约重出江湖。四人合作抢劫银行、艺术馆和运钞车——潜行或强攻，你的选择。',developer:'Starbreeze',publisher:'Deep Silver'},
  {id:'cult_of_the_lamb',title:'Cult of the Lamb',appid:1313140,themeColor:'#FF0000',rating:8.5,genre:['Roguelike','模拟','独立'],price:'$24.99',releaseYear:2022,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X','Switch'],description:'被献祭的羔羊成为古老邪神的使者。一半Roguelike地牢冒险，一半邪教基地管理——可爱与黑暗的奇妙平衡。',developer:'Massive Monster',publisher:'Devolver Digital'},
  {id:'la_noire',title:'L.A. Noire',appid:110800,themeColor:'#8B7355',rating:8.8,genre:['动作冒险','侦探','开放世界'],price:'$19.99',releaseYear:2011,platforms:['PC','PS4','Xbox One','Switch'],description:'Cole Phelps在1947年的洛杉矶调查凶杀、毒品和纵火案。革命性的面部动画技术——审讯时观察嫌疑人的微表情。',developer:'Team Bondi',publisher:'Rockstar Games'},
  {id:'spec_ops_the_line',title:'Spec Ops: The Line',appid:50300,themeColor:'#DAA520',rating:8.7,genre:['第三人称射击','剧情','军事'],price:'$29.99',releaseYear:2012,platforms:['PC'],description:'三角洲部队在沙暴淹没的迪拜展开救援——但一切都不像表面看起来那样。军事射击游戏外表下是对战争和暴力的深刻批判。',developer:'Yager',publisher:'2K'},
  {id:'dying_light_2',title:'Dying Light 2 Stay Human',appid:534380,themeColor:'#FF8C00',rating:8.0,genre:['开放世界','动作','生存'],price:'$59.99',releaseYear:2022,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X'],description:'在城市维勒多中跑酷求生。白天探索、夜晚恐怖——感染者变得更加致命。跑酷+战斗+昼夜循环的紧张融合。',developer:'Techland',publisher:'Techland'},
  {id:'evil_within_2',title:'The Evil Within 2',appid:601430,themeColor:'#DC143C',rating:8.5,genre:['生存恐怖','动作','心理惊悚'],price:'$39.99',releaseYear:2017,platforms:['PC','PS4','Xbox One'],description:'塞巴斯蒂安进入STEM世界拯救女儿。半开放关卡+资源管理+怪诞Boss设计——三上真司恐怖美学的现代进化。',developer:'Tango Gameworks',publisher:'Bethesda Softworks'},
  {id:'until_dawn',title:'Until Dawn',appid:2172010,themeColor:'#800000',rating:8.5,genre:['恐怖','剧情','选择'],price:'$59.99',releaseYear:2015,platforms:['PC','PS4'],description:'八个年轻人在雪山别墅中度过恐怖一夜。蝴蝶效应叙事——任何一个选择都可能决定谁活到最后。',developer:'Supermassive Games',publisher:'Sony'},
  {id:'rainbow_six_siege',title:"Tom Clancy Rainbow Six Siege",appid:359550,themeColor:'#FFA500',rating:8.8,genre:['第一人称射击','战术','多人'],price:'$19.99',releaseYear:2015,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X'],description:'5v5战术围攻——破坏、侦查、团队合作。每一面墙都可以被炸开。持续8年+的更新使其成为竞技FPS的常青树。',developer:'Ubisoft Montreal',publisher:'Ubisoft'},
  {id:'battlefield_1',title:'Battlefield 1',appid:1238840,themeColor:'#8B4513',rating:8.7,genre:['第一人称射击','历史','多人'],price:'$39.99',releaseYear:2016,platforms:['PC','PS4','Xbox One'],description:'回到第一次世界大战的硝烟战场。飞艇坠毁、坦克冲锋、骑兵砍杀——寒霜引擎呈现的史诗级全面战争体验。',developer:'DICE',publisher:'Electronic Arts'},
  {id:'mortal_kombat_1',title:'Mortal Kombat 1',appid:1971870,themeColor:'#FF8C00',rating:8.4,genre:['格斗','动作','血腥'],price:'$69.99',releaseYear:2023,platforms:['PC','PS5','Xbox Series X','Switch'],description:'火神刘康重塑的宇宙——经典角色在新时间线中重生。系列最流畅的战斗系统+Kameo辅助角色+电影化故事模式。',developer:'NetherRealm',publisher:'Warner Bros. Games'},
  {id:'fifa_23',title:'EA Sports FC 24',appid:2195250,themeColor:'#228B22',rating:8.0,genre:['体育','足球','模拟'],price:'$69.99',releaseYear:2023,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X','Switch'],description:'世界足球游戏的旗舰新篇章。HyperMotionV技术+女足UT+跨平台联机。足球游戏30年的传承与革新。',developer:'EA Sports',publisher:'Electronic Arts'},
  {id:'ghost_recon_wildlands',title:'Ghost Recon Wildlands',appid:460930,themeColor:'#228B22',rating:8.0,genre:['开放世界','战术射击','合作'],price:'$49.99',releaseYear:2017,platforms:['PC','PS4','Xbox One'],description:'幽灵小队在玻利维亚瓦解圣塔布兰卡贩毒集团。广袤的开放世界+四人战术合作+完全自由的行动顺序。',developer:'Ubisoft Paris',publisher:'Ubisoft'},
  {id:'powerwash_sim',title:'PowerWash Simulator',appid:1290000,themeColor:'#00BFFF',rating:8.4,genre:['模拟','休闲','解压'],price:'$24.99',releaseYear:2022,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X','Switch'],description:'用高压水枪将肮脏的表面冲洗干净。没有分数、没有时间限制——纯粹的清洁满足感。你以为是玩笑，结果玩了50小时。',developer:'FuturLab',publisher:'Square Enix Collective'},
  {id:'mhr_sunbreak',title:'Monster Hunter Rise: Sunbreak',appid:1880360,themeColor:'#DC143C',rating:9.0,genre:['动作RPG','狩猎','合作'],price:'$39.99',releaseYear:2022,platforms:['PC','PS4','PS5','Xbox One','Xbox Series X','Switch'],description:'炎火村的猎人前往埃尔加德王国迎战古龙。翔虫系统+替换技+随从牙猎犬——MH史上最流畅的狩猎体验。',developer:'Capcom',publisher:'Capcom'},
  {id:'kentucky_route_zero',title:'Kentucky Route Zero',appid:231200,themeColor:'#2F4F4F',rating:9.0,genre:['冒险','剧情','超现实'],price:'$24.99',releaseYear:2020,platforms:['PC','PS4','Xbox One','Switch'],description:'沿着一条秘密的地下公路穿越魔幻现实主义的美国。极简几何美术+文学级文本+环境叙事。一首关于债务、记忆和消失的交互式诗歌。',developer:'Cardboard Computer',publisher:'Annapurna Interactive'},
  {id:'kingdom_come',title:'Kingdom Come: Deliverance',appid:379430,themeColor:'#8B4513',rating:8.5,genre:['开放世界','RPG','历史'],price:'$29.99',releaseYear:2018,platforms:['PC','PS4','Xbox One'],description:'铁匠之子亨利在15世纪波西米亚的复仇之旅。追求极致历史真实感的中世纪RPG。',developer:'Warhorse Studios',publisher:'Deep Silver'}
];

var insertPoint = data.lastIndexOf('];');
var newGamesStr = newGames.map(function(g) {
  var parts = ['  {'];
  parts.push('    id:"' + g.id + '", title:"' + g.title + '"');
  parts.push(', appid:' + (g.appid || 'null'));
  if (g.posterCDN) parts.push(', posterCDN:"' + g.posterCDN + '", bgCDN:"' + g.bgCDN + '"');
  var glowAlpha = g.rating >= 9.5 ? '88' : '55';
  parts.push(', themeColor:"' + g.themeColor + '"');
  parts.push(', glowShadow:"0 0 ' + (g.rating >= 9.5 ? 42 : 36) + 'px ' + g.themeColor + glowAlpha + '"');
  parts.push(', rating:' + g.rating.toFixed(1));
  parts.push(', genre:["' + g.genre.join('","') + '"]');
  parts.push(', price:"' + g.price + '"');
  parts.push(', releaseYear:' + g.releaseYear);
  parts.push(', platforms:["' + g.platforms.join('","') + '"]');
  parts.push(', description:"' + g.description + '"');
  parts.push(', developer:"' + g.developer + '", publisher:"' + g.publisher + '"');
  parts.push('  }');
  return parts.join(',');
}).join(',\n');

data = data.slice(0, insertPoint) + ',\n' + newGamesStr + '\n];' + data.slice(insertPoint + 2);
fs.writeFileSync('js/data.js', data);
console.log('OK: Added ' + newGames.length + ' more games');
