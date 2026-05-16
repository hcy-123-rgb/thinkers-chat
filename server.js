import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

app.use(cors());
app.use(express.json());

// DeepSeek API 代理
app.post('/api/chat', async (req, res) => {
  const { systemPrompt, message, history } = req.body;

  if (!DEEPSEEK_API_KEY) {
    return res.status(500).json({ error: 'API Key 未配置' });
  }

  // 组装消息列表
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
        'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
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
      res.json({ reply: data.choices[0].message.content });
    } else {
      console.error('DeepSeek API error:', data);
      res.status(500).json({ error: 'API 返回异常', details: data });
    }
  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ error: '服务器内部错误' });
  }
});

// 生产环境托管前端静态文件
const __dirname = dirname(fileURLToPath(import.meta.url));
app.use(express.static(join(__dirname, 'dist')));

// SPA fallback
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(join(__dirname, 'dist', 'index.html'));
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API proxy: http://localhost:${PORT}/api/chat`);
});
