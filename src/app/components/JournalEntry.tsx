import { useState } from 'react';
import { HAWKINS_LEVELS, getLevelForScore } from './angel-data';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { AuraCircle } from './AuraCircle';
import { useLanguage, localName, localPractice } from './i18n';

interface JournalEntryProps {
  emotion: { label: string; emoji: string; baseScore: number };
  triggers: string[];
  onSubmit: (score: number, reflection: string) => void;
  onBack: () => void;
}

const SCALE_LEVELS = HAWKINS_LEVELS.map(l => l.score);

function snapToScale(raw: number): number {
  let closest = SCALE_LEVELS[0];
  let minDiff = Math.abs(raw - closest);
  for (const s of SCALE_LEVELS) {
    const diff = Math.abs(raw - s);
    if (diff < minDiff) { minDiff = diff; closest = s; }
  }
  return closest;
}

export function JournalEntry({ emotion, triggers, onSubmit, onBack }: JournalEntryProps) {
  const [score, setScore] = useState(emotion.baseScore);
  const [reflection, setReflection] = useState('');
  const { t } = useLanguage();
  const level = getLevelForScore(score);
  const sliderPercent = ((score - 20) / (1000 - 20)) * 100;

  return (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: 'linear-gradient(180deg, #FEF0E6 0%, #FAF8F5 50%)' }}>
      <div className="px-6 pt-14 pb-4">
        <button onClick={onBack} className="flex items-center gap-1.5 mb-4"
          style={{ color: '#A07840', fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>
          <ChevronLeft size={16} />
          {t.lang === 'vi' ? 'Quay lại' : 'Back'}
        </button>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#A07840', textTransform: 'uppercase', marginBottom: 4 }}>
          {t.journal.step}
        </p>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: '#3D3454' }}>{t.journal.title}</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#8B7FA8', marginTop: 4, lineHeight: 1.6 }}>{t.journal.body}</p>
      </div>

      {/* Score selector */}
      <div className="mx-5 mb-4 p-5 rounded-3xl"
        style={{ background: 'rgba(255,255,255,0.85)', boxShadow: '0 4px 20px rgba(155,143,204,0.1)' }}>
        <div className="flex flex-col items-center gap-4">
          <AuraCircle score={score} size="md" />

          <div className="w-full px-2">
            <div style={{ position: 'relative', height: 36, display: 'flex', alignItems: 'center' }}>
              <div style={{ position: 'absolute', left: 0, right: 0, height: 8, borderRadius: 4, background: 'rgba(200,195,220,0.3)', pointerEvents: 'none' }}>
                <div style={{
                  position: 'absolute', left: 0, top: 0, height: '100%', borderRadius: 4,
                  width: `${sliderPercent}%`,
                  background: `linear-gradient(90deg, #9B8FCC, ${level.auraOuter})`,
                  transition: 'width 0.1s',
                }} />
              </div>
              <input type="range" min={20} max={1000} step={1} value={score}
                onChange={e => setScore(snapToScale(parseInt(e.target.value)))}
                style={{ position: 'relative', width: '100%', height: 36, appearance: 'none', background: 'transparent', cursor: 'pointer', outline: 'none', margin: 0 }} />
            </div>
            <div className="flex justify-between mt-1">
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#B0A8C8' }}>20</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#9B8FCC', fontWeight: 600 }}>
                {t.lang === 'vi' ? 'Ngưỡng 200' : '200 threshold'}
              </span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#B0A8C8' }}>1000</span>
            </div>
          </div>

          {/* Quick select levels */}
          <div className="w-full">
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', marginBottom: 8 }}>{t.journal.commonLevels}</p>
            <div className="flex flex-wrap gap-2">
              {HAWKINS_LEVELS.map(l => (
                <button key={l.score} onClick={() => setScore(l.score)}
                  className="px-3 py-1.5 rounded-xl transition-all"
                  style={{
                    background: score === l.score ? `${l.auraOuter}50` : 'rgba(200,195,220,0.15)',
                    border: `1px solid ${score === l.score ? l.auraOuter : 'transparent'}`,
                    fontFamily: "'DM Sans', sans-serif", fontSize: 12,
                    color: score === l.score ? '#3D3454' : '#8B7FA8',
                    fontWeight: score === l.score ? 600 : 400,
                  }}>
                  {l.score} · {localName(t, l.name)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Triggers recap */}
      {triggers.length > 0 && (
        <div className="mx-5 mb-4 flex flex-wrap gap-2">
          {triggers.map(tr => (
            <span key={tr} className="px-3 py-1 rounded-xl"
              style={{ background: 'rgba(245,196,160,0.25)', fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#A07840', border: '1px solid rgba(245,196,160,0.4)' }}>
              {t.trigger.labels[tr] ?? tr}
            </span>
          ))}
        </div>
      )}

      {/* Reflection */}
      <div className="mx-5 mb-6">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8', marginBottom: 8 }}>{t.journal.reflection}</p>
        <textarea value={reflection} onChange={e => setReflection(e.target.value)}
          placeholder={t.journal.placeholder} rows={5}
          className="w-full p-4 rounded-2xl resize-none outline-none transition-all"
          style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: '#3D3454',
            background: 'rgba(255,255,255,0.85)',
            border: '1.5px solid rgba(155,143,204,0.15)', lineHeight: 1.7,
          }} />
      </div>

      <div className="px-6 pb-8 mt-auto">
        <button onClick={() => onSubmit(score, reflection)}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, #E0A070, #F5C4A0)', color: 'white', boxShadow: '0 6px 20px rgba(224,160,112,0.35)' }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>{t.journal.save}</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
