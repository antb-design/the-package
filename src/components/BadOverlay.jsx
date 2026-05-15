import skullImg from '../assets/skull.png';

export default function BadOverlay({ visible, title, body, onRetry }) {
  return (
    <div id="bad-overlay" className={visible ? 'show' : ''}>
      <div className="bad-icon">
        <img src={skullImg} alt="" />
      </div>
      <div className="bad-title">{title}</div>
      <div className="bad-body">{body}</div>
      <button className="try-btn" onClick={onRetry}>Try Again</button>
    </div>
  );
}
