import { StudentProfile, Scholarship, MandanaReasoning } from '../types';

export class MandanaService {
  reasonAboutScholarship(
    profile: StudentProfile,
    scholarship: Scholarship,
    matchScore: number
  ): MandanaReasoning {
    const schName = scholarship.name;
    const schLimit = scholarship.income_limit;
    const schState = scholarship.state;

    // 1. LEAN
    let lean = "";
    if (matchScore >= 85) {
      lean = `You appear eligible based on your income (₹${profile.income.toLocaleString('en-IN')}) and current ${profile.course} enrollment in ${profile.state}. The criteria strongly support a successful application.`;
    } else if (matchScore >= 65) {
      lean = `You appear moderately eligible for '${schName}'. Core study stream and income brackets align, though verification of college quota is needed.`;
    } else {
      lean = `Eligibility for '${schName}' is conditional or marginal. You may need specific category concessions.`;
    }

    // 2. TENSION
    let tension = "";
    if (scholarship.id.includes("epass")) {
      tension = "Eligibility requires regular admission through TS EAMCET Convenor Quota; students admitted through Management/NRI Quota cannot claim RTF reimbursement. Additionally, your MeeSeva income certificate must be freshly issued for the current financial year.";
    } else if (scholarship.id.includes("pragati")) {
      tension = "AICTE Pragati is strictly reserved for female students in AICTE-approved institutions (maximum 2 daughters per household). College INO biometric authentication on NSP is mandatory.";
    } else if (scholarship.id.includes("siemens")) {
      tension = "Siemens exclusively funds students in Government or Govt-Aided engineering colleges; private unaided institutions are not covered.";
    } else {
      tension = "Deadlines and budget caps can close portals early; verify current year notifications on the official portal before submitting.";
    }

    // 3. TAKE
    let take = "";
    if (matchScore >= 85) {
      take = `Add '${schName}' to your checklist immediately. Request your updated Bonafide from your college office and keep your MeeSeva certificates ready before the deadline of ${scholarship.deadline}.`;
    } else {
      take = `Keep this on your watchlist, but prioritize higher-match state and national schemes first.`;
    }

    // 4. CONFIDENCE
    const confidenceLevel: 'High' | 'Medium' | 'Low' = matchScore >= 85 ? 'High' : (matchScore >= 65 ? 'Medium' : 'Low');
    const confidence = matchScore >= 85 ? "High (Verified Ground Truth)" : (matchScore >= 65 ? "Medium" : "Low (Unverified Edge Case)");

    // 5. ASK
    let ask = "";
    if (!profile.category) {
      ask = "Do you have an active Caste or EWS certificate issued by MeeSeva?";
    } else {
      ask = "Do you want me to generate your document readiness checklist for this scholarship next?";
    }

    return {
      lean,
      tension,
      take,
      confidence,
      confidence_level: confidenceLevel,
      ask,
      pipeline_stage: "RECOMMEND",
      model_provider: "Mandana AI Reasoning Layer (Local Grounded Fallback)"
    };
  }

  reasonAboutQuery(
    query: string,
    profile: StudentProfile,
    matchedCount: number,
    missingFields: string[]
  ): MandanaReasoning {
    if (missingFields.length > 0) {
      const fieldsStr = missingFields.join(" and ").replace("_", " ");
      return {
        lean: `The student inquiry is clear in intent but lacks crucial eligibility coordinates: ${fieldsStr}.`,
        tension: "Suggesting state-specific or year-restricted schemes without knowing domicile or academic year leads to false hopes and wasted application effort.",
        take: "Request the missing fields immediately before generating definitive scoring.",
        confidence: "Medium",
        confidence_level: "Medium",
        ask: `Could you share your ${fieldsStr}?`,
        pipeline_stage: "ANALYZE"
      };
    }

    return {
      lean: `The student is an eligible ${profile.year_of_study} ${profile.course} candidate in ${profile.state} with ₹${profile.income.toLocaleString('en-IN')} income, matching ${matchedCount} verified opportunities.`,
      tension: "Deadlines range between October and December. Students who fail to prepare MeeSeva certificates in advance frequently miss the portal closing date.",
      take: "Focus first on the highest matching opportunity, generate the verified checklist, and begin assembling required gazetted certificates.",
      confidence: "High",
      confidence_level: "High",
      ask: "Would you like me to open the document checklist or inspect required certificates?",
      pipeline_stage: "RECOMMEND"
    };
  }
}

export const mandanaClientService = new MandanaService();
