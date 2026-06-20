import { useState } from 'react';
import { LanguageProvider } from './components/i18n';
import { OnboardingScreen } from './components/OnboardingScreen';
import { TodayScreen } from './components/TodayScreen';
import { EmotionCheckIn } from './components/EmotionCheckIn';
import { TriggerSelection } from './components/TriggerSelection';
import { JournalEntry } from './components/JournalEntry';
import { SuggestedPractice } from './components/SuggestedPractice';
import { CloseTheDay } from './components/CloseTheDay';
import { EnergyScreen } from './components/EnergyScreen';
import { JournalScreen } from './components/JournalScreen';
import { JourneyScreen } from './components/JourneyScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { BottomNav } from './components/BottomNav';
import {
  CheckIn, getTimeOfDay, MOCK_TODAY_CHECKINS,
} from './components/angel-data';

type Tab = 'today' | 'journal' | 'energy' | 'journey' | 'profile';
type CheckInStep = 'emotion' | 'trigger' | 'journal' | 'practice' | null;

interface CheckInDraft {
  emotion: { id: string; label: string; emoji: string; baseScore: number } | null;
  triggers: string[];
  score: number;
  reflection: string;
}

export default function App() {
  /* MARKER-MAKE-KIT-INVOKED */
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('today');
  const [checkInStep, setCheckInStep] = useState<CheckInStep>(null);
  const [showCloseTheDay, setShowCloseTheDay] = useState(false);
  const [todayCheckIns, setTodayCheckIns] = useState<CheckIn[]>(MOCK_TODAY_CHECKINS);
  const [draft, setDraft] = useState<CheckInDraft>({ emotion: null, triggers: [], score: 200, reflection: '' });

  const isCheckingIn = checkInStep !== null;

  const startCheckIn = () => {
    setDraft({ emotion: null, triggers: [], score: 200, reflection: '' });
    setCheckInStep('emotion');
  };

  const closeCheckIn = () => setCheckInStep(null);

  const handleEmotionSelect = (emotion: CheckInDraft['emotion']) => {
    setDraft(prev => ({ ...prev, emotion }));
    setCheckInStep('trigger');
  };

  const handleTriggerSelect = (triggers: string[]) => {
    setDraft(prev => ({ ...prev, triggers }));
    setCheckInStep('journal');
  };

  const handleJournalSubmit = (score: number, reflection: string) => {
    setDraft(prev => ({ ...prev, score, reflection }));
    const now = new Date();
    const newCheckIn: CheckIn = {
      id: `checkin-${Date.now()}`,
      date: now.toISOString().split('T')[0],
      time: `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
      timeOfDay: getTimeOfDay(now),
      emotion: draft.emotion!.label,
      emotionEmoji: draft.emotion!.emoji,
      score,
      triggers: draft.triggers,
      reflection,
    };
    setTodayCheckIns(prev => [...prev, newCheckIn]);
    setCheckInStep('practice');
  };

  const handlePracticeDone = () => {
    setCheckInStep(null);
    setActiveTab('today');
  };

  const handleCloseDaySave = (score: number, reflection: string) => {
    setShowCloseTheDay(false);
    setActiveTab('today');
  };

  if (showOnboarding) {
    return (
      <LanguageProvider>
        <div className="w-full h-full flex items-center justify-center" style={{ background: '#F0ECF8' }}>
          <MobileFrame>
            <OnboardingScreen onComplete={() => setShowOnboarding(false)} />
          </MobileFrame>
        </div>
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
    <div className="w-full h-full flex items-center justify-center" style={{ background: '#EDE8F5' }}>
      <MobileFrame>
        {isCheckingIn ? (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-hidden">
              {checkInStep === 'emotion' && (
                <EmotionCheckIn onSelect={handleEmotionSelect} onClose={closeCheckIn} />
              )}
              {checkInStep === 'trigger' && draft.emotion && (
                <TriggerSelection
                  emotion={draft.emotion}
                  onSelect={handleTriggerSelect}
                  onBack={() => setCheckInStep('emotion')}
                />
              )}
              {checkInStep === 'journal' && draft.emotion && (
                <JournalEntry
                  emotion={draft.emotion}
                  triggers={draft.triggers}
                  onSubmit={handleJournalSubmit}
                  onBack={() => setCheckInStep('trigger')}
                />
              )}
              {checkInStep === 'practice' && draft.emotion && (
                <SuggestedPractice
                  score={draft.score}
                  emotion={draft.emotion}
                  reflection={draft.reflection}
                  onDone={handlePracticeDone}
                />
              )}
            </div>
          </div>
        ) : showCloseTheDay ? (
          <CloseTheDay
            todayCheckIns={todayCheckIns}
            onSave={handleCloseDaySave}
            onBack={() => setShowCloseTheDay(false)}
          />
        ) : (
          <div className="flex flex-col h-full">
            <div className="flex-1 overflow-hidden">
              {activeTab === 'today' && (
                <TodayScreen
                  todayCheckIns={todayCheckIns}
                  onStartCheckIn={startCheckIn}
                  onCloseTheDay={() => setShowCloseTheDay(true)}
                  onOpenProfile={() => setActiveTab('profile')}
                />
              )}
              {activeTab === 'journal' && <JournalScreen todayCheckIns={todayCheckIns} />}
              {activeTab === 'energy' && <EnergyScreen todayCheckIns={todayCheckIns} />}
              {activeTab === 'journey' && <JourneyScreen />}
              {activeTab === 'profile' && <ProfileScreen />}
            </div>
            <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
          </div>
        )}
      </MobileFrame>
      <style>{`
        @keyframes aura-pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.04); }
        }
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 22px; height: 22px;
          border-radius: 50%;
          background: white;
          box-shadow: 0 2px 8px rgba(155,143,204,0.4);
          border: 2px solid #9B8FCC;
          cursor: pointer;
        }
        input[type=range]::-moz-range-thumb {
          width: 22px; height: 22px;
          border-radius: 50%;
          background: white;
          box-shadow: 0 2px 8px rgba(155,143,204,0.4);
          border: 2px solid #9B8FCC;
          cursor: pointer;
        }
        ::-webkit-scrollbar { display: none; }
        * { scrollbar-width: none; }
      `}</style>
    </div>
    </LanguageProvider>
  );
}


function MobileFrame({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      width: 390, height: 844, maxHeight: '100vh',
      borderRadius: 44, overflow: 'hidden', position: 'relative',
      boxShadow: '0 32px 80px rgba(61,52,84,0.25), 0 0 0 10px rgba(61,52,84,0.06), inset 0 0 0 1px rgba(255,255,255,0.15)',
      background: '#FAF8F5',
    }}>
      {/* Status bar */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 44, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 28px', pointerEvents: 'none',
      }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, fontWeight: 600, color: '#3D3454' }}>9:41</span>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <svg width="17" height="12" viewBox="0 0 17 12" fill="#3D3454" opacity={0.7}>
            <rect x="0" y="4" width="3" height="8" rx="1" />
            <rect x="4.5" y="2.5" width="3" height="9.5" rx="1" />
            <rect x="9" y="1" width="3" height="11" rx="1" />
            <rect x="13.5" y="0" width="3" height="12" rx="1" />
          </svg>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: 22, height: 11, borderRadius: 3, border: '1.5px solid rgba(61,52,84,0.4)', padding: 1, display: 'flex', alignItems: 'center' }}>
              <div style={{ width: '85%', height: '100%', borderRadius: 1.5, background: '#3D3454', opacity: 0.7 }} />
            </div>
          </div>
        </div>
      </div>
      {/* Dynamic island */}
      <div style={{
        position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)',
        width: 126, height: 37, borderRadius: 20, background: '#1A1430', zIndex: 101,
      }} />
      <div style={{ height: '100%' }}>{children}</div>
    </div>
  );
}
