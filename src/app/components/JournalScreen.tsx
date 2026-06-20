import { CheckIn, MOCK_HISTORY_CHECKINS, getLevelForScore, getDailyEnergy, formatTime } from './angel-data';
import { useLanguage, localName, localPractice, localTrigger } from './i18n';
import { LangToggle } from './LangToggle';

interface JournalScreenProps {
  todayCheckIns: CheckIn[];
}

const VI_MONTHS = ['Th1', 'Th2', 'Th3', 'Th4', 'Th5', 'Th6', 'Th7', 'Th8', 'Th9', 'Th10', 'Th11', 'Th12'];
const EN_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const VI_DAYS = ['Chủ nhật', 'Thứ hai', 'Thứ ba', 'Thứ tư', 'Thứ năm', 'Thứ sáu', 'Thứ bảy'];
const EN_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function JournalScreen({ todayCheckIns }: JournalScreenProps) {
  const { t, lang } = useLanguage();
  const months = lang === 'vi' ? VI_MONTHS : EN_MONTHS;
  const days = lang === 'vi' ? VI_DAYS : EN_DAYS;

  const formatDateLabel = (dateStr: string, index: number): string => {
    if (index === 0) return t.journalScreen.today;
    if (index === 1) return t.journalScreen.yesterday;
    const d = new Date(dateStr + 'T12:00:00');
    return lang === 'vi'
      ? `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`
      : `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`;
  };

  const historyByDate: Record<string, CheckIn[]> = {};
  MOCK_HISTORY_CHECKINS.forEach(c => {
    if (!historyByDate[c.date]) historyByDate[c.date] = [];
    historyByDate[c.date].push(c);
  });

  const todayDate = new Date().toISOString().split('T')[0];
  const allDates = [
    ...(todayCheckIns.length > 0 ? [todayDate] : []),
    ...Object.keys(historyByDate).sort((a, b) => b.localeCompare(a)),
  ];
  const checkInsByDate: Record<string, CheckIn[]> = { [todayDate]: todayCheckIns, ...historyByDate };

  return (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: 'linear-gradient(180deg, #FEF0E6 0%, #FAF8F5 45%)' }}>
      <div className="px-6 pt-14 pb-5">
        <div className="flex items-start justify-between">
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#A07840', textTransform: 'uppercase', marginBottom: 4 }}>
              {t.journalScreen.label}
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: '#3D3454' }}>{t.journalScreen.title}</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#8B7FA8', marginTop: 4 }}>{t.journalScreen.sub}</p>
          </div>
          <div className="mt-1"><LangToggle /></div>
        </div>
      </div>

      <div className="px-5 flex flex-col gap-5 mb-8">
        {allDates.map((date, dayIndex) => {
          const dayCheckIns = checkInsByDate[date] ?? [];
          if (dayCheckIns.length === 0) return null;
          const sortedCheckIns = [...dayCheckIns].sort((a, b) => a.time.localeCompare(b.time));
          const dailyEnergy = getDailyEnergy(sortedCheckIns);
          const dailyLevel = getLevelForScore(dailyEnergy);
          const isDailyAbove = dailyEnergy >= 200;

          return (
            <div key={date}>
              <div className="flex items-center justify-between mb-3">
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: '#8B7FA8' }}>
                  {formatDateLabel(date, dayIndex)}
                </p>
                <div className="flex items-center gap-2">
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#B0A8C8' }}>
                    {t.journalScreen.checkInsCount(sortedCheckIns.length)}
                  </span>
                  <div className="px-2 py-0.5 rounded-lg"
                    style={{ background: isDailyAbove ? '#E6F4F0' : '#F0EDF8' }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, color: isDailyAbove ? '#3A8A7A' : '#7060AA' }}>
                      {t.journalScreen.daily} {dailyEnergy}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {sortedCheckIns.map(checkIn => {
                  const level = getLevelForScore(checkIn.score);
                  const isAbove = checkIn.score >= 200;
                  const todKey = checkIn.timeOfDay as keyof typeof t.timeOfDay;

                  return (
                    <div key={checkIn.id} className="p-4 rounded-3xl"
                      style={{ background: 'rgba(255,255,255,0.88)', boxShadow: '0 2px 12px rgba(155,143,204,0.07)', borderLeft: `3px solid ${level.auraOuter}` }}>
                      <div className="flex items-center gap-2 mb-2">
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#9B8FCC', fontWeight: 600, minWidth: 70 }}>
                          {t.timeOfDay[todKey]}
                        </span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#C0B8D8' }}>
                          {formatTime(checkIn.time)}
                        </span>
                        <div className="ml-auto flex items-center gap-2">
                          <span style={{ fontSize: 16 }}>{checkIn.emotionEmoji}</span>
                          <div className="w-7 h-7 rounded-full flex items-center justify-center"
                            style={{ background: `radial-gradient(circle, ${level.auraOuter}70, ${level.auraInner}70)` }}>
                            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 700, color: 'white' }}>{checkIn.score}</span>
                          </div>
                          <span className="px-2 py-0.5 rounded-lg"
                            style={{ background: isAbove ? '#E6F4F0' : '#F0EDF8', fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, color: isAbove ? '#3A8A7A' : '#7060AA' }}>
                            {localName(t, level.name)}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 mb-2">
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: '#3D3454' }}>
                          {t.emotion.labels[checkIn.emotion] ?? checkIn.emotion}
                        </span>
                        <span style={{ color: '#B0A8C8' }}>·</span>
                        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, fontWeight: 600, color: level.auraInner }}>{checkIn.score}</span>
                      </div>

                      {checkIn.triggers.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {checkIn.triggers.map(tr => (
                            <span key={tr} className="px-2 py-0.5 rounded-lg"
                              style={{ background: 'rgba(245,196,160,0.2)', fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#A07840' }}>
                              {localTrigger(t, tr)}
                            </span>
                          ))}
                        </div>
                      )}

                      {checkIn.reflection && (
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#5A4A6A', lineHeight: 1.7, fontStyle: 'italic' }}>
                          "{checkIn.reflection}"
                        </p>
                      )}

                      <div className="mt-2 pt-2 flex items-center gap-2"
                        style={{ borderTop: '1px solid rgba(155,143,204,0.1)' }}>
                        <span style={{ fontSize: 13 }}>🌿</span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>
                          {t.journalScreen.practiceLabel} <span style={{ color: '#9B8FCC', fontWeight: 500 }}>{localPractice(t, level.practice)}</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
