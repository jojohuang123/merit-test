const questions = [
  {
    id: 1,
    title: "朋友介绍",
    text: "在聚会中，你朋友突然带来了一个新朋友。下面的所有介绍语句中，最吸引你的是：",
    options: [
      "“TA 人特别有趣幽默，还喜欢做手工、玩摄影”",
      "“TA 挺勇敢的，这些年一直为弱势群体发声”",
      "“TA 本科复旦、研究生北大，校招进了字节核心部门”",
      "“TA 是创二代，在做 AI 创业，刚融了一轮”",
    ],
    optionScores: [0, 0, 3, 3],
  },
  {
    id: 2,
    title: "同龄人动态",
    text: "连续刷到几个同龄人的动态：有人拿到 offer，有人被一大群好友围着庆生，有人订婚，还有人在Gap Year环游欧洲。你第一反应更像：",
    options: [
      "挺好，大家都有自己的节奏",
      "会小小破防一下，但刷过去也就过去了",
      "内心开始像阴沟里的老鼠：那我呢？",
      "这下真让他们装到了。等着，下次我也要装个大的",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 3,
    title: "游泳局",
    text: "你和朋友约了一个游泳局，本来只是动一动、泡泡水、聊聊天。你更像：",
    options: [
      "游多少算多少，今天肯下水已经很优秀",
      "会看一下自己游了多远，但不太较劲",
      "忍不住看配速、距离，心里默默和别人比一下",
      "必须在所有朋友中游得第一名",
    ],
    optionScores: [0, 1, 2, 3],
  },
  {
    id: 4,
    title: "生病赶进度",
    text: "你发烧了，但项目还卡在你手里，群里有人疯狂艾特你。你更可能：",
    options: [
      "请假睡觉，项目不至于因为少了我一天就亡了",
      "先睡一会儿，醒了能做多少算多少",
      "一边骂老板同事毫无人性，一边还是忍不住回消息",
      "吃颗退烧药顶住继续干，别让我成了整个项目的卡点",
    ],
    optionScores: [0, 1, 2, 3],
  },
  {
    id: 5,
    title: "周末也要有质量",
    text: "忙了一周，到了周末，你本来只想放空。看到别人周边游、音乐节、做陶艺、探店，看起来精彩又松弛。你更像：",
    options: [
      "我躺着也算休息，周末又不用交作业",
      "会有点羡慕，但还是按自己当下想做的来",
      "突然觉得这个周末得有点没质量",
      "得安排点“像样”的活动，连放松都不能显得太普通",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 6,
    title: "失败公开",
    text: "你想做一个新的自媒体账号，但前几条大概率数据很烂，熟人也可能刷到。你会：",
    options: [
      "烂就烂，先发了再说。",
      "先用小号试试，不主动告诉熟人。",
      "内容还没发，先把熟人屏蔽一轮。",
      "很怕别人看到那样差劲的我，偷偷笑话我。",
    ],
    optionScores: [0, 1, 2, 3],
  },
  {
    id: 7,
    title: "国庆旅行含金量",
    text: "你国庆去了一个大众景点，并没有出片，但玩得挺开心；回来刷到朋友的冰岛极光、南非自驾、新西兰的平静阳光，你会：",
    options: [
      "我开心就行，旅行又不参加 QS 排名",
      "会羡慕一下，但我的旅行也很好",
      "会觉得自己的假期好像少了点东西",
      "会突然觉得自己这趟像“低配版旅行”",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 8,
    title: "被夸奖",
    text: "有人认真夸你，你心里最容易暗爽的是哪一句？",
    options: [
      "“跟你待着很舒服，你这个人很真诚。”",
      "“你最近状态真的变好了，有在好好照顾自己。”",
      "“你明显比很多同龄人高一个 level。”",
      "“你和那些拼命证明自己的人不一样，你很清醒、很洒脱。”",
    ],
    optionScores: [0, 1, 3, 3],
  },
  {
    id: 9,
    title: "高质量 Gap",
    text: "你突然拥有一个月完全属于自己的空档期。别人还在上班、准备面试，没有人停下来，你更像：",
    options: [
      "太好了，肯定彻底放松",
      "先好好玩一阵，之后再说",
      "玩几天就慌了，开始收藏课程和干货",
      "会把旅行、体验和学习都排进去，必须是一段精彩的“高质量 Gap”",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 10,
    title: "普通同学",
    text: "以前成绩非常 top 的同学，现在在小县城过着普通生活，朋友圈就是做菜、散步、看日落。你心里更可能：",
    options: [
      "挺好的，日子过得舒服最重要",
      "有点羡慕，至少 TA 看起来不拧巴",
      "会觉得有点可惜，明明当年也是年级前几",
      "暗暗松口气：幸好我没有活成这样",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 11,
    title: "职场厌蠢",
    text: "一个同事人很好，但开会经常慢半拍，同一件事要解释两遍。你更接近：",
    options: [
      "没关系，工作里大家擅长的东西不一样",
      "会有点累，但我还是耐心解释",
      "会尽量客气，但心里不想和 TA 合作",
      "会很下头，受不了蠢人一点",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 12,
    title: "朋友圈草稿箱",
    text: "你记录了一个瞬间：地摊上的盗版丑玩偶特别搞笑，刚拌开的面香得离谱。你突然想发朋友圈：",
    options: [
      "直接发出去就行",
      "先存着，等下次有别的照片一起凑九宫格",
      "立马发，必须突出我很有趣、我很特别",
      "想想还是算了，这点生活边角料不值得单独占一个版面",
    ],
    optionScores: [0, 1, 2, 2],
  },
  {
    id: 13,
    title: "校招/实习对比",
    text: "朋友拿到了大厂或名企机会，你拿到的是一个普通但你还挺喜欢的机会。你心里更像：",
    options: [
      "我喜欢就好，不用同一套标准",
      "会羡慕一下，但还能接受自己的选择",
      "会想：我的机会是不是说出去不够响",
      "明明喜欢自己的选择，但突然觉得它寒酸了",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 14,
    title: "爱好审查",
    text: "你突然喜欢上一个有点土、有点幼稚的东西。你会：",
    options: [
      "喜欢就喜欢",
      "私下喜欢，不一定到处说",
      "会藏着点，不能留下审美把柄",
      "给它找个体面的解释：其实是在解构土味审美",
    ],
    optionScores: [0, 1, 3, 2],
  },
  {
    id: 15,
    title: "绩效被打低",
    text: "你很认真努力做的项目最后还是失败了，领导还让你多向其他同事学习。你第一反应更像：",
    options: [
      "先看问题出在哪，别人做得好就学",
      "会有点烦，尤其讨厌这种拉踩式教育",
      "会暗暗憋一口气，下次一定要做得比他们好",
      "感觉领导已经把我放到“能力不行”那一档",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 16,
    title: "痛苦加权",
    text: "你熬夜赶出来的东西，和另一个人轻轻松松做出来的东西，最后得到差不多的评价。你更可能：",
    options: [
      "评价看结果，也正常",
      "会羡慕 TA 做得那么轻松，顺便研究方法",
      "会觉得自己这份更“来之不易”，应该被多看见一点",
      "凭什么？我都快熬出工伤了，最后却和 TA 算一样",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 17,
    title: "简历空白",
    text: "你有一段时间没实习、没项目、没产出，只是在调整状态。别人问你“最近在忙什么”，你会：",
    options: [
      "如实说最近在休息调整",
      "简单说在休息，不想解释太多",
      "包装成“在准备下一阶段”，至少听起来还在推进",
      "故作轻松地说“玩呗，又不急”",
    ],
    optionScores: [0, 0, 2, 2],
  },
  {
    id: 18,
    title: "被当众批评",
    text: "开会时领导或老师当着所有人的面说你的方案“不够成熟”。你回去之后的念头是：",
    options: [
      "根据问题来改方案就好",
      "他们没有资格来说我",
      "一边改，一边回忆其他人当时有没有露出“原来 TA 就这水平”的表情",
      "默默难受了好久，觉得自己能力不行",
    ],
    optionScores: [0, 1, 2, 3],
  },
  {
    id: 19,
    title: "换赛道也要赢",
    text: "身边的人都在拼考公、进大厂，也有人出国、创业、做自媒体。你更像：",
    options: [
      "每个人想要的不一样，没必要给这些选择排高低",
      "我会选适合自己的路，不需要证明给谁看",
      "既然走了主流赛道，我就要拿到一个足够好的结果证明自己",
      "我要在非标准赛道中赢得更漂亮，让人知道我不是没赢，而是根本不屑答那张旧试卷",
    ],
    optionScores: [0, 0, 3, 3],
  },
  {
    id: 20,
    title: "不够优秀",
    text: "你已经完成了一件挺不错的事，别人也觉得很好。但你自己最容易想到的是：",
    options: [
      "我做到了，太开心了",
      "还不错，但也有能改的地方",
      "这不算什么，xxx做得比我好多了",
      "别人越夸我越心虚，生怕他们很快发现我其实没那么好",
    ],
    optionScores: [0, 0, 2, 3],
  },
  {
    id: 21,
    title: "低谷也要有产出",
    text: "你最近状态不好，低落、迷茫，也暂时没想明白原因。你更像：",
    options: [
      "先允许自己这样，不是每段情绪都必须马上被解决",
      "会试着照顾自己，慢慢看看发生了什么",
      "立刻复盘、找方法，希望尽快把这次低谷变成一次成长",
      "如果低落了这么久还没想通、没变好，会觉得自己连低谷都处理得很失败",
    ],
    optionScores: [0, 0, 2, 3],
  },
];

const defaultOptionOrder = [0, 1, 2, 3];
const balancedOptionOrderPool = [
  [3, 0, 2, 1],
  [0, 3, 1, 2],
  [1, 3, 0, 2],
  [3, 2, 0, 1],
  [2, 1, 0, 3],
  [1, 2, 3, 0],
  [1, 3, 2, 0],
  [2, 0, 1, 3],
  [1, 2, 0, 3],
  [1, 0, 2, 3],
  [3, 1, 2, 0],
  [3, 2, 1, 0],
  [2, 0, 3, 1],
  [0, 3, 2, 1],
  [2, 3, 1, 0],
  [3, 1, 0, 2],
  [0, 2, 3, 1],
  [0, 2, 1, 3],
  [0, 1, 3, 2],
  [1, 0, 3, 2],
  [2, 1, 3, 0],
];
const optionOrders = createShuffledOptionOrders(questions);
const dimensionDisplayMode = "radar";
const maxRawScore = questions.reduce((sum, question) => {
  const scores = question.optionScores || defaultOptionOrder;
  return sum + Math.max(...scores);
}, 0);

const dimensions = [
  {
    id: "evaluation",
    name: "评价依赖",
    questions: [2, 3, 8, 15, 18, 19],
  },
  {
    id: "proof",
    name: "价值证明",
    questions: [8, 12, 15, 20, 21],
  },
  {
    id: "pressure",
    name: "自我压榨",
    questions: [4, 9, 16, 17, 20, 21],
  },
  {
    id: "elite",
    name: "精英滤镜",
    questions: [1, 10, 11, 13],
  },
  {
    id: "failure",
    name: "失败恐惧",
    questions: [6, 15, 18],
  },
  {
    id: "pain",
    name: "痛苦正当化",
    questions: [4, 16],
  },
  {
    id: "joy",
    name: "快乐含金量",
    questions: [5, 7, 12, 14],
  },
];

const typeProfiles = [
  {
    id: "resume_guard",
    name: "简历型人生保安",
    weights: { proof: 1, evaluation: 0.7, joy: 0.4 },
    keyQuestions: [12, 13, 17],
    verdict: "你的人生门口站着一个保安，专查这段经历有没有含金量。",
    analysis:
      "**卷面表现**\n\n你对“最近在干什么”“这个选择好不好讲”“这段经历能不能解释”格外敏感。生活一旦缺少成果、进展、标签或体面说法，就容易被你放进待包装区。普通日子本来可以直接过，到你这里要先想想能不能对外交代。\n\n**人生扣分点**\n\n核心扣分点：把人生当成一份随时可能被抽查的履历。\n你在意的不是有没有活过，而是这段活法能不能被整理成漂亮版本。空白、普通、没信息量，会被你误判成履历污点。",
  },
  {
    id: "okr_slave",
    name: "人生 OKR 奴隶",
    weights: { pressure: 1, proof: 0.7, evaluation: 0.4 },
    keyQuestions: [9, 17, 20],
    verdict: "你把自由也写进了待办事项，并且设置了提醒。",
    analysis:
      "**卷面表现**\n\n你很难真正放过一段空白时间。休息、假期、调整状态，都容易被你重新排成计划表。即使没人催，你也会自动开始计算：这段时间是不是该提升一点、产出一点、变好一点。\n\n**人生扣分点**\n\n核心扣分点：把时间当成必须产生回报的资源。\n空着像浪费，慢着像落后，停着像违规。优绩主义在你这里已经不用外包管理，你会自己给自己定目标、排进度、做验收。",
  },
  {
    id: "joy_court",
    name: "意义榨汁机",
    weights: { joy: 1, pressure: 0.7, pain: 0.4 },
    keyQuestions: [5, 7, 9, 14],
    verdict: "任何体验到你这里，都要被榨出一点人生价值。",
    analysis:
      "**卷面表现**\n\n你对“有没有意义”这件事很执着。娱乐、旅行、爱好、休息，最好都能附带一点成长、恢复、见识、审美或谈资。纯粹开心在你这里经常站不稳，必须顺手榨出点价值才算没白过。\n\n**人生扣分点**\n\n核心扣分点：把快乐也纳入价值考核。\n一件事如果只是让你开心，却无法证明它有用、有意义、有收获，你就容易开始怀疑它的合法性。生活被你过成了低配版项目复盘。",
  },
  {
    id: "value_collector",
    name: "含金量收尸人",
    weights: { joy: 1, elite: 0.7, proof: 0.4 },
    keyQuestions: [5, 7, 13, 14],
    verdict: "不够高级的喜欢，会被你悄悄处理掉。",
    analysis:
      "**卷面表现**\n\n你对“够不够高级”“拿不拿得出手”“说出去响不响”很敏感。喜欢一件事、选择一个机会、体验一段生活之前，会先下意识检查它的背书、档次和社交货币含量。\n\n**人生扣分点**\n\n核心扣分点：把含金量当成喜欢的入场券。\n你不是单纯追求好东西，而是害怕自己的选择显得普通、低配、没品。很多真实偏好还没发生，就已经被你送去做资格审查。",
  },
  {
    id: "rank_observer",
    name: "人生竞赛服焊死者",
    weights: { evaluation: 1, proof: 0.7, pressure: 0.4 },
    keyQuestions: [2, 3, 19],
    verdict: "别人更新近况，你的神经系统自动收取催缴单。",
    analysis:
      "**卷面表现**\n\n你很容易被同龄人的近况牵动。别人有进展、有结果、有好消息，你会迅速把目光转回自己：我在哪里，我是不是慢了，我是不是输了一截。外部动态在你这里经常自动变成内部排名。\n\n**人生扣分点**\n\n核心扣分点：把别人的进度识别成自己的扣分通知。\n你默认人生存在一张隐形榜单，所以别人的上升会被你感知成自己的贬值。久而久之，朋友圈都能被你刷成东亚人生实时成绩公示栏。",
  },
  {
    id: "good_student",
    name: "东亚好学生僵尸",
    weights: { evaluation: 1, failure: 0.7, proof: 0.4 },
    keyQuestions: [15, 18, 19],
    verdict: "考场早就拆了，但你还在原地答题。",
    analysis:
      "**卷面表现**\n\n你对表扬、批评、评奖、绩效、结果公布这类场景格外敏感。被认可时短暂安心，被否定时迅速下沉。外部评价一出现，你的自我判断就开始自动同步更新。\n\n**人生扣分点**\n\n核心扣分点：把制度评价当成人格盖章。\n被选中、被表扬、被证明，才像有效；没被看见、没被认可、没排上名次，就容易被你翻译成“我不够好”。毕业很多年，内心教务系统仍在运行。",
  },
  {
    id: "failure_sentence",
    name: "失败人格连坐犯",
    weights: { failure: 1, evaluation: 0.7, proof: 0.4 },
    keyQuestions: [6, 15, 18],
    verdict: "别人失败是事情没成，你失败是整个人被连坐。",
    analysis:
      "**卷面表现**\n\n你很怕粗糙版本、低分版本、不成熟版本被人看见。事情一旦没做好，你很难只把它看成一次具体失败，而会迅速扩大成别人怎么看我、我是不是不行、我是不是暴露了。\n\n**人生扣分点**\n\n核心扣分点：把失败从事件升级成人格判决。\n在你的系统里，失败不是一个可迭代的草稿，而像一份公开扣分记录。事情没成，会被你加工成“整个人不够好”的证据。",
  },
  {
    id: "self_pua",
    name: "自我 PUA 永动机",
    weights: { evaluation: 1, proof: 0.7, pressure: 0.4 },
    keyQuestions: [8, 18, 20, 21],
    verdict: "别人还没否定你，你已经先替别人把自己否定完了。",
    analysis:
      "**卷面表现**\n\n你很难真正接住认可。别人觉得你不错，你会自动补充不足；事情已经完成，你会马上看见缺口；外界给了正反馈，你的内部审计系统立刻上线。\n\n**人生扣分点**\n\n核心扣分点：把“还不够好”设成默认答案。\n你的自我要求不是偶尔严格，而是持续开机。认可进来之后，系统第一反应不是接收，而是查漏、降温、反证、继续优化。",
  },
  {
    id: "pain_honor",
    name: "苦难绩优生",
    weights: { pain: 1, pressure: 0.7, evaluation: 0.4 },
    keyQuestions: [4, 16],
    verdict: "你想让世界给每一次硬撑和熬夜都盖个章。",
    analysis:
      "**卷面表现**\n\n你容易把“辛苦程度”和“价值大小”绑在一起。撑住、熬住、扛住，会让你觉得自己更应该被看见；轻松得到的东西，反而可能让你不踏实。\n\n**人生扣分点**\n\n核心扣分点：把痛苦当成价值凭证。\n越苦越值得，越累越该被承认，这套算法会让你不断给自己加码。问题是，痛苦不能自动兑换意义，硬撑也不会自动变成绩效奖金。",
  },
  {
    id: "elite_grave",
    name: "精英幻觉守墓人",
    weights: { elite: 1, evaluation: 0.7, joy: 0.4 },
    keyQuestions: [1, 10, 11, 13],
    verdict: "神像是假的，但名校大厂聪明人一出现，你还是想鞠一躬。",
    analysis:
      "**卷面表现**\n\n你对名校、大厂、title、资源、聪明、潜力这类信号非常敏锐。它们一出现，你的注意力会自动加权；相反，普通、稳定、慢一点、不够亮眼的人生，很容易被你暗中降级。\n\n**人生扣分点**\n\n核心扣分点：把精英标签当成价值捷径。\n你习惯用外部光环快速判断一个人值不值得看见。久而久之，人的复杂度被压缩成学校、平台、资源、能力标签，普通生活直接被判成低权重样本。",
  },
  {
    id: "ordinary_refugee",
    name: "无光环焦虑症",
    weights: { elite: 1, proof: 0.7, joy: 0.4 },
    keyQuestions: [10, 12, 13, 17],
    verdict: "你怕的不是普通，是没了光环之后不知道自己还剩什么。",
    analysis:
      "**卷面表现**\n\n你怕的不是普通本身，而是普通到没有可识别标签。近况不够漂亮，选择不够响亮，生活不够有信息量，都会让你隐隐心虚。你很需要某种别人一眼能看懂的“还不错”。\n\n**人生扣分点**\n\n核心扣分点：把光环当成安全感来源。\n没有标签、进展、成果、背书，就容易觉得自己显得寒酸。你的人生不是没人过，而是经常被你拿去做对外展示效果评估。",
  },
  {
    id: "boss_coworker",
    name: "老板最爱的牛马",
    weights: { pressure: 1, pain: 0.7, proof: 0.4 },
    keyQuestions: [4, 9, 16, 20],
    verdict: "老板还没催，你已经先替老板催自己了。",
    analysis:
      "**卷面表现**\n\n你对“别掉链子”“别拖累别人”“要有用”这类要求高度敏感。身体不舒服、任务失败、评价一般时，你第一反应往往不是保护自己，而是检查自己哪里还不够能扛。\n\n**人生扣分点**\n\n核心扣分点：把持续交付当成存在资格。\n你太习惯把自己放在任务后面。系统甚至不用亲自压榨你，你会自动把自己拆成进度、责任、风险和优化项。老板看了都想给你再排一个需求。",
  },
  {
    id: "nonstandard_top",
    name: "非标人生优等生",
    weights: { joy: 1, pressure: 0.7, proof: 0.5 },
    keyQuestions: [5, 8, 9, 17, 19, 21],
    verdict: "你拒绝了标准答案，然后编写了一份更难的考卷。",
    analysis:
      "**卷面表现**\n\n你已经学会拒绝传统答题卡，却偷偷给自己印了一张更高级的新卷子。过去考学历、工作和收入，现在考主体性、边界感、生命力、生活质感和情绪稳定。你不想显得很卷，也不允许自己活得狼狈、无聊、低效或者毫无成长。\n\n**人生扣分点**\n\n核心扣分点：把反优绩主义也做成了优绩主义。\n真正的松弛不是把松弛做对。它允许你偶尔紧绷、嫉妒、俗气、失败、躺平，也允许一段低谷没有立刻长出意义。当自由必须被证明，松弛必须被经营，疗愈必须按期交付时，你没有真正离开优绩主义，只是进入了它的高级班。",
  },
];

const specialTypes = {
  full: {
    name: "状元 · 优绩主义闭环完成者",
    verdict: "恭喜，你在反优绩主义测试里也考出了核心竞争力。",
    analysis:
      "**卷面表现**\n\n本卷呈现出罕见的全科稳定发挥：评价、排名、履历、title、失败、吃苦、快乐，基本都能进入你的自动评分系统。你不只会在竞争场景里卷，也会在反思、休息、娱乐和自我修复里继续寻找更优解。\n\n**人生扣分点**\n\n核心扣分点：把整个人生接入同一套优绩主义操作系统。\n最精彩的地方在于，连“反优绩主义”这件事，你也能隐隐做出考试感、排名感和完成感。你赢了。",
  },
  wild: {
    name: "野生快乐逃逸者",
    verdict: "你像是从考场后门翻出去的人，而且还没回头。",
    analysis:
      "**卷面表现**\n\n本卷暂未检测到明显牛马化高危信号。你对排名、title、含金量、空窗期、外部评价的反应相对迟钝，仍保留一定程度的野生活人特征。系统想驯化你，但目前还没完全成功。\n\n**人生扣分点**\n\n恭喜，你在优绩主义测试输了，却赢了人生。\n隐藏成就不是诊断书，而是系统没能完全抓住你的漏网证明。野生的鳗鱼，跳动吧，不要变成烤架上的香肠。",
  },
};

const SIGNAL = {
  TINY: 0.2,
  HINT: 0.5,
  SIDE: 0.8,
  MAIN: 1.5,
  STRONG: 2.2,
};

const hiddenAchievements = [
  "反内卷的内卷冠军",
  "自我优化终身会员",
  "精神陆家嘴原住民",
  "优秀到超适合被压榨奖",
  "个人品牌运营先进个人",
  "崩溃都能复盘出方法论奖",
];

const wildAchievements = [
  "内卷系统漏网之鱼",
  "自我优化出bug选手",
  "去码头整点薯条奖",
  "非典型被持续压榨体质",
  "30000天随便活一把奖",
  "精神工位随机离席奖",
  "名校名企全懵逼奖",
];

const typeOptionSignals = {
  1: {
    2: { elite_grave: SIGNAL.STRONG, ordinary_refugee: SIGNAL.HINT },
    3: { elite_grave: SIGNAL.STRONG, ordinary_refugee: SIGNAL.HINT },
  },
  2: {
    2: { rank_observer: SIGNAL.MAIN },
    3: { rank_observer: SIGNAL.MAIN, elite_grave: SIGNAL.HINT },
  },
  3: {
    1: { rank_observer: SIGNAL.TINY },
    2: { rank_observer: SIGNAL.MAIN },
    3: { rank_observer: SIGNAL.STRONG },
  },
  4: {
    1: { boss_coworker: SIGNAL.TINY },
    2: { boss_coworker: SIGNAL.STRONG, pain_honor: SIGNAL.SIDE },
    3: { boss_coworker: SIGNAL.STRONG, pain_honor: SIGNAL.SIDE, self_pua: SIGNAL.HINT },
  },
  5: {
    2: { value_collector: SIGNAL.MAIN, nonstandard_top: SIGNAL.SIDE },
    3: { nonstandard_top: SIGNAL.STRONG, value_collector: SIGNAL.SIDE, joy_court: SIGNAL.HINT },
  },
  6: {
    1: { failure_sentence: SIGNAL.HINT },
    2: { failure_sentence: SIGNAL.MAIN },
    3: { failure_sentence: SIGNAL.STRONG },
  },
  7: {
    1: { value_collector: SIGNAL.TINY },
    2: { value_collector: SIGNAL.MAIN, joy_court: SIGNAL.MAIN, ordinary_refugee: SIGNAL.HINT },
    3: { value_collector: SIGNAL.STRONG, ordinary_refugee: SIGNAL.SIDE },
  },
  8: {
    1: { nonstandard_top: SIGNAL.TINY },
    2: { self_pua: SIGNAL.MAIN, good_student: SIGNAL.SIDE },
    3: { nonstandard_top: SIGNAL.STRONG, rank_observer: SIGNAL.HINT, self_pua: SIGNAL.SIDE },
  },
  9: {
    2: { okr_slave: SIGNAL.MAIN, joy_court: SIGNAL.SIDE },
    3: { nonstandard_top: SIGNAL.STRONG, okr_slave: SIGNAL.MAIN, joy_court: SIGNAL.SIDE },
  },
  10: {
    2: { elite_grave: SIGNAL.MAIN, ordinary_refugee: SIGNAL.SIDE },
    3: { ordinary_refugee: SIGNAL.MAIN, elite_grave: SIGNAL.SIDE },
  },
  11: {
    2: { elite_grave: SIGNAL.MAIN },
    3: { elite_grave: SIGNAL.STRONG },
  },
  12: {
    2: { resume_guard: SIGNAL.MAIN, value_collector: SIGNAL.HINT },
    3: { resume_guard: SIGNAL.STRONG, joy_court: SIGNAL.HINT, ordinary_refugee: SIGNAL.SIDE },
  },
  13: {
    2: { ordinary_refugee: SIGNAL.MAIN, resume_guard: SIGNAL.HINT },
    3: { ordinary_refugee: SIGNAL.STRONG, resume_guard: SIGNAL.SIDE, value_collector: SIGNAL.HINT },
  },
  14: {
    1: { value_collector: SIGNAL.TINY },
    2: { value_collector: SIGNAL.STRONG, joy_court: SIGNAL.HINT },
    3: { joy_court: SIGNAL.SIDE, value_collector: SIGNAL.SIDE },
  },
  15: {
    1: { failure_sentence: SIGNAL.TINY },
    2: { good_student: SIGNAL.MAIN, rank_observer: SIGNAL.SIDE, self_pua: SIGNAL.HINT, boss_coworker: SIGNAL.SIDE },
    3: { failure_sentence: SIGNAL.MAIN, good_student: SIGNAL.SIDE, self_pua: SIGNAL.SIDE },
  },
  16: {
    1: { pain_honor: SIGNAL.TINY },
    2: { pain_honor: SIGNAL.MAIN },
    3: { pain_honor: SIGNAL.STRONG, boss_coworker: SIGNAL.HINT },
  },
  17: {
    2: { resume_guard: SIGNAL.MAIN, okr_slave: SIGNAL.SIDE },
    3: { nonstandard_top: SIGNAL.MAIN, resume_guard: SIGNAL.SIDE, ordinary_refugee: SIGNAL.HINT },
  },
  18: {
    2: { failure_sentence: SIGNAL.MAIN, self_pua: SIGNAL.SIDE },
    3: { failure_sentence: SIGNAL.STRONG, self_pua: SIGNAL.MAIN },
  },
  19: {
    2: { rank_observer: SIGNAL.MAIN, good_student: SIGNAL.SIDE },
    3: { nonstandard_top: SIGNAL.STRONG, rank_observer: SIGNAL.SIDE, value_collector: SIGNAL.HINT },
  },
  20: {
    1: { self_pua: SIGNAL.TINY },
    2: { self_pua: SIGNAL.MAIN, okr_slave: SIGNAL.SIDE, boss_coworker: SIGNAL.SIDE },
    3: { self_pua: SIGNAL.STRONG, boss_coworker: SIGNAL.HINT, failure_sentence: SIGNAL.HINT },
  },
  21: {
    2: { joy_court: SIGNAL.MAIN, okr_slave: SIGNAL.SIDE, self_pua: SIGNAL.HINT },
    3: { joy_court: SIGNAL.STRONG, self_pua: SIGNAL.MAIN, nonstandard_top: SIGNAL.SIDE },
  },
};

const highSignalThreshold = SIGNAL.MAIN;
const dimensionCorrectionWeight = 0.35;
const typeSignalMultipliers = {
  joy_court: 1.15,
  boss_coworker: 1.1,
  pain_honor: 1.1,
  ordinary_refugee: 1.15,
  nonstandard_top: 1.15,
};
const typeSignalPotential = calculateTypeSignalPotential();
const normalizedSignalScale = 2.2;

const state = {
  index: 0,
  answers: Array(questions.length).fill(null),
  result: null,
};

const els = {
  quizView: document.querySelector("#quizView"),
  resultView: document.querySelector("#resultView"),
  totalCount: document.querySelector("#totalCount"),
  questionNumber: document.querySelector("#questionNumber"),
  questionTag: document.querySelector("#questionTag"),
  questionText: document.querySelector("#questionText"),
  options: document.querySelector("#options"),
  prevBtn: document.querySelector("#prevBtn"),
  nextBtn: document.querySelector("#nextBtn"),
  progressFill: document.querySelector("#progressFill"),
  progressText: document.querySelector("#progressText"),
  resultScore: document.querySelector("#resultScore"),
  scoreComment: document.querySelector("#scoreComment"),
  resultType: document.querySelector("#resultType"),
  resultVerdict: document.querySelector("#resultVerdict"),
  companions: document.querySelector("#companions"),
  achievementList: document.querySelector("#achievementList"),
  scorecardList: document.querySelector("#scorecardList"),
  radarCanvas: document.querySelector("#radarCanvas"),
  resultAnalysis: document.querySelector("#resultAnalysis"),
  restartBtn: document.querySelector("#restartBtn"),
  shareBtn: document.querySelector("#shareBtn"),
  shareOutput: document.querySelector("#shareOutput"),
  shareImage: document.querySelector("#shareImage"),
  downloadLink: document.querySelector("#downloadLink"),
};

const canvasSerifFont = '"Noto Serif SC", "Noto Serif CJK SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", "宋体", serif';
const canvasKaiFont = '"LXGW WenKai", "Kaiti SC", "STKaiti", "KaiTi", "楷体", "Noto Serif SC", serif';

function renderQuestion() {
  const question = questions[state.index];
  const answered = state.answers[state.index];
  const optionOrder = getOptionOrder(question);
  els.questionNumber.textContent = `第 ${state.index + 1} 题`;
  els.questionTag.textContent = state.index === questions.length - 1 ? "最后一题" : "单选题";
  els.questionText.textContent = question.text;
  els.options.innerHTML = "";

  optionOrder.forEach((originalOptionIndex, displayIndex) => {
    const option = question.options[originalOptionIndex];
    const button = document.createElement("button");
    button.type = "button";
    button.className = `option${answered === originalOptionIndex ? " selected" : ""}`;
    button.innerHTML = `
      <span class="option-letter">${String.fromCharCode(65 + displayIndex)}</span>
      <span class="option-text">${escapeHtml(option)}</span>
    `;
    button.addEventListener("click", () => {
      state.answers[state.index] = originalOptionIndex;
      renderQuestion();
    });
    els.options.appendChild(button);
  });

  els.prevBtn.disabled = state.index === 0;
  els.nextBtn.disabled = answered === null;
  els.nextBtn.textContent = state.index === questions.length - 1 ? "查看结果" : "下一题";

  const completed = state.answers.filter((answer) => answer !== null).length;
  els.progressFill.style.width = `${(completed / questions.length) * 100}%`;
  els.progressText.textContent = `已作答 ${completed}/${questions.length}`;
}

function calculateResult() {
  const values = state.answers.map((answer, index) => scoreForAnswer(questions[index], answer));
  const totalRaw = values.reduce((sum, value) => sum + value, 0);
  const rawScore = Math.round((totalRaw / maxRawScore) * 100);
  const calibratedScore = calibrateScore(rawScore);
  let displayScore = addScoreTexture(calibratedScore, values, state.answers);

  const dimensionScores = dimensions.map((dimension) => {
    const rawValues = dimension.questions.map((id) => values[id - 1]);
    const average = rawValues.reduce((sum, value) => sum + value, 0) / rawValues.length;
    const score = roundOne(1 + (average / 3) * 4);
    return { ...dimension, rawAverage: average, score };
  });

  const dimensionMap = Object.fromEntries(dimensionScores.map((dimension) => [dimension.id, dimension.score]));
  const dimensionAverage =
    dimensionScores.reduce((sum, dimension) => sum + dimension.score, 0) / dimensionScores.length;
  const maxDimensionScore = Math.max(...dimensionScores.map((dimension) => dimension.score));

  const optionSignals = buildTypeSignals(state.answers);
  const profileScores = typeProfiles
    .map((profile) => {
      const signal = optionSignals[profile.id] || { score: 0, strongHits: 0, dHits: 0 };
      const rawSignalScore = signal.score * (typeSignalMultipliers[profile.id] || 1);
      const signalScore =
        (rawSignalScore / Math.sqrt(typeSignalPotential[profile.id] || 1)) * normalizedSignalScale;
      const weightEntries = Object.entries(profile.weights);
      const totalWeight = weightEntries.reduce((sum, [, weight]) => sum + weight, 0);
      const weightedDimensionAverage =
        weightEntries.reduce((sum, [dimensionId, weight]) => {
          return sum + (dimensionMap[dimensionId] || 1) * weight;
        }, 0) / totalWeight;
      const dimensionCorrection = Math.max(0, weightedDimensionAverage - 1) * dimensionCorrectionWeight;
      const matchScore = roundOne(signalScore + dimensionCorrection);
      return {
        ...profile,
        signalScore: roundOne(signalScore),
        rawSignalScore: roundOne(rawSignalScore),
        dimensionCorrection: roundOne(dimensionCorrection),
        matchScore,
        strongHits: signal.strongHits,
        dHits: signal.dHits,
      };
    })
    .sort((a, b) => {
      return (
        b.matchScore - a.matchScore ||
        b.signalScore - a.signalScore ||
        b.strongHits - a.strongHits ||
        b.dHits - a.dHits
      );
    });

  displayScore = applyFocusedTypeScore(displayScore, profileScores);

  let mainType = profileScores[0];
  let companions = profileScores.slice(1, 3);
  let isSpecial = false;

  if (displayScore >= 88 && dimensionAverage >= 4.5) {
    mainType = { ...specialTypes.full, id: "full_merit" };
    companions = profileScores.slice(0, 3);
    isSpecial = true;
  } else if (displayScore < 35) {
    mainType = { ...specialTypes.wild, id: "wild_escape" };
    companions = profileScores[0].rawSignalScore > 0 ? profileScores.slice(0, 2) : [];
    isSpecial = true;
  }

  const achievements =
    mainType.id === "wild_escape"
      ? shuffleArray([...wildAchievements]).slice(0, 2)
      : mainType.id === "full_merit"
        ? shuffleArray([...hiddenAchievements]).slice(0, 2)
        : [];

  return {
    totalRaw,
    rawScore,
    displayScore,
    concentration: displayScore,
    dimensions: dimensionScores,
    profiles: profileScores,
    mainType,
    companions,
    isSpecial,
    achievements,
  };
}

function applyFocusedTypeScore(score, profileScores) {
  const nonstandardProfile = profileScores.find((profile) => profile.id === "nonstandard_top");
  if (!nonstandardProfile || nonstandardProfile.rawSignalScore < 6) return score;
  const focusedScore = 35 + Math.round((nonstandardProfile.rawSignalScore - 6) * 4.5);
  return Math.max(score, Math.min(62, focusedScore));
}

function renderResult() {
  state.result = calculateResult();
  const result = state.result;
  els.quizView.classList.add("hidden");
  els.resultView.classList.remove("hidden");
  els.resultScore.textContent = result.displayScore;
  els.scoreComment.textContent = getScoreComment(result.displayScore);
  els.resultType.textContent = result.mainType.name;
  els.resultVerdict.textContent = result.mainType.verdict;
  renderAnalysis(result.mainType.analysis);

  els.companions.innerHTML = "";
  els.companions.classList.remove("hidden");
  if (result.mainType.id === "wild_escape") {
    result.achievements.forEach((achievement) => {
      const pill = document.createElement("span");
      pill.className = "pill";
      pill.textContent = `隐藏成就：${achievement}`;
      els.companions.appendChild(pill);
    });
  } else if (result.companions.length === 0) {
    const pill = document.createElement("span");
    pill.className = "pill";
    pill.textContent = "并发症：无";
    els.companions.appendChild(pill);
  } else {
    result.companions.forEach((profile) => {
      const pill = document.createElement("span");
      pill.className = "pill";
      pill.textContent = `并发症：${profile.name}`;
      els.companions.appendChild(pill);
    });
  }

  renderAchievements(result);

  renderDimensionPanel(result.dimensions);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderDimensionPanel(dimensions) {
  if (dimensionDisplayMode === "radar") {
    els.scorecardList.classList.add("hidden");
    els.radarCanvas.classList.remove("hidden");
    drawRadar(els.radarCanvas, dimensions);
    return;
  }

  els.radarCanvas.classList.add("hidden");
  els.scorecardList.classList.remove("hidden");
  const sortedDimensions = [...dimensions].sort((a, b) => b.score - a.score);
  els.scorecardList.innerHTML = sortedDimensions
    .map((dimension) => {
      return `
        <div class="scorecard-row">
          <span>${escapeHtml(dimension.name)}</span>
          <div class="scorecard-bar" aria-hidden="true"><i style="width: ${Math.min(100, Math.max(0, (dimension.score / 5) * 100))}%"></i></div>
          <strong>${dimension.score}/5</strong>
        </div>
      `;
    })
    .join("");
}

function getDimensionComment(dimension) {
  const highComments = {
    evaluation: "红章依赖",
    proof: "自证过载",
    pressure: "重修警告",
    elite: "轻度膜拜",
    failure: "草稿恐惧",
    pain: "疑似祖传",
    joy: "尚可抢救",
  };
  const midComments = {
    evaluation: "偶尔求章",
    proof: "仍需验收",
    pressure: "自动加班",
    elite: "见 title 会亮",
    failure: "低分警觉",
    pain: "吃苦加权",
    joy: "会算回报",
  };
  const lowComments = {
    evaluation: "不太听话",
    proof: "暂无 KPI",
    pressure: "工位失联",
    elite: "光环免疫",
    failure: "敢交草稿",
    pain: "拒绝硬撑",
    joy: "快乐裸奔",
  };
  if (dimension.score >= 4.3) return highComments[dimension.id];
  if (dimension.score >= 3) return midComments[dimension.id];
  return lowComments[dimension.id];
}

function renderAchievements(result) {
  const achievementGroups = {
    full_merit: {
      title: "【解锁隐藏称号】",
      items: result.achievements,
    },
  };
  const group = achievementGroups[result.mainType.id];

  if (!group) {
    els.achievementList.classList.add("hidden");
    els.achievementList.innerHTML = "";
    return;
  }

  els.achievementList.classList.remove("hidden");
  els.achievementList.innerHTML = `
    <p>${escapeHtml(group.title)}</p>
    <ul>
      ${group.items.map((achievement) => `<li>${escapeHtml(achievement)}</li>`).join("")}
    </ul>
  `;
}

function renderAnalysis(markdown) {
  const blocks = markdown
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  els.resultAnalysis.innerHTML = blocks
    .map((block) => {
      const heading = block.match(/^\*\*(.+?)\*\*$/);
      if (heading) {
        if (heading[1] === "结果解读") return "";
        const headingText =
          heading[1] === "深层机制" || heading[1] === "卷面表现"
            ? "✍️ 卷面表现"
            : "🧾 人生扣分点";
        return `<h3>${escapeHtml(headingText)}</h3>`;
      }
      return `<p>${escapeHtml(block).replaceAll("\n", "<br>")}</p>`;
    })
    .join("");
}

function drawRadar(canvas, dimensionScores, options = {}) {
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  const centerX = width / 2;
  const centerY = height / 2 + 24;
  const radius = Math.min(width, height) * 0.22;
  const count = dimensionScores.length;
  const red = options.red || "#b4191f";
  const ink = options.ink || "#1d1d1f";
  const muted = options.muted || "#6b665f";

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.lineWidth = 1.4;
  ctx.font = `18px ${canvasSerifFont}`;

  for (let level = 1; level <= 5; level += 1) {
    ctx.beginPath();
    for (let i = 0; i < count; i += 1) {
      const point = radarPoint(centerX, centerY, (radius * level) / 5, i, count);
      if (i === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    }
    ctx.closePath();
    ctx.strokeStyle = level === 5 ? ink : "rgba(29,29,31,0.22)";
    ctx.stroke();
  }

  for (let i = 0; i < count; i += 1) {
    const point = radarPoint(centerX, centerY, radius, i, count);
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(point.x, point.y);
    ctx.strokeStyle = "rgba(29,29,31,0.18)";
    ctx.stroke();
  }

  ctx.beginPath();
  dimensionScores.forEach((dimension, i) => {
    const point = radarPoint(centerX, centerY, (radius * dimension.score) / 5, i, count);
    if (i === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.closePath();
  ctx.fillStyle = "rgba(180,25,31,0.14)";
  ctx.fill();
  ctx.strokeStyle = red;
  ctx.lineWidth = 4;
  ctx.stroke();

  dimensionScores.forEach((dimension, i) => {
    const point = radarPoint(centerX, centerY, radius + 78, i, count);
    const labelX = Math.min(Math.max(point.x, 72), width - 72);
    const labelY = Math.min(Math.max(point.y, 64), height - 64);
    const align = labelX < centerX - 30 ? "right" : labelX > centerX + 30 ? "left" : "center";
    const scoreOffset = labelY < centerY - 8 ? -28 : 32;
    ctx.fillStyle = ink;
    ctx.font = `15px ${canvasSerifFont}`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    wrapCanvasText(ctx, dimension.name, labelX, labelY, 104, 18);

    ctx.fillStyle = red;
    ctx.font = `15px ${canvasKaiFont}`;
    ctx.fillText(`${dimension.score}`, labelX, labelY + scoreOffset);
    ctx.font = `18px ${canvasSerifFont}`;
  });
  ctx.restore();
}

function radarPoint(centerX, centerY, radius, index, count) {
  const angle = -Math.PI / 2 + (Math.PI * 2 * index) / count;
  return {
    x: centerX + Math.cos(angle) * radius,
    y: centerY + Math.sin(angle) * radius,
  };
}

function generateShareImage() {
  if (!state.result) return;
  const result = state.result;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1600;
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#f8f7f1";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  drawGrid(ctx, canvas.width, canvas.height);

  ctx.strokeStyle = "#1d1d1f";
  ctx.lineWidth = 8;
  ctx.strokeRect(44, 44, canvas.width - 88, canvas.height - 88);
  ctx.lineWidth = 2;
  ctx.strokeRect(74, 74, canvas.width - 148, canvas.height - 148);

  const mainX = 190;
  const mainWidth = 760;

  drawShareSealingLine(ctx, 88, 88, 66, 1410);

  ctx.fillStyle = "#b4191f";
  ctx.font = `30px ${canvasSerifFont}`;
  ctx.fillText("东亚答题卡 · 非标准化测试", mainX, 126);

  ctx.fillStyle = "#1d1d1f";
  ctx.font = fitCanvasFont(ctx, "优绩主义中毒测试", 540, 72, 58, canvasSerifFont);
  ctx.fillText("优绩主义中毒测试", mainX, 214);

  drawCandidateBoxes(ctx, mainX, 252);
  drawScoreStamp(ctx, result.displayScore, 732, 112, 196, 160);

  ctx.strokeStyle = "#1d1d1f";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(mainX, 368);
  ctx.lineTo(mainX + mainWidth, 368);
  ctx.stroke();

  drawMainDiagnosisCard(ctx, result, mainX, 400, mainWidth, 330);

  drawDimensionAnswerSheet(ctx, result.dimensions, mainX, 770, mainWidth, 360);
  drawExaminerNotes(ctx, result, mainX, 1182, mainWidth, 198);

  ctx.fillStyle = "#b4191f";
  ctx.font = `34px ${canvasKaiFont}`;
  ctx.fillText("宝宝，你还是那么爱做题。", mainX, 1456);

  ctx.fillStyle = "#6b665f";
  ctx.font = `22px ${canvasSerifFont}`;
  ctx.fillText("本报告仅供反讽、转发、自我背刺使用", mainX, 1498);

  const url = canvas.toDataURL("image/png");
  els.shareImage.src = url;
  els.downloadLink.href = url;
  els.shareOutput.classList.remove("hidden");
}

async function handleShareImageGeneration() {
  if (!state.result) return;
  const originalText = els.shareBtn.textContent;
  els.shareBtn.disabled = true;
  els.shareBtn.textContent = "生成中";
  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }
    generateShareImage();
  } finally {
    els.shareBtn.disabled = false;
    els.shareBtn.textContent = originalText;
  }
}

function drawShareSealingLine(ctx, x, y, width, height) {
  ctx.save();
  ctx.strokeStyle = "#1d1d1f";
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = "#b4191f";
  ctx.font = `24px ${canvasSerifFont}`;
  ctx.textAlign = "center";
  const text = "密封线内不得抄袭理想自我";
  Array.from(text).forEach((char, index) => {
    ctx.fillText(char, x + width / 2, y + 44 + index * 34);
  });
  ctx.setLineDash([10, 12]);
  ctx.beginPath();
  ctx.moveTo(x + width - 16, y + 24);
  ctx.lineTo(x + width - 16, y + height - 24);
  ctx.stroke();
  ctx.restore();
}

function drawCandidateBoxes(ctx, x, y) {
  const chars = ["M", "E", "R", "I", "T", "-", "4", "0", "4"];
  ctx.save();
  ctx.fillStyle = "#1d1d1f";
  ctx.font = `24px ${canvasSerifFont}`;
  ctx.fillText("准考证号", x, y + 44);
  chars.forEach((char, index) => {
    const boxX = x + 130 + index * 42;
    ctx.strokeStyle = "#1d1d1f";
    ctx.lineWidth = 3;
    ctx.strokeRect(boxX, y + 12, 42, 48);
    ctx.fillStyle = "#1d1d1f";
    ctx.font = `24px ${canvasSerifFont}`;
    ctx.textAlign = "center";
    ctx.fillText(char, boxX + 21, y + 44);
  });
  ctx.textAlign = "left";
  drawCandidateLine(ctx, "考场号", "404", x, y + 96, 248);
  drawCandidateLine(ctx, "座位号", "内卷边缘", x + 312, y + 96, 330);
  ctx.restore();
}

function drawCandidateLine(ctx, label, value, x, y, width) {
  ctx.fillStyle = "#1d1d1f";
  ctx.font = `24px ${canvasSerifFont}`;
  ctx.fillText(label, x, y);
  ctx.strokeStyle = "#1d1d1f";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x + 96, y + 4);
  ctx.lineTo(x + width, y + 4);
  ctx.stroke();
  ctx.font = `24px ${canvasKaiFont}`;
  ctx.fillText(value, x + 116, y - 6);
}

function drawMainDiagnosisCard(ctx, result, x, y, width, height) {
  ctx.save();
  ctx.strokeStyle = "#1d1d1f";
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = "rgba(180,25,31,0.06)";
  ctx.fillRect(x, y, width, 58);
  ctx.fillStyle = "#b4191f";
  ctx.font = `30px ${canvasSerifFont}`;
  ctx.fillText("确诊主症状", x + 24, y + 40);
  ctx.fillStyle = "#1d1d1f";
  ctx.font = fitCanvasFont(ctx, result.mainType.name, width - 270, 58, 42, canvasSerifFont);
  const typeEndY = wrapCanvasText(ctx, result.mainType.name, x + 24, y + 124, width - 270, 58);
  ctx.fillStyle = "#b4191f";
  ctx.font = `28px ${canvasKaiFont}`;
  const verdictY = Math.max(y + 188, typeEndY + 42);
  wrapCanvasText(ctx, result.mainType.verdict, x + 24, verdictY, width - 70, 36);
  drawRedTeacherSeal(ctx, "已阅", x + width - 180, y + 96, 128, 96);
  const labels =
    result.mainType.id === "wild_escape"
      ? result.achievements.map((item) => `隐藏成就：${item}`)
      : result.companions.length
        ? result.companions.slice(0, 2).map((item) => `并发症：${item.name}`)
        : ["并发症：无"];
  drawSharePills(ctx, labels, x + 24, y + height - 46, width - 48);
  ctx.restore();
}

function drawRedTeacherSeal(ctx, text, x, y, width, height) {
  ctx.save();
  ctx.translate(x + width / 2, y + height / 2);
  ctx.rotate(-0.08);
  ctx.strokeStyle = "#b4191f";
  ctx.lineWidth = 5;
  ctx.strokeRect(-width / 2, -height / 2, width, height);
  ctx.fillStyle = "#b4191f";
  ctx.font = `42px ${canvasKaiFont}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 2);
  ctx.restore();
}

function drawDimensionAnswerSheet(ctx, dimensions, x, y, width, height) {
  ctx.save();
  ctx.strokeStyle = "#1d1d1f";
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = "#1d1d1f";
  ctx.font = `32px ${canvasSerifFont}`;
  ctx.fillText("各科得分填涂区", x + 24, y + 50);
  ctx.fillStyle = "#6b665f";
  ctx.font = `22px ${canvasSerifFont}`;
  ctx.fillText("1-5 分 · 红色越满，系统越满意", x + width - 360, y + 50);
  const rows = [...dimensions].sort((a, b) => b.score - a.score);
  rows.forEach((dimension, index) => {
    const baseY = y + 96 + index * 36;
    drawDimensionBubbleRow(ctx, dimension, x + 30, baseY, width - 60);
  });
  ctx.restore();
}

function drawDimensionBubbleRow(ctx, dimension, x, y, width) {
  ctx.save();
  ctx.fillStyle = "#1d1d1f";
  ctx.font = `23px ${canvasSerifFont}`;
  ctx.fillText(dimension.name, x, y + 24);
  const filled = Math.round(dimension.score);
  const bubbleStart = x + 220;
  for (let i = 1; i <= 5; i += 1) {
    const bubbleX = bubbleStart + (i - 1) * 42;
    ctx.strokeStyle = "#1d1d1f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(bubbleX, y + 18, 12, 0, Math.PI * 2);
    ctx.stroke();
    if (i <= filled) {
      ctx.fillStyle = "#b4191f";
      ctx.beginPath();
      ctx.arc(bubbleX, y + 18, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = "#b4191f";
  ctx.font = `26px ${canvasKaiFont}`;
  ctx.textAlign = "right";
  ctx.fillText(`${dimension.score}`, x + width, y + 24);
  ctx.restore();
}

function drawSharePills(ctx, labels, x, y, maxWidth) {
  ctx.save();
  let currentX = x;
  let currentY = y;
  labels.forEach((label) => {
    ctx.font = `22px ${canvasSerifFont}`;
    const pillWidth = Math.min(maxWidth, ctx.measureText(label).width + 36);
    if (currentX + pillWidth > x + maxWidth) {
      currentX = x;
      currentY += 40;
    }
    ctx.strokeStyle = "#1d1d1f";
    ctx.lineWidth = 2;
    ctx.strokeRect(currentX, currentY - 25, pillWidth, 36);
    ctx.fillStyle = "#1d1d1f";
    ctx.fillText(label, currentX + 18, currentY);
    currentX += pillWidth + 12;
  });
  ctx.restore();
}

function drawExaminerNotes(ctx, result, x, y, width, height) {
  const topDimensions = [...result.dimensions].sort((a, b) => b.score - a.score).slice(0, 3);
  ctx.save();
  ctx.strokeStyle = "#1d1d1f";
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, width, height);
  ctx.fillStyle = "#1d1d1f";
  ctx.font = `32px ${canvasSerifFont}`;
  ctx.fillText("阅卷批注", x + 24, y + 50);
  ctx.fillStyle = "#b4191f";
  ctx.font = `28px ${canvasKaiFont}`;
  const note = result.mainType.id === "wild_escape"
    ? "本卷检测到反系统漏网迹象，建议继续保持野生活人特征。"
    : `重点复查：${topDimensions.map((item) => `${item.name}${item.score}`).join("、")}。`;
  wrapCanvasText(ctx, note, x + 24, y + 100, width - 220, 36);
  drawRedTeacherSeal(ctx, result.displayScore >= 88 ? "闭环" : "存档", x + width - 166, y + 48, 112, 84);
  ctx.restore();
}

function drawScoreStamp(ctx, score, x, y, width, height) {
  const comment = getScoreComment(score);
  ctx.save();
  ctx.translate(x + width / 2, y + height / 2);
  ctx.rotate(0.045);
  ctx.strokeStyle = "#b4191f";
  ctx.lineWidth = 8;
  ctx.strokeRect(-width / 2, -height / 2, width, height);
  ctx.fillStyle = "#b4191f";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `28px ${canvasSerifFont}`;
  ctx.fillText("中毒浓度", 0, -50);
  ctx.font = `82px ${canvasKaiFont}`;
  ctx.fillText(`${score}`, 0, comment ? 10 : 28);
  if (comment) {
    ctx.font = `22px ${canvasKaiFont}`;
    ctx.textAlign = "left";
    wrapCanvasText(ctx, comment, -width / 2 + 20, 58, width - 40, 27);
  }
  ctx.restore();
}

function drawGrid(ctx, width, height) {
  ctx.save();
  ctx.strokeStyle = "rgba(29,29,31,0.06)";
  ctx.lineWidth = 1;
  for (let x = 0; x < width; x += 34) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let y = 0; y < height; y += 34) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  ctx.restore();
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = Array.from(text);
  let line = "";
  let currentY = y;
  words.forEach((word) => {
    const testLine = line + word;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  });
  if (line) ctx.fillText(line, x, currentY);
  return currentY;
}

function fitCanvasFont(ctx, text, maxWidth, maxSize, minSize, family) {
  let size = maxSize;
  while (size > minSize) {
    ctx.font = `${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
    size -= 2;
  }
  return `${size}px ${family}`;
}


function buildTypeSignals(answers) {
  const signals = Object.fromEntries(
    typeProfiles.map((profile) => [profile.id, { score: 0, strongHits: 0, dHits: 0 }])
  );

  answers.forEach((answer, index) => {
    if (answer === null || answer === undefined) return;
    const questionId = index + 1;
    const optionSignal = typeOptionSignals[questionId]?.[answer];
    if (!optionSignal) return;

    Object.entries(optionSignal).forEach(([typeId, score]) => {
      if (!signals[typeId]) return;
      signals[typeId].score += score;
      if (score >= highSignalThreshold) signals[typeId].strongHits += 1;
      if (answer === 3 && score > 0) signals[typeId].dHits += 1;
    });
  });

  return signals;
}

function calculateTypeSignalPotential() {
  const potential = Object.fromEntries(typeProfiles.map((profile) => [profile.id, 0]));

  Object.values(typeOptionSignals).forEach((optionSignals) => {
    typeProfiles.forEach((profile) => {
      const maxSignal = Object.values(optionSignals).reduce((max, signal) => {
        return Math.max(max, signal[profile.id] || 0);
      }, 0);
      potential[profile.id] += maxSignal;
    });
  });

  return potential;
}

function roundOne(value) {
  return Math.round(value * 10) / 10;
}

function getScoreComment(score) {
  if (score <= 34) return "暂未被驯化成标准牛马，仍保留野生活人特征。";
  if (score >= 88) return "本报告不提供排名。防的就是你这种人。";
  return "";
}

function getOptionOrder(question) {
  return optionOrders[question.id] || defaultOptionOrder;
}

function createShuffledOptionOrders(questionList) {
  const shuffledPool = shuffleArray(balancedOptionOrderPool).map((order) => order.slice());
  return Object.fromEntries(questionList.map((question, index) => [question.id, shuffledPool[index % shuffledPool.length]]));
}

function shuffleArray(values) {
  const result = values.slice();
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function calibrateScore(rawScore) {
  if (rawScore <= 20) return Math.round(rawScore * 1.15);
  if (rawScore <= 50) return Math.round(23 + (rawScore - 20) * 1.45);
  if (rawScore <= 80) return Math.round(67 + (rawScore - 50) * 0.86);
  return Math.min(100, Math.round(93 + (rawScore - 80) * 0.35));
}

function addScoreTexture(score, values, answers) {
  const signature = answers.reduce((hash, answer, index) => {
    return (hash * 31 + (answer + 1) * (index + 7) + values[index] * (index + 3)) % 9973;
  }, 17);
  const jitter = (signature % 5) - 2;
  const texturedScore = score + jitter;

  if (score < 35) return Math.max(0, Math.min(34, texturedScore));
  if (score >= 88) return Math.max(88, Math.min(100, texturedScore));
  return Math.max(35, Math.min(87, texturedScore));
}

function scoreForAnswer(question, answer) {
  if (answer === null || answer === undefined) return 0;
  if (question.optionScores) return question.optionScores[answer];
  return answer;
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

els.prevBtn.addEventListener("click", () => {
  if (state.index > 0) {
    state.index -= 1;
    renderQuestion();
  }
});

els.nextBtn.addEventListener("click", () => {
  if (state.answers[state.index] === null) return;
  if (state.index < questions.length - 1) {
    state.index += 1;
    renderQuestion();
  } else {
    renderResult();
  }
});

els.restartBtn.addEventListener("click", () => {
  state.index = 0;
  state.answers = Array(questions.length).fill(null);
  state.result = null;
  els.resultView.classList.add("hidden");
  els.quizView.classList.remove("hidden");
  els.shareOutput.classList.add("hidden");
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

els.shareBtn.addEventListener("click", handleShareImageGeneration);

els.totalCount.textContent = questions.length;
renderQuestion();
