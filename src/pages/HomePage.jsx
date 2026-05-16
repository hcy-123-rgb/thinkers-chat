import { useNavigate } from 'react-router-dom';
import { getAllCharacters } from '../services/chatService.js';
import CharacterCard from '../components/CharacterCard.jsx';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();
  const characters = getAllCharacters();

  return (
    <div className="home-page">
      <header className="home-header">
        <h1 className="home-title">与思想家对话</h1>
        <p className="home-subtitle">选择一位思想家，开始你们的对话</p>
      </header>
      <div className="home-grid">
        {characters.map((c) => (
          <CharacterCard
            key={c.id}
            character={c}
            onClick={(id) => navigate(`/chat/${id}`)}
          />
        ))}
      </div>
    </div>
  );
}
