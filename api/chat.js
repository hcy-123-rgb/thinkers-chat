// Vercel serverless function — 处理 /api/chat 请求
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { systemPrompt, message, history } = req.body;

  if (!process.env.DEEPSEEK_API_KEY) {
    return res.status(500).json({ error: 'API Key 未配置' });
  }

  const messages = [{ role: 'system', content: systemPrompt }];

  if (history && history.length > 0) {
    for (const msg of history) {
      messages.push({
        role: msg.isUser ? 'user' : 'assistant',
        content: msg.text,
      });
    }
  }
  messages.push({ role: 'user', content: message });

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages,
        max_tokens: 2048,
        temperature: 0.8,
      }),
    });

    const data = await response.json();
    if (data.choices && data.choices[0]) {
      return res.json({ reply: data.choices[0].message.content });
    } else {
      return res.status(500).json({ error: 'API 返回异常', details: data });
    }
  } catch (err) {
    return res.status(500).json({ error: '服务器内部错误' });
  }
}
