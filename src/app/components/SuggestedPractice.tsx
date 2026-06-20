import { getLevelForScore } from './angel-data';
import { Check } from 'lucide-react';
import { AuraCircle } from './AuraCircle';
import { useLanguage, localName, localPractice } from './i18n';

interface SuggestedPracticeProps {
  score: number;
  emotion: { label: string; emoji: string };
  reflection: string;
  onDone: () => void;
}

export function SuggestedPractice({ score, emotion, reflection, onDone }: SuggestedPracticeProps) {
  const { t } = useLanguage();
  const level = getLevelForScore(score);
  const isAbove = score >= 200;
  const levelName = localName(t, level.name);
  const practiceName = localPractice(t, level.practice);

  return (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: `linear-gradient(180deg, ${level.auraOuter}25 0%, #FAF8F5 55%)` }}>
      <div className="px-6 pt-14 pb-6 flex flex-col items-center text-center">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#8B7FA8', textTransform: 'uppercase', marginBottom: 12 }}>
          {t.practice.saved}
        </p>
        <AuraCircle score={score} size="md" />
      </div>

      {/* Check-in summary */}
      <div className="mx-5 mb-4 p-4 rounded-2xl"
        style={{ background: 'rgba(255,255,255,0.8)', boxShadow: '0 2px 12px rgba(155,143,204,0.08)' }}>
        <div className="flex items-center gap-2 mb-2">
          <span style={{ fontSize: 20 }}>{emotion.emoji}</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: '#3D3454', fontSize: 15 }}>
            {t.emotion.labels[emotion.label] ?? emotion.label}
          </span>
          <span className="ml-auto px-2.5 py-0.5 rounded-lg"
            style={{
              background: isAbove ? '#E6F4F0' : '#F0EDF8',
              fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 700,
              color: isAbove ? '#3A8A7A' : '#7060AA',
            }}>
            {score}
          </span>
        </div>
        {reflection.length > 0 && (
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#5A4A6A', lineHeight: 1.7, fontStyle: 'italic' }}>
            "{reflection.slice(0, 120)}{reflection.length > 120 ? '…' : ''}"
          </p>
        )}
      </div>

      {/* Suggested Practice */}
      <div className="mx-5 mb-4">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8', marginBottom: 10 }}>
          {t.practice.offering}
        </p>
        <div className="p-5 rounded-3xl"
          style={{
            background: `linear-gradient(135deg, ${level.auraOuter}20, ${level.auraInner}15)`,
            border: `1.5px solid ${level.auraOuter}40`,
          }}>
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0"
              style={{ background: `${level.auraOuter}35` }}>
              <span style={{ fontSize: 20 }}>🌿</span>
            </div>
            <div>
              <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#3D3454', lineHeight: 1.3 }}>
                {practiceName}
              </h3>
            </div>
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: '#3D3454', lineHeight: 1.8 }}>
            {level.practiceDetail}
          </p>
        </div>
      </div>

      {/* Reflection insight */}
      <div className="mx-5 mb-6 p-4 rounded-2xl"
        style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(155,143,204,0.12)' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#9B8FCC', fontWeight: 600, marginBottom: 4, letterSpacing: '0.05em' }}>
          {t.practice.reflectionLabel}
        </p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#5A4A6A', lineHeight: 1.7 }}>
          {isAbove ? t.practice.above(levelName, score) : t.practice.below(levelName, score)}
        </p>
      </div>

      <div className="px-6 pb-8 mt-auto">
        <button onClick={onDone}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, #9B8FCC, #C4B0E8)', color: 'white', boxShadow: '0 6px 20px rgba(155,143,204,0.35)' }}>
          <Check size={18} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>{t.practice.backToToday}</span>
        </button>
      </div>
    </div>
  );
}
