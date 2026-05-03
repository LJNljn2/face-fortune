/**
 * Zodiac fortune supplementary messages.
 * Each zodiac sign has a supplementary fortune message that adds to the face analysis.
 */

const zodiacFortune = {
  rat: {
    name: '鼠',
    label: '子鼠',
    element: '水',
    fortune: '机智灵活，善于抓住机会。今年贵人运旺盛，适合拓展人脉。',
    tip: '多与属龙、属猴的人合作，会有意想不到的收获。',
    scores: { wealth: 75, career: 80, love: 70, health: 70, relationships: 85 },
  },
  ox: {
    name: '牛',
    label: '丑牛',
    element: '土',
    fortune: '踏实勤恳，稳步前进。今年适合深耕细作，厚积薄发。',
    tip: '耐心是你最大的武器，不要急于求成，好事多磨。',
    scores: { wealth: 70, career: 85, love: 75, health: 80, relationships: 65 },
  },
  tiger: {
    name: '虎',
    label: '寅虎',
    element: '木',
    fortune: '勇猛果敢，气势如虹。今年事业上有突破的机会，大胆行动。',
    tip: '注意控制脾气，冷静的判断力是你成功的关键。',
    scores: { wealth: 80, career: 90, love: 70, health: 75, relationships: 70 },
  },
  rabbit: {
    name: '兔',
    label: '卯兔',
    element: '木',
    fortune: '温柔善良，人缘极佳。今年在人际关系和感情方面有好运。',
    tip: '多参加社交活动，你的温柔和善解人意会为你带来好运。',
    scores: { wealth: 70, career: 70, love: 85, health: 75, relationships: 90 },
  },
  dragon: {
    name: '龙',
    label: '辰龙',
    element: '土',
    fortune: '龙腾虎跃，鸿运当头。今年是你的本命年或好运年，各方面都有上升趋势。',
    tip: '把握好节奏，不要因为运势好就冒进，稳中求胜最佳。',
    scores: { wealth: 85, career: 90, love: 75, health: 80, relationships: 80 },
  },
  snake: {
    name: '蛇',
    label: '巳蛇',
    element: '火',
    fortune: '智慧深沉，洞察力强。今年适合做长远规划和投资布局。',
    tip: '相信你的直觉，在关键时刻你的第六感往往很准。',
    scores: { wealth: 85, career: 80, love: 70, health: 70, relationships: 70 },
  },
  horse: {
    name: '马',
    label: '午马',
    element: '火',
    fortune: '热情奔放，行动力强。今年适合开拓新领域，尝试新事物。',
    tip: '注意不要三分钟热度，坚持到最后才能看到成果。',
    scores: { wealth: 75, career: 85, love: 80, health: 80, relationships: 75 },
  },
  goat: {
    name: '羊',
    label: '未羊',
    element: '土',
    fortune: '温和优雅，创造力丰富。今年在艺术和创意方面有突出表现。',
    tip: '多关注自己的内心感受，灵感往往来自平静的时刻。',
    scores: { wealth: 65, career: 70, love: 85, health: 75, relationships: 80 },
  },
  monkey: {
    name: '猴',
    label: '申猴',
    element: '金',
    fortune: '聪明伶俐，随机应变。今年在学习和考试方面有好运。',
    tip: '把你的聪明才智用在正道上，专注一个领域深耕。',
    scores: { wealth: 80, career: 85, love: 70, health: 75, relationships: 80 },
  },
  rooster: {
    name: '鸡',
    label: '酉鸡',
    element: '金',
    fortune: '勤奋守时，精益求精。今年在工作上容易得到领导赏识。',
    tip: '适当放松对自己的高标准，享受过程比追求完美更重要。',
    scores: { wealth: 75, career: 85, love: 65, health: 70, relationships: 70 },
  },
  dog: {
    name: '狗',
    label: '戌狗',
    element: '土',
    fortune: '忠诚可靠，正义感强。今年在团队合作中会发挥重要作用。',
    tip: '你的忠诚会为你赢得最珍贵的信任和友谊。',
    scores: { wealth: 70, career: 75, love: 80, health: 80, relationships: 85 },
  },
  pig: {
    name: '猪',
    label: '亥猪',
    element: '水',
    fortune: '福气满满，好运连连。今年在财运和生活质量方面有提升。',
    tip: '保持你乐观豁达的心态，好运气最喜欢笑口常开的人。',
    scores: { wealth: 80, career: 70, love: 85, health: 85, relationships: 80 },
  },
};

/**
 * Get zodiac fortune by key
 * @param {string} key - Zodiac key (e.g., 'rat', 'ox')
 * @returns {object|null}
 */
export function getZodiacFortune(key) {
  return zodiacFortune[key] || null;
}

/**
 * Get all zodiac keys
 * @returns {string[]}
 */
export function getZodiacKeys() {
  return Object.keys(zodiacFortune);
}

export default zodiacFortune;
