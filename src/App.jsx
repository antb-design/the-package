import { useState, useRef, useCallback, useEffect } from 'react';
import { STORY } from './data/story';
import { useVideoPreload } from './hooks/useVideoPreload';
import Splash from './components/Splash';
import Hud from './components/Hud';
import Scene from './components/Scene';
import ChoiceUI from './components/ChoiceUI';
import BadOverlay from './components/BadOverlay';
import EndScreen from './components/EndScreen';
import WipeTransition from './components/WipeTransition';

const WIPE_DURATION = 550;

export default function App() {
  const [splashVisible, setSplashVisible] = useState(true);
  const [nodeId, setNodeId] = useState(null);
  const [lives, setLives] = useState(3);
  const [losingIndex, setLosingIndex] = useState(null);
  const [muted, setMuted] = useState(true);
  const [wipePhase, setWipePhase] = useState(null);
  const [flashRed, setFlashRed] = useState(false);

  // sceneVersion increments whenever we want the video to hard-remount
  // (on wipe transitions). Same-video auto-transitions don't increment it,
  // so the video element stays mounted and holds its last frame.
  const [sceneVersion, setSceneVersion] = useState(0);

  const [showTapHint, setShowTapHint] = useState(false);
  const [showChoices, setShowChoices] = useState(false);
  const [showBadOverlay, setShowBadOverlay] = useState(false);
  const [showEndScreen, setShowEndScreen] = useState(false); // 'gameover' | 'win' | false

  const [winPhase, setWinPhase] = useState(null); // null | 'both' | 'v12'
  const [gameoverVideoSrc, setGameoverVideoSrc] = useState(null);
  const [progress, setProgress] = useState(0);

  const retryNodeRef = useRef(null);
  const livesRef = useRef(3);
  const sceneVideoRef = useRef(null);
  const winV12Ref = useRef(null);

  useVideoPreload(nodeId);

  const currentNode = nodeId ? STORY[nodeId] : null;

  // ── WIPE ────────────────────────────────────────────────────────────────
  const doWipe = useCallback((cb) => {
    setWipePhase('in');
    setTimeout(() => {
      cb();
      setWipePhase('out');
      setTimeout(() => setWipePhase(null), WIPE_DURATION + 10);
    }, WIPE_DURATION);
  }, []);

  // ── HIDE ALL GAME UI ────────────────────────────────────────────────────
  const hideAllUI = useCallback(() => {
    setShowTapHint(false);
    setShowChoices(false);
    setShowBadOverlay(false);
    setGameoverVideoSrc(null);
    setWinPhase(null);
  }, []);

  // ── GO TO NODE (always via wipe, always remounts video) ─────────────────
  const goToNode = useCallback((id, skipWipe = false) => {
    if (!skipWipe) {
      doWipe(() => goToNode(id, true));
      return;
    }

    hideAllUI();
    setNodeId(id);
    setSceneVersion(v => v + 1); // Force video remount on every wipe-navigation

    const node = STORY[id];
    if (!node) return;

    setProgress(node.progress || 0);

    if (node.type === 'choice') {
      setTimeout(() => setShowChoices(true), 600);
    }
  }, [doWipe, hideAllUI]);

  // ── BAD OUTCOME FLOW ────────────────────────────────────────────────────
  const handleBadOutcome = useCallback((node) => {
    setFlashRed(true);
    setTimeout(() => setFlashRed(false), 700);

    const currentLives = livesRef.current;
    setLosingIndex(currentLives - 1);

    setTimeout(() => {
      const newLives = currentLives - 1;
      livesRef.current = newLives;
      setLives(newLives);
      setLosingIndex(null);

      if (newLives <= 0) {
        setTimeout(() => {
          setGameoverVideoSrc(node.gameoverVideo);
          setProgress(100);
        }, 400);
      } else {
        retryNodeRef.current = node.retryNode;
        setTimeout(() => setShowBadOverlay(true), 350);
      }
    }, 300);
  }, []);

  // ── LAST LIFE: skip bad video, go straight to gameover burn video ────────
  const handleInstantGameover = useCallback((badNode) => {
    setFlashRed(true);
    setTimeout(() => setFlashRed(false), 700);

    const currentLives = livesRef.current;
    setLosingIndex(currentLives - 1);

    setTimeout(() => {
      livesRef.current = 0;
      setLives(0);
      setLosingIndex(null);
      setGameoverVideoSrc(badNode.gameoverVideo);
      setProgress(100);
    }, 300);
  }, []);

  // ── VIDEO END HANDLER ───────────────────────────────────────────────────
  const handleVideoEnd = useCallback(() => {
    const node = STORY[nodeId];
    if (!node) return;

    if (node.type === 'narrative') {
      const nextNode = node.next ? STORY[node.next] : null;

      if (nextNode?.type === 'choice' && nextNode.video === node.video) {
        // Same video → keep video on last frame, slide choices in on top
        setNodeId(node.next);
        setProgress(nextNode.progress);
        setTimeout(() => setShowChoices(true), 200);
      } else if (node.next) {
        // Different video → seamless auto-play, no wipe, no continue button
        goToNode(node.next, true);
      }
    } else if (node.type === 'bad') {
      handleBadOutcome(node);
    } else if (node.type === 'win_sequence') {
      setWinPhase('both');
      setTimeout(() => {
        setWinPhase('v12');
        setTimeout(() => setShowEndScreen('win'), 400);
      }, 600);
    }
  }, [nodeId, handleBadOutcome]);

  // ── GAMEOVER VIDEO END ──────────────────────────────────────────────────
  const handleGameoverVideoEnd = useCallback(() => {
    setTimeout(() => setShowEndScreen('gameover'), 200);
  }, []);

  // ── RESTART ─────────────────────────────────────────────────────────────
  const handleRestart = useCallback(() => {
    setShowEndScreen(false);
    setShowBadOverlay(false);
    setGameoverVideoSrc(null);
    setWinPhase(null);
    livesRef.current = 3;
    setLives(3);
    setLosingIndex(null);
    setProgress(0);
    doWipe(() => goToNode('intro', true));
  }, [doWipe, goToNode]);

  // ── BEGIN STORY ─────────────────────────────────────────────────────────
  const handleBegin = useCallback(() => {
    setSplashVisible(false);
    setTimeout(() => goToNode('intro', true), 850);
  }, [goToNode]);

  // ── MUTE SYNC ───────────────────────────────────────────────────────────
  useEffect(() => {
    if (sceneVideoRef.current) sceneVideoRef.current.muted = muted;
    if (winV12Ref.current) winV12Ref.current.muted = muted;
  }, [muted]);

  // ── RENDER ──────────────────────────────────────────────────────────────
  const node = currentNode;
  const showGameScreen = !!nodeId;

  // Scene key: stable as long as video filename + sceneVersion don't change.
  // Same-video auto-transitions (narrative → choice) don't increment sceneVersion,
  // so the video element stays mounted and holds its last frame.
  const sceneKey = node ? `scene-${node.video}-${sceneVersion}` : null;

  const renderSceneLayer = () => {
    if (!node) return null;

    if (node.type === 'win_sequence') {
      if (winPhase === 'v12') {
        return (
          <div id="scene-layer">
            <Scene key="v12-loop" videoSrc="V12.mp4" overlayType="choice"
              loop={true} muted={muted} videoRef={winV12Ref} />
          </div>
        );
      }
      if (winPhase === 'both') {
        return (
          <div id="scene-layer">
            <Scene key={sceneKey} videoSrc="V11.mp4" overlayType="choice"
              loop={false} muted={muted} />
            <Scene key="v12-fadein" videoSrc="V12.mp4" overlayType="choice"
              loop={true} muted={muted} videoRef={winV12Ref} />
          </div>
        );
      }
      return (
        <div id="scene-layer">
          <Scene key={sceneKey} videoSrc={node.video} overlayType={node.overlay}
            loop={false} onVideoEnd={handleVideoEnd} muted={muted} videoRef={sceneVideoRef} />
        </div>
      );
    }

    if (gameoverVideoSrc) {
      return (
        <div id="scene-layer">
          <Scene key={`gameover-${gameoverVideoSrc}`} videoSrc={gameoverVideoSrc}
            overlayType="choice" loop={false} onVideoEnd={handleGameoverVideoEnd}
            muted={muted} videoRef={sceneVideoRef} />
        </div>
      );
    }

    return (
      <div id="scene-layer">
        <Scene
          key={sceneKey}
          videoSrc={node.video}
          overlayType={node.overlay}
          loop={false}
          onVideoEnd={handleVideoEnd}
          muted={muted}
          videoRef={sceneVideoRef}
        />
      </div>
    );
  };

  return (
    <div id="app">
      <div id="progress">
        <div id="progress-fill" style={{ width: `${progress}%` }} />
      </div>

      {showGameScreen && (
        <Hud
          chapter={node?.chapter || '1/4'}
          lives={lives}
          losingIndex={losingIndex}
          muted={muted}
          onToggleMute={() => setMuted(m => !m)}
        />
      )}

      {showGameScreen && renderSceneLayer()}

      {/* Tap hint — only shown for narrative→different-video transitions */}
      {showGameScreen && (
        <div
          id="tap-hint"
          className={showTapHint ? 'show' : ''}
          onClick={() => {
            if (!showTapHint) return;
            setShowTapHint(false);
            if (node?.next) goToNode(node.next);
          }}
        >
          <div className="tap-inner">
            <span>Continue</span>
            <div className="tap-line" />
          </div>
        </div>
      )}

      {showGameScreen && node?.type === 'choice' && (
        <ChoiceUI
          question={node.question}
          choices={node.choices}
          visible={showChoices}
          onChoice={(choice) => {
            setShowChoices(false);
            const nextNode = STORY[choice.next];
            if (nextNode?.type === 'bad' && livesRef.current <= 1) {
              // Last life — skip bad video, jump straight to gameover burn video
              handleInstantGameover(nextNode);
            } else {
              goToNode(choice.next);
            }
          }}
        />
      )}

      {showGameScreen && (
        <BadOverlay
          visible={showBadOverlay}
          title={node?.badTitle || 'Not quite...'}
          body={node?.badBody || 'Try a different path.'}
          onRetry={() => {
            setShowBadOverlay(false);
            if (retryNodeRef.current) goToNode(retryNodeRef.current);
          }}
        />
      )}

      {showEndScreen === 'gameover' && (
        <EndScreen type="gameover" visible={true} onRestart={handleRestart} />
      )}
      {showEndScreen === 'win' && (
        <EndScreen type="win" visible={true} onRestart={handleRestart} />
      )}

      <div id="flash" className={flashRed ? 'red' : ''} />
      <WipeTransition phase={wipePhase} />

      <Splash visible={splashVisible} lives={lives} onBegin={handleBegin} />
    </div>
  );
}
