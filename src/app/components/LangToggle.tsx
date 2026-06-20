import { useLanguage, Lang } from './i18n';

export function LangToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="flex items-center rounded-full p-0.5"
      style={{
        background: 'rgba(255,255,255,0.7)',
        border: '1.5px solid rgba(155,143,204,0.2)',
        backdropFilter: 'blur(8px)',
        gap: 2,
      }}
    >
      {(['en', 'vi'] as Lang[]).map(l => {
        const isActive = lang === l;
        return (
          <button
            key={l}
            onClick={() => setLang(l)}
            className="transition-all active:scale-90"
            style={{
              padding: '3px 10px',
              borderRadius: 999,
              background: isActive ? 'linear-gradient(135deg, #9B8FCC, #C4B0E8)' : 'transparent',
              boxShadow: isActive ? '0 2px 8px rgba(155,143,204,0.35)' : 'none',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              fontWeight: isActive ? 600 : 400,
              color: isActive ? 'white' : '#8B7FA8',
              letterSpacing: '0.04em',
            }}
          >
            {l === 'en' ? 'EN' : 'VI'}
          </button>
        );
      })}
    </div>
  );
}
