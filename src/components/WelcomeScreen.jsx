import { useEffect, useState } from 'react';

/**
 * @param {{ onFinish?: () => void }} props
 */
export default function WelcomeScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    /** @type {number} */
    let frameId;
    /** @type {any} */
    let leaveTimer;
    /** @type {any} */
    let unmountTimer;
    const duration = 1150;
    const start = performance.now();

    /** @param {number} now */
    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (ratio < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        leaveTimer = setTimeout(() => {
          setLeaving(true);
          document.body.style.overflow = '';
          if (onFinish) onFinish();
          unmountTimer = setTimeout(() => setUnmounted(true), 720);
        }, 180);
      }
    };

    frameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(leaveTimer);
      clearTimeout(unmountTimer);
      document.body.style.overflow = '';
    };
  }, [onFinish]);

  if (unmounted) return null;

  return (
    <div
      className={`welcome-screen-root${leaving ? ' is-leaving' : ''}`}
      aria-hidden={leaving}
    >
      <div className="welcome-counter-wrap">
        <div className="welcome-percent">
          {progress}
          <span>%</span>
        </div>
        <div
          className="welcome-track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="welcome-fill"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
        <div className="welcome-status">Memuat assets...</div>
      </div>
    </div>
  );
}