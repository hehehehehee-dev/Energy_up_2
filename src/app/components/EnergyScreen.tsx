import { useId } from 'react';
import {
  MOCK_ENERGY_HISTORY, MOCK_HISTORY_CHECKINS, getLevelForScore, getDailyEnergy, CheckIn,
} from './angel-data';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer,
} from 'recharts';
import { useLanguage, localName, localEmotion, localTrigger } from './i18n';
import { LangToggle } from './LangToggle';

interface EnergyScreenProps {
  todayCheckIns: CheckIn[];
}

function CustomTooltip({ active, payload, label, t }: any) {
  if (!active || !payload?.length) return null;
  const score = payload[0].value;
  const level = getLevelForScore(score);
  return (
    <div className="p-3 rounded-2xl"
      style={{ background: 'rgba(255,255,255,0.96)', border: '1px solid rgba(155,143,204,0.2)', boxShadow: '0 4px 16px rgba(155,143,204,0.15)' }}>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>{label}</p>
      <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: '#3D3454', fontWeight: 600 }}>{score}</p>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: level.auraInner, fontWeight: 500 }}>{localName(t, level.name)}</p>
    </div>
  );
}

export function EnergyScreen({ todayCheckIns }: EnergyScreenProps) {
  const { t } = useLanguage();
  const chartGradId = useId().replace(/:/g, '');

  const allCheckIns = [...MOCK_HISTORY_CHECKINS, ...todayCheckIns];

  const weekScores = MOCK_ENERGY_HISTORY.map(d => d.score);
  const weeklyAvg = Math.round(weekScores.reduce((a, b) => a + b, 0) / weekScores.length);
  const weeklyAvgLevel = getLevelForScore(weeklyAvg);

  const avgCheckInsPerDay = (MOCK_ENERGY_HISTORY.reduce((a, d) => a + d.checkIns, 0) / MOCK_ENERGY_HISTORY.length).toFixed(1);

  const avgLow = Math.round(MOCK_ENERGY_HISTORY.reduce((a, d) => a + d.low, 0) / MOCK_ENERGY_HISTORY.length);
  const avgHigh = Math.round(MOCK_ENERGY_HISTORY.reduce((a, d) => a + d.high, 0) / MOCK_ENERGY_HISTORY.length);

  const emotionCounts: Record<string, number> = {};
  allCheckIns.forEach(c => { emotionCounts[c.emotion] = (emotionCounts[c.emotion] ?? 0) + 1; });
  const mostCommonEmotion = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1])[0];

  const timeGroups: Record<string, number[]> = {};
  allCheckIns.forEach(c => {
    if (!timeGroups[c.timeOfDay]) timeGroups[c.timeOfDay] = [];
    timeGroups[c.timeOfDay].push(c.score);
  });
  const timeAvgs = Object.entries(timeGroups).map(([t2, scores]) => ({
    time: t2,
    avg: Math.round(scores.reduce((a, b) => a + b, 0) / scores.length),
  }));
  const lowestTimeEntry = timeAvgs.sort((a, b) => a.avg - b.avg)[0];

  const triggerCounts: Record<string, number> = {};
  allCheckIns.forEach(c => c.triggers.forEach(tr => { triggerCounts[tr] = (triggerCounts[tr] ?? 0) + 1; }));
  const mostCommonTrigger = Object.entries(triggerCounts).sort((a, b) => b[1] - a[1])[0];

  const chartData = MOCK_ENERGY_HISTORY.map(d => ({ ...d, threshold: 200 }));
  const todayDailyEnergy = getDailyEnergy(todayCheckIns);
  if (todayCheckIns.length > 0) chartData[chartData.length - 1].score = todayDailyEnergy;

  const lowestTimeLabel = lowestTimeEntry
    ? t.timeOfDay[lowestTimeEntry.time as keyof typeof t.timeOfDay] ?? lowestTimeEntry.time
    : '—';
  const mostCommonEmotionLabel = mostCommonEmotion
    ? (localEmotion(t, mostCommonEmotion[0]) ?? mostCommonEmotion[0])
    : '—';
  const mostCommonTriggerLabel = mostCommonTrigger
    ? (localTrigger(t, mostCommonTrigger[0]) ?? mostCommonTrigger[0])
    : '—';

  return (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: 'linear-gradient(180deg, #E6F4F0 0%, #FAF8F5 45%)' }}>
      <div className="px-6 pt-14 pb-5">
        <div className="flex items-start justify-between">
          <div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#4A9A8A', textTransform: 'uppercase', marginBottom: 4 }}>
              {t.energy.label}
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: '#3D3454' }}>{t.energy.title}</h2>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#8B7FA8', marginTop: 4 }}>{t.energy.sub}</p>
          </div>
          <div className="mt-1"><LangToggle /></div>
        </div>
      </div>

      {/* Chart */}
      <div className="mx-5 mb-4 p-4 rounded-3xl"
        style={{ background: 'rgba(255,255,255,0.88)', boxShadow: '0 4px 20px rgba(155,143,204,0.08)' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', marginBottom: 2 }}>{t.energy.chartTitle}</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#C0B8D8', marginBottom: 12 }}>{t.energy.chartSub}</p>
        <ResponsiveContainer width="100%" height={170}>
          <AreaChart key={chartGradId} data={chartData} margin={{ top: 10, right: 4, left: -28, bottom: 0 }}>
            <defs>
              <linearGradient id={chartGradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#9B8FCC" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#9B8FCC" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(155,143,204,0.08)" />
            <XAxis dataKey="date" tick={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fill: '#B0A8C8' }} axisLine={false} tickLine={false} />
            <YAxis domain={[0, 700]} ticks={[0, 200, 400, 600]} tick={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fill: '#B0A8C8' }} axisLine={false} tickLine={false} />
            <Tooltip content={(props: any) => <CustomTooltip {...props} t={t} />} />
            <ReferenceLine key={`ref-${chartGradId}`} y={200} stroke="#A8DDD1" strokeWidth={1.5} strokeDasharray="4 4"
              label={{ value: t.energy.threshold, position: 'insideTopRight', fill: '#70A898', fontSize: 9, fontFamily: "'DM Sans', sans-serif" }} />
            <Area key={`area-${chartGradId}`} type="monotone" dataKey="score" stroke="#9B8FCC" strokeWidth={2.5}
              fill={`url(#${chartGradId})`}
              dot={{ fill: '#9B8FCC', r: 4, strokeWidth: 0 }}
              activeDot={{ fill: '#7060AA', r: 5, strokeWidth: 2, stroke: 'white' }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Stats grid */}
      <div className="px-5 mb-4">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8', marginBottom: 10 }}>{t.energy.weeklyInsights}</p>
        <div className="grid grid-cols-2 gap-3">
          <StatCard label={t.energy.weeklyAvg} value={weeklyAvg.toString()} sub={localName(t, weeklyAvgLevel.name)} color="#4A9A8A" bg="#E6F4F0" />
          <StatCard label={t.energy.avgCheckins} value={`${avgCheckInsPerDay}${t.energy.perDay}`} sub={t.energy.gentleConsistency} color="#9B8FCC" bg="#E8E4F4" />
          <StatCard label={t.energy.dailyRange} value={`${avgLow}–${avgHigh}`} sub={t.energy.lowToHigh} color="#A07840" bg="#F5EFE0" />
          <StatCard label={t.energy.commonEmotion} value={mostCommonEmotionLabel} sub={t.energy.times(mostCommonEmotion?.[1] ?? 0)} color="#C47898" bg="#FEF0F5" />
        </div>
      </div>

      {/* Secondary insights */}
      <div className="mx-5 mb-4 flex flex-col gap-3">
        {lowestTimeEntry && (
          <InsightRow icon="🌙" label={t.energy.tenderTime}
            value={`${lowestTimeLabel} · avg ${lowestTimeEntry.avg}`}
            sub={t.energy.tenderSub} color="#9B8FCC" />
        )}
        {mostCommonTrigger && (
          <InsightRow icon="🌿" label={t.energy.mainFactor}
            value={mostCommonTriggerLabel}
            sub={t.energy.appearedIn(mostCommonTrigger[1])} color="#4A9A8A" />
        )}
      </div>

      {/* Today's check-ins */}
      {todayCheckIns.length > 0 && (
        <div className="mx-5 mb-4 p-4 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.8)', boxShadow: '0 2px 12px rgba(155,143,204,0.06)' }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', marginBottom: 10 }}>{t.energy.todayCheckins}</p>
          <div className="flex flex-col gap-2.5">
            {todayCheckIns.map(c => {
              const lv = getLevelForScore(c.score);
              const isAbove = c.score >= 200;
              const todKey = c.timeOfDay as keyof typeof t.timeOfDay;
              return (
                <div key={c.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                    style={{ background: `radial-gradient(circle, ${lv.auraOuter}60, ${lv.auraInner}60)` }}>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, fontWeight: 700, color: 'white' }}>{c.score}</span>
                  </div>
                  <div className="flex-1">
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 600, color: '#3D3454' }}>{t.timeOfDay[todKey]}</span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', marginLeft: 6 }}>
                      {c.emotionEmoji} {localEmotion(t, c.emotion)}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded-lg"
                    style={{ background: isAbove ? '#E6F4F0' : '#F0EDF8', fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, color: isAbove ? '#3A8A7A' : '#7060AA' }}>
                    {localName(t, lv.name)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="mx-5 mb-8 p-3 rounded-xl"
        style={{ background: 'rgba(196,184,232,0.1)', border: '1px solid rgba(196,184,232,0.2)' }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', lineHeight: 1.6, textAlign: 'center' }}>
          {t.energy.disclaimer}
        </p>
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color, bg }: { label: string; value: string; sub: string; color: string; bg: string }) {
  return (
    <div className="p-4 rounded-2xl" style={{ background: bg, border: `1px solid ${color}20` }}>
      <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 20, color: '#3D3454', fontWeight: 600, lineHeight: 1.2 }}>{value}</p>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color, fontWeight: 600, marginTop: 2 }}>{sub}</p>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#8B7FA8', marginTop: 1 }}>{label}</p>
    </div>
  );
}

function InsightRow({ icon, label, value, sub, color }: { icon: string; label: string; value: string; sub: string; color: string }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-2xl"
      style={{ background: 'rgba(255,255,255,0.75)', boxShadow: '0 1px 8px rgba(155,143,204,0.06)' }}>
      <span style={{ fontSize: 22, flexShrink: 0 }}>{icon}</span>
      <div className="flex-1">
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>{label}</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, fontWeight: 600, color: '#3D3454' }}>{value}</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color, fontStyle: 'italic' }}>{sub}</p>
      </div>
    </div>
  );
}
