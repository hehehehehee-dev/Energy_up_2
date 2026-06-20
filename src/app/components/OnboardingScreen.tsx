import { useState } from 'react';
import { ChevronRight, Heart, AlertCircle } from 'lucide-react';
import { useLanguage } from './i18n';

interface OnboardingScreenProps {
  onComplete: () => void;
}

const slides = ['welcome', 'disclaimer', 'scale'];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const [step, setStep] = useState(0);
  const { t } = useLanguage();

  const bgs = [
    'linear-gradient(160deg, #E8E4F4 0%, #F5EFE0 60%, #FEF0F5 100%)',
    'linear-gradient(160deg, #FEF0F5 0%, #E8E4F4 100%)',
    'linear-gradient(160deg, #E6F4F0 0%, #E8E4F4 100%)',
  ];

  const handleNext = () => {
    if (step < slides.length - 1) setStep(step + 1);
    else onComplete();
  };

  return (
    <div className="h-full flex flex-col" style={{ background: bgs[step], transition: 'background 0.6s ease' }}>
      <div className="flex justify-center gap-2 pt-14 pb-4">
        {slides.map((_, i) => (
          <div key={i} style={{
            width: i === step ? 24 : 8, height: 8, borderRadius: 4,
            background: i === step ? '#9B8FCC' : 'rgba(155,143,204,0.3)',
            transition: 'all 0.3s ease',
          }} />
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8">
        {step === 0 && <WelcomeSlide />}
        {step === 1 && <DisclaimerSlide />}
        {step === 2 && <ScaleSlide />}
      </div>

      <div className="px-8 pb-12">
        <button onClick={handleNext}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, #9B8FCC, #C4B0E8)', color: 'white', boxShadow: '0 8px 24px rgba(155,143,204,0.35)' }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 16 }}>
            {step < slides.length - 1 ? t.onboarding.continue : t.onboarding.begin}
          </span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

function WelcomeSlide() {
  const { t } = useLanguage();
  return (
    <div className="flex flex-col items-center text-center gap-6">
      <div className="w-24 h-24 rounded-full flex items-center justify-center mb-2"
        style={{ background: 'linear-gradient(135deg, #C4B8E8, #E8BFCC)', boxShadow: '0 0 0 8px rgba(196,184,232,0.2), 0 0 0 16px rgba(196,184,232,0.1)' }}>
        <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="20" fill="white" fillOpacity="0.2" />
          <path d="M22 8 C14 14, 6 18, 8 26 C10 34, 18 36, 22 38 C26 36, 34 34, 36 26 C38 18, 30 14, 22 8Z" fill="white" fillOpacity="0.6" />
          <circle cx="22" cy="22" r="4" fill="white" fillOpacity="0.9" />
        </svg>
      </div>
      <div>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 38, color: '#3D3454', lineHeight: 1.2 }}>Angel</h1>
        <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 16, color: '#9B8FCC', marginTop: 4 }}>
          {t.onboarding.tagline}
        </p>
      </div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: '#8B7FA8', lineHeight: 1.7, maxWidth: 280 }}>
        {t.onboarding.intro}
      </p>
      <div className="flex gap-6 mt-2">
        {([t.onboarding.checkin, t.onboarding.reflect, t.onboarding.grow] as string[]).map((label, i) => (
          <div key={i} className="flex flex-col items-center gap-1">
            <div className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ background: ['#E8E4F4', '#FEF0F5', '#E6F4F0'][i] }}>
              <span style={{ fontSize: 18 }}>{['🌿', '📖', '✨'][i]}</span>
            </div>
            <span style={{ fontSize: 12, color: '#8B7FA8', fontFamily: "'DM Sans', sans-serif" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function DisclaimerSlide() {
  const { t } = useLanguage();
  const items = [
    { emoji: '🌱', text: t.onboarding.d1 },
    { emoji: '🩺', text: t.onboarding.d2 },
    { emoji: '💫', text: t.onboarding.d3 },
    { emoji: '🕊', text: t.onboarding.d4 },
  ];
  return (
    <div className="flex flex-col items-center text-center gap-6">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center"
        style={{ background: 'rgba(244,184,204,0.2)', border: '1.5px solid rgba(244,184,204,0.4)' }}>
        <Heart size={28} style={{ color: '#C47898' }} />
      </div>
      <div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#C47898', textTransform: 'uppercase', marginBottom: 8 }}>
          {t.onboarding.disclaimerBadge}
        </p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#3D3454', lineHeight: 1.3 }}>
          {t.onboarding.disclaimerTitle}
        </h2>
      </div>
      <div className="flex flex-col gap-3 text-left w-full">
        {items.map((item, i) => (
          <div key={i} className="flex gap-3 p-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.6)' }}>
            <span style={{ fontSize: 18, flexShrink: 0 }}>{item.emoji}</span>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#5A4A6A', lineHeight: 1.6 }}>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScaleSlide() {
  const { t } = useLanguage();
  const levels = [
    { score: '700–1000', name: t.onboarding.scaleEnlightenment, color: '#E8D080', emoji: '✨' },
    { score: '500–700', name: t.onboarding.scaleLove, color: '#D070C0', emoji: '💗' },
    { score: '200–500', name: t.onboarding.scaleCourage, color: '#80B880', emoji: '🌱' },
    { score: '< 200', name: t.onboarding.scaleBelow, color: '#9878B8', emoji: '🌫' },
  ];
  return (
    <div className="flex flex-col items-center text-center gap-5 w-full">
      <div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#70A898', textTransform: 'uppercase', marginBottom: 8 }}>
          {t.onboarding.scaleBadge}
        </p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: '#3D3454', lineHeight: 1.3 }}>
          {t.onboarding.scaleTitle}
        </h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#8B7FA8', marginTop: 6, lineHeight: 1.6 }}>
          {t.onboarding.scaleSub}
        </p>
      </div>
      <div className="w-full flex flex-col gap-2">
        {levels.map(l => (
          <div key={l.name} className="flex items-center gap-3 p-3 rounded-2xl" style={{ background: 'rgba(255,255,255,0.65)' }}>
            <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
              style={{ background: l.color + '30', border: `1.5px solid ${l.color}60` }}>
              <span style={{ fontSize: 16 }}>{l.emoji}</span>
            </div>
            <div className="text-left">
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: '#3D3454' }}>{l.name}</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', marginLeft: 8 }}>{l.score}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-2xl w-full"
        style={{ background: 'rgba(168,221,209,0.15)', border: '1.5px solid rgba(168,221,209,0.4)' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#3A7A6A', lineHeight: 1.7 }}>
          {t.onboarding.scaleNote}
        </p>
      </div>
    </div>
  );
}
