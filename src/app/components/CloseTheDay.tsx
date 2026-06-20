import { useState } from 'react';
import { HAWKINS_LEVELS, getLevelForScore, CheckIn, getDailyEnergy, formatTime } from './angel-data';
import { AuraCircle } from './AuraCircle';
import { Check, ChevronLeft } from 'lucide-react';
import { useLanguage, localName, localDescription } from './i18n';

interface CloseTheDayProps {
  todayCheckIns: CheckIn[];
  onSave: (score: number, reflection: string) => void;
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

export function CloseTheDay({ todayCheckIns, onSave, onBack }: CloseTheDayProps) {
  const { t } = useLanguage();
  const dailyEnergy = getDailyEnergy(todayCheckIns);
  const [score, setScore] = useState(dailyEnergy > 0 ? dailyEnergy : 200);
  const [reflection, setReflection] = useState('');
  const level = getLevelForScore(score);
  const sliderPercent = ((score - 20) / (1000 - 20)) * 100;

  const scores = todayCheckIns.map(c => c.score);
  const lowestScore = scores.length ? Math.min(...scores) : 0;
  const highestScore = scores.length ? Math.max(...scores) : 0;

  return (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: 'linear-gradient(160deg, #E8E4F4 0%, #F0EDF8 40%, #FAF8F5 100%)' }}>
      <div className="px-6 pt-14 pb-5">
        <button onClick={onBack} className="flex items-center gap-1.5 mb-5"
          style={{ color: '#9B8FCC', fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>
          <ChevronLeft size={16} />
          {t.lang === 'vi' ? 'Quay lại' : 'Back'}
        </button>
        <div className="flex items-center gap-2 mb-1">
          <span style={{ fontSize: 22 }}>🌙</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 28, color: '#3D3454' }}>{t.closeDay.title}</h2>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: '#8B7FA8', lineHeight: 1.7, marginTop: 4 }}>{t.closeDay.sub}</p>
      </div>

      {/* Today's journey recap */}
      {todayCheckIns.length > 0 && (
        <div className="mx-5 mb-4 p-4 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(155,143,204,0.12)' }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#9B8FCC', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 10 }}>
            {t.closeDay.todayJourney}
          </p>
          <div className="flex flex-col gap-2">
            {todayCheckIns.map(c => {
              const lv = getLevelForScore(c.score);
              const todKey = c.timeOfDay as keyof typeof t.timeOfDay;
              return (
                <div key={c.id} className="flex items-center gap-3">
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#B0A8C8', width: 80, flexShrink: 0 }}>
                    {t.timeOfDay[todKey]}
                  </span>
                  <span style={{ fontSize: 14 }}>{c.emotionEmoji}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#3D3454', fontWeight: 500 }}>{c.score}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8' }}>— {localName(t, lv.name)}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#C0B8D8', marginLeft: 'auto' }}>{formatTime(c.time)}</span>
                </div>
              );
            })}
          </div>
          {scores.length > 1 && (
            <div className="mt-3 pt-3 flex gap-4" style={{ borderTop: '1px solid rgba(155,143,204,0.1)' }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>
                {t.closeDay.range}: <strong style={{ color: '#3D3454' }}>{lowestScore} – {highestScore}</strong>
              </span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>
                {todayCheckIns.length} {t.today.checkInsToday}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Main question + slider */}
      <div className="mx-5 mb-4 p-5 rounded-3xl"
        style={{ background: 'rgba(255,255,255,0.88)', boxShadow: '0 4px 20px rgba(155,143,204,0.1)' }}>
        <p style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic', fontSize: 17, color: '#5A4A6A', lineHeight: 1.6, marginBottom: 16, textAlign: 'center' }}>
          {t.closeDay.question}
        </p>

        <div className="flex flex-col items-center gap-4">
          <AuraCircle score={score} size="md" />

          <div className="w-full">
            <div style={{ position: 'relative', height: 36, display: 'flex', alignItems: 'center' }}>
              <div style={{ position: 'absolute', left: 0, right: 0, height: 8, borderRadius: 4, background: 'rgba(200,195,220,0.25)', pointerEvents: 'none' }}>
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
            <div className="flex justify-between">
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#C0B8D8' }}>20</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#9B8FCC', fontWeight: 500 }}>
                {t.lang === 'vi' ? 'Ngưỡng 200' : '200 threshold'}
              </span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#C0B8D8' }}>1000</span>
            </div>
          </div>

          <div className="w-full p-3 rounded-xl text-center"
            style={{ background: `${level.auraOuter}18`, border: `1px solid ${level.auraOuter}30` }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#5A4A6A', lineHeight: 1.6 }}>
              {localDescription(t, level.name)}
            </p>
          </div>
        </div>
      </div>

      {/* Reflection */}
      <div className="mx-5 mb-6">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8', marginBottom: 8 }}>{t.closeDay.reflectionLabel}</p>
        <textarea value={reflection} onChange={e => setReflection(e.target.value)}
          placeholder={t.closeDay.reflectionPlaceholder} rows={4}
          className="w-full p-4 rounded-2xl resize-none outline-none"
          style={{
            fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: '#3D3454',
            background: 'rgba(255,255,255,0.85)',
            border: '1.5px solid rgba(155,143,204,0.15)', lineHeight: 1.7,
          }} />
        <div className="mt-3 p-3 rounded-xl"
          style={{ background: 'rgba(196,184,232,0.12)', border: '1px solid rgba(196,184,232,0.2)' }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#7060AA', lineHeight: 1.7, textAlign: 'center', fontStyle: 'italic' }}>
            {t.closeDay.closingNote}
          </p>
        </div>
      </div>

      <div className="px-6 pb-10 mt-auto">
        <button onClick={() => onSave(score, reflection)}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl transition-all active:scale-95"
          style={{ background: 'linear-gradient(135deg, #9B8FCC, #C4B0E8)', color: 'white', boxShadow: '0 6px 20px rgba(155,143,204,0.35)' }}>
          <Check size={18} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>{t.closeDay.save}</span>
        </button>
      </div>
    </div>
  );
}
