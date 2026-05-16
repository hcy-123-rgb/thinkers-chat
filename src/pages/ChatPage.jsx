import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { sendMessage, getCharacter } from '../services/chatService.js';
import CharacterFigure from '../components/CharacterFigure.jsx';
import ChatBubble from '../components/ChatBubble.jsx';
import ChatInput from '../components/ChatInput.jsx';
import './ChatPage.css';

export default function ChatPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const character = getCharacter(id);
  const chatRef = useRef(null);

  const [messages, setMessages] = useState(() => {
    const key = `chat-${id}`;
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) return parsed;
      }
    } catch {}
    // 首次进入：显示人物问候
    const c = getCharacter(id);
    return c ? [{ text: c.greeting, isUser: false, id: 0 }] : [];
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const key = `chat-${id}`;
    localStorage.setItem(key, JSON.stringify(messages));
  }, [messages, id]);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  if (!character) {
    return (
      <div className="chat-page">
        <div className="chat-error">
          <p>未找到该人物</p>
          <button onClick={() => navigate('/')}>返回主页</button>
        </div>
      </div>
    );
  }

  const handleSend = async (text) => {
    const userMsg = { text, isUser: true, id: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const { reply } = await sendMessage(id, text, messages);
      setMessages((prev) => [...prev, { text: reply, isUser: false, id: Date.now() + 1 }]);
    } catch {
      setMessages((prev) => [...prev, { text: '抱歉，我现在无法回应...', isUser: false, id: Date.now() + 1 }]);
    } finally {
      setLoading(false);
    }
  };

  const { name, nameEn, color, colorDark, quote } = character;

  return (
    <div className="chat-page">
      {/* 顶部栏 */}
      <header className="chat-header">
        <button className="chat-back" onClick={() => navigate('/')}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
        </button>
        <span className="chat-header-name">{name}</span>
        <span className="chat-header-en">{nameEn}</span>
      </header>

      {/* 人物展示区 — 放大 + 名言气泡 */}
      <div className="chat-figure-area" style={{ '--figure-color': color, '--figure-color-dark': colorDark }}>
        <div className="chat-figure-wrapper">
          <CharacterFigure character={character} size="large" />

          {/* 名言气泡 */}
          <div className="quote-bubble">
            <p className="quote-text">「{quote}」</p>
            <div className="quote-author">— {name}</div>
          </div>
        </div>
      </div>

      {/* 聊天区 */}
      <div className="chat-messages" ref={chatRef}>
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg.text} isUser={msg.isUser} />
        ))}
        {loading && (
          <div className="chat-typing">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
          </div>
        )}
      </div>

      {/* 输入区 */}
      <ChatInput onSend={handleSend} disabled={loading} />
    </div>
  );
}
