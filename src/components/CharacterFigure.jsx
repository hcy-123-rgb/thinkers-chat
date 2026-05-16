import './CharacterFigure.css';

export default function CharacterFigure({ character, size = 'small' }) {
  const { id, color, colorDark } = character;
  const sizeClass = size === 'large' ? 'figure-large' : '';

  return (
    <div
      className={`char-figure figure-${id} ${sizeClass}`}
      style={{ '--figure-color': color, '--figure-color-dark': colorDark }}
    >
      <div className="char-body">
        {/* 头发后层 */}
        <div className="char-hair-back" />

        {/* 头 */}
        <div className="char-head">
          <span className="char-ear l" />
          <span className="char-ear r" />
          <div className="char-face">
            <span className="char-eyebrow l" />
            <span className="char-eyebrow r" />
            <span className="char-eye l" />
            <span className="char-eye r" />
            <span className="char-nose" />
            <span className="char-mouth" />
          </div>
        </div>

        {/* 头发前层 */}
        <div className="char-hair-front" />

        {/* 脖子 */}
        <div className="char-neck" />

        {/* 手臂 + 手 */}
        <div className="char-arms">
          <div className="char-arm l">
            <span className="char-hand l" />
          </div>
          <div className="char-arm r">
            <span className="char-hand r" />
          </div>
        </div>

        {/* 躯干 + 衣服 */}
        <div className="char-torso">
          <div className="char-clothing" />
        </div>

        {/* 腿 + 脚 */}
        <div className="char-legs">
          <div className="char-leg l">
            <span className="char-foot l" />
          </div>
          <div className="char-leg r">
            <span className="char-foot r" />
          </div>
        </div>

        {/* 配饰（眼镜 / 胡子 / 头巾等） */}
        <div className="char-accessory" />
      </div>
    </div>
  );
}
