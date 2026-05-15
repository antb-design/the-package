import Hearts from './Hearts';

function SpeakerIcon({ muted }) {
  if (muted) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
        <line x1="23" y1="9" x2="17" y2="15" />
        <line x1="17" y1="9" x2="23" y2="15" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    </svg>
  );
}

export default function Hud({ chapter, lives, losingIndex, muted, onToggleMute }) {
  return (
    <div id="hud">
      <div className="hud-left">
        <div className="hud-dot" />
        <span className="hud-text">Chapter {chapter}</span>
      </div>
      <div className="hud-right">
        <button className="sound-btn" onClick={onToggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
          <SpeakerIcon muted={muted} />
        </button>
        <Hearts lives={lives} losingIndex={losingIndex} />
      </div>
    </div>
  );
}
