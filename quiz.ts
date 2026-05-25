export interface Option {
  text: string;
  score: number;
  tip: string;
}

export interface Question {
  id: string;
  text: string;
  options: Option[];
}

export interface QuizResult {
  score: number;
  category: 'Poor' | 'Fair' | 'Good' | 'Excellent';
  badgeColor: string;
  tips: string[];
}

export const quizQuestions: Question[] = [
  {
    id: 'bedtime',
    text: 'How consistent is your bedtime?',
    options: [
      { text: 'Very consistent (same time every night)', score: 15, tip: 'Keep maintaining your consistent bedtime schedule.' },
      { text: 'Somewhat consistent (varies by ~1 hour)', score: 12, tip: 'Try to narrow your bedtime window to within 30 minutes, even on weekends.' },
      { text: 'Inconsistent (varies by 2+ hours)', score: 6, tip: 'Set a daily alarm for bedtime to help align your biological clock.' },
      { text: 'Very erratic / unpredictable', score: 2, tip: 'Establish a fixed sleep schedule. Sleep consistency is vital for circadian rhythm health.' }
    ]
  },
  {
    id: 'duration',
    text: 'How many hours of sleep do you usually get per night?',
    options: [
      { text: '7 to 9 hours', score: 20, tip: 'Great! You are hitting the recommended sleep duration for healthy adults.' },
      { text: '6 to 7 hours', score: 14, tip: 'Aim for at least 7 hours. Even an extra 30 minutes can significantly improve cognitive function.' },
      { text: '5 to 6 hours', score: 7, tip: 'You are chronically sleep-deprived. Prioritize sleep by moving your bedtime earlier.' },
      { text: 'Less than 5 hours or more than 10 hours', score: 2, tip: 'Extreme sleep durations are linked to fatigue and health risks. Consult a doctor if this is chronic.' }
    ]
  },
  {
    id: 'restedness',
    text: 'How rested do you feel when you wake up?',
    options: [
      { text: 'Extremely refreshed and ready to go', score: 20, tip: 'Wonderful! Your sleep quality and deep sleep phases are excellent.' },
      { text: 'Somewhat refreshed (groggy for a few minutes)', score: 15, tip: 'Slight morning grogginess is normal (sleep inertia). Try drinking water immediately after waking.' },
      { text: 'Tired / groggy (rely heavily on coffee/caffeine)', score: 7, tip: 'Your deep sleep might be interrupted. Avoid sleep disruptors like late alcohol or heavy meals.' },
      { text: 'Exhausted / barely slept at all', score: 1, tip: 'Poor sleep quality. Consider optimizing your sleep environment (cool temp, blackout curtains).' }
    ]
  },
  {
    id: 'screentime',
    text: 'When do you stop looking at screens (phone, laptop, TV) before bed?',
    options: [
      { text: '1 hour or more before bedtime', score: 15, tip: 'Excellent screen boundaries! Your natural melatonin production is well-protected.' },
      { text: '30 to 60 minutes before', score: 10, tip: 'Good, but try to extend this to 60 minutes or use blue light filters on your devices.' },
      { text: 'Right before closing my eyes', score: 4, tip: 'Blue light suppresses melatonin. Try reading a physical book for 20 minutes before sleep instead.' },
      { text: 'I fall asleep with a screen on', score: 0, tip: 'Screens flickering during sleep disrupt sleep stages. Enable automated screen-off timers.' }
    ]
  },
  {
    id: 'caffeine',
    text: 'Do you consume caffeine (coffee, energy drinks, tea) after 2 PM?',
    options: [
      { text: 'No, only in the morning or none at all', score: 10, tip: 'Smart caffeine habits. This allows caffeine to clear your system before bed.' },
      { text: 'Occasionally, but not after 2 PM', score: 8, tip: 'Occasional morning caffeine is fine. Ensure you stay hydrated throughout the day.' },
      { text: 'Yes, regularly after 2 PM', score: 3, tip: 'Caffeine has a half-life of 6 hours. Switch to herbal tea or decaf after 12 PM.' },
      { text: 'Yes, right before bedtime or late evening', score: 0, tip: 'Caffeine blocks adenosine (the sleep pressure chemical). Avoid caffeine for at least 8 hours before bed.' }
    ]
  },
  {
    id: 'exercise',
    text: 'How often do you engage in physical activity?',
    options: [
      { text: 'Daily (30+ minutes)', score: 10, tip: 'Regular activity is fantastic for deep sleep promotion.' },
      { text: '3 to 4 times a week', score: 8, tip: 'Good active schedule. Make sure not to exercise vigorously within 2 hours of bedtime.' },
      { text: '1 to 2 times a week', score: 5, tip: 'Try adding one more short walk or session to boost your physical tiredness for sleep.' },
      { text: 'Rarely or never', score: 1, tip: 'Even a 15-minute daily walk can increase sleep duration and ease sleep onset.' }
    ]
  },
  {
    id: 'stress',
    text: 'How would you describe your average stress or anxiety level at bedtime?',
    options: [
      { text: 'Low / well-managed', score: 10, tip: 'A calm mind is the gateway to restful sleep. Keep doing what you are doing.' },
      { text: 'Moderate / manageable', score: 7, tip: 'Try writing down a "to-do" list for tomorrow before bed to offload mind chatter.' },
      { text: 'High / hard to turn off my brain', score: 3, tip: 'Implement a 20-minute wind-down routine with journaling or progressive muscle relaxation.' },
      { text: 'Very high / causes frequent night waking', score: 0, tip: 'Chronic stress damages sleep. Try the 4-7-8 breathing technique and consider talking to a counselor.' }
    ]
  }
];

export function calculateSleepScore(answers: { [questionId: string]: number }): QuizResult {
  let score = 0;
  const tips: string[] = [];

  quizQuestions.forEach((question) => {
    const selectedIndex = answers[question.id];
    if (selectedIndex !== undefined && question.options[selectedIndex]) {
      const option = question.options[selectedIndex];
      score += option.score;
      
      // If score for this question is suboptimal, provide the tip
      const maxPossibleForQuestion = Math.max(...question.options.map(o => o.score));
      if (option.score < maxPossibleForQuestion) {
        tips.push(option.tip);
      }
    }
  });

  // Clamp score between 0 and 100
  score = Math.max(0, Math.min(100, score));

  let category: 'Poor' | 'Fair' | 'Good' | 'Excellent';
  let badgeColor: string;

  if (score < 50) {
    category = 'Poor';
    badgeColor = '#ef4444'; // Red
  } else if (score < 70) {
    category = 'Fair';
    badgeColor = '#f59e0b'; // Amber
  } else if (score < 85) {
    category = 'Good';
    badgeColor = '#3b82f6'; // Blue
  } else {
    category = 'Excellent';
    badgeColor = '#10b981'; // Green
  }

  // If sleep score is perfect, give a positive tip
  if (tips.length === 0) {
    tips.push("Your habits are ideal! Keep maintaining this excellent routine.");
  }

  return {
    score,
    category,
    badgeColor,
    tips
  };
}
