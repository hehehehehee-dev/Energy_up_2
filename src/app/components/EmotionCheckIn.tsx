import { useState } from 'react';
import { EMOTIONS } from './angel-data';
import { ChevronRight, X } from 'lucide-react';
import { useLanguage } from './i18n';

interface EmotionCheckInProps {
  onSelect: (emotion: { id: string; label: string; emoji: string; baseScore: number }) => void;
  onClose: () => void;
}

export function EmotionCheckIn({ onSelect, onClose }: EmotionCheckInProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const { t } = useLanguage();

  const lowEmotions = EMOTIONS.filter(e => e.group === 'low');
  const highEmotions = EMOTIONS.filter(e => e.group === 'high');
  const selectedEmotion = EMOTIONS.find(e => e.id === selected);
  const selectedLabel = selectedEmotion ? (t.emotion.labels[selectedEmotion.label] ?? selectedEmotion.label) : '';

  return (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: 'linear-gradient(180deg, #FEF0F5 0%, #FAF8F5 50%)' }}>
      <div className="px-6 pt-14 pb-6">
        <div className="flex items-center justify-between mb-1">
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#C47898', textTransform: 'uppercase' }}>
            {t.emotion.step}
          </p>
          <button onClick={onClose} className="p-2 rounded-full" style={{ background: 'rgba(244,184,204,0.2)' }}>
            <X size={16} style={{ color: '#C47898' }} />
          </button>
        </div>
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: '#3D3454' }}>{t.emotion.title}</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#8B7FA8', marginTop: 4, lineHeight: 1.6 }}>{t.emotion.body}</p>
      </div>

      <div className="px-6 mb-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full" style={{ background: '#C47898' }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>{t.emotion.belowLabel}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {lowEmotions.map(emotion => (
            <EmotionButton key={emotion.id} emotion={emotion} selected={selected === emotion.id}
              onSelect={setSelected} color="#F4B8CC" bg="#FEF0F5" activeBg="#F4B8CC"
              label={t.emotion.labels[emotion.label] ?? emotion.label} />
          ))}
        </div>
      </div>

      <div className="px-6 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-2 h-2 rounded-full" style={{ background: '#70A898' }} />
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8' }}>{t.emotion.aboveLabel}</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {highEmotions.map(emotion => (
            <EmotionButton key={emotion.id} emotion={emotion} selected={selected === emotion.id}
              onSelect={setSelected} color="#A8DDD1" bg="#E6F4F0" activeBg="#A8DDD1"
              label={t.emotion.labels[emotion.label] ?? emotion.label} />
          ))}
        </div>
      </div>

      <div className="px-6 pb-8 mt-auto">
        <button
          onClick={() => selectedEmotion && onSelect(selectedEmotion)}
          disabled={!selected}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl transition-all active:scale-95 disabled:opacity-40"
          style={{
            background: selected ? 'linear-gradient(135deg, #C47898, #E090B0)' : '#EDE8F5',
            color: selected ? 'white' : '#8B7FA8',
            boxShadow: selected ? '0 6px 20px rgba(196,120,152,0.3)' : 'none',
          }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>
            {selected ? t.emotion.continueWith(selectedLabel) : t.emotion.selectPrompt}
          </span>
          {selected && <ChevronRight size={18} />}
        </button>
      </div>
    </div>
  );
}

function EmotionButton({
  emotion, selected, onSelect, color, bg, activeBg, label,
}: {
  emotion: typeof EMOTIONS[0];
  selected: boolean;
  onSelect: (id: string) => void;
  color: string; bg: string; activeBg: string;
  label: string;
}) {
  return (
    <button onClick={() => onSelect(emotion.id)}
      className="flex flex-col items-center gap-1 py-3 px-2 rounded-2xl transition-all active:scale-95"
      style={{
        background: selected ? activeBg : bg,
        border: `1.5px solid ${selected ? color : 'transparent'}`,
        boxShadow: selected ? `0 4px 12px ${color}40` : 'none',
      }}>
      <span style={{ fontSize: 22 }}>{emotion.emoji}</span>
      <span style={{
        fontFamily: "'DM Sans', sans-serif", fontSize: 11,
        fontWeight: selected ? 600 : 400,
        color: selected ? '#3D3454' : '#8B7FA8',
        textAlign: 'center', lineHeight: 1.3,
      }}>
        {label}
      </span>
    </button>
  );
}
