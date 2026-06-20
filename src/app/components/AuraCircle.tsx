import { useId } from 'react';
import { getLevelForScore } from './angel-data';
import { useLanguage, localName, localDescription } from './i18n';

interface AuraCircleProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export function AuraCircle({ score, size = 'lg' }: AuraCircleProps) {
  const uid = useId().replace(/:/g, '');
  const { t } = useLanguage();
  const level = getLevelForScore(score);
  const isAboveThreshold = score >= 200;

  const dims = { sm: 100, md: 160, lg: 220 };
  const px = dims[size];

  const glowColor = level.auraGlow;
  const innerColor = level.auraInner;
  const outerColor = level.auraOuter;

  const gradientId = `aura-grad-${uid}`;
  const glowId = `aura-glow-${uid}`;

  const levelName = localName(t, level.name);
  const levelDesc = localDescription(t, level.name);

  return (
    <div className="flex flex-col items-center gap-3">
      <div style={{ position: 'relative', width: px, height: px }}>
        <div style={{
          position: 'absolute', inset: -24, borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColor}28 0%, transparent 70%)`,
          animation: 'aura-pulse 3s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', inset: -12, borderRadius: '50%',
          background: `radial-gradient(circle, ${glowColor}40 0%, transparent 70%)`,
          animation: 'aura-pulse 3s ease-in-out infinite 0.5s',
        }} />
        <svg width={px} height={px} viewBox={`0 0 ${px} ${px}`} style={{ position: 'relative', zIndex: 1 }}>
          <defs>
            <radialGradient id={gradientId} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor={outerColor} stopOpacity="1" />
              <stop offset="55%" stopColor={innerColor} stopOpacity="1" />
              <stop offset="100%" stopColor={innerColor} stopOpacity="0.85" />
            </radialGradient>
            <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <circle cx={px / 2} cy={px / 2} r={px / 2 - 4} fill="none" stroke={glowColor} strokeWidth="1.5" strokeOpacity="0.35" />
          <circle cx={px / 2} cy={px / 2} r={px / 2 - 10} fill="none" stroke={glowColor} strokeWidth="1" strokeOpacity="0.2" />
          <circle cx={px / 2} cy={px / 2} r={px / 2 - 14} fill={`url(#${gradientId})`} filter={`url(#${glowId})`} />
          {size === 'lg' && (
            <>
              <text x={px / 2} y={px / 2 - 8} textAnchor="middle" fill="white" fontSize="42" fontWeight="600"
                fontFamily="'Playfair Display', serif" style={{ filter: 'drop-shadow(0 1px 4px rgba(0,0,0,0.25))' }}>
                {score === 0 ? '—' : score}
              </text>
              <text x={px / 2} y={px / 2 + 18} textAnchor="middle" fill="white" fontSize="13" fontWeight="400"
                fontFamily="'DM Sans', sans-serif" fillOpacity="0.85">
                {score === 0 ? t.aura.noScore : levelName}
              </text>
            </>
          )}
          {size === 'md' && score > 0 && (
            <>
              <text x={px / 2} y={px / 2 - 4} textAnchor="middle" fill="white" fontSize="28" fontWeight="600" fontFamily="'Playfair Display', serif">
                {score}
              </text>
              <text x={px / 2} y={px / 2 + 16} textAnchor="middle" fill="white" fontSize="11" fontFamily="'DM Sans', sans-serif" fillOpacity="0.8">
                {levelName}
              </text>
            </>
          )}
          {size === 'sm' && score > 0 && (
            <text x={px / 2} y={px / 2 + 6} textAnchor="middle" fill="white" fontSize="18" fontWeight="600" fontFamily="'Playfair Display', serif">
              {score}
            </text>
          )}
        </svg>
      </div>

      {size === 'lg' && score > 0 && (
        <div className="flex flex-col items-center gap-1.5">
          <div
            className="flex items-center gap-1.5 px-3 py-1 rounded-full text-sm"
            style={{
              background: isAboveThreshold ? 'rgba(168,221,209,0.25)' : 'rgba(196,184,232,0.25)',
              color: isAboveThreshold ? '#3A8A7A' : '#7060AA',
              border: `1px solid ${isAboveThreshold ? 'rgba(168,221,209,0.5)' : 'rgba(196,184,232,0.4)'}`,
            }}
          >
            <span>{isAboveThreshold ? '✦' : '◦'}</span>
            <span>{isAboveThreshold ? t.aura.above : t.aura.below}</span>
          </div>
          <p className="text-center text-sm" style={{ color: '#8B7FA8' }}>{levelDesc}</p>
        </div>
      )}
    </div>
  );
}
