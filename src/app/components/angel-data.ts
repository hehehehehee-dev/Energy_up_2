export interface HawkinsLevel {
  score: number;
  name: string;
  description: string;
  auraInner: string;
  auraOuter: string;
  auraGlow: string;
  practice: string;
  practiceDetail: string;
}

export const HAWKINS_LEVELS: HawkinsLevel[] = [
  {
    score: 20, name: 'Shame', description: 'A tender, vulnerable place',
    auraInner: '#6B4E8A', auraOuter: '#9B7AB8', auraGlow: '#8B6AAA',
    practice: 'Self-compassion breathing',
    practiceDetail: 'Place one hand on your heart. Breathe in slowly for 4 counts, hold for 4, and exhale for 6. With each exhale, whisper "I am worthy of gentleness." Repeat 5 times.',
  },
  {
    score: 30, name: 'Guilt', description: 'Carrying something heavy from the past',
    auraInner: '#7A4E7A', auraOuter: '#AA7AAA', auraGlow: '#9A6A9A',
    practice: 'Forgiveness letter',
    practiceDetail: 'Write a short letter to yourself acknowledging what happened, what you learned, and offering yourself forgiveness. You do not need to send it — just feel it.',
  },
  {
    score: 50, name: 'Apathy', description: 'A quiet numbness — the body protecting itself',
    auraInner: '#7878A8', auraOuter: '#9898C4', auraGlow: '#8888B8',
    practice: 'Gentle body scan',
    practiceDetail: 'Lie down or sit comfortably. Starting at your feet, slowly notice each part of your body without judgment. When you reach your heart, place your hand there and breathe.',
  },
  {
    score: 75, name: 'Grief', description: 'An open heart that has loved deeply',
    auraInner: '#7888B8', auraOuter: '#98A8CC', auraGlow: '#8898C4',
    practice: 'Grief acknowledgment ritual',
    practiceDetail: 'Light a candle or place your hand over your heart. Speak or write what you have lost or miss. Say aloud: "I honor what was real and meaningful to me."',
  },
  {
    score: 100, name: 'Fear', description: 'Energy preparing you for something ahead',
    auraInner: '#6898C0', auraOuter: '#88B8DA', auraGlow: '#78A8CC',
    practice: '4-7-8 breathing',
    practiceDetail: 'Inhale quietly through your nose for 4 counts. Hold your breath for 7 counts. Exhale completely through your mouth for 8 counts. Repeat 4 cycles.',
  },
  {
    score: 125, name: 'Desire', description: 'A signal of something that matters to you',
    auraInner: '#9870B8', auraOuter: '#B890CC', auraGlow: '#A880C4',
    practice: 'Mindful wanting',
    practiceDetail: 'Notice what you are craving without acting on it. Ask yourself: "What deeper need is beneath this desire?" Journal three words that come up.',
  },
  {
    score: 150, name: 'Anger', description: 'Energy with a boundary trying to form',
    auraInner: '#C07878', auraOuter: '#D89898', auraGlow: '#C88888',
    practice: 'Movement release',
    practiceDetail: 'Go for a brisk 5-minute walk. As you walk, with each exhale, release the tension you are holding. Return and write one thing you can control in this situation.',
  },
  {
    score: 175, name: 'Pride', description: 'A step toward strength, still finding its footing',
    auraInner: '#C4A060', auraOuter: '#D8C080', auraGlow: '#CCB070',
    practice: 'Humility reflection',
    practiceDetail: 'Write down three things you genuinely admire in others today. Then write one way you can learn from one of those qualities.',
  },
  {
    score: 200, name: 'Courage', description: 'Affirming life — a meaningful threshold',
    auraInner: '#80B880', auraOuter: '#A0CCA0', auraGlow: '#90C490',
    practice: 'Empowerment affirmation',
    practiceDetail: 'Stand tall, feet shoulder-width apart. Take three deep breaths. Say aloud: "I have what it takes. I choose to face today with openness." Feel the truth in your body.',
  },
  {
    score: 250, name: 'Neutrality', description: 'Unattached, flexible, and trusting life',
    auraInner: '#70B0A0', auraOuter: '#90CCBA', auraGlow: '#80BCA8',
    practice: 'Loving-kindness meditation',
    practiceDetail: 'Sit quietly. Breathe naturally. With each inhale, receive peace. With each exhale, send that peace to someone you care about. Continue for 5 minutes.',
  },
  {
    score: 310, name: 'Willingness', description: 'Open, optimistic, and ready to grow',
    auraInner: '#60A8C0', auraOuter: '#80C4D8', auraGlow: '#70B8CC',
    practice: 'Intention setting',
    practiceDetail: 'Write one intention for today that aligns with who you want to become. Not a task — a way of being. For example: "I choose to be patient with myself today."',
  },
  {
    score: 350, name: 'Acceptance', description: 'Harmonious, allowing life to unfold',
    auraInner: '#7098C8', auraOuter: '#90B8D8', auraGlow: '#80A8D0',
    practice: 'Gratitude immersion',
    practiceDetail: 'Write 10 things you are genuinely grateful for right now — from the big to the small. With each one, pause and actually feel it in your body.',
  },
  {
    score: 400, name: 'Reason', description: 'Clear thinking, insight, and understanding',
    auraInner: '#7870C8', auraOuter: '#9890D8', auraGlow: '#8880D0',
    practice: 'Contemplative journaling',
    practiceDetail: "Ask yourself one meaningful question: \"What is the deeper truth beneath what I'm experiencing?\" Write without stopping for 10 minutes.",
  },
  {
    score: 500, name: 'Love', description: 'Unconditional care, warmth, and service',
    auraInner: '#C870B8', auraOuter: '#D890CC', auraGlow: '#D080C4',
    practice: 'Heart coherence',
    practiceDetail: 'Focus your attention on the area of your heart. Breathe as if your breath is flowing in and out of your heart. Recall a moment of deep love. Stay in that feeling for 5 minutes.',
  },
  {
    score: 540, name: 'Joy', description: 'Serenity, radiance, and effortless delight',
    auraInner: '#D8A040', auraOuter: '#ECC060', auraGlow: '#E0B050',
    practice: 'Joy anchoring',
    practiceDetail: 'Recall a moment when you felt pure, uncaused joy. Notice where you feel it in your body. Breathe into that area. Let it expand. Know you can return here.',
  },
  {
    score: 600, name: 'Peace', description: 'Profound stillness and inner completeness',
    auraInner: '#80CCA8', auraOuter: '#A0DEC0', auraGlow: '#90D4B4',
    practice: 'Silent sitting',
    practiceDetail: 'Find a comfortable seat. Set a gentle timer for 10 minutes. Simply be. Let thoughts arise and pass like clouds. You are the sky, not the weather.',
  },
  {
    score: 700, name: 'Enlightenment', description: 'Transcendent awareness and unity',
    auraInner: '#E8D080', auraOuter: '#F4E4A0', auraGlow: '#EED890',
    practice: 'Pure presence',
    practiceDetail: 'Rest in open awareness. No technique needed. Simply notice the awareness itself — the space in which all experience arises. You are home.',
  },
  {
    score: 1000, name: 'Pure Consciousness', description: 'Infinite, ineffable, beyond description',
    auraInner: '#F5ECD8', auraOuter: '#FDF8EC', auraGlow: '#F8F0E0',
    practice: 'Being',
    practiceDetail: 'Simply be.',
  },
];

export function getLevelForScore(score: number): HawkinsLevel {
  let level = HAWKINS_LEVELS[0];
  for (const l of HAWKINS_LEVELS) {
    if (score >= l.score) level = l;
    else break;
  }
  return level;
}

export type TimeOfDay = 'Morning' | 'Afternoon' | 'Evening' | 'Night';

export function getTimeOfDay(date: Date = new Date()): TimeOfDay {
  const h = date.getHours();
  if (h >= 5 && h < 12) return 'Morning';
  if (h >= 12 && h < 17) return 'Afternoon';
  if (h >= 17 && h < 21) return 'Evening';
  return 'Night';
}

export function formatTime(time: string): string {
  const [h, m] = time.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
}

export interface CheckIn {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM 24h
  timeOfDay: TimeOfDay;
  emotion: string;
  emotionEmoji: string;
  score: number;
  triggers: string[];
  reflection: string;
}

export function getDailyEnergy(checkIns: CheckIn[]): number {
  if (checkIns.length === 0) return 0;
  const avg = checkIns.reduce((s, c) => s + c.score, 0) / checkIns.length;
  const last = checkIns[checkIns.length - 1].score;
  return Math.round(avg * 0.55 + last * 0.45);
}

export const TIME_OF_DAY_ORDER: TimeOfDay[] = ['Morning', 'Afternoon', 'Evening', 'Night'];

export const MOCK_TODAY_CHECKINS: CheckIn[] = [
  {
    id: 't1', date: '2026-06-13', time: '08:15', timeOfDay: 'Morning',
    emotion: 'Fear', emotionEmoji: '😨', score: 100,
    triggers: ['Work'],
    reflection: 'Woke up anxious about everything on my plate today.',
  },
  {
    id: 't2', date: '2026-06-13', time: '14:30', timeOfDay: 'Afternoon',
    emotion: 'Willingness', emotionEmoji: '🌿', score: 310,
    triggers: ['Self & Identity'],
    reflection: 'Had a good lunch break. Something softened and I felt more open.',
  },
  {
    id: 't3', date: '2026-06-13', time: '20:30', timeOfDay: 'Evening',
    emotion: 'Courage', emotionEmoji: '🌱', score: 210,
    triggers: ['Relationships'],
    reflection: 'Called a friend. Feeling steadier and more grounded now.',
  },
];

export const EMOTIONS = [
  { id: 'shame', label: 'Shame', emoji: '😔', baseScore: 20, group: 'low' },
  { id: 'guilt', label: 'Guilt', emoji: '😞', baseScore: 30, group: 'low' },
  { id: 'apathy', label: 'Apathy', emoji: '😶', baseScore: 50, group: 'low' },
  { id: 'grief', label: 'Grief', emoji: '😢', baseScore: 75, group: 'low' },
  { id: 'fear', label: 'Fear', emoji: '😨', baseScore: 100, group: 'low' },
  { id: 'anxiety', label: 'Anxiety', emoji: '😰', baseScore: 110, group: 'low' },
  { id: 'desire', label: 'Desire', emoji: '🌊', baseScore: 125, group: 'low' },
  { id: 'anger', label: 'Anger', emoji: '😤', baseScore: 150, group: 'low' },
  { id: 'frustration', label: 'Frustration', emoji: '😣', baseScore: 155, group: 'low' },
  { id: 'pride', label: 'Pride', emoji: '😤', baseScore: 175, group: 'low' },
  { id: 'courage', label: 'Courage', emoji: '🌱', baseScore: 200, group: 'high' },
  { id: 'hope', label: 'Hope', emoji: '🌤', baseScore: 220, group: 'high' },
  { id: 'neutral', label: 'Neutral', emoji: '😌', baseScore: 250, group: 'high' },
  { id: 'willingness', label: 'Willingness', emoji: '🌿', baseScore: 310, group: 'high' },
  { id: 'acceptance', label: 'Acceptance', emoji: '🌸', baseScore: 350, group: 'high' },
  { id: 'gratitude', label: 'Gratitude', emoji: '🙏', baseScore: 375, group: 'high' },
  { id: 'reason', label: 'Clarity', emoji: '✨', baseScore: 400, group: 'high' },
  { id: 'love', label: 'Love', emoji: '💗', baseScore: 500, group: 'high' },
  { id: 'joy', label: 'Joy', emoji: '☀️', baseScore: 540, group: 'high' },
  { id: 'peace', label: 'Peace', emoji: '🕊', baseScore: 600, group: 'high' },
];

export const TRIGGERS = [
  { id: 'relationships', label: 'Relationships', icon: '👥' },
  { id: 'work', label: 'Work', icon: '💼' },
  { id: 'health', label: 'Health', icon: '🌿' },
  { id: 'finances', label: 'Finances', icon: '💰' },
  { id: 'family', label: 'Family', icon: '🏡' },
  { id: 'self', label: 'Self & Identity', icon: '🪞' },
  { id: 'spirituality', label: 'Spirituality', icon: '✨' },
  { id: 'creativity', label: 'Creativity', icon: '🎨' },
  { id: 'environment', label: 'Environment', icon: '🌍' },
  { id: 'unknown', label: 'Not sure', icon: '🌫' },
];

export interface JournalEntry {
  id: string;
  date: string;
  checkIns: CheckIn[];
  dailyReflection?: string;
  dailyClosed?: boolean;
}

export const MOCK_HISTORY_CHECKINS: CheckIn[] = [
  { id: 'h1a', date: '2026-06-12', time: '09:00', timeOfDay: 'Morning', emotion: 'Hope', emotionEmoji: '🌤', score: 220, triggers: ['Work'], reflection: 'Feeling hopeful about the week.' },
  { id: 'h1b', date: '2026-06-12', time: '19:00', timeOfDay: 'Evening', emotion: 'Acceptance', emotionEmoji: '🌸', score: 350, triggers: ['Self & Identity'], reflection: 'Good conversation with my team.' },
  { id: 'h2a', date: '2026-06-11', time: '08:00', timeOfDay: 'Morning', emotion: 'Anxiety', emotionEmoji: '😰', score: 110, triggers: ['Finances', 'Work'], reflection: 'Worried about the upcoming deadline.' },
  { id: 'h2b', date: '2026-06-11', time: '15:00', timeOfDay: 'Afternoon', emotion: 'Neutrality', emotionEmoji: '😌', score: 250, triggers: [], reflection: 'Found some calm after a walk.' },
  { id: 'h3a', date: '2026-06-10', time: '07:30', timeOfDay: 'Morning', emotion: 'Willingness', emotionEmoji: '🌿', score: 310, triggers: ['Spirituality'], reflection: 'Morning meditation felt different today.' },
  { id: 'h3b', date: '2026-06-10', time: '21:00', timeOfDay: 'Night', emotion: 'Acceptance', emotionEmoji: '🌸', score: 350, triggers: ['Self & Identity'], reflection: 'Something softened inside.' },
  { id: 'h4a', date: '2026-06-09', time: '10:00', timeOfDay: 'Morning', emotion: 'Grief', emotionEmoji: '😢', score: 80, triggers: ['Relationships'], reflection: 'Missing someone.' },
  { id: 'h4b', date: '2026-06-09', time: '18:00', timeOfDay: 'Evening', emotion: 'Acceptance', emotionEmoji: '🌸', score: 350, triggers: ['Family'], reflection: 'A long talk with my sister helped.' },
  { id: 'h5a', date: '2026-06-08', time: '09:00', timeOfDay: 'Morning', emotion: 'Fear', emotionEmoji: '😨', score: 100, triggers: ['Work'], reflection: 'Anxious start.' },
  { id: 'h5b', date: '2026-06-08', time: '14:00', timeOfDay: 'Afternoon', emotion: 'Willingness', emotionEmoji: '🌿', score: 310, triggers: [], reflection: 'Opened up a bit after lunch.' },
  { id: 'h5c', date: '2026-06-08', time: '20:00', timeOfDay: 'Evening', emotion: 'Love', emotionEmoji: '💗', score: 500, triggers: ['Family'], reflection: 'Spent the afternoon with my grandmother.' },
  { id: 'h6a', date: '2026-06-07', time: '08:00', timeOfDay: 'Morning', emotion: 'Neutral', emotionEmoji: '😌', score: 250, triggers: ['Work'], reflection: 'Quiet day. Just present.' },
  { id: 'h6b', date: '2026-06-07', time: '20:00', timeOfDay: 'Evening', emotion: 'Neutrality', emotionEmoji: '😌', score: 250, triggers: [], reflection: 'Gentle evening. Nothing dramatic.' },
];

export function groupCheckInsByDate(checkIns: CheckIn[]): Record<string, CheckIn[]> {
  return checkIns.reduce((acc, c) => {
    if (!acc[c.date]) acc[c.date] = [];
    acc[c.date].push(c);
    return acc;
  }, {} as Record<string, CheckIn[]>);
}

export const MOCK_ENERGY_HISTORY = [
  { date: 'Jun 7', score: 250, checkIns: 2, low: 250, high: 250 },
  { date: 'Jun 8', score: 303, checkIns: 3, low: 100, high: 500 },
  { date: 'Jun 9', score: 215, checkIns: 2, low: 80, high: 350 },
  { date: 'Jun 10', score: 330, checkIns: 2, low: 310, high: 350 },
  { date: 'Jun 11', score: 180, checkIns: 2, low: 110, high: 250 },
  { date: 'Jun 12', score: 285, checkIns: 2, low: 220, high: 350 },
  { date: 'Jun 13', score: getDailyEnergy(MOCK_TODAY_CHECKINS), checkIns: 3, low: 100, high: 310 },
];
