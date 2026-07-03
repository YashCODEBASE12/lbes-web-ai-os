import React, { useEffect, useState } from 'react';
import Badge from './Badge';
import Button from './Button';
import { useProfile } from '../contexts/ProfileContext';

const decisionCandles = [
  { x: 42, open: 238, close: 204, high: 260, low: 188, tone: 'up' },
  { x: 76, open: 210, close: 156, high: 232, low: 134, tone: 'up' },
  { x: 110, open: 158, close: 196, high: 138, low: 220, tone: 'down' },
  { x: 144, open: 196, close: 232, high: 172, low: 254, tone: 'down' },
  { x: 178, open: 230, close: 192, high: 248, low: 168, tone: 'up' },
  { x: 212, open: 184, close: 138, high: 206, low: 116, tone: 'up' },
  { x: 246, open: 142, close: 178, high: 122, low: 204, tone: 'down' },
  { x: 280, open: 178, close: 226, high: 154, low: 248, tone: 'down' },
  { x: 314, open: 220, close: 188, high: 238, low: 168, tone: 'up' },
  { x: 348, open: 188, close: 132, high: 210, low: 106, tone: 'up' },
  { x: 382, open: 138, close: 176, high: 112, low: 206, tone: 'down' },
  { x: 416, open: 176, close: 218, high: 156, low: 246, tone: 'down' },
  { x: 450, open: 218, close: 166, high: 242, low: 142, tone: 'up' },
  { x: 484, open: 164, close: 122, high: 184, low: 96, tone: 'up' },
  { x: 518, open: 128, close: 176, high: 104, low: 204, tone: 'down' },
  { x: 552, open: 174, close: 132, high: 204, low: 108, tone: 'up' },
  { x: 586, open: 130, close: 84, high: 154, low: 58, tone: 'up' },
];

const decisionSteps = [
  { confidence: 0, duration: 900 },
  { confidence: 12, duration: 800 },
  { confidence: 28, duration: 850 },
  { confidence: 41, duration: 850 },
  { confidence: 52, duration: 750 },
  { confidence: 63, duration: 850 },
  { confidence: 71, duration: 800 },
  { confidence: 84, duration: 1050 },
  { confidence: 84, duration: 900 },
  { confidence: 88, duration: 2100 },
];

const validations = [
  { label: 'Market Structure', step: 1 },
  { label: 'Liquidity', step: 2 },
  { label: 'Order Flow', step: 3 },
  { label: 'Volatility', step: 4 },
  { label: 'Macro', step: 5 },
  { label: 'Profile', step: 7 },
];

const volumeBars = [26, 38, 31, 44, 58, 42, 35, 50, 68, 46, 39, 56, 72, 48, 64, 54, 78];

const CheckIcon = ({ className = '' }) => (
  <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M13.2 4.4 6.6 11 3 7.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const EngineBadge = ({ children, active }) => (
  <div className={`decision-badge ${active ? 'is-active' : ''}`}>
    <CheckIcon className="decision-badge-icon" />
    <span>{children}</span>
  </div>
);

const AIDecisionEngine = () => {
  const [step, setStep] = useState(0);
  const confidence = decisionSteps[step].confidence;

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setStep((current) => (current + 1) % decisionSteps.length);
    }, decisionSteps[step].duration);

    return () => window.clearTimeout(timeout);
  }, [step]);

  return (
    <div className={`hero-visual ai-engine-visual decision-step-${step}`} aria-hidden="true">
      <div className="ai-engine-glow ai-engine-glow-purple" />
      <div className="ai-engine-glow ai-engine-glow-cyan" />

      <div className="ai-engine-panel">
        <div className="ai-engine-live">
          <span className="ai-engine-live-dot" />
          <span>LIVE MARKET</span>
        </div>

        <div className="ai-engine-confidence" style={{ '--confidence': confidence }}>
          <span>Confidence</span>
          <strong>{confidence}%</strong>
        </div>

        <svg className="ai-engine-chart" viewBox="0 0 640 360" fill="none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="decisionUp" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#00D4FF" />
              <stop offset="1" stopColor="#2775FF" />
            </linearGradient>
            <linearGradient id="decisionDown" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#A855F7" />
              <stop offset="1" stopColor="#7C5CFF" />
            </linearGradient>
            <filter id="decisionCandleGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g className="ai-engine-grid" stroke="rgba(255,255,255,0.08)" strokeWidth="1">
            {Array.from({ length: 7 }).map((_, index) => (
              <line key={`v-${index}`} x1={70 + index * 82} y1="28" x2={70 + index * 82} y2="314" />
            ))}
            {Array.from({ length: 5 }).map((_, index) => (
              <line key={`h-${index}`} x1="28" y1={54 + index * 58} x2="612" y2={54 + index * 58} />
            ))}
          </g>

          <path className="ai-engine-path" d="M30 238 C78 204 88 132 134 162 C190 198 198 112 248 148 C304 188 314 226 356 160 C408 80 438 206 482 152 C526 98 542 182 586 84" />

          <g className="structure-layer">
            <path d="M75 132 H138" stroke="#00D4FF" strokeWidth="1.5" strokeDasharray="5 7" />
            <path d="M340 106 H408" stroke="#00D4FF" strokeWidth="1.5" strokeDasharray="5 7" />
            <text x="88" y="122" fill="#9DEBFF" fontSize="11" fontWeight="700">Swing High</text>
            <text x="360" y="96" fill="#9DEBFF" fontSize="11" fontWeight="700">BOS</text>
          </g>

          <g className="liquidity-layer">
            <rect x="496" y="52" width="112" height="36" rx="18" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.4)" />
            <path d="M512 86 C536 120 566 116 594 86" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" />
            <text x="518" y="75" fill="#B8F3FF" fontSize="12" fontWeight="800">Liquidity Pool</text>
          </g>

          {decisionCandles.map(({ x, open, close, high, low, tone }, index) => {
            const top = Math.min(open, close);
            const height = Math.max(Math.abs(close - open), 10);
            const color = tone === 'up' ? 'url(#decisionUp)' : 'url(#decisionDown)';
            const stroke = tone === 'up' ? '#00D4FF' : '#8B5CF6';
            const className = `decision-candle candle-${index} ${index >= 13 ? 'displacement-candle' : ''}`;

            return (
              <g key={x} className={className} style={{ '--candle-delay': index * 90 }} filter="url(#decisionCandleGlow)">
                <line x1={x} y1={Math.min(high, low)} x2={x} y2={Math.max(high, low)} stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
                <rect x={x - 6} y={top} width="12" height={height} rx="3" fill={color} stroke={stroke} strokeWidth="0.9" />
              </g>
            );
          })}
        </svg>

        <div className="ai-engine-volume">
          {volumeBars.map((height, index) => (
            <span key={index} style={{ '--bar-height': `${height}%`, '--bar-index': index }} />
          ))}
        </div>

        <div className="ai-engine-badges">
          <EngineBadge active={step >= 1}>Market Structure</EngineBadge>
          <EngineBadge active={step >= 2}>Liquidity Sweep</EngineBadge>
          <EngineBadge active={step >= 3}>Institutional Order Flow</EngineBadge>
          <EngineBadge active={step >= 4}>Volatility</EngineBadge>
        </div>

        <div className={`macro-card ${step >= 5 ? 'is-visible' : ''}`}>
          <span>USD News</span>
          <strong>Low Risk</strong>
          <p>Macro Aligned</p>
          <CheckIcon className="macro-check" />
        </div>

        <div className={`sentiment-card ${step >= 6 ? 'is-visible' : ''}`}>
          <span>Market Sentiment</span>
          <strong>Risk On</strong>
          <p>Fear &amp; Greed</p>
        </div>

        <div className={`profile-card ${step >= 7 ? 'is-visible' : ''}`}>
          <span>Trader Type</span>
          <strong>Funded Trader</strong>
          <dl>
            <div><dt>Capital</dt><dd>$10,000</dd></div>
            <div><dt>Risk Per Trade</dt><dd>0.5%</dd></div>
            <div><dt>Preferred RR</dt><dd>1:3</dd></div>
            <div><dt>Style</dt><dd>Intraday</dd></div>
          </dl>
        </div>

        <div className={`validation-stack ${step >= 8 ? 'is-visible' : ''}`}>
          {validations.map((item) => (
            <div key={item.label} className={step >= item.step ? 'is-valid' : ''}>
              <span>{item.label}</span>
              <CheckIcon />
            </div>
          ))}
        </div>

        <svg className={`ai-engine-lines ${step >= 8 ? 'is-visible' : ''}`} viewBox="0 0 640 420" preserveAspectRatio="none">
          <path d="M110 104 C220 126 290 164 350 210" />
          <path d="M530 104 C452 132 396 168 350 210" />
          <path d="M112 336 C226 306 292 262 350 210" />
          <path d="M528 332 C448 298 398 256 350 210" />
        </svg>

        <div className={`final-decision-card ${step >= 9 ? 'is-visible' : ''}`}>
          <span>LBES AI EXECUTION</span>
          <strong>BUY</strong>
          <div className="final-confidence">
            <p>Confidence <b>88%</b></p>
            <i />
          </div>
          <em>Entry Ready</em>
          <small>High Probability</small>
        </div>
      </div>
    </div>
  );
};

const HeroBackgroundDetail = () => (
  <>
    <div className="hero-bg-blueprint" />
    <div className="hero-bg-coordinates" />
    <svg className="hero-bg-flow hero-bg-flow-data" viewBox="0 0 1440 920" preserveAspectRatio="none" aria-hidden="true">
      <path d="M40 720 C260 610 390 650 570 538 C744 430 864 514 1034 374 C1164 268 1288 258 1400 212" />
      <path d="M72 790 C272 696 438 760 630 632 C820 504 940 570 1128 444 C1264 352 1330 338 1420 304" />
    </svg>
    <svg className="hero-bg-flow hero-bg-flow-wave" viewBox="0 0 1440 920" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 790 C162 746 236 830 400 788 C538 752 620 662 782 704 C968 752 1048 826 1224 748 C1318 706 1378 678 1440 696" />
      <path d="M0 830 C190 778 282 866 448 820 C604 776 686 704 846 742 C1014 782 1114 872 1296 800 C1368 772 1402 758 1440 766" />
    </svg>
    <div className="hero-bg-particles" aria-hidden="true">
      {Array.from({ length: 22 }).map((_, index) => (
        <span key={index} style={{ '--i': index }} />
      ))}
    </div>
  </>
);

export default function Hero() {
  const { openOnboarding } = useProfile();

  return (
    <section className="hero-section relative h-[920px] min-h-[920px] overflow-hidden pt-20">
      <div className="hero-background" aria-hidden="true">
        <div className="hero-bg-base" />
        <div className="hero-bg-purple" />
        <div className="hero-bg-blue" />
        <div className="hero-bg-ambient hero-bg-ambient-one" />
        <div className="hero-bg-ambient hero-bg-ambient-two" />
        <HeroBackgroundDetail />
        <div className="hero-bg-grid" />
        <div className="hero-bg-noise" />
        <div className="hero-bg-vignette" />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] items-center px-6 sm:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[45%_55%]">
          <div className="flex max-w-[650px] flex-col justify-center">
            <Badge className="mb-8 self-start border-white/10 bg-white/[0.055] text-gray-300 shadow-[0_0_36px_rgba(139,92,246,0.12)] backdrop-blur-xl">
              AI EXECUTION OS FOR TRADERS
            </Badge>

            <h1 className="hero-headline mb-8 text-[58px] font-[900] leading-[0.91] sm:text-[70px] lg:text-[84px]">
              <span className="hero-headline-white">Trade Less.</span><br />
              <span className="hero-headline-gradient">Execute Better.</span>
            </h1>

            <p className="mb-12 max-w-[620px] text-[22px] leading-[1.55] text-[#C7CBD8]">
              LBES combines market structure, liquidity, macro events and your trading profile to deliver only high-quality execution opportunities.
            </p>

            <div className="cta-row flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8">
              <Button variant="primary" className="hero-cta group rounded-[20px] px-7 py-4 text-base font-bold" onClick={openOnboarding}>
                Build My Trading Profile
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-3 transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Button>

              <p className="text-base font-medium text-[#8D95A8]">
                Free to start. No credit card required.
              </p>
            </div>
          </div>

          <div className="relative h-[520px] sm:h-[620px] lg:h-[700px]">
            <AIDecisionEngine />
          </div>
        </div>
      </div>
    </section>
  );
}

