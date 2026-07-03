import React, { useState } from 'react';
import { useProfile } from '../contexts/ProfileContext';
import Button from './Button';

const traderTypes = [
  { id: 'funded', title: 'Funded Trader', copy: 'Prop firm rules, drawdown protection, strict risk.' },
  { id: 'personal', title: 'Personal Trader', copy: 'Your own capital, personalized execution model.' },
  { id: 'founder', title: 'Founder', copy: 'Portfolio mindset, growth and risk governance.' },
  { id: 'student', title: 'Student', copy: 'Learn the process and build disciplined habits.' },
];

const markets = ['Forex', 'Gold', 'Crypto', 'Indices'];
const styles = ['Scalping', 'Intraday', 'Swing', 'Position'];

export default function ProfileOnboarding() {
  const { isOnboardingOpen, closeOnboarding, saveProfile } = useProfile();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    traderType: 'funded',
    tradingCapital: '10000',
    riskPerTrade: '0.50',
    preferredRR: '1:3',
    tradingStyle: 'Intraday',
    markets: 'Forex',
    fundingCompany: 'Personalized',
    challengePhase: 'Personalized',
  });

  if (!isOnboardingOpen) return null;

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = (event) => {
    event.preventDefault();
    saveProfile(form, { showSuccessTransition: true });
  };

  return (
    <div className="profile-modal" role="dialog" aria-modal="true">
      <div className="profile-modal-backdrop" onClick={closeOnboarding} />
      <form className="profile-modal-card" onSubmit={handleSubmit}>
        <div className="profile-modal-head">
          <div>
            <span>LBES AI Profile Builder</span>
            <h2>{step === 1 ? 'Choose Your Trader Profile' : 'Personalize Your Execution Rules'}</h2>
            <p>LBES uses this profile to adapt every market decision to your capital, risk, and trading style.</p>
          </div>
          <button type="button" onClick={closeOnboarding} aria-label="Close">×</button>
        </div>

        <div className="profile-step-indicator">
          <span className={step >= 1 ? 'is-active' : ''}>01</span>
          <i />
          <span className={step >= 2 ? 'is-active' : ''}>02</span>
        </div>

        {step === 1 ? (
          <div className="profile-type-grid">
            {traderTypes.map((type) => (
              <button
                key={type.id}
                type="button"
                className={`profile-type-card ${form.traderType === type.id ? 'is-selected' : ''}`}
                onClick={() => update('traderType', type.id)}
              >
                <strong>{type.title}</strong>
                <span>{type.copy}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="profile-form-grid">
            <label>
              <span>Capital</span>
              <input value={form.tradingCapital} onChange={(event) => update('tradingCapital', event.target.value)} inputMode="numeric" />
            </label>
            <label>
              <span>Risk Per Trade %</span>
              <input value={form.riskPerTrade} onChange={(event) => update('riskPerTrade', event.target.value)} inputMode="decimal" />
            </label>
            <label>
              <span>Preferred RR</span>
              <input value={form.preferredRR} onChange={(event) => update('preferredRR', event.target.value)} />
            </label>
            <label>
              <span>Trading Style</span>
              <select value={form.tradingStyle} onChange={(event) => update('tradingStyle', event.target.value)}>
                {styles.map((style) => <option key={style}>{style}</option>)}
              </select>
            </label>
            <label>
              <span>Market</span>
              <select value={form.markets} onChange={(event) => update('markets', event.target.value)}>
                {markets.map((market) => <option key={market}>{market}</option>)}
              </select>
            </label>
            <label>
              <span>Challenge Rules</span>
              <input value={form.challengePhase} onChange={(event) => update('challengePhase', event.target.value)} />
            </label>
          </div>
        )}

        <div className="profile-modal-actions">
          {step === 2 && (
            <Button type="button" variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
          )}
          {step === 1 ? (
            <Button type="button" className="profile-action-grow" onClick={() => setStep(2)}>
              Continue
            </Button>
          ) : (
            <Button type="submit" className="profile-action-grow">
              Activate AI Profile
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}
