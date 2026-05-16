import CharacterFigure from './CharacterFigure.jsx';
import './CharacterCard.css';

export default function CharacterCard({ character, onClick }) {
  const { id, name, title, color, colorDark } = character;

  return (
    <div
      className="character-card"
      style={{ '--card-color': color, '--card-color-dark': colorDark }}
      onClick={() => onClick(id)}
    >
      <CharacterFigure character={character} />
      <div className="card-label">
        <span className="card-name">{name}</span>
        <span className="card-title">{title}</span>
      </div>
    </div>
  );
}
