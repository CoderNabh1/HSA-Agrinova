import { useCallback, useEffect, useRef, useState } from 'react';
import './OpeningGate.css';

interface OpeningGateProps {
  onComplete: () => void;
}

const HOLD_MS = 600;
const ANIM_MS = 1400;
const SKIP_MS = 260;

export function OpeningGate({ onComplete }: OpeningGateProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSkipping, setIsSkipping] = useState(false);
  const [isRemoved, setIsRemoved] = useState(false);

  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const doneRef = useRef(false);
  const holdTimerRef = useRef<number | null>(null);
  const cleanupTimerRef = useRef<number | null>(null);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
    if (cleanupTimerRef.current !== null) window.clearTimeout(cleanupTimerRef.current);
    setIsRemoved(true);
    onCompleteRef.current();
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish();
      return;
    }

    let raf1 = 0;
    let raf2 = 0;

    const startGateSequence = () => {
      holdTimerRef.current = window.setTimeout(() => {
        raf1 = window.requestAnimationFrame(() => {
          raf2 = window.requestAnimationFrame(() => {
            setIsOpen(true);
            cleanupTimerRef.current = window.setTimeout(finish, ANIM_MS + 150);
          });
        });
      }, HOLD_MS);
    };

    if (document.readyState === 'complete') {
      startGateSequence();
    } else {
      window.addEventListener('load', startGateSequence, { once: true });
    }

    return () => {
      window.removeEventListener('load', startGateSequence);
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      if (cleanupTimerRef.current !== null) window.clearTimeout(cleanupTimerRef.current);
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [finish]);

  const handleSkip = () => {
    if (doneRef.current || isSkipping) return;
    if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
    setIsSkipping(true);
    cleanupTimerRef.current = window.setTimeout(finish, SKIP_MS);
  };

  if (isRemoved) return null;

  const className = [
    'gate-overlay',
    isOpen ? 'is-open' : '',
    isSkipping ? 'is-skipping' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={className} role="presentation" aria-hidden="true">
      {/* LEFT GATE DOOR */}
      <div
        className="gate-door gate-door--left"
        onTransitionEnd={(e) => {
          if (e.propertyName === 'transform') finish();
        }}
      >
        <div className="iron-hardware">
          <div className="iron-band iron-band--top">
            <span className="rivet" />
            <span className="rivet" />
            <span className="rivet" />
            <span className="rivet" />
          </div>
          <div className="iron-band iron-band--bottom">
            <span className="rivet" />
            <span className="rivet" />
            <span className="rivet" />
            <span className="rivet" />
          </div>

          <svg
            className="iron-hinge-svg iron-hinge-svg--top"
            viewBox="0 0 220 74"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 10H150L178 24L220 37L178 50L150 64H0V10Z"
              fill="#1a1c20"
              stroke="#3c424c"
              strokeWidth="2"
            />
            <circle cx="32" cy="37" r="6" fill="#3a404a" />
            <circle cx="92" cy="37" r="6" fill="#3a404a" />
            <circle cx="152" cy="37" r="5" fill="#3a404a" />
          </svg>
          <svg
            className="iron-hinge-svg iron-hinge-svg--bottom"
            viewBox="0 0 220 74"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 10H150L178 24L220 37L178 50L150 64H0V10Z"
              fill="#1a1c20"
              stroke="#3c424c"
              strokeWidth="2"
            />
            <circle cx="32" cy="37" r="6" fill="#3a404a" />
            <circle cx="92" cy="37" r="6" fill="#3a404a" />
            <circle cx="152" cy="37" r="5" fill="#3a404a" />
          </svg>

          <div className="seam-trim" />
        </div>

        <div className="gate-logo">
          <img src="/logo.png" alt="Site Logo" draggable={false} />
        </div>
      </div>

      {/* RIGHT GATE DOOR */}
      <div className="gate-door gate-door--right">
        <div className="iron-hardware">
          <div className="iron-band iron-band--top">
            <span className="rivet" />
            <span className="rivet" />
            <span className="rivet" />
            <span className="rivet" />
          </div>
          <div className="iron-band iron-band--bottom">
            <span className="rivet" />
            <span className="rivet" />
            <span className="rivet" />
            <span className="rivet" />
          </div>

          <svg
            className="iron-hinge-svg iron-hinge-svg--top"
            viewBox="0 0 220 74"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 10H150L178 24L220 37L178 50L150 64H0V10Z"
              fill="#1a1c20"
              stroke="#3c424c"
              strokeWidth="2"
            />
            <circle cx="32" cy="37" r="6" fill="#3a404a" />
            <circle cx="92" cy="37" r="6" fill="#3a404a" />
            <circle cx="152" cy="37" r="5" fill="#3a404a" />
          </svg>
          <svg
            className="iron-hinge-svg iron-hinge-svg--bottom"
            viewBox="0 0 220 74"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 10H150L178 24L220 37L178 50L150 64H0V10Z"
              fill="#1a1c20"
              stroke="#3c424c"
              strokeWidth="2"
            />
            <circle cx="32" cy="37" r="6" fill="#3a404a" />
            <circle cx="92" cy="37" r="6" fill="#3a404a" />
            <circle cx="152" cy="37" r="5" fill="#3a404a" />
          </svg>

          <div className="seam-trim" />
        </div>

        <div className="gate-logo">
          <img src="/logo.png" alt="" draggable={false} />
        </div>
      </div>

      {/* Skip Button */}
      <button
        className="gate-skip-btn"
        type="button"
        aria-label="Skip opening animation"
        onClick={handleSkip}
      >
        Skip Intro
      </button>
    </div>
  );
}
