/**
 * Fortune messages for 9 face features.
 * Each feature has 3 gradient levels (high/medium/low).
 * Each message includes: classical term, modern explanation, and 5-dimension scores.
 * Dimensions: wealth(财运), career(事业), love(感情), health(健康), relationships(人际)
 */

const fortuneMessages = {
  forehead: {
    name: '天庭',
    label: '额头',
    messages: {
      high: [
        {
          classical: '天庭饱满，地阁方圆',
          modern: '你的额头宽阔饱满，象征着聪慧过人、思维开阔。在事业上往往能高瞻远瞩，把握先机。',
          scores: { wealth: 85, career: 90, love: 75, health: 80, relationships: 80 },
        },
        {
          classical: '额如覆肝，贵不可言',
          modern: '额头圆润如覆肝之形，这是大智慧的面相特征。你天生具有领导才能和远见卓识。',
          scores: { wealth: 90, career: 95, love: 70, health: 85, relationships: 75 },
        },
        {
          classical: '天庭高广，少年得志',
          modern: '高而宽的额头代表着早年运势极佳，学习能力强，容易在年轻时就取得成就。',
          scores: { wealth: 80, career: 85, love: 70, health: 75, relationships: 85 },
        },
      ],
      medium: [
        {
          classical: '额相中正，稳步前行',
          modern: '你的额头比例适中，代表你做事稳重、脚踏实地。虽然不是一夜暴富的类型，但积累能力很强。',
          scores: { wealth: 70, career: 75, love: 70, health: 75, relationships: 70 },
        },
        {
          classical: '天庭平稳，厚积薄发',
          modern: '额头形态平稳，说明你是潜力型选手。随着经验的积累，你的事业和财运会越来越好。',
          scores: { wealth: 65, career: 70, love: 75, health: 70, relationships: 75 },
        },
        {
          classical: '额相端正，中庸之道',
          modern: '额头端正不过分突出，说明你善于平衡各方面的生活，不会偏执于某一个方向。',
          scores: { wealth: 60, career: 65, love: 80, health: 75, relationships: 80 },
        },
      ],
      low: [
        {
          classical: '额虽不高，心志坚定',
          modern: '额头虽不突出，但你有着坚定的内心。后天的努力和坚持会让你突破先天的局限。',
          scores: { wealth: 55, career: 60, love: 65, health: 70, relationships: 65 },
        },
        {
          classical: '额头略低，务实为本',
          modern: '你的面相特点是务实务实再务实。不追求虚名，注重实际收获，这种品质在长期来看非常有价值。',
          scores: { wealth: 50, career: 55, love: 70, health: 65, relationships: 70 },
        },
        {
          classical: '额相朴实，大器晚成',
          modern: '朴实的额头预示着你属于大器晚成的类型。年轻时可能需要更多磨练，但中年后运势会逐渐上升。',
          scores: { wealth: 60, career: 55, love: 60, health: 70, relationships: 60 },
        },
      ],
    },
  },

  browGap: {
    name: '印堂',
    label: '眉间',
    messages: {
      high: [
        {
          classical: '印堂开阔，心胸宽广',
          modern: '眉间距离适中偏宽，代表你心胸开阔、包容力强。这种特质让你在人际关系中如鱼得水。',
          scores: { wealth: 75, career: 80, love: 85, health: 80, relationships: 90 },
        },
        {
          classical: '印堂光亮，运势正旺',
          modern: '你的印堂区域饱满有光泽，预示着近期运势正在上升期，适合大胆行动和尝试新机会。',
          scores: { wealth: 80, career: 85, love: 80, health: 75, relationships: 85 },
        },
        {
          classical: '印堂宽平，万事如意',
          modern: '印堂宽而平顺的面相，意味着你在各方面都能顺风顺水，少有大的波折。',
          scores: { wealth: 75, career: 80, love: 85, health: 85, relationships: 80 },
        },
      ],
      medium: [
        {
          classical: '印堂适中，稳中求进',
          modern: '眉间距离适中，说明你做事有分寸，不冒进也不保守，是稳健发展的类型。',
          scores: { wealth: 65, career: 70, love: 70, health: 75, relationships: 70 },
        },
        {
          classical: '印堂平正，安然处世',
          modern: '印堂形态平正，代表你性格温和、不易与人发生冲突，能够安然面对生活中的起伏。',
          scores: { wealth: 60, career: 65, love: 75, health: 75, relationships: 75 },
        },
        {
          classical: '印堂端正，细水长流',
          modern: '印堂端正的你，运势属于细水长流型。虽然不会大起大落，但持续稳定的积累最为可贵。',
          scores: { wealth: 65, career: 65, love: 70, health: 70, relationships: 70 },
        },
      ],
      low: [
        {
          classical: '印堂虽窄，专注力强',
          modern: '眉间距离较窄说明你注意力集中、做事专注。虽然有时会钻牛角尖，但这种专注力是成功的基石。',
          scores: { wealth: 55, career: 60, love: 60, health: 65, relationships: 55 },
        },
        {
          classical: '印堂微蹙，深思熟虑',
          modern: '你的印堂略显紧蹙，说明你是一个善于思考的人。多给自己放松的时间，好运自然来。',
          scores: { wealth: 50, career: 60, love: 55, health: 60, relationships: 55 },
        },
        {
          classical: '印堂紧凑，精益求精',
          modern: '紧凑的印堂代表着你对细节的关注和追求完美的性格。适当放松标准会让生活更轻松愉快。',
          scores: { wealth: 55, career: 55, love: 60, health: 60, relationships: 60 },
        },
      ],
    },
  },

  browShape: {
    name: '兄弟宫',
    label: '眉毛',
    messages: {
      high: [
        {
          classical: '眉清目秀，兄弟和睦',
          modern: '你的眉毛浓淡适中、形状优美，象征着人际关系极佳。朋友多且真心，贵人运旺盛。',
          scores: { wealth: 75, career: 80, love: 80, health: 70, relationships: 90 },
        },
        {
          classical: '眉如新月，性情温和',
          modern: '新月形的眉毛是最受欢迎的眉形之一，代表你性格温和、善解人意，是很好的倾诉对象。',
          scores: { wealth: 70, career: 75, love: 90, health: 75, relationships: 85 },
        },
        {
          classical: '眉长过目，才华出众',
          modern: '眉毛长度超过眼睛，这是才气外露的面相。你在创意和表达方面有突出的天赋。',
          scores: { wealth: 80, career: 85, love: 75, health: 70, relationships: 80 },
        },
      ],
      medium: [
        {
          classical: '眉形适中，平易近人',
          modern: '眉毛形状适中，说明你是一个容易相处的人。在团队中是很好的协调者和执行者。',
          scores: { wealth: 65, career: 70, love: 70, health: 70, relationships: 75 },
        },
        {
          classical: '眉毛有序，做事有条理',
          modern: '眉毛整齐有序反映出你做事有计划、有条理。这种特质在工作中非常受领导赏识。',
          scores: { wealth: 70, career: 75, love: 65, health: 70, relationships: 70 },
        },
        {
          classical: '眉相端正，诚实守信',
          modern: '端正的眉毛代表着诚实可靠的品格。你说到做到的品质会为你赢得长期的信任和合作。',
          scores: { wealth: 65, career: 70, love: 70, health: 75, relationships: 75 },
        },
      ],
      low: [
        {
          classical: '眉虽不浓，个性独特',
          modern: '你的眉毛虽然不浓密，但这恰恰说明你个性独立、不随波逐流。独特的视角是你的竞争力。',
          scores: { wealth: 55, career: 60, love: 60, health: 65, relationships: 55 },
        },
        {
          classical: '眉形简单，直来直去',
          modern: '简单的眉形代表着你直率坦诚的性格。虽然有时不太会拐弯抹角，但真诚是你的最大魅力。',
          scores: { wealth: 55, career: 55, love: 65, health: 70, relationships: 60 },
        },
        {
          classical: '眉毛疏淡，淡泊名利',
          modern: '疏淡的眉毛说明你对名利看得比较淡。追求内心的平静和满足，这种心态让你活得更自在。',
          scores: { wealth: 50, career: 50, love: 70, health: 75, relationships: 65 },
        },
      ],
    },
  },

  eyeArea: {
    name: '田宅宫',
    label: '眼睛',
    messages: {
      high: [
        {
          classical: '目若朗星，前途无量',
          modern: '你的眼睛明亮有神，这是极佳的面相特征。代表着敏锐的洞察力和充沛的精力，前途不可限量。',
          scores: { wealth: 85, career: 90, love: 80, health: 85, relationships: 85 },
        },
        {
          classical: '凤眼含威，气度非凡',
          modern: '眼型优美上挑，自带一股气场。你在人群中很容易被注意到，天生具有领导魅力。',
          scores: { wealth: 80, career: 90, love: 85, health: 75, relationships: 80 },
        },
        {
          classical: '眼大有神，心地善良',
          modern: '大而有神的眼睛代表着你内心善良、感情丰富。你的真诚很容易打动他人。',
          scores: { wealth: 75, career: 75, love: 90, health: 80, relationships: 90 },
        },
      ],
      medium: [
        {
          classical: '目光平和，处事从容',
          modern: '平和的眼神说明你处事从容不迫。面对压力时能保持冷静，这是一项很宝贵的能力。',
          scores: { wealth: 65, career: 70, love: 75, health: 75, relationships: 70 },
        },
        {
          classical: '眼形适中，观察入微',
          modern: '眼睛大小适中的你，观察力很强。你善于从细节中发现问题，适合需要细心的工作。',
          scores: { wealth: 70, career: 75, love: 65, health: 70, relationships: 70 },
        },
        {
          classical: '眼睛有光，乐观向上',
          modern: '你的眼中带着乐观的光芒。即使遇到困难也能看到积极的一面，这种正能量会感染身边的人。',
          scores: { wealth: 60, career: 65, love: 80, health: 75, relationships: 80 },
        },
      ],
      low: [
        {
          classical: '眼虽不大，心思缜密',
          modern: '你的眼睛虽然不是很大，但心思非常缜密。你喜欢深思熟虑后再行动，很少出错。',
          scores: { wealth: 60, career: 65, love: 55, health: 70, relationships: 55 },
        },
        {
          classical: '眼神内敛，深藏不露',
          modern: '内敛的眼神说明你是一个深藏不露的人。你不爱张扬，但实力不容小觑。',
          scores: { wealth: 55, career: 60, love: 55, health: 65, relationships: 55 },
        },
        {
          classical: '目光沉稳，厚积薄发',
          modern: '沉稳的目光预示着你属于后发制人的类型。年轻时积累的经验会在未来某个时刻爆发。',
          scores: { wealth: 60, career: 55, love: 60, health: 70, relationships: 60 },
        },
      ],
    },
  },

  nose: {
    name: '财帛宫',
    label: '鼻子',
    messages: {
      high: [
        {
          classical: '鼻如悬胆，财源滚滚',
          modern: '你的鼻子挺拔有肉，这是传统面相中最佳的财运特征。你天生对金钱有敏锐的嗅觉。',
          scores: { wealth: 95, career: 80, love: 75, health: 80, relationships: 70 },
        },
        {
          classical: '准头丰隆，富贵有余',
          modern: '鼻头圆润饱满象征着财运亨通。你不仅赚钱能力强，守财能力也很出色。',
          scores: { wealth: 90, career: 75, love: 80, health: 75, relationships: 75 },
        },
        {
          classical: '鼻梁高直，事业有成',
          modern: '高挺的鼻梁代表着强大的事业心和执行力。你在职场上能获得不错的地位和收入。',
          scores: { wealth: 85, career: 90, love: 70, health: 80, relationships: 70 },
        },
      ],
      medium: [
        {
          classical: '鼻相端正，财路平稳',
          modern: '鼻子形态端正说明你的财运属于稳定型。虽然不是大富大贵，但衣食无忧、细水长流。',
          scores: { wealth: 70, career: 70, love: 70, health: 75, relationships: 70 },
        },
        {
          classical: '鼻形适中，量入为出',
          modern: '你对金钱有着理性的态度，懂得量入为出。这种理财观念让你在经济上很少遇到困难。',
          scores: { wealth: 65, career: 65, love: 70, health: 70, relationships: 75 },
        },
        {
          classical: '鼻子秀气，巧手生财',
          modern: '秀气的鼻子代表你更擅长通过技术和智慧来赚钱，而非体力劳动。',
          scores: { wealth: 70, career: 75, love: 65, health: 70, relationships: 65 },
        },
      ],
      low: [
        {
          classical: '鼻虽不挺，勤劳致富',
          modern: '虽然鼻子不够挺拔，但勤劳是你的代名词。脚踏实地的努力终会换来丰厚的回报。',
          scores: { wealth: 55, career: 60, love: 65, health: 70, relationships: 65 },
        },
        {
          classical: '鼻形小巧，精打细算',
          modern: '小巧的鼻子说明你很会精打细算。在有限的资源下也能把生活过得有滋有味。',
          scores: { wealth: 50, career: 55, love: 65, health: 70, relationships: 65 },
        },
        {
          classical: '鼻相朴实，知足常乐',
          modern: '朴实的鼻相代表着知足常乐的人生观。你不一定追求大富大贵，但幸福感很强。',
          scores: { wealth: 50, career: 50, love: 75, health: 75, relationships: 70 },
        },
      ],
    },
  },

  temple: {
    name: '夫妻宫',
    label: '眼角',
    messages: {
      high: [
        {
          classical: '眼角上扬，桃花旺盛',
          modern: '你的眼角微微上扬，是非常有魅力的面相特征。在感情方面异性缘极佳，容易被人喜欢。',
          scores: { wealth: 70, career: 75, love: 95, health: 70, relationships: 85 },
        },
        {
          classical: '鱼尾含笑，人缘极佳',
          modern: '眼角带笑的面相让你走到哪里都受欢迎。你的亲和力是天然的人际关系润滑剂。',
          scores: { wealth: 65, career: 70, love: 90, health: 75, relationships: 95 },
        },
        {
          classical: '眼尾饱满，婚姻美满',
          modern: '饱满的眼尾预示着你在婚姻和亲密关系方面运势很好。你懂得经营感情，珍惜身边人。',
          scores: { wealth: 70, career: 70, love: 90, health: 80, relationships: 85 },
        },
      ],
      medium: [
        {
          classical: '眼角平和，感情稳定',
          modern: '平和的眼角代表你在感情上比较稳重，不会轻易动心，但一旦认定就很专一。',
          scores: { wealth: 65, career: 65, love: 75, health: 70, relationships: 70 },
        },
        {
          classical: '眼尾适中，情路平稳',
          modern: '你的情感之路虽然没有轰轰烈烈，但细水长流的爱情更为持久和温暖。',
          scores: { wealth: 60, career: 65, love: 70, health: 75, relationships: 75 },
        },
        {
          classical: '眼尾端正，感情真挚',
          modern: '端正的眼尾说明你对感情真挚认真。你不会玩弄感情，这种真诚最终会得到回报。',
          scores: { wealth: 60, career: 65, love: 75, health: 70, relationships: 70 },
        },
      ],
      low: [
        {
          classical: '眼角内敛，深情专一',
          modern: '内敛的眼角说明你在感情上比较含蓄。虽然不善于表达，但内心深处有着丰富的情感世界。',
          scores: { wealth: 55, career: 60, love: 60, health: 70, relationships: 55 },
        },
        {
          classical: '眼尾低调，等待缘分',
          modern: '你的眼角面相说明缘分来得比较晚，但来的时候会很甜蜜。耐心等待对的人出现吧。',
          scores: { wealth: 55, career: 55, love: 55, health: 65, relationships: 60 },
        },
        {
          classical: '眼尾含蓄，慢热型',
          modern: '你是一个慢热型的人，刚认识时可能话不多，但熟悉之后就会展现出幽默风趣的一面。',
          scores: { wealth: 50, career: 55, love: 55, health: 70, relationships: 55 },
        },
      ],
    },
  },

  chin: {
    name: '福德宫',
    label: '下巴',
    messages: {
      high: [
        {
          classical: '地阁方圆，晚运亨通',
          modern: '下巴方圆饱满是晚年运势极佳的面相。你的福气会随着年龄增长越来越深厚。',
          scores: { wealth: 80, career: 75, love: 80, health: 90, relationships: 80 },
        },
        {
          classical: '下巴有肉，衣食无忧',
          modern: '下巴有肉代表着一生衣食无忧。你有很好的物质运势，基本生活需求总能得到满足。',
          scores: { wealth: 85, career: 70, love: 75, health: 85, relationships: 75 },
        },
        {
          classical: '下巴圆润，福泽深厚',
          modern: '圆润的下巴象征着深厚的福泽。你不仅自己有福气，还能把好运带给身边的人。',
          scores: { wealth: 75, career: 75, love: 85, health: 85, relationships: 85 },
        },
      ],
      medium: [
        {
          classical: '下巴适中，稳步积累',
          modern: '下巴大小适中说明你的人生属于稳步积累型。每一步都走得很扎实，最终收获满满。',
          scores: { wealth: 65, career: 70, love: 70, health: 70, relationships: 70 },
        },
        {
          classical: '下巴端正，意志坚定',
          modern: '端正的下巴代表着坚定的意志力。你一旦下定决心做某件事，就会坚持到底。',
          scores: { wealth: 65, career: 75, love: 65, health: 70, relationships: 65 },
        },
        {
          classical: '下巴平正，脚踏实地',
          modern: '平正的下巴说明你是一个脚踏实地的人。你不追求不切实际的目标，注重当下的每一步。',
          scores: { wealth: 65, career: 65, love: 70, health: 75, relationships: 70 },
        },
      ],
      low: [
        {
          classical: '下巴虽小，灵活多变',
          modern: '下巴较小的你适应能力很强。面对变化你能快速调整策略，灵活性是你的最大优势。',
          scores: { wealth: 55, career: 60, love: 55, health: 60, relationships: 60 },
        },
        {
          classical: '下巴内敛，自我修炼',
          modern: '内收的下巴提示你需要更多关注自我成长。通过不断学习和修炼，你的运势会逐步提升。',
          scores: { wealth: 50, career: 55, love: 55, health: 65, relationships: 55 },
        },
        {
          classical: '下巴秀气，文艺气质',
          modern: '秀气的下巴赋予了你独特的文艺气质。在艺术、创作等领域你有着特殊的天赋。',
          scores: { wealth: 50, career: 55, love: 65, health: 65, relationships: 60 },
        },
      ],
    },
  },

  mouthShape: {
    name: '口德宫',
    label: '嘴巴',
    messages: {
      high: [
        {
          classical: '口如含丹，能言善辩',
          modern: '你的嘴型饱满红润，是非常好的口才面相。你的表达能力出色，在沟通和说服方面很有天赋。',
          scores: { wealth: 80, career: 85, love: 80, health: 70, relationships: 90 },
        },
        {
          classical: '唇红齿白，人缘极好',
          modern: '嘴唇红润牙齿整齐的面相代表着好人缘。你说话让人如沐春风，到哪里都有朋友。',
          scores: { wealth: 70, career: 75, love: 85, health: 75, relationships: 90 },
        },
        {
          classical: '嘴角上扬，乐观开朗',
          modern: '自然上扬的嘴角让你看起来永远带着微笑。你天生乐观的性格是吸引好运的磁铁。',
          scores: { wealth: 75, career: 80, love: 85, health: 80, relationships: 85 },
        },
      ],
      medium: [
        {
          classical: '嘴形适中，说话得体',
          modern: '大小适中的嘴巴说明你说话得体、有分寸。你很少说错话，社交场合中表现自如。',
          scores: { wealth: 65, career: 70, love: 70, health: 70, relationships: 75 },
        },
        {
          classical: '唇形端正，言行一致',
          modern: '端正的嘴唇代表着言行一致的品格。你不轻易许诺，但承诺了就一定会做到。',
          scores: { wealth: 60, career: 70, love: 70, health: 75, relationships: 70 },
        },
        {
          classical: '口型匀称，品味不错',
          modern: '匀称的嘴型代表着你有不错的审美品味。在生活品质和穿搭方面你有自己独到的见解。',
          scores: { wealth: 70, career: 65, love: 75, health: 70, relationships: 70 },
        },
      ],
      low: [
        {
          classical: '嘴虽小巧，心思细腻',
          modern: '小巧的嘴巴代表着你细腻的心思。你更擅长用行动而非语言来表达感情。',
          scores: { wealth: 55, career: 55, love: 65, health: 70, relationships: 60 },
        },
        {
          classical: '唇薄但诚，以诚待人',
          modern: '嘴唇偏薄但你待人真诚。你的话不多但每句都有分量，是值得信赖的伙伴。',
          scores: { wealth: 55, career: 60, love: 60, health: 70, relationships: 60 },
        },
        {
          classical: '口相含蓄，沉稳内敛',
          modern: '含蓄的口相说明你沉稳内敛。你不爱出风头，但在关键时刻能给出精准的判断。',
          scores: { wealth: 55, career: 55, love: 60, health: 65, relationships: 55 },
        },
      ],
    },
  },

  faceShape: {
    name: '面形宫',
    label: '脸型',
    messages: {
      high: [
        {
          classical: '面如满月，富贵天成',
          modern: '圆润饱满的脸型是天生的福相。你自带亲和力，走到哪里都容易得到别人的帮助。',
          scores: { wealth: 80, career: 75, love: 85, health: 85, relationships: 90 },
        },
        {
          classical: '国字方脸，栋梁之材',
          modern: '方正的脸型代表着强大的执行力和领导力。你是团队中的中流砥柱，值得信赖。',
          scores: { wealth: 80, career: 90, love: 70, health: 80, relationships: 75 },
        },
        {
          classical: '鹅蛋脸型，温婉大气',
          modern: '鹅蛋形脸型被视为东方美的标准。你兼具外在魅力和内在涵养，在各方面都能游刃有余。',
          scores: { wealth: 75, career: 80, love: 90, health: 80, relationships: 85 },
        },
      ],
      medium: [
        {
          classical: '脸型适中，多面发展',
          modern: '适中的脸型说明你各方面能力比较均衡。没有明显的短板，可以朝多个方向发展。',
          scores: { wealth: 65, career: 70, love: 70, health: 70, relationships: 70 },
        },
        {
          classical: '面相中正，处事公允',
          modern: '中正的面相代表你处事公允、不偏不倚。在需要公正判断的场合，你很受人信赖。',
          scores: { wealth: 60, career: 70, love: 65, health: 75, relationships: 75 },
        },
        {
          classical: '面形协调，适应力强',
          modern: '协调的面部比例说明你适应能力很强。无论处于什么环境都能很快找到自己的位置。',
          scores: { wealth: 65, career: 65, love: 70, health: 70, relationships: 75 },
        },
      ],
      low: [
        {
          classical: '脸型独特，不走寻常路',
          modern: '独特的脸型赋予了你独特的个性。你不喜欢按部就班，反而在创新领域里有出色表现。',
          scores: { wealth: 55, career: 60, love: 55, health: 65, relationships: 55 },
        },
        {
          classical: '面相清秀，精神世界丰富',
          modern: '清秀的面相说明你有着丰富的精神世界。你更注重内在的成长和精神层面的追求。',
          scores: { wealth: 50, career: 55, love: 65, health: 70, relationships: 60 },
        },
        {
          classical: '面形朴实，大巧若拙',
          modern: '朴实的面相下藏着大智慧。你不爱表现自己，但真正的实力远超别人的想象。',
          scores: { wealth: 55, career: 55, love: 60, health: 70, relationships: 60 },
        },
      ],
    },
  },
};

/**
 * Get gradient label in Chinese
 */
export function getGradientLabel(gradient) {
  const labels = { high: '上佳', medium: '中等', low: '一般' };
  return labels[gradient] || '未知';
}

/**
 * Get a random message for a given feature and gradient level
 */
export function getRandomMessage(featureKey, gradient) {
  const feature = fortuneMessages[featureKey];
  if (!feature) return null;
  const pool = feature.messages[gradient];
  if (!pool || pool.length === 0) return null;
  return pool[Math.floor(Math.random() * pool.length)];
}

/**
 * Get all feature keys
 */
export function getFeatureKeys() {
  return Object.keys(fortuneMessages);
}

/**
 * Get feature metadata (name + label)
 */
export function getFeatureMeta(featureKey) {
  const feature = fortuneMessages[featureKey];
  if (!feature) return null;
  return { name: feature.name, label: feature.label };
}

export default fortuneMessages;
