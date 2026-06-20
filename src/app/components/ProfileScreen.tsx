import { Bell, Shield, Heart, Info, ChevronRight, Moon, BookOpen } from 'lucide-react';
import { useLanguage, Lang } from './i18n';
import { LangToggle } from './LangToggle';

export function ProfileScreen() {
  const { t, lang, setLang } = useLanguage();

  return (
    <div className="flex flex-col h-full overflow-y-auto"
      style={{ background: 'linear-gradient(180deg, #E8E4F4 0%, #FAF8F5 40%)' }}>
      <div className="px-6 pt-14 pb-6 flex items-center justify-between">
        <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, color: '#3D3454' }}>{t.profile.title}</h2>
        <LangToggle />
      </div>

      {/* Avatar */}
      <div className="flex flex-col items-center gap-3 mb-6">
        <div className="w-20 h-20 rounded-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #C4B8E8, #F4B8CC)', boxShadow: '0 0 0 4px rgba(196,184,232,0.2)' }}>
          <span style={{ fontSize: 36 }}>🌿</span>
        </div>
        <div className="text-center">
          <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 18, color: '#3D3454' }}>{t.profile.name}</p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#8B7FA8' }}>{t.profile.since}</p>
        </div>
      </div>

      <div className="px-5 flex flex-col gap-4 mb-8">
        {/* Language selector */}
        <div>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
            {t.profile.language}
          </p>
          <div className="flex gap-3 p-1 rounded-2xl"
            style={{ background: 'rgba(255,255,255,0.85)', boxShadow: '0 2px 12px rgba(155,143,204,0.07)' }}>
            {(['en', 'vi'] as Lang[]).map(l => {
              const isActive = lang === l;
              return (
                <button key={l} onClick={() => setLang(l)}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl transition-all"
                  style={{
                    background: isActive ? 'linear-gradient(135deg, #9B8FCC, #C4B0E8)' : 'transparent',
                    boxShadow: isActive ? '0 2px 8px rgba(155,143,204,0.3)' : 'none',
                  }}>
                  <span style={{ fontSize: 18 }}>{l === 'en' ? '🇬🇧' : '🇻🇳'}</span>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 14, fontWeight: isActive ? 600 : 400,
                    color: isActive ? 'white' : '#8B7FA8',
                  }}>
                    {l === 'en' ? 'English' : 'Tiếng Việt'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Practice settings */}
        <SettingsSection title={t.profile.practiceSection} items={[
          { icon: Bell, label: t.profile.dailyReminder, detail: '8:00 AM', color: '#9B8FCC' },
          { icon: Moon, label: t.profile.eveningReflection, detail: t.profile.off, color: '#C4B8E8' },
          { icon: BookOpen, label: t.profile.journalPrompts, detail: t.profile.on, color: '#A8DDD1' },
        ]} />

        {/* About section */}
        <SettingsSection title={t.profile.aboutSection} items={[
          { icon: Info, label: t.profile.aboutMap, detail: '', color: '#9B8FCC' },
          { icon: Heart, label: t.profile.acknowledgements, detail: '', color: '#F4B8CC' },
          { icon: Shield, label: t.profile.privacy, detail: '', color: '#A8DDD1' },
        ]} />

        {/* Disclaimer */}
        <div className="p-4 rounded-2xl"
          style={{ background: 'rgba(244,184,204,0.1)', border: '1.5px solid rgba(244,184,204,0.25)' }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#C47898', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 6 }}>
            ◦ {t.profile.disclaimerTitle}
          </p>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#5A4A6A', lineHeight: 1.7 }}>
            {t.profile.disclaimerBody}
          </p>
        </div>

        <p className="text-center" style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#C0B8D8' }}>
          {t.profile.version}
        </p>
      </div>
    </div>
  );
}

function SettingsSection({ title, items }: {
  title: string;
  items: { icon: typeof Bell; label: string; detail: string; color: string }[];
}) {
  return (
    <div>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#8B7FA8', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
        {title}
      </p>
      <div className="rounded-2xl overflow-hidden"
        style={{ background: 'rgba(255,255,255,0.85)', boxShadow: '0 2px 12px rgba(155,143,204,0.07)' }}>
        {items.map(({ icon: Icon, label, detail, color }, i) => (
          <button key={label}
            className="w-full flex items-center gap-3 px-4 py-3.5 transition-all active:bg-muted/30"
            style={{ borderTop: i > 0 ? '1px solid rgba(155,143,204,0.08)' : 'none' }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
              style={{ background: `${color}20` }}>
              <Icon size={17} style={{ color }} />
            </div>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: '#3D3454', flex: 1, textAlign: 'left' }}>
              {label}
            </span>
            {detail && <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#B0A8C8' }}>{detail}</span>}
            <ChevronRight size={16} style={{ color: '#C0B8D8', flexShrink: 0 }} />
          </button>
        ))}
      </div>
    </div>
  );
}
