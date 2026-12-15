import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const METEORS = [
  { top: '-6%', left: '12%', delay: '0s', duration: '4.6s' },
  { top: '8%', left: '42%', delay: '1.8s', duration: '5.2s' },
  { top: '-4%', left: '68%', delay: '3.2s', duration: '4.1s' },
  { top: '18%', left: '22%', delay: '4.5s', duration: '5.6s' },
  { top: '12%', left: '82%', delay: '2.4s', duration: '4.9s' },
  { top: '28%', left: '5%', delay: '5.8s', duration: '5.4s' },
];

export default function AmbientBackground() {
  /** @type {any} */
  const canvasRef = useRef(null);
  /** @type {any} */
  const orbsRef = useRef([]);

  useEffect(() => {
    /** @type {any[]} */
    const orbs = orbsRef.current.filter(Boolean);
    const ctx = gsap.context(() => {
      orbs.forEach((/** @type {any} */ orb, /** @type {number} */ idx) => {
        gsap.to(orb, {
          x: idx % 2 === 0 ? 45 : -45,
          y: idx === 1 ? -35 : 35,
          scale: idx === 1 ? 1.08 : 0.94,
          duration: 9 + idx * 2.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    /** @type {number} */
    let animationId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = Math.min(115, Math.floor((width * height) / 14000));
    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.4 + 0.35,
      alpha: Math.random() * 0.6 + 0.15,
      speed: Math.random() * 0.015 + 0.004,
      phase: Math.random() * Math.PI * 2,
      vy: -(Math.random() * 0.12 + 0.03),
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    /** @param {number} time */
    const render = (time) => {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        s.y += s.vy;
        if (s.y < -4) {
          s.y = height + 4;
          s.x = Math.random() * width;
        }
        const twinkle = 0.55 + 0.45 * Math.sin(time * s.speed * 0.06 + s.phase);
        context.beginPath();
        context.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(191, 219, 254, ${s.alpha * twinkle})`;
        context.fill();
      }
      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <div className="ambient-layer" aria-hidden="true">
        <div
          ref={(/** @type {any} */ el) => {
            orbsRef.current[0] = el;
          }}
          className="gsap-ambient-orb orb-blue"
        />
        <div
          ref={(/** @type {any} */ el) => {
            orbsRef.current[1] = el;
          }}
          className="gsap-ambient-orb orb-sky"
        />
        <div
          ref={(/** @type {any} */ el) => {
            orbsRef.current[2] = el;
          }}
          className="gsap-ambient-orb orb-indigo"
        />
      </div>

      <canvas ref={canvasRef} className="particles-canvas" aria-hidden="true" />

      <div className="meteor-background" aria-hidden="true">
        {METEORS.map((/** @type {any} */ m, /** @type {number} */ idx) => (
          <span
            key={idx}
            className="meteor"
            style={{
              top: m.top,
              left: m.left,
              animationDelay: m.delay,
              animationDuration: m.duration,
            }}
          />
        ))}
      </div>
    </>
  );
}