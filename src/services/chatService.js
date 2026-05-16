import characters from '../data/characters.js';

const API_MODE = 'api'; // 改为 'api' 时使用真实 API

function findBestReply(character, userMessage) {
  const lower = userMessage.toLowerCase();
  let bestMatch = null;
  let bestScore = 0;

  for (const item of character.demoReplies) {
    let score = 0;
    for (const kw of item.keywords) {
      if (lower.includes(kw)) {
        score += kw.length; // 更长的关键词匹配权重更高
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  return bestMatch;
}

function getFallbackReply(character) {
  const fallbacks = [
    '这是一个很好的问题。作为一个思考者，我更愿意引导你自己去寻找答案。你觉得呢？',
    '你提出的问题很有意思。让我换个角度问你：这个问题对你来说为什么重要？',
    '我不确定我有"标准答案"，但我可以和你一起探讨。告诉我更多你的想法？',
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function sendMessage(characterId, userMessage, history = []) {
  const character = characters.find((c) => c.id === characterId);
  if (!character) {
    return { reply: '抱歉，我暂时无法回应。', character: null };
  }

  if (API_MODE === 'api') {
    return sendViaAPI(character, userMessage, history);
  }

  // Demo 模式：关键词匹配
  await delay(800 + Math.random() * 1200);

  const match = findBestReply(character, userMessage);
  const reply = match ? match.reply : getFallbackReply(character);

  return { reply, character };
}

async function sendViaAPI(character, userMessage, history) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      systemPrompt: character.systemPrompt,
      message: userMessage,
      history,
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || 'API 请求失败');
  }

  const data = await response.json();
  return { reply: data.reply, character };
}

export function getCharacter(characterId) {
  return characters.find((c) => c.id === characterId) || null;
}

export function getAllCharacters() {
  return characters;
}
