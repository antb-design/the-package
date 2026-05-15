import { useEffect, useRef } from 'react';
import { VIDEO_BASE_URL } from '../data/story';

export default function Scene({ videoSrc, overlayType, loop, onVideoEnd, muted, videoRef: externalRef }) {
  const internalRef = useRef(null);
  const containerRef = useRef(null);
  const videoRef = externalRef || internalRef;

  useEffect(() => {
    // Trigger fade-in on mount
    const el = containerRef.current;
    if (!el) return;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        el.classList.add('active');
      });
    });
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = muted;
  }, [muted, videoRef]);

  const handleEnded = () => {
    if (!loop && onVideoEnd) onVideoEnd();
  };

  const src = videoSrc ? `${VIDEO_BASE_URL}/${videoSrc}` : null;
  const overlayClass = overlayType === 'choice' ? 'ov-choice' : 'ov-video';

  return (
    <div className="scene" ref={containerRef}>
      {src && (
        <video
          ref={videoRef}
          className="scene-video"
          src={src}
          autoPlay
          muted={muted}
          playsInline
          loop={loop}
          onEnded={handleEnded}
        />
      )}
      <div className={overlayClass} />
    </div>
  );
}
