import { Persona } from "./types";

export const MONTHS = [
  { value: "1月", node: "年货节/跨年盛典" },
  { value: "2月", node: "情人节/春季上客潮" },
  { value: "3月", node: "三八女子运动焕新" },
  { value: "4月", node: "春日徒步户外防风季" },
  { value: "5月", node: "五一出行/夏季凉爽装备" },
  { value: "6月", node: "618年中电商狂欢战役" },
  { value: "7月", node: "暑期潮流运动聚落" },
  { value: "8月", node: "初秋晨跑/新学期蓄水" },
  { value: "9月", node: "9月高校开学黄金季" },
  { value: "10月", node: "10月国庆黄金周出游季" },
  { value: "11月", node: "双11数字电商主阵地" },
  { value: "12月", node: "双12/年终冬季保暖大赏" }
];

export const INITIAL_PERSONAS: Persona[] = [
  {
    id: "campus",
    name: "校园运动党",
    tags: ["活力青春", "高性价比", "实战穿耐"],
    target: "高校及中学在读，崇尚运动明星与圈层穿搭，对性价比高度敏感，主攻千元以下板鞋和篮球品类。",
    avatarColor: "bg-blue-500",
    cycle: "4周尝新周期",
    categoryPrefs: ["复古滑板鞋", "经典板鞋", "实战篮球鞋"],
    colorPrefs: ["熊猫黑白", "大学蓝", "经典白卡其"],
    heatHistory: [
      { month: "4月", value: 65 },
      { month: "5月", value: 72 },
      { month: "6月", value: 80 },
      { month: "7月", value: 92 },
      { month: "8月", value: 95 },
      { month: "9月", value: 98 },
      { month: "10月", value: 88 },
      { month: "11月", value: 82 },
      { month: "12月", value: 75 }
    ]
  },
  {
    id: "retro",
    name: "复古潮人",
    tags: ["街头文化", "经典复刻", "千禧机能"],
    target: "泛一二线城市年轻群落，热衷小红书、得物等穿搭指南，极重设计内涵与材质肌理（如翻毛皮与银反光）。",
    avatarColor: "bg-orange-500",
    cycle: "2周尝新周期",
    categoryPrefs: ["千禧老爹鞋", "华夫慢跑鞋", "高帮AJ篮球鞋"],
    colorPrefs: ["金属太空银", "牛油果浅绿", "椰奶米白"],
    heatHistory: [
      { month: "4月", value: 75 },
      { month: "5月", value: 80 },
      { month: "6月", value: 85 },
      { month: "7月", value: 82 },
      { month: "8月", value: 88 },
      { month: "9月", value: 94 },
      { month: "10月", value: 96 },
      { month: "11月", value: 91 },
      { month: "12月", value: 89 }
    ]
  },
  {
    id: "runner",
    name: "硬核跑者",
    tags: ["极客装备", "能量回馈", "极致缓震"],
    target: "马拉松日常跑者、百公里路跑挑战者，极重前掌反馈、碳板刚性及ReactX/ZoomX中底物理性能极限。",
    avatarColor: "bg-emerald-500",
    cycle: "12周周期更换",
    categoryPrefs: ["专业日常跑鞋", "碳板竞速鞋", "徒步越野鞋"],
    colorPrefs: ["荧光绿/高亮黄", "竞速橘色", "酷黑碳纤"],
    heatHistory: [
      { month: "4月", value: 90 },
      { month: "5月", value: 85 },
      { month: "6月", value: 70 },
      { month: "7月", value: 65 },
      { month: "8月", value: 78 },
      { month: "9月", value: 95 },
      { month: "10月", value: 98 },
      { month: "11月", value: 90 },
      { month: "12月", value: 72 }
    ]
  },
  {
    id: "office",
    name: "都市轻运动",
    tags: ["极简百搭", "商务通勤", "全天脚感"],
    target: "都市白领阶层、全能型创意工作者，需要一双不喧宾夺主、却全天极干爽好穿，能在正装与休闲游刃的单品。",
    avatarColor: "bg-violet-500",
    cycle: "8周置换周期",
    categoryPrefs: ["舒适慢跑鞋", "超轻百搭板鞋", "乐福运动改良鞋"],
    colorPrefs: ["极致纯白", "磨砂冷灰", "曜石深曜黑"],
    heatHistory: [
      { month: "4月", value: 78 },
      { month: "5月", value: 82 },
      { month: "6月", value: 85 },
      { month: "7月", value: 75 },
      { month: "8月", value: 80 },
      { month: "9月", value: 87 },
      { month: "10月", value: 91 },
      { month: "11月", value: 88 },
      { month: "12月", value: 84 }
    ]
  },
  {
    id: "collector",
    name: "潮流收藏家",
    tags: ["限量独占", "抽签狂热", "投资理财"],
    target: "资深鞋头级玩家，热衷于收集Nike SB、Jordan限量版与重磅设计师联名，密切跟踪二级市场流速。",
    avatarColor: "bg-red-500",
    cycle: "1周抢购频次",
    categoryPrefs: ["重磅联名鞋", "复刻AJ1篮球鞋", "Dunk SB限量"],
    colorPrefs: ["倒勾棕色", "芝加哥红", "解构白灰"],
    heatHistory: [
      { month: "4月", value: 94 },
      { month: "5月", value: 95 },
      { month: "6月", value: 91 },
      { month: "7月", value: 96 },
      { month: "8月", value: 93 },
      { month: "9月", value: 97 },
      { month: "10月", value: 92 },
      { month: "11月", value: 98 },
      { month: "12月", value: 94 }
    ]
  },
  {
    id: "outdoor",
    name: "户外机能派",
    tags: ["ACG户外", "防雨防风", "全地形底"],
    target: "山系穿搭爱好者与周末徒步常客。对GORE-TEX科技、防滑Vibram底有极度执念，崇尚硬核机能美学。",
    avatarColor: "bg-teal-500",
    cycle: "6周采购周期",
    categoryPrefs: ["ACG越野鞋", "Gore-Tex慢跑", "户外高帮靴"],
    colorPrefs: ["大地沙色", "石墨深灰", "荧光熔岩橙"],
    heatHistory: [
      { month: "4月", value: 85 },
      { month: "5月", value: 88 },
      { month: "6月", value: 84 },
      { month: "7月", value: 89 },
      { month: "8月", value: 91 },
      { month: "9月", value: 93 },
      { month: "10月", value: 96 },
      { month: "11月", value: 90 },
      { month: "12月", value: 86 }
    ]
  },
  {
    id: "skater",
    name: "街头滑板党",
    tags: ["街头滑板", "耐磨橡胶", "超低重心"],
    target: "滑板爱好者与街头文化忠实粉丝，重视鞋底对板面的掌控感、侧向包裹力与翻板耐磨防护。",
    avatarColor: "bg-pink-500",
    cycle: "3周尝新周期",
    categoryPrefs: ["Dunk SB滑板", "Zoom Blazer", "经典硫化鞋"],
    colorPrefs: ["墨绿麂皮", "烟熏灰", "生胶黄底"],
    heatHistory: [
      { month: "4月", value: 74 },
      { month: "5月", value: 76 },
      { month: "6月", value: 80 },
      { month: "7月", value: 83 },
      { month: "8月", value: 86 },
      { month: "9月", value: 90 },
      { month: "10月", value: 85 },
      { month: "11月", value: 82 },
      { month: "12月", value: 78 }
    ]
  },
  {
    id: "fitness",
    name: "力量健身狂",
    tags: ["深蹲硬拉", "零落差底", "坚实掌控"],
    target: "专注力量训练、综合体能及CrossFit项目的举铁达人。热衷于完全稳定的低跟落差底与防滑侧支撑。",
    avatarColor: "bg-sky-550",
    cycle: "16周周期更换",
    categoryPrefs: ["Metcon训练鞋", "多功能平底鞋", "赤足感跑鞋"],
    colorPrefs: ["酷黑亮橙", "海军蓝白", "数码迷彩"],
    heatHistory: [
      { month: "4月", value: 80 },
      { month: "5月", value: 82 },
      { month: "6月", value: 84 },
      { month: "7月", value: 85 },
      { month: "8月", value: 81 },
      { month: "9月", value: 84 },
      { month: "10月", value: 88 },
      { month: "11月", value: 86 },
      { month: "12月", value: 80 }
    ]
  },
  {
    id: "casual",
    name: "圆领卫衣党",
    tags: ["舒适无脑", "卫衣搭配", "居家街头"],
    target: "高频居家办公者或周末休闲人群，核心诉求是极易穿脱、柔软脚感、以及适配黑灰色系大轮廓服饰入秋款。",
    avatarColor: "bg-indigo-500",
    cycle: "5周更新周期",
    categoryPrefs: ["一脚蹬休闲", "华夫舒适鞋", "经典阿甘鞋"],
    colorPrefs: ["高级花灰", "燕麦米色", "极致纯黑"],
    heatHistory: [
      { month: "4月", value: 85 },
      { month: "5月", value: 89 },
      { month: "6月", value: 86 },
      { month: "7月", value: 87 },
      { month: "8月", value: 90 },
      { month: "9月", value: 94 },
      { month: "10月", value: 92 },
      { month: "11月", value: 91 },
      { month: "12月", value: 88 }
    ]
  },
  {
    id: "yoga",
    name: "女神瑜伽风",
    tags: ["裸感轻盈", "优雅配色", "自律轻快"],
    target: "瑜伽、普拉提爱好者及健康生活倡导者。执着于轻量、高弹中底材料与温柔治愈系色盘。",
    avatarColor: "bg-rose-400",
    cycle: "4周尝新周期",
    categoryPrefs: ["超轻跑鞋", "一脚蹬编织", "透气训练单鞋"],
    colorPrefs: ["浅樱花粉", "仙气藕荷", "薄荷微蓝"],
    heatHistory: [
      { month: "4月", value: 88 },
      { month: "5月", value: 91 },
      { month: "6月", value: 92 },
      { month: "7月", value: 94 },
      { month: "8月", value: 95 },
      { month: "9月", value: 91 },
      { month: "10月", value: 88 },
      { month: "11月", value: 86 },
      { month: "12月", value: 82 }
    ]
  },
  {
    id: "historic",
    name: "华夫复古派",
    tags: ["经典传奇", "历史复刻", "华夫鞋底"],
    target: "球鞋史、Vintage服饰学者级爱好者，推崇Nike创始人手造原始华夫底，喜爱尼龙与麂皮的经典拼接感。",
    avatarColor: "bg-amber-600",
    cycle: "8周周期更新",
    categoryPrefs: ["Waffle Trainer", "Daybreak复刻", "LDWaffle重构"],
    colorPrefs: ["经典宝蓝橙", "复古暗红", "橄榄绿米黄"],
    heatHistory: [
      { month: "4月", value: 80 },
      { month: "5月", value: 84 },
      { month: "6月", value: 81 },
      { month: "7月", value: 80 },
      { month: "8月", value: 82 },
      { month: "9月", value: 85 },
      { month: "10月", value: 88 },
      { month: "11月", value: 84 },
      { month: "12月", value: 81 }
    ]
  },
  {
    id: "golf",
    name: "极客高尔夫",
    tags: ["果岭科技", "坚固底纹", "防水皮面"],
    target: "高端运动客群与高球极客。需要具备全气候防泼水皮面，以及能在湿滑草地上提供强力反向扭矩底纹的球鞋。",
    avatarColor: "bg-green-700",
    cycle: "12周采购周期",
    categoryPrefs: ["Golf Air Zoom", "Air Jordan Golf", "防水果岭鞋"],
    colorPrefs: ["翡翠深绿", "亮白金标", "冷银白"],
    heatHistory: [
      { month: "4月", value: 70 },
      { month: "5月", value: 72 },
      { month: "6月", value: 75 },
      { month: "7月", value: 74 },
      { month: "8月", value: 71 },
      { month: "9月", value: 76 },
      { month: "10月", value: 80 },
      { month: "11月", value: 78 },
      { month: "12月", value: 72 }
    ]
  },
  {
    id: "tennis",
    name: "街头网球手",
    tags: ["复古硬地", "强横向支撑", "经典优雅"],
    target: "网球爱好者或崇尚Tennis Core、Old Money复古风的消费群，喜爱皮革拼接、坚实外侧防翻折板。",
    avatarColor: "bg-cyan-600",
    cycle: "10周更新周期",
    categoryPrefs: ["Court Classic", "网球全皮鞋", "硬地专业鞋"],
    colorPrefs: ["复古白绿", "纯白金钩", "温布尔登粉蓝"],
    heatHistory: [
      { month: "4月", value: 78 },
      { month: "5月", value: 80 },
      { month: "6月", value: 78 },
      { month: "7月", value: 79 },
      { month: "8月", value: 81 },
      { month: "9月", value: 85 },
      { month: "10月", value: 84 },
      { month: "11月", value: 80 },
      { month: "12月", value: 75 }
    ]
  },
  {
    id: "frisbee",
    name: "飞盘活力派",
    tags: ["草地抓地", "急停防侧滑", "多端亮彩"],
    target: "活跃于城市公园的飞盘、腰旗橄榄球青年玩家，追求草地高防滑性能、炫彩视觉冲击与易清洗透气鞋面。",
    avatarColor: "bg-yellow-500",
    cycle: "3周尝新周期",
    categoryPrefs: ["碎钉飞盘跑鞋", "草地启动鞋", "轻透网面鞋"],
    colorPrefs: ["熔岩柠檬黄", "荧光电子蓝", "白粉绿拼接"],
    heatHistory: [
      { month: "4月", value: 82 },
      { month: "5月", value: 88 },
      { month: "6月", value: 89 },
      { month: "7月", value: 92 },
      { month: "8月", value: 95 },
      { month: "9月", value: 91 },
      { month: "10月", value: 84 },
      { month: "11月", value: 80 },
      { month: "12月", value: 74 }
    ]
  },
  {
    id: "hoops",
    name: "竞霸篮球迷",
    tags: ["实战信仰", "巨星签名", "顶级科技"],
    target: "水泥地、室内木地板的重度实战党，对Kobe、LeBron、KD签名鞋的配置如数家珍，崇尚热血赛场拼抢。",
    avatarColor: "bg-purple-600",
    cycle: "6周置换周期",
    categoryPrefs: ["科比实战款", "詹姆斯重装版", "欧文灵动款"],
    colorPrefs: ["黑曼巴酷黑", "紫金王朝", "多彩涂鸦"],
    heatHistory: [
      { month: "4月", value: 91 },
      { month: "5月", value: 94 },
      { month: "6月", value: 96 },
      { month: "7月", value: 97 },
      { month: "8月", value: 98 },
      { month: "9月", value: 95 },
      { month: "10月", value: 92 },
      { month: "11月", value: 93 },
      { month: "12月", value: 90 }
    ]
  },
  {
    id: "hypegirl",
    name: "潮流女鞋头",
    tags: ["增高设计", "撞色重构", "甜酷前沿"],
    target: "追求时尚张力的年轻女性。重度社交平台玩咖，极其推崇厚底增高设计、粉嫩拼色，擅长极具视觉张力的穿搭。",
    avatarColor: "bg-fuchsia-400",
    cycle: "2周尝新周期",
    categoryPrefs: ["厚底Dunk", "经典AF1厚底版", "Tech Hera高脚款"],
    colorPrefs: ["草莓香草", "焦糖爆米花", "黑白奥利奥"],
    heatHistory: [
      { month: "4月", value: 89 },
      { month: "5px", value: 91 },
      { month: "6月", value: 93 },
      { month: "7月", value: 95 },
      { month: "8月", value: 96 },
      { month: "9月", value: 98 },
      { month: "10月", value: 94 },
      { month: "11月", value: 95 },
      { month: "12月", value: 91 }
    ]
  },
  {
    id: "cyclist",
    name: "都市骑行客",
    tags: ["流线机能", "反光织物", "硬前掌控"],
    target: "城市死飞、公路车爱好者，极度推崇全反光编织鞋面和防脱咬合齿纹底，可兼顾硬挺踏感与深夜漫行安全。",
    avatarColor: "bg-stone-500",
    cycle: "8周周期更新",
    categoryPrefs: ["骑行轻跑鞋", "反光网面通勤", "气动流线板鞋"],
    colorPrefs: ["高反光灰银", "赛博极黑", "石榴红"],
    heatHistory: [
      { month: "4月", value: 72 },
      { month: "5月", value: 75 },
      { month: "6月", value: 73 },
      { month: "7月", value: 78 },
      { month: "8月", value: 80 },
      { month: "9月", value: 82 },
      { month: "10月", value: 84 },
      { month: "11月", value: 79 },
      { month: "12月", value: 72 }
    ]
  },
  {
    id: "minimalist",
    name: "极极简主义",
    tags: ["碳零概念", "再生尼龙", "环保美学"],
    target: "追逐极致极简灰白穿搭与环保可持续理念的核心群体，对可循环材料再生制法有着极强忠诚度。",
    avatarColor: "bg-slate-400",
    cycle: "12周周期置换",
    categoryPrefs: ["Next Nature跑鞋", "Space Space老爹", "极致纯棉便鞋"],
    colorPrefs: ["环保燕麦白", "苔藓斑驳灰", "素米偏白"],
    heatHistory: [
      { month: "4月", value: 80 },
      { month: "5月", value: 82 },
      { month: "6月", value: 80 },
      { month: "7月", value: 81 },
      { month: "8月", value: 83 },
      { month: "9月", value: 86 },
      { month: "10月", value: 85 },
      { month: "11月", value: 84 },
      { month: "12月", value: 80 }
    ]
  },
  {
    id: "classic",
    name: "经典阿甘党",
    tags: ["美式穿耐", "复古皮革", "EVA折痕"],
    target: "看重极致复古修长鞋身与阿甘鞋红蓝白三色经典撞色的死忠粉，执迷于元祖皮革车线与锯齿轻脚底感。",
    avatarColor: "bg-red-500",
    cycle: "6周更新周期",
    categoryPrefs: ["Cortez元祖版", "复古皮革鞋", "休闲跑鞋复刻"],
    colorPrefs: ["元祖红蓝白", "皮质黑白金", "麂皮卡其棕"],
    heatHistory: [
      { month: "4月", value: 83 },
      { month: "5月", value: 87 },
      { month: "6月", value: 84 },
      { month: "7月", value: 85 },
      { month: "8月", value: 88 },
      { month: "9月", value: 90 },
      { month: "10月", value: 92 },
      { month: "11月", value: 86 },
      { month: "12月", value: 81 }
    ]
  },
  {
    id: "dancer",
    name: "街舞练习生",
    tags: ["低重脚感", "耐磨硫化", "关节防护"],
    target: "街头Breaking/Hip-hop舞者。注重平底硫化的极干脆踏板与超薄鞋身带来的灵敏空翻关节反馈。",
    avatarColor: "bg-amber-500",
    cycle: "4周尝新周期",
    categoryPrefs: ["Blazer Mid", "Air Force 1 Light", "全粒面皮革板鞋"],
    colorPrefs: ["黑水泥", "小麦生胶色", "炫黑红条"],
    heatHistory: [
      { month: "4月", value: 78 },
      { month: "5月", value: 81 },
      { month: "6月", value: 83 },
      { month: "7月", value: 84 },
      { month: "8月", value: 86 },
      { month: "9月", value: 91 },
      { month: "10月", value: 88 },
      { month: "11月", value: 84 },
      { month: "12月", value: 80 }
    ]
  },
  {
    id: "cyberpunk",
    name: "赛博机能狂",
    tags: ["防水防割", "异形鞋掌", "黑域美学"],
    target: "热衷科技流、解构风与全哑光酷黑的高阶潮牌玩家。对全天候防泼溅面料与未来机能插锁无法抗拒。",
    avatarColor: "bg-zinc-800",
    cycle: "5周置换周期",
    categoryPrefs: ["Kiger异形山地", "ISPA先锋蝉翼", "解构高帮机能"],
    colorPrefs: ["哑光极黑", "蝉翼冰蓝", "工业霓虹黄"],
    heatHistory: [
      { month: "4月", value: 75 },
      { month: "5月", value: 78 },
      { month: "6月", value: 82 },
      { month: "7月", value: 81 },
      { month: "8月", value: 83 },
      { month: "9月", value: 87 },
      { month: "10月", value: 88 },
      { month: "11月", value: 82 },
      { month: "12月", value: 79 }
    ]
  },
  {
    id: "climber",
    name: "徒步攀登者",
    tags: ["抗扭加固", "全帮护踝", "加硬齿底"],
    target: "资深攀登野营发烧友，对鞋面尼龙防撕裂涂层、重装全护真皮帮以及加深齿纹抓地力有极强依赖。",
    avatarColor: "bg-emerald-700",
    cycle: "16周周期更换",
    categoryPrefs: ["ACG护踝高帮", "全地形加厚鞋", "防滑攀岩靴"],
    colorPrefs: ["丛林深绿", "泥土深卡其", "岩石碳黑"],
    heatHistory: [
      { month: "4月", value: 80 },
      { month: "5月", value: 83 },
      { month: "6月", value: 81 },
      { month: "7月", value: 85 },
      { month: "8月", value: 87 },
      { month: "9月", value: 91 },
      { month: "10月", value: 93 },
      { month: "11月", value: 88 },
      { month: "12月", value: 82 }
    ]
  },
  {
    id: "snowboard",
    name: "冰雪玩家",
    tags: ["3M保暖", "雪地防水", "抽拉索带"],
    target: "专注高阶冬季滑行或雪系生活周边的活力消费者，寻求极御寒保暖与全天候干燥的雪道板鞋。",
    avatarColor: "bg-sky-300",
    cycle: "12周采购周期",
    categoryPrefs: ["保暖防水靴", "加厚ACG", "雪道联名复古"],
    colorPrefs: ["极地雪白", "科技荧光绿", "冰晶淡蓝"],
    heatHistory: [
      { month: "4月", value: 75 },
      { month: "5月", value: 70 },
      { month: "6月", value: 68 },
      { month: "7月", value: 72 },
      { month: "8月", value: 75 },
      { month: "9月", value: 80 },
      { month: "10月", value: 85 },
      { month: "11月", value: 92 },
      { month: "12月", value: 98 }
    ]
  },
  {
    id: "camper",
    name: "周末露营家",
    tags: ["透气抗污", "全掌软弹", "一踩即穿"],
    target: "向往大自然微露营的青年人群，鞋头需具备高密度橡胶防泥水易擦洗性能，且踩跟脚感绝伦舒适。",
    avatarColor: "bg-amber-800",
    cycle: "8周周期置换",
    categoryPrefs: ["一脚蹬棉拖", "轻便防溅滑板", "华夫懒人鞋"],
    colorPrefs: ["落叶卡其", "橄榄绿", "南瓜土黄"],
    heatHistory: [
      { month: "4月", value: 84 },
      { month: "5月", value: 89 },
      { month: "6月", value: 87 },
      { month: "7月", value: 92 },
      { month: "8月", value: 95 },
      { month: "9月", value: 96 },
      { month: "10月", value: 90 },
      { month: "11月", value: 84 },
      { month: "12月", value: 78 }
    ]
  }
];

export const SHOE_COLORS: Record<string, { body: string; swoosh: string; sole: string; highlight: string; accent: string }> = {
  "dunk-panda": { body: "#E2E8F0", swoosh: "#111111", sole: "#111111", highlight: "#1A1A1A", accent: "#E2E8F0" },
  "af1-white": { body: "#FFFFFF", swoosh: "#E2E8F0", sole: "#F1F5F9", highlight: "#CBD5E1", accent: "#FFFFFF" },
  "vomero": { body: "#CBD5E1", swoosh: "#FF6B35", sole: "#475569", highlight: "#E2E8F0", accent: "#E11D48" },
  "dnd": { body: "#1E293B", swoosh: "#E1FF00", sole: "#111111", highlight: "#1BB4E6", accent: "#E1FF00" },
  "pegasus": { body: "#FF6B35", swoosh: "#FFFFFF", sole: "#1E293B", highlight: "#F97316", accent: "#1E293B" },
  "kobe-8": { body: "#1E1B4B", swoosh: "#FBBF24", sole: "#111111", highlight: "#4338CA", accent: "#F2F4F7" },
  "court-class": { body: "#FFFFFF", swoosh: "#1A5F20", sole: "#F5F5DC", highlight: "#E2E8F0", accent: "#1A5F20" },
  "blazer-77": { body: "#F8FAFC", swoosh: "#0F172A", sole: "#FEF08A", highlight: "#E2E8F0", accent: "#64748B" },
  "p6000": { body: "#F1F5F9", swoosh: "#94A3B8", sole: "#334155", highlight: "#CBD5E1", accent: "#0F172A" },
  "tech-hera": { body: "#F4F4F5", swoosh: "#A1A1AA", sole: "#E4E4E7", highlight: "#D4D4D8", accent: "#71717A" },
  "acg-mountain": { body: "#365314", swoosh: "#FFFFFF", sole: "#1A2E05", highlight: "#4D7C0F", accent: "#F97316" },
  "airjordan-1": { body: "#EF4444", swoosh: "#111111", sole: "#FFFFFF", highlight: "#111111", accent: "#EF4444" }
};
