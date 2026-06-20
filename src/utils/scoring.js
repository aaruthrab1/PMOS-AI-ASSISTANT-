// Quiz scoring logic
export function calculateScore(answers) {
  let score = 0;
  const flagged = [];

  // Q1: cycle length
  if (answers.q1 === 'C' || answers.q1 === 'D') {
    score += 3;
    flagged.push('irregular cycle');
  }

  // Q2C: androgen symptoms (multi-select)
  if (Array.isArray(answers.q2c)) {
    const androgenSymptoms = {
      hairFall: 'unusual hair fall',
      acne: 'jaw or chin acne',
      facialHair: 'unwanted facial or body hair',
      weightGain: 'unexplained weight gain',
      fatigue: 'fatigue despite sleep',
    };
    answers.q2c.forEach(sym => {
      score += 2;
      if (androgenSymptoms[sym]) flagged.push(androgenSymptoms[sym]);
    });
  }

  // Q3 / fatigue path
  if (answers.q3 === 'A') { score += 2; if (!flagged.includes('fatigue despite sleep')) flagged.push('fatigue despite sleep'); }
  if (answers.q3 === 'B') score += 1;

  // Q3C
  if (answers.q3c === 'A') { score += 2; }
  if (answers.q3c === 'B') score += 1;

  // Sleep
  if (answers.sleep === 'C') { score += 2; if (!flagged.includes('fatigue despite sleep')) flagged.push('unrefreshing sleep'); }

  // Pre-existing conditions
  if (Array.isArray(answers.conditions)) {
    if (answers.conditions.includes('pcos')) { score += 2; flagged.push('prior PCOS / PMOS history'); }
    if (answers.conditions.includes('insulin')) { score += 2; flagged.push('insulin resistance'); }
  }

  // Duration
  if (answers.duration === 'B' || answers.duration === 'C') score += 1;

  // Daily life impact
  if (answers.impact >= 4) score += 1;

  // Risk level
  let riskLevel;
  if (score <= 4) riskLevel = 'low';
  else if (score <= 9) riskLevel = 'moderate';
  else riskLevel = 'high';

  return { score, riskLevel, flaggedSymptoms: [...new Set(flagged)] };
}

export function getRiskConfig(riskLevel) {
  switch (riskLevel) {
    case 'low':
      return {
        label: 'Low',
        summary: 'Your responses show few patterns commonly linked to PMOS. Keep tracking and check in again in a couple of months.',
        className: 'risk-low',
        emoji: '🌿',
      };
    case 'moderate':
      return {
        label: 'Moderate',
        summary: 'You show some patterns commonly linked to PMOS. We recommend talking to a gynaecologist to learn more.',
        className: 'risk-moderate',
        emoji: '🌼',
      };
    case 'high':
      return {
        label: 'High',
        summary: 'You show several patterns commonly linked to PMOS. Please consider seeing a doctor soon — early awareness helps.',
        className: 'risk-high',
        emoji: '🌺',
      };
    default:
      return { label: 'Unknown', summary: '', className: '', emoji: '' };
  }
}
