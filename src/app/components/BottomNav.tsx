import { Sun, BookOpen, TrendingUp, Map } from 'lucide-react';
import { useLanguage } from './i18n';

type Tab = 'today' | 'journal' | 'energy' | 'journey' | 'profile';

interface BottomNavProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const { t } = useLanguage();

  const tabs: { id: Tab; label: string; Icon: typeof Sun; activeColor: string; activeBg: string }[] = [
    { id: 'today', label: t.nav.today, Icon: Sun, activeColor: '#9B8FCC', activeBg: '#E8E4F4' },
    { id: 'journal', label: t.nav.journal, Icon: BookOpen, activeColor: '#C47898', activeBg: '#FEF0F5' },
    { id: 'energy', label: t.nav.energy, Icon: TrendingUp, activeColor: '#4A9A8A', activeBg: '#E6F4F0' },
    { id: 'journey', label: t.nav.journey, Icon: Map, activeColor: '#A07840', activeBg: '#F5EFE0' },
  ];

  return (
    <div
      className="flex items-center justify-around px-2 py-3"
      style={{
        background: 'rgba(255,255,255,0.92)',
        backdropFilter: 'blur(20px)',
        borderTop: '1px solid rgba(155,143,204,0.12)',
      }}
    >
      {tabs.map(({ id, label, Icon, activeColor, activeBg }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className="flex flex-col items-center gap-1 px-4 py-1.5 rounded-2xl transition-all"
            style={{ background: isActive ? activeBg : 'transparent', minWidth: 68 }}
          >
            <Icon
              size={20}
              strokeWidth={isActive ? 2 : 1.5}
              style={{ color: isActive ? activeColor : '#B0A8C8', transition: 'color 0.2s' }}
            />
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                fontWeight: isActive ? 600 : 400,
                color: isActive ? activeColor : '#B0A8C8',
                transition: 'color 0.2s',
              }}
            >
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
