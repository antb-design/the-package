import { useRef, useEffect } from 'react';
import Hearts from './Hearts';
import { VIDEO_BASE_URL } from '../data/story';

export default function Splash({ visible, lives, onBegin }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (visible) {
      video.play().catch(() => {});
    }
  }, [visible]);

  return (
    <div id="splash" className={visible ? '' : 'hidden'}>
      <video
        ref={videoRef}
        className="scene-video"
        src={`${VIDEO_BASE_URL}/V1.mp4`}
        autoPlay
        muted
        playsInline
        loop
        style={{ zIndex: 0 }}
      />
      <div className="splash-ov" />
      <div className="splash-hud">
        <div className="hud-left">
          <div className="hud-dot" />
          <span className="hud-text">The Package</span>
        </div>
        <Hearts lives={lives} losingIndex={null} />
      </div>
      <div className="splash-content">
        <div className="splash-eyebrow">An Interactive Film</div>
        <div className="splash-title">The<br />Package</div>
        <div className="splash-desc">
          A mysterious delivery arrives. A series of choices must be made. Not everything is as it seems.
        </div>
        <button className="splash-btn" onClick={onBegin}>Begin Story</button>
      </div>
    </div>
  );
}
