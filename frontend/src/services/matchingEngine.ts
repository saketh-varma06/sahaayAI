import { StudentProfile, Scholarship } from '../types';

export function calculateClientMatchScore(profile: StudentProfile, sch: Scholarship) {
  let score = 0;
  const reasons: string[] = [];
  const cautions: string[] = [];

  // 1. Course Match (25 pts)
  const stCourse = (profile.course || '').toLowerCase();
  const schCourse = (sch.course || '').toLowerCase();

  let courseScore = 0;
  if (!stCourse) {
    courseScore = 15;
    reasons.push("Course broad match assumed");
  } else if (
    stCourse.includes("eng") || stCourse.includes("b.tech") || stCourse.includes("btech") ||
    stCourse.includes("technology") || stCourse.includes("cse") || stCourse.includes("computer")
  ) {
    if (
      schCourse.includes("eng") || schCourse.includes("b.tech") || schCourse.includes("technical") ||
      schCourse.includes("stem") || schCourse.includes("all")
    ) {
      courseScore = 25;
      reasons.push("✓ Engineering / B.Tech course matches scheme eligibility");
    } else {
      courseScore = 5;
      cautions.push("Course may not match scholarship domain");
    }
  } else if (schCourse.includes("all") || schCourse.includes("general") || schCourse.includes(stCourse)) {
    courseScore = 25;
    reasons.push(`✓ Eligible for ${stCourse} stream`);
  } else {
    courseScore = 10;
    cautions.push("Verify course eligibility with college nodal officer");
  }
  score += courseScore;

  // 2. Income Eligibility (25 pts)
  let incomeScore = 0;
  const incomeLimit = sch.income_limit || 250000;
  if (profile.income <= incomeLimit) {
    incomeScore = 25;
    reasons.push(`✓ Family income (₹${profile.income.toLocaleString('en-IN')}) is within limit (₹${incomeLimit.toLocaleString('en-IN')})`);
  } else if (profile.income <= incomeLimit * 1.15) {
    incomeScore = 10;
    cautions.push(`⚠ Income is borderline close to maximum cap of ₹${incomeLimit.toLocaleString('en-IN')}`);
  } else {
    incomeScore = 0;
    cautions.push(`✗ Income exceeds stated limit of ₹${incomeLimit.toLocaleString('en-IN')}`);
  }
  score += incomeScore;

  // 3. State Match (15 pts)
  let stateScore = 0;
  const stState = (profile.state || '').trim().toLowerCase();
  const schState = (sch.state || '').trim().toLowerCase();

  if (schState.includes("all india") || schState.includes("all")) {
    stateScore = 15;
    reasons.push("✓ National level scheme open to all Indian states");
  } else if (stState && (schState.includes(stState) || stState.includes(schState))) {
    stateScore = 15;
    reasons.push(`✓ Domicile matched: ${sch.state}`);
  } else if (!stState) {
    stateScore = 10;
    reasons.push("State not specified; verify state domicile");
  } else {
    stateScore = 0;
    cautions.push(`Restricted to ${sch.state}; check domicile rules`);
  }
  score += stateScore;

  // 4. Education Level & Year (15 pts)
  let eduScore = 0;
  const stLevel = (profile.education_level || 'Undergraduate').toLowerCase();
  const schLevel = (sch.education_level || 'Undergraduate').toLowerCase();
  const stYear = (profile.year_of_study || '2nd Year').toLowerCase();
  const targetYears = (sch.target_years || []).map(y => y.toLowerCase());

  const levelMatch = stLevel.includes(schLevel) || schLevel.includes(stLevel);
  const yearMatch = targetYears.length === 0 || targetYears.some(y => y.includes(stYear) || stYear.includes(y));

  if (levelMatch && yearMatch) {
    eduScore = 15;
    reasons.push(`✓ Current academic level (${profile.year_of_study || '2nd Year'} UG) is eligible`);
  } else if (levelMatch) {
    eduScore = 10;
    reasons.push("Undergraduate level matches; verify renewal/fresh criteria");
  } else {
    eduScore = 5;
    cautions.push("Education level requires verification");
  }
  score += eduScore;

  // 5. Academic Requirement (10 pts)
  let acadScore = 0;
  const minPct = sch.minimum_percentage || 50.0;
  if (profile.academic_percentage >= minPct) {
    acadScore = 10;
    reasons.push(`✓ Academic score (${profile.academic_percentage}%) meets cutoff (${minPct}%)`);
  } else {
    acadScore = 2;
    cautions.push(`Academic score (${profile.academic_percentage}%) is below cutoff (${minPct}%)`);
  }
  score += acadScore;

  // 6. Deadline Relevance (10 pts)
  let deadlineScore = 0;
  const days = sch.days_remaining || 30;
  if (days > 7) {
    deadlineScore = 10;
    reasons.push(`✓ Application active (${days} days left)`);
  } else if (days > 0) {
    deadlineScore = 7;
    cautions.push(`⚠ Closing very soon (${days} days left)`);
  } else {
    deadlineScore = 0;
    cautions.push("Application deadline has passed");
  }
  score += deadlineScore;

  const totalScore = Math.min(100, Math.max(0, score));
  let matchTier = "Strong Match";
  if (totalScore < 65) matchTier = "Low / Conditional Match";
  else if (totalScore < 85) matchTier = "Moderate Match";

  return {
    match_score: totalScore,
    match_tier: matchTier,
    breakdown: {
      course_score: { points: courseScore, max: 25, label: "Course & Stream Match" },
      income_score: { points: incomeScore, max: 25, label: "Income Eligibility" },
      state_score: { points: stateScore, max: 15, label: "State & Domicile" },
      education_score: { points: eduScore, max: 15, label: "Education Level & Year" },
      academic_score: { points: acadScore, max: 10, label: "Academic Cutoff" },
      deadline_score: { points: deadlineScore, max: 10, label: "Deadline Feasibility" }
    },
    reasons,
    cautions,
    confidence: totalScore >= 80 ? "High" : (totalScore >= 60 ? "Medium" : "Low")
  };
}
