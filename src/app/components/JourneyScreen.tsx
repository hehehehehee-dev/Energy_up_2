import { MOCK_ENERGY_HISTORY, getLevelForScore } from './angel-data';
import { Flame, Star } from 'lucide-react';
import { useLanguage } from './i18n';
import { LangToggle } from './LangToggle';

const allDays = Array.from({ length: 21 }, (_, i) => {
  const d = new Date('2026-06-13');
  d.setDate(d.getDate() - (20 - i));
  const histEntry = MOCK_ENERGY_HISTORY.find(h => {
    return h.date === `Jun ${d.getDate()}`;
  });
  const score = histEntry?.score ?? (i < 14 ? Math.floor(Math.random() * 500 + 80) : 0);
  return {
    day: i + 1, date: d,
    score: i >= 20 ? 0 : score,
    isToday: i === 20, isFuture: i > 20,
  };
});

const completedDays = allDays.filter(d => d.score > 0 && !d.isFuture);
const streak = 7;

export function JourneyScreen() {
  const { t } = useLanguage();

  const milestones = [
    { day: 7, label: t.journey.firstWeek, emoji: '🌱' },
    { day: 14, label: t.journey.twoWeeks, emoji: '🌿' },
    { day: 21, label: t.journey.twentyOne, emoji: '✨' },
  ];

  return (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: 'linear-gradient(180deg, #F5EFE0 0%, #FAF8F5 45%)' }}>
      <div className="px-6 pt-14 pb-5">
        <div className="flex items-start justify-between">
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#A07840', textTransform: 'uppercase', marginBottom: 4 }}>
              {t.journey.label}
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: '#3D3454' }}>{t.journey.title}</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#8B7FA8', marginTop: 4, lineHeight: 1.6 }}>{t.journey.sub}</p>
          </div>
          <div className="mt-1"><LangToggle /></div>
        </div>
      </div>

      {/* Streak + progress */}
      <div className="px-5 mb-5 grid grid-cols-2 gap-3">
        <div className="p-4 rounded-2xl flex items-center gap-3"
          style={{ background: 'rgba(255,255,255,0.85)', boxShadow: '0 2px 12px rgba(155,143,204,0.08)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #F5C4A0, #E0A870)' }}>
            <Flame size={22} style={{ color: 'white' }} />
          </div>
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#3D3454', fontWeight: 600 }}>{streak}</p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>{t.journey.dayStreak}</p>
          </div>
        </div>
        <div className="p-4 rounded-2xl flex items-center gap-3"
          style={{ background: 'rgba(255,255,255,0.85)', boxShadow: '0 2px 12px rgba(155,143,204,0.08)' }}>
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #C4B8E8, #9B8FCC)' }}>
            <Star size={22} style={{ color: 'white' }} />
          </div>
          <div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#3D3454', fontWeight: 600 }}>
              {completedDays.length}/21
            </p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>{t.journey.checkins}</p>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mx-5 mb-5">
        <div className="flex justify-between mb-2">
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>{t.journey.progress}</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#A07840', fontWeight: 600 }}>
            {Math.round((completedDays.length / 21) * 100)}%
          </span>
        </div>
        <div className="h-2.5 rounded-full overflow-hidden" style={{ background: 'rgba(200,195,220,0.2)' }}>
          <div className="h-full rounded-full"
            style={{ width: `${(completedDays.length / 21) * 100}%`, background: 'linear-gradient(90deg, #E0A870, #F5C4A0)', transition: 'width 0.4s ease' }} />
        </div>
      </div>

      {/* 21-day grid */}
      <div className="mx-5 mb-5 p-4 rounded-3xl"
        style={{ background: 'rgba(255,255,255,0.8)', boxShadow: '0 2px 16px rgba(155,143,204,0.08)' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8', marginBottom: 12 }}>{t.journey.your21}</p>
        <div className="grid grid-cols-7 gap-2">
          {allDays.map(day => {
            const level = day.score > 0 ? getLevelForScore(day.score) : null;
            const isAbove = day.score >= 200;
            return (
              <div key={day.day}
                className="aspect-square rounded-xl flex flex-col items-center justify-center"
                style={{
                  background: day.isFuture
                    ? 'rgba(200,195,220,0.08)'
                    : day.score > 0
                      ? `radial-gradient(circle, ${level!.auraOuter}55, ${level!.auraInner}55)`
                      : 'rgba(200,195,220,0.15)',
                  border: day.isToday
                    ? '2px solid #9B8FCC'
                    : day.score > 0
                      ? `1.5px solid ${level!.auraOuter}40`
                      : '1.5px solid rgba(200,195,220,0.1)',
                }}>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 600,
                  color: day.isFuture ? 'rgba(200,195,220,0.4)' : day.score > 0 ? 'white' : '#C0B8D8',
                }}>{day.day}</span>
                {day.score > 0 && <span style={{ fontSize: 8, color: isAbove ? '#A0DDD1' : '#F4C0D0' }}>✦</span>}
              </div>
            );
          })}
        </div>
        <div className="flex items-center gap-4 mt-4">
          {[
            { dot: 'linear-gradient(135deg, #A8DDD1, #9B8FCC)', label: t.journey.checkedIn },
            { dot: 'rgba(200,195,220,0.2)', label: t.journey.missed, border: '1px solid rgba(200,195,220,0.4)' },
            { dot: 'transparent', label: t.journey.today, border: '2px solid #9B8FCC' },
          ].map(item => (
            <div key={item.label} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: item.dot, border: (item as any).border }} />
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#8B7FA8' }}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Milestones */}
      <div className="mx-5 mb-8">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8', marginBottom: 10 }}>{t.journey.milestones}</p>
        <div className="flex flex-col gap-3">
          {milestones.map(m => {
            const reached = completedDays.length >= m.day;
            return (
              <div key={m.day} className="flex items-center gap-4 p-4 rounded-2xl"
                style={{
                  background: reached ? 'rgba(245,239,224,0.8)' : 'rgba(255,255,255,0.6)',
                  border: reached ? '1.5px solid rgba(224,207,168,0.6)' : '1.5px solid rgba(200,195,220,0.15)',
                }}>
                <span style={{ fontSize: 28, opacity: reached ? 1 : 0.3 }}>{m.emoji}</span>
                <div className="flex-1">
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, color: reached ? '#3D3454' : '#B0A8C8', fontSize: 14 }}>{m.label}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>
                    {m.day} {t.journey.consecutiveCheckins}
                  </p>
                </div>
                <div className="px-2.5 py-1 rounded-lg"
                  style={{ background: reached ? '#E0CFA8' : 'rgba(200,195,220,0.2)' }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, color: reached ? '#7A5A20' : '#B0A8C8' }}>
                    {reached ? t.journey.done : `Day ${m.day}`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
