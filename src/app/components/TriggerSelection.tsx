import { useState } from 'react';
import { TRIGGERS } from './angel-data';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { useLanguage, localEmotion } from './i18n';

interface TriggerSelectionProps {
  emotion: { label: string; emoji: string };
  onSelect: (triggers: string[]) => void;
  onBack: () => void;
}

export function TriggerSelection({ emotion, onSelect, onBack }: TriggerSelectionProps) {
  const [selected, setSelected] = useState<string[]>([]);
  const { t } = useLanguage();

  const toggle = (id: string) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const selectedLabels = TRIGGERS.filter(tr => selected.includes(tr.id)).map(tr => tr.label);

  const emotionLabel = localEmotion(t, emotion.label);

  return (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: 'linear-gradient(180deg, #FEF0E6 0%, #FAF8F5 50%)' }}>
      <div className="px-6 pt-14 pb-6">
        <button onClick={onBack} className="flex items-center gap-1.5 mb-4"
          style={{ color: '#A07840', fontFamily: "'DM Sans', sans-serif", fontSize: 14 }}>
          <ChevronLeft size={16} />
          {t.onboarding.continue === 'Tiếp tục' ? 'Quay lại' : 'Back'}
        </button>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, letterSpacing: '0.12em', color: '#A07840', textTransform: 'uppercase', marginBottom: 4 }}>
          {t.trigger.step}
        </p>
        <div className="flex items-center gap-2 mb-1">
          <span style={{ fontSize: 22 }}>{emotion.emoji}</span>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: '#3D3454' }}>{t.trigger.title}</h2>
        </div>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: '#8B7FA8', lineHeight: 1.6 }}>
          {t.trigger.body(emotionLabel)}
        </p>
      </div>

      <div className="px-6 mb-6">
        <div className="grid grid-cols-2 gap-3">
          {TRIGGERS.map(trigger => {
            const isSelected = selected.includes(trigger.id);
            const triggerLabel = t.trigger.labels[trigger.label] ?? trigger.label;
            return (
              <button key={trigger.id} onClick={() => toggle(trigger.id)}
                className="flex items-center gap-3 p-4 rounded-2xl transition-all active:scale-95 text-left"
                style={{
                  background: isSelected ? 'rgba(245,196,160,0.3)' : 'rgba(255,255,255,0.8)',
                  border: `1.5px solid ${isSelected ? '#F5C4A0' : 'rgba(245,196,160,0.2)'}`,
                  boxShadow: isSelected ? '0 4px 12px rgba(245,196,160,0.3)' : '0 2px 8px rgba(155,143,204,0.06)',
                }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>{trigger.icon}</span>
                <span style={{
                  fontFamily: "'DM Sans', sans-serif", fontSize: 14,
                  fontWeight: isSelected ? 600 : 400,
                  color: isSelected ? '#3D3454' : '#5A4A6A',
                  lineHeight: 1.3,
                }}>
                  {triggerLabel}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-6 pb-8 mt-auto">
        <button onClick={() => onSelect(selectedLabels)}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl transition-all active:scale-95"
          style={{
            background: selected.length > 0 ? 'linear-gradient(135deg, #E0A070, #F5C4A0)' : 'linear-gradient(135deg, #C4B8E8, #9B8FCC)',
            color: 'white',
            boxShadow: selected.length > 0 ? '0 6px 20px rgba(224,160,112,0.3)' : '0 6px 20px rgba(155,143,204,0.3)',
          }}>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500 }}>
            {selected.length > 0 ? t.trigger.continueWith(selected.length) : t.trigger.skip}
          </span>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
