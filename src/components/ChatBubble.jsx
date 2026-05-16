import './ChatBubble.css';

export default function ChatBubble({ message, isUser }) {
  return (
    <div className={`chat-bubble ${isUser ? 'bubble-user' : 'bubble-thinker'}`}>
      <p className="bubble-text">{message}</p>
    </div>
  );
}
