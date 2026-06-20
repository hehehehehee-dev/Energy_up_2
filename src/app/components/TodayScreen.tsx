import { CheckIn, getDailyEnergy, getLevelForScore, formatTime, TIME_OF_DAY_ORDER, TimeOfDay } from './angel-data';
import { AuraCircle } from './AuraCircle';
import { Plus, Moon, ChevronRight, ArrowRight } from 'lucide-react';
import { useLanguage, localName } from './i18n';
import { LangToggle } from './LangToggle';

interface TodayScreenProps {
  todayCheckIns: CheckIn[];
  onStartCheckIn: () => void;
  onCloseTheDay: () => void;
  onOpenProfile: () => void;
}

function getGreetingKey(): 'morning' | 'afternoon' | 'evening' | 'night' {
  const h = new Date().getHours();
  if (h < 12) return 'morning';
  if (h < 17) return 'afternoon';
  if (h < 21) return 'evening';
  return 'night';
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const VI_MONTHS = ['Th1', 'Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'Th8', 'Th9', 'Th10', 'Th11', 'Th12'];
const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_VI = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];

export function TodayScreen({ todayCheckIns, onStartCheckIn, onCloseTheDay, onOpenProfile }: TodayScreenProps) {
  const { t, lang } = useLanguage();
  const now = new Date();
  const dayNames = lang === 'vi' ? DAYS_VI : DAYS_EN;
  const monthNames = lang === 'vi' ? VI_MONTHS : MONTHS;
  const dateStr = lang === 'vi'
    ? `${dayNames[now.getDay()]}, ${now.getDate()} ${monthNames[now.getMonth()]}`
    : `${dayNames[now.getDay()]}, ${monthNames[now.getMonth()]} ${now.getDate()}`;

  const hasCheckIns = todayCheckIns.length > 0;
  const latest = hasCheckIns ? todayCheckIns[todayCheckIns.length - 1] : null;
  const currentScore = latest?.score ?? 0;
  const currentLevel = currentScore > 0 ? getLevelForScore(currentScore) : null;
  const dailyEnergy = getDailyEnergy(todayCheckIns);
  const dailyLevel = dailyEnergy > 0 ? getLevelForScore(dailyEnergy) : null;
  const isAbove = currentScore >= 200;

  const scores = todayCheckIns.map(c => c.score);
  const lowestScore = scores.length ? Math.min(...scores) : 0;
  const highestScore = scores.length ? Math.max(...scores) : 0;

  const sortedCheckIns = [...todayCheckIns].sort(
    (a, b) => TIME_OF_DAY_ORDER.indexOf(a.timeOfDay) - TIME_OF_DAY_ORDER.indexOf(b.timeOfDay)
  );

  const checkInTimeSlots: { key: TimeOfDay | 'Night'; labelKey: keyof typeof t.today; questionKey: keyof typeof t.today; emoji: string }[] = [
    { key: 'Morning', labelKey: 'checkInNow', questionKey: 'morningQ', emoji: '🌅' },
    { key: 'Afternoon', labelKey: 'checkInNow', questionKey: 'afternoonQ', emoji: '☀️' },
    { key: 'Evening', labelKey: 'checkInNow', questionKey: 'eveningQ', emoji: '🌙' },
    { key: 'Night', labelKey: 'beforeSleep', questionKey: 'nightQ', emoji: '✨' },
  ];

  return (
    <div className="flex flex-col h-full overflow-y-auto" style={{ background: 'linear-gradient(180deg, #F0EDF8 0%, #FAF8F5 40%)' }}>
      {/* Header */}
      <div className="px-6 pt-14 pb-4 flex items-center justify-between">
        <div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', letterSpacing: '0.06em' }}>{dateStr}</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#3D3454', lineHeight: 1.2 }}>
            {t.greeting[getGreetingKey()]}, Minh ✦
          </h1>
          {hasCheckIns && (
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8', marginTop: 2 }}>{t.greeting.sub}</p>
          )}
        </div>
        <div className="flex items-center gap-2" style={{ flexShrink: 0 }}>
          <LangToggle />
          <button onClick={onOpenProfile}
            className="w-10 h-10 rounded-full transition-all active:scale-90"
            style={{ background: 'linear-gradient(135deg, #C4B8E8, #F4B8CC)' }}>
            <div className="w-full h-full flex items-center justify-center"><span style={{ fontSize: 18 }}>🌿</span></div>
          </button>
        </div>
      </div>

      {!hasCheckIns ? (
        <div className="mx-5 mb-4 p-6 rounded-3xl flex flex-col items-center gap-5"
          style={{ background: 'rgba(255,255,255,0.85)', boxShadow: '0 4px 32px rgba(155,143,204,0.12)' }}>
          <AuraCircle score={0} size="lg" />
          <div className="text-center">
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#3D3454', marginBottom: 6 }}>{t.today.emptyTitle}</p>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#8B7FA8', lineHeight: 1.6 }}>{t.today.emptyBody}</p>
          </div>
          <button onClick={onStartCheckIn}
            className="flex items-center gap-2 px-6 py-3.5 rounded-2xl transition-all active:scale-95"
            style={{ background: 'linear-gradient(135deg, #9B8FCC, #C4B0E8)', color: 'white', boxShadow: '0 6px 20px rgba(155,143,204,0.35)' }}>
            <Plus size={18} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>{t.today.checkInNow}</span>
          </button>
        </div>
      ) : (
        <>
          {/* Current Energy card */}
          <div className="mx-5 mb-3 p-5 rounded-3xl"
            style={{ background: 'rgba(255,255,255,0.88)', boxShadow: '0 4px 32px rgba(155,143,204,0.12)' }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.1em', color: '#8B7FA8', textTransform: 'uppercase', marginBottom: 12 }}>
              {t.today.currentEnergy}
            </p>
            <div className="flex items-center gap-4">
              <AuraCircle score={currentScore} size="md" />
              <div className="flex-1">
                <div className="flex items-baseline gap-2 mb-1">
                  <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 36, color: '#3D3454', fontWeight: 600, lineHeight: 1 }}>
                    {currentScore}
                  </span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 16, color: '#8B7FA8' }}>
                    — {localName(t, currentLevel!.name)}
                  </span>
                </div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8', marginBottom: 6 }}>
                  {t.today.checkedInAt} {formatTime(latest!.time)}
                </p>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                  style={{
                    background: isAbove ? 'rgba(168,221,209,0.2)' : 'rgba(196,184,232,0.2)',
                    border: `1px solid ${isAbove ? 'rgba(168,221,209,0.5)' : 'rgba(196,184,232,0.4)'}`,
                  }}>
                  <span style={{ fontSize: 10 }}>{isAbove ? '✦' : '◦'}</span>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 500, color: isAbove ? '#3A8A7A' : '#7060AA' }}>
                    {isAbove ? t.today.aboveThreshold : t.today.belowThreshold}
                  </span>
                </div>
                {!isAbove && (
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#9B8FCC', marginTop: 4, lineHeight: 1.5 }}>
                    {t.today.momentForCare}
                  </p>
                )}
              </div>
            </div>

            {/* Stats strip */}
            <div className="mt-4 pt-4 flex items-center gap-3 flex-wrap"
              style={{ borderTop: '1px solid rgba(155,143,204,0.1)' }}>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#B0A8C8' }}>
                {todayCheckIns.length} {todayCheckIns.length === 1 ? t.today.oneCheckInToday : t.today.checkInsToday}
              </span>
              {todayCheckIns.length > 1 && (
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#B0A8C8' }}>
                  {t.today.lowest}: <strong style={{ color: '#8B7FA8' }}>{lowestScore}</strong>
                  {' · '}{t.today.highest}: <strong style={{ color: '#8B7FA8' }}>{highestScore}</strong>
                  {' · '}{t.today.current}: <strong style={{ color: '#8B7FA8' }}>{currentScore}</strong>
                </span>
              )}
            </div>

            {/* CTAs */}
            <div className="mt-4 flex gap-2">
              <button onClick={onStartCheckIn}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-2xl transition-all active:scale-95"
                style={{ background: 'linear-gradient(135deg, #9B8FCC, #C4B0E8)', color: 'white', boxShadow: '0 4px 14px rgba(155,143,204,0.3)' }}>
                <Plus size={16} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 14 }}>{t.today.checkInAgain}</span>
              </button>
              <button onClick={onCloseTheDay}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl transition-all active:scale-95"
                style={{ background: 'rgba(196,184,232,0.2)', border: '1.5px solid rgba(196,184,232,0.4)', color: '#7060AA' }}>
                <Moon size={16} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 13 }}>{t.today.closeTheDay}</span>
              </button>
            </div>
          </div>

          {/* Energy Path timeline */}
          {todayCheckIns.length > 1 && (
            <div className="mx-5 mb-3 p-4 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.8)', boxShadow: '0 2px 12px rgba(155,143,204,0.08)' }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.1em', color: '#8B7FA8', textTransform: 'uppercase', marginBottom: 12 }}>
                {t.today.energyPath}
              </p>
              <div className="flex items-center gap-1.5 flex-wrap mb-4">
                {sortedCheckIns.map((c, i) => {
                  const lv = getLevelForScore(c.score);
                  return (
                    <div key={c.id} className="flex items-center gap-1.5">
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500, color: lv.auraInner }}>
                        {c.emotionEmoji} {localName(t, lv.name)}
                      </span>
                      {i < sortedCheckIns.length - 1 && <ArrowRight size={12} style={{ color: '#C0B8D8', flexShrink: 0 }} />}
                    </div>
                  );
                })}
              </div>
              <div className="flex flex-col gap-3">
                {sortedCheckIns.map((c, i) => {
                  const lv = getLevelForScore(c.score);
                  const isLast = i === sortedCheckIns.length - 1;
                  const todKey = c.timeOfDay as keyof typeof t.timeOfDay;
                  return (
                    <div key={c.id} className="flex items-start gap-3">
                      <div className="flex flex-col items-center" style={{ width: 28, flexShrink: 0 }}>
                        <div className="w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ background: `${lv.auraOuter}40`, border: `1.5px solid ${lv.auraOuter}` }}>
                          <span style={{ fontSize: 10 }}>{c.emotionEmoji}</span>
                        </div>
                        {!isLast && <div style={{ width: 1.5, flex: 1, minHeight: 16, background: 'rgba(155,143,204,0.15)', marginTop: 2 }} />}
                      </div>
                      <div className="flex-1 pb-1">
                        <div className="flex items-center gap-2">
                          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#9B8FCC', fontWeight: 600 }}>
                            {t.timeOfDay[todKey]}
                          </span>
                          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#C0B8D8' }}>{formatTime(c.time)}</span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: '#3D3454', fontWeight: 600 }}>{c.score}</span>
                          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8' }}>— {localName(t, lv.name)}</span>
                        </div>
                        {c.reflection && (
                          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', fontStyle: 'italic', marginTop: 2, lineHeight: 1.5 }}>
                            "{c.reflection.slice(0, 60)}{c.reflection.length > 60 ? '…' : ''}"
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Daily Energy */}
          {todayCheckIns.length >= 2 && dailyLevel && (
            <div className="mx-5 mb-3 p-4 rounded-2xl"
              style={{ background: `linear-gradient(135deg, ${dailyLevel.auraOuter}18, rgba(255,255,255,0.9))`, border: `1.5px solid ${dailyLevel.auraOuter}30` }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.1em', color: '#8B7FA8', textTransform: 'uppercase', marginBottom: 8 }}>
                {t.today.dailyEnergy}
              </p>
              <div className="flex items-baseline gap-2">
                <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 30, color: '#3D3454', fontWeight: 600 }}>{dailyEnergy}</span>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: '#8B7FA8' }}>— {localName(t, dailyLevel.name)}</span>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#9B8FCC', marginTop: 2 }}>{t.today.dailyEnergySub(todayCheckIns.length)}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#B0A8C8', marginTop: 3, lineHeight: 1.5 }}>{t.today.dailyEnergyNote}</p>
            </div>
          )}

          {/* Insight */}
          <div className="mx-5 mb-4 p-4 rounded-2xl"
            style={{ background: 'linear-gradient(135deg, rgba(168,221,209,0.15), rgba(196,184,232,0.15))', border: '1.5px solid rgba(168,221,209,0.25)' }}>
            <div className="flex items-start gap-3">
              <span style={{ fontSize: 20, flexShrink: 0 }}>✦</span>
              <div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: '#3D3454', marginBottom: 4 }}>{t.today.insightTitle}</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#5A4A6A', lineHeight: 1.7 }}>
                  {todayCheckIns.length > 1 ? t.today.insightShifted : isAbove ? t.today.insightAbove : t.today.insightBelow}
                </p>
                {todayCheckIns.length > 1 && (
                  <button onClick={onCloseTheDay} className="flex items-center gap-1.5 mt-2"
                    style={{ color: '#9B8FCC', fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 500 }}>
                    {t.today.reflectNow} <ChevronRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Check-in time suggestions */}
      <div className="mx-5 mb-8">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8', marginBottom: 10 }}>{t.today.gentleMoments}</p>
        <div className="grid grid-cols-2 gap-2">
          {[
            { timeOfDay: 'Morning' as TimeOfDay, label: t.timeOfDay.Morning, emoji: '🌅', question: t.today.morningQ },
            { timeOfDay: 'Afternoon' as TimeOfDay, label: t.timeOfDay.Afternoon, emoji: '☀️', question: t.today.afternoonQ },
            { timeOfDay: 'Evening' as TimeOfDay, label: t.timeOfDay.Evening, emoji: '🌙', question: t.today.eveningQ },
            { timeOfDay: 'Night' as TimeOfDay, label: t.today.beforeSleep, emoji: '✨', question: t.today.nightQ },
          ].map(({ timeOfDay, label, emoji, question }) => {
            const done = todayCheckIns.some(c => c.timeOfDay === timeOfDay);
            return (
              <button key={timeOfDay} onClick={onStartCheckIn}
                className="flex items-start gap-2.5 p-3 rounded-2xl text-left transition-all active:scale-95"
                style={{
                  background: done ? 'rgba(168,221,209,0.15)' : 'rgba(255,255,255,0.7)',
                  border: done ? '1.5px solid rgba(168,221,209,0.4)' : '1.5px solid rgba(155,143,204,0.1)',
                }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{done ? '✓' : emoji}</span>
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: done ? '#3A8A7A' : '#3D3454' }}>{label}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#8B7FA8', lineHeight: 1.4 }}>{question}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
