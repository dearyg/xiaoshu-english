/*
 * 教材内容数据 —— 每一课只需要：课文(lines) + 单词表(words)
 * 五个关卡的题目全部从这两样自动生成。
 *
 * lines 里可以放分节标题：{sec:'Song time · How are you?'}
 * 普通句子：{w:'角色代号', en:'英文', zh:'中文'}
 * words：{en, zh, em:'配图emoji(可选)'}
 * extra（可选）：老师自己的练习题 [{q:'含 ___ 的题干', o:[选项], a:正确下标, e:'解析'}]，会加进第5关
 *
 * 本文件：一年级下册。其它册见 data/ 目录。
 * 数据来源：上海教育出版社《小学英语》/《英语》（新版 五·四学制）
 * 中文翻译为自行翻译。
 */

const CAST = {
  ALL:{name:'Sing',em:'🎵',g:'f'},
  MissLi:{name:'Miss Li',em:'👩‍🏫',g:'f'}, MsYu:{name:'Ms Yu',em:'👩‍🏫',g:'f'},
  Minmin:{name:'Minmin',em:'👦',g:'m'}, Xiaopu:{name:'Xiaopu',em:'🧒',g:'m'},
  Xiaojiang:{name:'Xiaojiang',em:'👧',g:'f'}, Shenshen:{name:'Shenshen',em:'👧🏻',g:'f'},
  Lily:{name:'Lily',em:'👱‍♀️',g:'f'}, Xinxin:{name:'Xinxin',em:'👧🏼',g:'f'},
  Mum:{name:'Mum',em:'👩',g:'f'}, Dad:{name:'Dad',em:'👨',g:'m'}, Grandma:{name:'Grandma',em:'👵',g:'f'},
  Boy:{name:'Boy',em:'👦🏻',g:'m'}, Boy2:{name:'Boy',em:'🧒🏻',g:'m'}, Girl:{name:'Girl',em:'👧',g:'f'},
  Chameleon:{name:'Chameleon',em:'🦎',g:'m'},
  Mole:{name:'Little Mole',em:'🐭',g:'m'}, MoleMum:{name:'Mum Mole',em:'🐹',g:'f'},
  Ant:{name:'Ant',em:'🐜',g:'m'}, Bird:{name:'Bird',em:'🐦',g:'f'},
  Panda:{name:'Panda',em:'🐼',g:'m'},
  N:{name:'Story',em:'📖',g:'f'}, Grandpa:{name:'Grandpa',em:'👴',g:'m'}
};

const G1B = [
  {
    id:'g1b-u1', no:'Unit 1', title:'Back to school', zh:'回到学校', cover:'🏫', scene:['🏫','👋','😊'],
    lines:[
      {sec:'Song time · How are you?'},
      {w:'ALL',en:'How are you? How are you?',zh:'你好吗？你好吗？'},
      {w:'ALL',en:'How are you today?',zh:'你今天好吗？'},
      {w:'ALL',en:"I'm fine. I'm good.",zh:'我很好。我挺好的。'},
      {w:'ALL',en:'How about you?',zh:'你呢？'},
      {sec:'Talking time · A new classmate'},
      {w:'MissLi',en:'This is your new classmate, Xiaojiang.',zh:'这是你们的新同学，小江。'},
      {w:'Xiaojiang',en:"Ah, Minmin! It's you!",zh:'啊，旻旻！是你呀！'},
      {w:'Xiaojiang',en:'Minmin is my friend, Miss Li.',zh:'李老师，旻旻是我的朋友。'},
      {w:'MissLi',en:'Really? Great!',zh:'真的吗？太好了！'},
      {w:'Minmin',en:'Xiaojiang, you can sit here.',zh:'小江，你可以坐这里。'},
      {w:'Xiaojiang',en:'Thanks.',zh:'谢谢。'},
      {w:'Xiaojiang',en:'How are you, Minmin?',zh:'旻旻，你好吗？'},
      {w:'Minmin',en:"I'm great! How about you?",zh:'我很好！你呢？'},
      {w:'Xiaojiang',en:"I'm so happy.",zh:'我好开心。'}
    ],
    words:[
      {en:'fine',zh:'身体很好的',em:'👍'},{en:'great',zh:'心情愉快的',em:'😄'},
      {en:'busy',zh:'忙碌的',em:'🏃'},{en:'tired',zh:'疲倦的',em:'😪'},{en:'happy',zh:'高兴的',em:'😊'}
    ]
  },
  {
    id:'g1b-u2', no:'Unit 2', title:'Lunch time', zh:'午饭时间', cover:'🍱', scene:['🍚','🧆','🥦','🍲'],
    lines:[
      {sec:'Chant time · Lunch time'},
      {w:'ALL',en:'Lunch time, lunch time.',zh:'午饭时间，午饭时间。'},
      {w:'ALL',en:"It's lunch time.",zh:'到午饭时间啦。'},
      {w:'ALL',en:'Meatballs and rice.',zh:'肉丸和米饭。'},
      {w:'ALL',en:'Vegetables and soup.',zh:'蔬菜和汤。'},
      {w:'ALL',en:'Yum, yum, yum.',zh:'好吃，好吃，真好吃。'},
      {w:'ALL',en:"Let's have lunch together.",zh:'我们一起吃午饭吧。'},
      {sec:'Talking time · Where is my apple?'},
      {w:'Mum',en:'Look, we have some meatballs.',zh:'看，我们有肉丸。'},
      {w:'Boy',en:'Wow, I like meatballs!',zh:'哇，我喜欢肉丸！'},
      {w:'Dad',en:'We have some vegetables, too.',zh:'我们还有蔬菜。'},
      {w:'Girl',en:'Oh, I like vegetables!',zh:'哦，我喜欢蔬菜！'},
      {w:'Boy2',en:'Meatballs, vegetables and juice. I love them all!',zh:'肉丸、蔬菜和果汁，我全都喜欢！'},
      {w:'Girl',en:'Where is my apple?',zh:'我的苹果在哪里？'},
      {w:'Boy',en:"Max! That's not your ball!",zh:'麦克斯！那不是你的球！'}
    ],
    words:[
      {en:'lunch',zh:'午餐',em:'🍱'},{en:'time',zh:'时间',em:'⏰'},{en:'meatball',zh:'肉丸',em:'🧆'},
      {en:'rice',zh:'米饭',em:'🍚'},{en:'vegetable',zh:'蔬菜',em:'🥦'},{en:'soup',zh:'汤',em:'🍲'},{en:'apple',zh:'苹果',em:'🍎'}
    ]
  },
  {
    id:'g1b-u3', no:'Unit 3', title:'Colours in the park', zh:'公园里的颜色', cover:'🎨', scene:['🦋','🌺','⛰️','🦎'],
    lines:[
      {sec:'Song time · Colours in the park'},
      {w:'ALL',en:'Yellow, yellow. What is yellow?',zh:'黄色，黄色。什么是黄色的？'},
      {w:'ALL',en:'The butterfly is yellow.',zh:'蝴蝶是黄色的。'},
      {w:'ALL',en:'Red, red. What is red?',zh:'红色，红色。什么是红色的？'},
      {w:'ALL',en:'The flower is red.',zh:'花是红色的。'},
      {w:'ALL',en:'Green, green. What is green?',zh:'绿色，绿色。什么是绿色的？'},
      {w:'ALL',en:'The hill is green.',zh:'小山是绿色的。'},
      {sec:'Talking time · A magical animal'},
      {w:'Chameleon',en:"I'm a magical animal.",zh:'我是一只神奇的动物。'},
      {w:'Chameleon',en:'I can change my colour.',zh:'我会变颜色。'},
      {w:'Chameleon',en:"Look at me. I'm yellow. Can you find me?",zh:'看我。我是黄色的。你能找到我吗？'},
      {w:'Chameleon',en:"Look at me. I'm red. Can you find me?",zh:'看我。我是红色的。你能找到我吗？'},
      {w:'Chameleon',en:'Ouch! What colour am I now?',zh:'哎哟！我现在是什么颜色？'}
    ],
    words:[
      {en:'colour',zh:'颜色',em:'🎨'},{en:'yellow',zh:'黄色的',em:'🟡'},{en:'red',zh:'红色的',em:'🔴'},
      {en:'green',zh:'绿色的',em:'🟢'},{en:'blue',zh:'蓝色的',em:'🔵'}
    ]
  },
  {
    id:'g1b-u4', no:'Unit 4', title:'In the playground', zh:'在游乐场', cover:'🛝', scene:['🛝','🌳','😆'],
    lines:[
      {sec:'Song time · Playground song'},
      {w:'ALL',en:'Come and play on the slide.',zh:'来滑滑梯上玩吧。'},
      {w:'ALL',en:'Come and play. Come and play.',zh:'来玩吧，来玩吧。'},
      {sec:"Talking time · Let's play together"},
      {w:'Xinxin',en:"Look, swings! Let's play together.",zh:'看，秋千！我们一起玩吧。'},
      {w:'Shenshen',en:'OK.',zh:'好的。'},
      {w:'Shenshen',en:'Look at me. Hold on tight! Be careful and swing!',zh:'看我。抓紧！小心地荡！'},
      {w:'Xinxin',en:'OK! Let me try.',zh:'好的！我来试试。'},
      {w:'Shenshen',en:'Put your hands here! Sit up straight!',zh:'手放在这里！坐直！'},
      {w:'Xinxin',en:'Whee!',zh:'呜——！'},
      {w:'Xinxin',en:"Up and down. Up and down. It's fun!",zh:'上上下下，上上下下，真好玩！'}
    ],
    words:[
      {en:'playground',zh:'游戏场',em:'🏞️'},{en:'slide',zh:'滑梯',em:'🛝'},{en:'swing',zh:'秋千',em:''},
      {en:'seesaw',zh:'跷跷板',em:''},{en:'hold on tight',zh:'抓紧',em:'✊'},{en:'be careful',zh:'小心',em:'⚠️'},
      {en:'sit up straight',zh:'坐直',em:'🪑'}
    ]
  },
  {
    id:'g1b-u5', no:'Unit 5', title:'Weather', zh:'天气', cover:'🌦️', scene:['☀️','🌧️','🌬️','☁️','❄️'],
    lines:[
      {sec:'Chant time · Weather'},
      {w:'ALL',en:"What's the weather like in Sydney?",zh:'悉尼的天气怎么样？'},
      {w:'ALL',en:'Sunny, sunny, sunny?',zh:'晴天，晴天，是晴天吗？'},
      {w:'ALL',en:"What's the weather like in Sydney?",zh:'悉尼的天气怎么样？'},
      {w:'ALL',en:'Rainy, rainy, rainy?',zh:'下雨，下雨，是下雨吗？'},
      {w:'ALL',en:"Let's ask Daddy. He's in Sydney.",zh:'我们问问爸爸吧。他在悉尼。'},
      {w:'Dad',en:"It's rainy.",zh:'在下雨。'},
      {sec:"Story time · What's the weather like?"},
      {w:'Mole',en:"Mum, what's the weather like?",zh:'妈妈，天气怎么样？'},
      {w:'MoleMum',en:"I don't know.",zh:'我不知道。'},
      {w:'Mole',en:"What's the weather like?",zh:'天气怎么样？'},
      {w:'Ant',en:"It's windy.",zh:'刮风了。'},
      {w:'Mole',en:"What's the weather like?",zh:'天气怎么样？'},
      {w:'Bird',en:"It's snowy.",zh:'下雪了。'},
      {w:'Mole',en:"What's the weather like?",zh:'天气怎么样？'},
      {w:'Ant',en:"It's cloudy.",zh:'是阴天。'},
      {w:'Mole',en:"What's the weather like?",zh:'天气怎么样？'},
      {w:'Ant',en:"It's sunny.",zh:'是晴天。'},
      {w:'Mole',en:'Wow! I like sunny days. I can play outside!',zh:'哇！我喜欢晴天。我可以去外面玩啦！'}
    ],
    words:[
      {en:'weather',zh:'天气',em:'🌦️'},{en:'sunny',zh:'晴朗的',em:'☀️'},{en:'rainy',zh:'下雨的',em:'🌧️'},
      {en:'windy',zh:'刮风的',em:'🌬️'},{en:'cloudy',zh:'多云的',em:'☁️'},{en:'snowy',zh:'下雪的',em:'❄️'}
    ]
  },
  {
    id:'g1b-u6', no:'Unit 6', title:'Clothes', zh:'衣服', cover:'👕', scene:['👕','👖','👗','👒','👵'],
    lines:[
      {sec:'Chant time · Put on my clothes'},
      {w:'ALL',en:"Get ready. It's time to go.",zh:'准备好。该出发了。'},
      {w:'ALL',en:'Get ready. From head to toe.',zh:'准备好。从头到脚。'},
      {w:'ALL',en:'Put on my shirt. Put on my trousers.',zh:'穿上我的衬衫。穿上我的裤子。'},
      {w:'ALL',en:"I'm ready! Go!",zh:'我准备好了！出发！'},
      {sec:'Story time · From old to new'},
      {w:'Girl',en:'My grandma is so cool. She can make new clothes for me.',zh:'我的奶奶真酷。她会给我做新衣服。'},
      {w:'Girl',en:"Look, Mum's old blouse. It's my new skirt now.",zh:'看，妈妈的旧衬衫。现在是我的新裙子啦。'},
      {w:'Girl',en:"Look, my sister's old dress. It's my new hat now. How lovely!",zh:'看，姐姐的旧连衣裙。现在是我的新帽子啦。真可爱！'},
      {w:'Girl',en:"Look, I have a new bag! Where are Mum's old trousers?",zh:'看，我有一个新包！妈妈的旧裤子去哪儿了？'}
    ],
    words:[
      {en:'clothes',zh:'衣服',em:'👚'},{en:'shirt',zh:'衬衫',em:'👔'},{en:'trousers',zh:'裤子',em:'👖'},
      {en:'sock',zh:'短袜',em:'🧦'},{en:'shoe',zh:'鞋',em:'👟'},{en:'hat',zh:'帽子',em:'👒'},
      {en:'dress',zh:'连衣裙',em:'👗'},{en:'skirt',zh:'裙子',em:''}
    ]
  },
  {
    id:'g1b-u7', no:'Unit 7', title:'After school', zh:'放学以后', cover:'🎲', scene:['🙈','🪢','🏃','🎉'],
    lines:[
      {sec:'Song time · Fun games'},
      {w:'ALL',en:'One, two, three, four.',zh:'一，二，三，四。'},
      {w:'ALL',en:'Hide-and-seek. Hide-and-seek. Hide-and-seek.',zh:'捉迷藏，捉迷藏，捉迷藏。'},
      {w:'ALL',en:'One, two, three, four. Hide-and-seek.',zh:'一，二，三，四。捉迷藏。'},
      {w:'ALL',en:'Are you ready?',zh:'你准备好了吗？'},
      {sec:'Talking time · Games after school'},
      {w:'Xiaopu',en:'Hooray! Class is over.',zh:'好耶！下课啦。'},
      {w:'Xiaojiang',en:'I like to play hide-and-seek.',zh:'我喜欢玩捉迷藏。'},
      {w:'Xiaopu',en:"Let's play move-and-freeze.",zh:'我们来玩木头人吧。'},
      {w:'Minmin',en:'Oh! A sandbag!',zh:'哦！一个沙包！'},
      {w:'Shenshen',en:'Come and join us.',zh:'来和我们一起玩吧。'},
      {w:'Xiaojiang',en:"Great! Let's go!",zh:'太好了！我们走！'}
    ],
    words:[
      {en:'game',zh:'游戏',em:'🎲'},{en:'hide-and-seek',zh:'捉迷藏',em:'🙈'},{en:'move-and-freeze',zh:'木头人游戏',em:'🧊'},
      {en:'ready',zh:'准备好',em:'👌'},{en:'play',zh:'玩耍',em:'🤸'},{en:'skip rope',zh:'跳绳',em:'🪢'},
      {en:'throw sandbags',zh:'丢沙包',em:''}
    ]
  },
  {
    id:'g1b-u8', no:'Unit 8', title:'Traffic safety', zh:'交通安全', cover:'🚦', scene:['🚦','🦓','🚗','🍦'],
    lines:[
      {sec:'Song time · Traffic light'},
      {w:'ALL',en:'Red light, red light. What do you mean?',zh:'红灯，红灯，你是什么意思？'},
      {w:'ALL',en:'I mean stop. Stop, stop, stop!',zh:'意思是停下。停，停，停！'},
      {w:'ALL',en:'Look! Green light. Go, go, go!',zh:'看！绿灯。走，走，走！'},
      {sec:'Talking time · Crossing the road'},
      {w:'Xinxin',en:"Mum, look! There's an ice cream shop!",zh:'妈妈，看！有一家冰淇淋店！'},
      {w:'Mum',en:'Wait, Xinxin. The light is red.',zh:'等一下，欣欣。现在是红灯。'},
      {w:'Xinxin',en:"Mum, look! The light is green now. Let's go!",zh:'妈妈，看！现在是绿灯了。我们走吧！'},
      {w:'Mum',en:'Wait, Xinxin. We still need to look both ways.',zh:'等一下，欣欣。我们还要左右看看。'},
      {w:'Xinxin',en:'Can we go now?',zh:'我们现在可以走了吗？'},
      {w:'Mum',en:'Yes. Hold my hand and walk across the zebra crossing.',zh:'可以了。牵着我的手，走斑马线过马路。'}
    ],
    words:[
      {en:'traffic light',zh:'交通信号灯',em:'🚦'},{en:'stop',zh:'停下',em:'🛑'},{en:'go',zh:'走',em:'🟢'},
      {en:'slow down',zh:'慢下来',em:'🐢'},{en:'zebra crossing',zh:'斑马线',em:'🦓'}
    ]
  },
  {
    id:'g1b-u9', no:'Unit 9', title:'I see animals', zh:'我看见动物', cover:'🐼', scene:['🐼','🐯','🐘','🐵'],
    lines:[
      {sec:'Chant time · I see animals'},
      {w:'ALL',en:'What do you see? What do you see?',zh:'你看见了什么？你看见了什么？'},
      {w:'ALL',en:'I see a panda, looking at me.',zh:'我看见一只熊猫，正看着我。'},
      {sec:'Talking time · Hey, Panda!'},
      {w:'Bird',en:'Hey, Panda. Are you a cat?',zh:'嘿，熊猫。你是一只猫吗？'},
      {w:'Panda',en:"No, I'm not a cat. I'm a bear.",zh:'不，我不是猫。我是一只熊。'},
      {w:'Bird',en:'Are you sleepy?',zh:'你困了吗？'},
      {w:'Panda',en:"No, no, no. My eyes are black, but I'm not sleepy.",zh:'不不不。我的眼睛是黑色的，但我不困。'},
      {w:'Bird',en:'Are you good at sports?',zh:'你擅长运动吗？'},
      {w:'Panda',en:'Yes, I can climb trees.',zh:'是的，我会爬树。'},
      {w:'Panda',en:'I can swim, too.',zh:'我还会游泳。'},
      {w:'Bird',en:"Wow, you're so cool!",zh:'哇，你真酷！'}
    ],
    words:[
      {en:'see',zh:'看见',em:'👀'},{en:'look at',zh:'看',em:'👁️'},{en:'panda',zh:'大熊猫',em:'🐼'},
      {en:'tiger',zh:'老虎',em:'🐯'},{en:'elephant',zh:'大象',em:'🐘'},{en:'monkey',zh:'猴子',em:'🐵'},
      {en:'climb a tree',zh:'爬树',em:'🌳'},{en:'swim',zh:'游泳',em:'🏊'}
    ]
  },
  {
    id:'g1b-u10', no:'Unit 10', title:'I like toys', zh:'我喜欢玩具', cover:'🧸', scene:['🪁','🚗','⛵','⚽','🚂'],
    lines:[
      {sec:'Chant time · Toys I like'},
      {w:'ALL',en:'Toy, toy. Which toy do you like?',zh:'玩具，玩具。你喜欢哪个玩具？'},
      {w:'ALL',en:'A kite or a car? A boat or a ball?',zh:'风筝还是小汽车？小船还是球？'},
      {w:'ALL',en:'I like them all.',zh:'我全都喜欢。'},
      {sec:"Story time · Shenshen's gift"},
      {w:'Lily',en:"I'm going back to London. Goodbye, Shenshen.",zh:'我要回伦敦了。再见，申申。'},
      {w:'Shenshen',en:'Goodbye, Lily.',zh:'再见，莉莉。'},
      {w:'Shenshen',en:'Wait!',zh:'等一下！'},
      {w:'Shenshen',en:'A ball, a toy panda, a kite ... or a toy train? Which toy does Lily like?',zh:'球、玩具熊猫、风筝……还是玩具火车？莉莉喜欢哪个玩具呢？'},
      {w:'Shenshen',en:'Surprise!',zh:'惊喜！'},
      {w:'Lily',en:'Wow! A toy panda!',zh:'哇！一个玩具熊猫！'},
      {w:'Shenshen',en:"Yes! It's for you.",zh:'是的！送给你的。'},
      {w:'Lily',en:'Thank you, Shenshen!',zh:'谢谢你，申申！'},
      {w:'Shenshen',en:"You're welcome. I'll miss you.",zh:'不客气。我会想你的。'}
    ],
    words:[
      {en:'kite',zh:'风筝',em:'🪁'},{en:'toy car',zh:'玩具汽车',em:'🚗'},{en:'toy boat',zh:'玩具船',em:'⛵'},
      {en:'ball',zh:'球',em:'⚽'},{en:'toy train',zh:'玩具火车',em:'🚂'},{en:'gift',zh:'礼物',em:'🎁'},{en:'cute',zh:'可爱的',em:'🥰'}
    ]
  }
];

/* 其它册的数据在 data/*.js，各自往 BOOK_DATA 里登记；books.js 汇总成 BOOKS */
const BOOK_DATA = { g1b: G1B };
