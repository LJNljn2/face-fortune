/**
 * Sensitive/blocked words list.
 * Any fortune message containing these words will be filtered out or replaced.
 * All messages should be positive and entertaining — no negative sensitive words allowed.
 */

const sensitiveWords = [
  // Death / disaster
  '死',
  '亡',
  '丧',
  '杀',
  '灾',
  '祸',
  '厄',
  '凶',
  '夭折',
  '横死',
  '短命',

  // Disease / illness
  '病',
  '疾',
  '残',
  '废',
  '癌',
  '瘤',
  '瘫',

  // Negative emotions
  '恨',
  '怨',
  '妒',
  '嫉',
  '绝望',
  '崩溃',
  '痛苦',
  '悲惨',

  // Financial disaster
  '破产',
  '负债',
  '穷困',
  '潦倒',
  '乞丐',
  '一无所有',

  // Relationship disasters
  '离婚',
  '分手',
  '出轨',
  '背叛',
  '孤独终老',
  '无人问津',

  // Violence
  '打',
  '骂',
  '暴力',
  '流血',
  '伤害',

  // Supernatural fear
  '鬼',
  '魔',
  '邪',
  '诅咒',
  '地狱',
  '阎',
];

/**
 * Check if a message contains any sensitive words
 * @param {string} text - Message text to check
 * @returns {boolean} true if text contains sensitive words
 */
export function containsSensitiveWord(text) {
  return sensitiveWords.some((word) => text.includes(word));
}

/**
 * Filter an array of messages, removing those with sensitive words
 * @param {Array} messages - Array of message objects with 'modern' property
 * @returns {Array} Filtered messages
 */
export function filterMessages(messages) {
  return messages.filter(
    (msg) =>
      !containsSensitiveWord(msg.classical) &&
      !containsSensitiveWord(msg.modern)
  );
}

export default sensitiveWords;
