export const questions = [
  {
    id: 1,
    title: '当 ddl 只剩 3 小时时，你会？',
    options: [
      { text: '直接开冲，键盘敲出火星子。', score: { rush: 2, boom: 1 } },
      { text: '先躺五分钟，灵魂上线再说。', score: { lie: 2, hidden: 1 } },
      { text: '在群里发疯：谁懂啊家人们。', score: { noisy: 2, crazy: 1 } },
      { text: '表面冷静打开文档，内心已经报警。', score: { pretend: 1, cold: 1, rush: 1 } }
    ]
  },
  {
    id: 2,
    title: '朋友突然喊你出去玩，你的第一反应是？',
    options: [
      { text: '走！人在哪？我马上到。', score: { rush: 1, noisy: 2 } },
      { text: '我人可以到，但灵魂不一定。', score: { pretend: 1, lie: 1 } },
      { text: '假装没看见，等会儿再回。', score: { hidden: 2, cold: 1 } },
      { text: '先问都有谁，再决定人格模式。', score: { pretend: 2, cold: 1 } }
    ]
  },
  {
    id: 3,
    title: '你在群聊里的状态更像？',
    options: [
      { text: '气氛组编外队长。', score: { noisy: 2, crazy: 1 } },
      { text: '偶尔诈尸，一句封神。', score: { hidden: 1, crazy: 1, cold: 1 } },
      { text: '默默围观，已读不回。', score: { hidden: 2, cold: 1 } },
      { text: '看似正常聊天，其实内心弹幕满屏。', score: { pretend: 1, crazy: 1 } }
    ]
  },
  {
    id: 4,
    title: '面对一个新任务，你通常？',
    options: [
      { text: '先做起来，路线边走边修。', score: { rush: 2, crazy: 1 } },
      { text: '先列计划，列完感觉已经努力过了。', score: { pretend: 2, lie: 1 } },
      { text: '先拖一下，等压力自己变成熟人。', score: { lie: 2, cold: 1 } },
      { text: '先问清楚标准，不想无效开冲。', score: { pretend: 1, cold: 1, rush: 1 } }
    ]
  },
  {
    id: 5,
    title: '你的精神状态最像？',
    options: [
      { text: '电量 3%，但还能整活。', score: { lie: 1, crazy: 2 } },
      { text: '看似稳定，其实只是懒得崩溃。', score: { pretend: 2, cold: 1 } },
      { text: '一点就炸，但炸完就好。', score: { boom: 2, noisy: 1 } },
      { text: '冷静到像系统后台运行。', score: { cold: 2, hidden: 1 } }
    ]
  },
  {
    id: 6,
    title: '如果计划被打乱，你会？',
    options: [
      { text: '直接切换路线，继续冲。', score: { rush: 2, cold: 1 } },
      { text: '表面说没事，心里已经开庭。', score: { pretend: 2, boom: 1 } },
      { text: '当场炸毛：怎么又变啊！', score: { boom: 2, noisy: 1 } },
      { text: '算了，毁灭吧，我先躺会儿。', score: { lie: 2, hidden: 1 } }
    ]
  },
  {
    id: 7,
    title: '你更喜欢哪种周末？',
    options: [
      { text: '出门见人，顺便制造故事。', score: { noisy: 2, rush: 1 } },
      { text: '不出门，和床建立深度合作。', score: { lie: 2, hidden: 1 } },
      { text: '做点奇怪但有趣的小东西。', score: { crazy: 2, hidden: 1 } },
      { text: '安安静静，把生活收拾回正轨。', score: { cold: 1, pretend: 1 } }
    ]
  },
  {
    id: 8,
    title: '当别人夸你时，你会？',
    options: [
      { text: '嘴上谦虚，尾巴已经翘到天上。', score: { noisy: 1, crazy: 1 } },
      { text: '冷静接受：谢谢，我也这么觉得。', score: { cold: 2 } },
      { text: '当场害羞，开始乱讲话。', score: { boom: 1, noisy: 1 } },
      { text: '假装淡定，其实截图收藏。', score: { pretend: 2, hidden: 1 } }
    ]
  },
  {
    id: 9,
    title: '你遇到尴尬场面时？',
    options: [
      { text: '用更尴尬打败尴尬。', score: { crazy: 2, noisy: 1 } },
      { text: '假装无事发生，优雅路过。', score: { pretend: 2, cold: 1 } },
      { text: '立刻想找地缝下线。', score: { hidden: 2, boom: 1 } },
      { text: '直接笑出来，大家一起尴尬。', score: { noisy: 2, boom: 1 } }
    ]
  },
  {
    id: 10,
    title: '你做决定时更像？',
    options: [
      { text: '拍板！先选了再说。', score: { rush: 2, boom: 1 } },
      { text: '纠结半天，最后随缘。', score: { lie: 1, pretend: 1 } },
      { text: '看感觉，感觉说它不知道。', score: { crazy: 1, lie: 1 } },
      { text: '评估风险，拒绝翻车。', score: { cold: 2, pretend: 1 } }
    ]
  },
  {
    id: 11,
    title: '你的社交电量通常？',
    options: [
      { text: '越聊越来劲，越聊越上头。', score: { noisy: 2, boom: 1 } },
      { text: '可以社交，但需要提前充电。', score: { pretend: 1, hidden: 1 } },
      { text: '社交五分钟，恢复两小时。', score: { hidden: 2, lie: 1 } },
      { text: '看人，看场合，看今天灵魂在不在。', score: { cold: 1, pretend: 1 } }
    ]
  },
  {
    id: 12,
    title: '如果你突然有一个好点子？',
    options: [
      { text: '立刻开干，别拦我。', score: { rush: 2, crazy: 1 } },
      { text: '先发给朋友，收获一波“你又来了”。', score: { noisy: 1, crazy: 2 } },
      { text: '记下来，然后它住进备忘录养老。', score: { lie: 2, hidden: 1 } },
      { text: '先判断有没有可行性。', score: { pretend: 1, cold: 2 } }
    ]
  },
  {
    id: 13,
    title: '你最讨厌哪种情况？',
    options: [
      { text: '别人一直催我，越催越想躺。', score: { lie: 2, boom: 1 } },
      { text: '场子太冷，没人接梗。', score: { noisy: 2, boom: 1 } },
      { text: '信息太乱，完全没规则。', score: { pretend: 2, cold: 1 } },
      { text: '被迫解释自己的精神状态。', score: { hidden: 2, cold: 1 } }
    ]
  },
  {
    id: 14,
    title: '你生气时更像？',
    options: [
      { text: '当场炸毛，但很快冷却。', score: { boom: 2, noisy: 1 } },
      { text: '不说话，冷处理。', score: { cold: 2, hidden: 1 } },
      { text: '表面没事，心里小作文三千字。', score: { pretend: 2, boom: 1 } },
      { text: '直接发疯文学输出。', score: { crazy: 2, boom: 1 } }
    ]
  },
  {
    id: 15,
    title: '你对“人生规划”的态度？',
    options: [
      { text: '有规划，但经常被我本人打断。', score: { pretend: 1, crazy: 1, lie: 1 } },
      { text: '先活过今天，明天再加载。', score: { lie: 2, cold: 1 } },
      { text: '必须规划，不然我会焦虑。', score: { pretend: 2, boom: 1 } },
      { text: '边走边看，路上可能还会整活。', score: { rush: 1, crazy: 2 } }
    ]
  },
  {
    id: 16,
    title: '朋友眼中的你可能是？',
    options: [
      { text: '一个随时能开冲的热血小马。', score: { rush: 2, noisy: 1 } },
      { text: '一个经常消失但很有梗的小马。', score: { hidden: 2, crazy: 1 } },
      { text: '一个表面稳定实际很会脑补的小马。', score: { pretend: 1, crazy: 1, cold: 1 } },
      { text: '一个低电量但还在运行的小马。', score: { lie: 2, cold: 1 } }
    ]
  }
]

export const totalQuestions = questions.length
