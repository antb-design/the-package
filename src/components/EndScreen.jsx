import dividerImg from '../assets/divider.png';

export default function EndScreen({ type, visible, onRestart }) {
  const isWin = type === 'win';
  return (
    <div className={`end-screen${visible ? ' show' : ''}`}>
      <div className="end-eyebrow">The End</div>
      <div className="end-title">
        {isWin ? <>You<br />Win</> : <>Game<br />Over</>}
      </div>
      <img src={dividerImg} className="end-divider" alt="" />
      <div className="end-body">
        {isWin
          ? 'The dragon has chosen you. Some magic only reveals itself to those who are patient.'
          : 'You have run out of lives. Some secrets are not meant to be found.'}
      </div>
      <button className="end-btn" onClick={onRestart}>
        {isWin ? 'Play Again' : 'Try Again'}
      </button>
    </div>
  );
}
