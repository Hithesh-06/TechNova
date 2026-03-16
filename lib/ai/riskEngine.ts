export interface RiskResult {
  score: number;
  level: "LOW" | "MODERATE" | "HIGH";
  conditions: string[];
  heartRate?: number;
  details: Record<string, number>;
}

export interface VoiceRiskResult {
  score: number;
  level: "LOW" | "MODERATE" | "HIGH";
  emotions: {
    stress: number;
    depression: number;
    burnout: number;
    anxiety: number;
  };
  sentiment: "positive" | "neutral" | "negative";
}

const CONDITIONS = {
  physical: [
    { name: "Eye Pallor (Anaemia Risk)", weight: 0.25 },
    { name: "Skin Tone Irregularity (Diabetes Risk)", weight: 0.2 },
    { name: "Facial Fatigue (Stress)", weight: 0.2 },
    { name: "Eye Redness (Sleep Deprivation)", weight: 0.2 },
    { name: "Elevated Heart Rate", weight: 0.15 },
  ],
  mental: [
    { name: "Stress Indicators", weight: 0.3 },
    { name: "Depression Risk Markers", weight: 0.25 },
    { name: "Burnout Signals", weight: 0.25 },
    { name: "Anxiety Patterns", weight: 0.2 },
  ],
};

function getLevel(score: number): "LOW" | "MODERATE" | "HIGH" {
  if (score < 35) return "LOW";
  if (score < 65) return "MODERATE";
  return "HIGH";
}

export function computeFaceRisk(): RiskResult {
  const detections: Record<string, number> = {};
  const detectedConditions: string[] = [];
  let totalScore = 0;

  for (const cond of CONDITIONS.physical) {
    const severity = Math.random() * 100;
    detections[cond.name] = Math.round(severity);
    totalScore += severity * cond.weight;
    if (severity > 40) {
      detectedConditions.push(cond.name);
    }
  }

  const score = Math.round(Math.min(100, Math.max(0, totalScore)));
  const heartRate = Math.round(60 + Math.random() * 45);

  return {
    score,
    level: getLevel(score),
    conditions: detectedConditions,
    heartRate,
    details: detections,
  };
}

export function computeVoiceRisk(transcript?: string): VoiceRiskResult {
  // Simulate sentiment analysis based on transcript length/content
  const baseStress = 20 + Math.random() * 60;
  const baseDepression = 15 + Math.random() * 55;
  const baseBurnout = 10 + Math.random() * 65;
  const baseAnxiety = 15 + Math.random() * 55;

  // If transcript contains negative words, bias scores higher
  const negativeWords = ["tired", "stressed", "sad", "anxious", "worried", "bad", "pain", "hurt", "exhausted", "frustrated"];
  let sentimentBias = 0;
  if (transcript) {
    const lower = transcript.toLowerCase();
    for (const word of negativeWords) {
      if (lower.includes(word)) sentimentBias += 8;
    }
  }

  const emotions = {
    stress: Math.round(Math.min(100, baseStress + sentimentBias)),
    depression: Math.round(Math.min(100, baseDepression + sentimentBias * 0.7)),
    burnout: Math.round(Math.min(100, baseBurnout + sentimentBias * 0.5)),
    anxiety: Math.round(Math.min(100, baseAnxiety + sentimentBias * 0.8)),
  };

  const avgScore = Math.round((emotions.stress + emotions.depression + emotions.burnout + emotions.anxiety) / 4);
  const sentiment = avgScore > 60 ? "negative" : avgScore > 35 ? "neutral" : "positive";

  return {
    score: avgScore,
    level: getLevel(avgScore),
    emotions,
    sentiment,
  };
}

export function generateHealthTips(conditions: string[]): string[] {
  const tipsMap: Record<string, string[]> = {
    "Eye Pallor (Anaemia Risk)": [
      "Include iron-rich foods like spinach, lentils, and red meat in your diet",
      "Consider vitamin C supplements to improve iron absorption",
      "Schedule a blood test to check hemoglobin levels",
    ],
    "Skin Tone Irregularity (Diabetes Risk)": [
      "Monitor blood sugar levels regularly",
      "Maintain a balanced diet low in processed sugars",
      "Exercise for at least 30 minutes daily",
    ],
    "Facial Fatigue (Stress)": [
      "Practice deep breathing exercises for 5 minutes every 2 hours",
      "Take regular breaks during work hours",
      "Consider meditation or yoga for stress management",
    ],
    "Eye Redness (Sleep Deprivation)": [
      "Aim for 7-8 hours of sleep each night",
      "Reduce screen time 1 hour before bed",
      "Use the 20-20-20 rule: every 20 minutes, look 20 feet away for 20 seconds",
    ],
    "Elevated Heart Rate": [
      "Practice relaxation techniques like progressive muscle relaxation",
      "Limit caffeine intake to 2 cups per day",
      "Stay hydrated – drink at least 8 glasses of water daily",
    ],
  };

  const tips: string[] = [];
  for (const condition of conditions) {
    const condTips = tipsMap[condition];
    if (condTips) {
      tips.push(...condTips);
    }
  }

  if (tips.length === 0) {
    tips.push(
      "Maintain a balanced diet with plenty of fruits and vegetables",
      "Exercise regularly – at least 150 minutes of moderate activity per week",
      "Stay hydrated and get adequate sleep"
    );
  }

  return tips;
}
