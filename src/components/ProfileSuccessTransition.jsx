import React, { useEffect, useMemo, useState } from 'react';
import { useProfile } from '../contexts/ProfileContext';

const checkpoints = [
  [0, 'Encrypting profile rules...'],
  [900, 'Mapping capital and risk model...'],
  [1800, 'Connecting profile to LBES AI Core...'],
  [2800, 'Preparing Analyze workspace...'],
];

function formatLabel(value, fallback = 'Personalized') {
  if (!value) return fallback;
  return String(value).replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

export default function ProfileSuccessTransition() {
  const { successTransitionProfile, finishSuccessTransition } = useProfile();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!successTransitionProfile) return undefined;

    const startedAt = window.performance.now();
    let frameId;
    let doneTimer;

    const tick = () => {
      const elapsed = window.performance.now() - startedAt;
      setProgress(Math.min(100, Math.round((elapsed / 3300) * 100)));
      if (elapsed < 3300) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        doneTimer = window.setTimeout(finishSuccessTransition, 750);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(doneTimer);
    };
  }, [finishSuccessTransition, successTransitionProfile]);

  const status = useMemo(() => {
    return checkpoints.reduce((current, [at, text]) => (progress * 33 >= at ? text : current), checkpoints[0][1]);
  }, [progress]);

  if (!successTransitionProfile) return null;

  const profileFields = [
    ['Profile', formatLabel(successTransitionProfile.traderType)],
    ['Capital', `$${Number(successTransitionProfile.tradingCapital || 10000).toLocaleString()}`],
    ['Risk', `${successTransitionProfile.riskPerTrade || '0.50'}%`],
    ['RR', successTransitionProfile.preferredRR || '1:3'],
    ['Style', successTransitionProfile.tradingStyle || 'Intraday'],
    ['Market', formatLabel(successTransitionProfile.markets, 'Forex')],
    ['Rules', successTransitionProfile.challengePhase || 'Personalized'],
    ['Status', 'AI Active'],
  ];

  return (
    <div className={`profile-success-transition ${progress >= 100 ? 'is-complete' : ''}`} aria-live="polite">
      <div className="profile-success-bg" />
      <div className="profile-success-particles">
        {Array.from({ length: 22 }).map((_, index) => <span key={index} style={{ '--particle-index': index }} />)}
      </div>

      <div className="profile-success-content">
        <div className="profile-success-logo-stage">
          <div className="profile-success-logo-orb">LBES</div>
          <svg className="profile-success-ring" viewBox="0 0 132 132" aria-hidden="true">
            <circle cx="66" cy="66" r="53" />
          </svg>
        </div>

        <div className="profile-success-final-copy">
          <h1>AI Profile Activated</h1>
          <p>Your capital, risk model and trading style are now connected to the LBES execution engine.</p>
        </div>

        <div className="profile-success-os-card">
          <div className="profile-success-scan-line" />
          <div className="profile-success-card-particles">
            {Array.from({ length: 14 }).map((_, index) => <span key={index} style={{ '--os-particle-index': index }} />)}
          </div>
          <div className="profile-success-os-head">
            <span>LBES AI PROFILE OS</span>
            <strong>ACTIVE</strong>
          </div>
          <div className="profile-success-os-grid">
            {profileFields.map(([label, value], index) => (
              <div key={label} style={{ '--field-index': index }}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <div className="profile-success-progress">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <circle className="profile-success-progress-track" cx="60" cy="60" r="48" />
              <circle
                className="profile-success-progress-fill"
                cx="60"
                cy="60"
                r="48"
                style={{ strokeDashoffset: 302 - ((302 * progress) / 100) }}
              />
            </svg>
            <div className="profile-success-progress-copy">
              <span>{progress}%</span>
              <strong>AI READY</strong>
            </div>
          </div>
          <div className="profile-success-status">{status}</div>
        </div>
      </div>
    </div>
  );
}
