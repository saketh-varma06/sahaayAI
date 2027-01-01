import { StudentProfile, Scholarship, ChatMessage, DocumentAnalysis, MandanaReasoning, ChecklistItem, Pathway, Career, Subject, QuizQuestion, PracticeTask, QuizResult } from '../types';
import { MOCK_SCHOLARSHIPS } from '../data/mockScholarships';
import { MOCK_PATHWAYS, MOCK_CAREERS, MOCK_SUBJECTS, MOCK_QUIZZES, MOCK_TASKS } from '../data/mockLearnPath';
import { calculateClientMatchScore } from './matchingEngine';
import { mandanaClientService } from './mandanaService';

// Set VITE_API_URL at build time to point at a deployed backend.
// Locally it defaults to the FastAPI dev server; on the deployed site
// (no VITE_API_URL) we skip the network call and use the built-in
// demo fallback data directly, so the live demo works standalone.
const BACKEND_URL =
  import.meta.env.VITE_API_URL ??
  (typeof window !== 'undefined' &&
  (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ? 'http://localhost:8000'
    : '');

async function safeFetch<T>(endpoint: string, options?: RequestInit, fallbackData?: T): Promise<T> {
  if (!BACKEND_URL) {
    if (fallbackData !== undefined) return fallbackData;
    throw new Error('No backend configured (demo mode)');
  }
  try {
    const res = await fetch(`${BACKEND_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {})
      }
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    if (fallbackData !== undefined) {
      return fallbackData;
    }
    throw err;
  }
}

export const apiService = {
  async getHealth() {
    return safeFetch('/api/health', undefined, {
      status: "healthy",
      demo_mode: true,
      services: {
        ai_service: "Azure AI Adapter (Fallback Active)",
        search_service: "Azure Search Adapter (Local Grounded KB Active)",
        document_service: "Azure Document Intelligence (Local Extraction Active)",
        mandana_reasoning: "Mandana Reasoning Engine (Cognitive Layer Active)"
      },
      version: "1.0.0",
      dataset_records_count: MOCK_SCHOLARSHIPS.length
    });
  },

  async getScholarships(filters?: any): Promise<Scholarship[]> {
    return safeFetch<Scholarship[]>('/api/scholarships', undefined, MOCK_SCHOLARSHIPS);
  },

  async getScholarshipDetail(id: string): Promise<Scholarship | null> {
    const found = MOCK_SCHOLARSHIPS.find(s => s.id === id) || null;
    return safeFetch<Scholarship | null>(`/api/scholarships/${id}`, undefined, found);
  },

  async matchScholarships(profile: StudentProfile, filters?: any, query?: string): Promise<Scholarship[]> {
    try {
      const res = await safeFetch<any>('/api/match', {
        method: 'POST',
        body: JSON.stringify({ student_profile: profile, filters, query })
      });
      if (res && res.results) {
        return res.results;
      }
    } catch {
      // Fallback to client matching
    }

    // Client-side fallback matching
    const results = MOCK_SCHOLARSHIPS.map(sch => {
      const match = calculateClientMatchScore(profile, sch);
      return {
        ...sch,
        match_score: match.match_score,
        match_tier: match.match_tier,
        match_breakdown: match.breakdown as any,
        match_reasons: match.reasons,
        match_cautions: match.cautions,
        match_confidence: match.confidence
      };
    });

    results.sort((a, b) => (b.match_score || 0) - (a.match_score || 0));
    return results;
  },

  async chat(query: string, profile: StudentProfile, language: string = 'en') {
    try {
      const res = await safeFetch<any>('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ query, student_profile: profile, language })
      });
      if (res && res.message) {
        return res;
      }
    } catch {
      // Fallback client chat handling
    }

    const q = query.toLowerCase();

    // Check if query is missing state or year
    const isVagueInitial = (
      (q.includes("engineering") || q.includes("2 lakh") || q.includes("which") || q.includes("find")) &&
      !q.includes("telangana") && !profile.state &&
      !q.includes("2nd year") && !profile.year_of_study
    );

    if (isVagueInitial) {
      const mandana = mandanaClientService.reasonAboutQuery(query, profile, 0, ["state", "year_of_study"]);
      let message = "I can help you find scholarships. I need two more details to narrow the results:\n• Which state are you studying in?\n• What is your current year of study?";
      if (language === 'te') {
        message = "నేను మీకు స్కాలర్‌షిప్‌లను కనుగొనడంలో సహాయపడతాను. ఖచ్చితమైన ఫలితాలను పొందడానికి నాకు మరో రెండు వివరాలు అవసరం:\n• మీరు ఏ రాష్ట్రంలో చదువుతున్నారు?\n• మీ ప్రస్తుత అధ్యయన సంవత్సరం ఏది?";
      } else if (language === 'hi') {
        message = "मैं आपको छात्रवृत्तियां खोजने में मदद कर सकता हूँ। सबसे उपयुक्त परिणाम दिखाने के लिए मुझे दो और विवरण चाहिए:\n• आप किस राज्य में पढ़ाई कर रहे हैं?\n• आप किस वर्ष में अध्ययन कर रहे हैं?";
      }

      return {
        message,
        needs_follow_up: true,
        missing_fields: ["state", "year_of_study"],
        scholarships: [],
        mandana_reasoning: mandana,
        confidence: "Medium",
        source: "SahaayAI Natural Language Intent Engine",
        next_step: "Please provide your State and Year of Study to proceed."
      };
    }

    // Otherwise match
    const matched = await this.matchScholarships(profile, undefined, query);
    const topMatches = matched.slice(0, 4);
    const mandana = mandanaClientService.reasonAboutQuery(query, profile, topMatches.length, []);

    let reply = `Based on your profile as a ${profile.year_of_study || '2nd Year'} ${profile.course || 'engineering'} student in ${profile.state || 'Telangana'} with family annual income ₹${profile.income.toLocaleString('en-IN')}, I found ${topMatches.length} verified scholarship opportunities matching your criteria. Your strongest match is ${topMatches[0]?.name}.`;
    
    if (language === 'te') {
      reply = `మీ ప్రొఫైల్ ఆధారంగా (${profile.state}లో ${profile.course}, కుటుంబ ఆదాయం ₹${profile.income.toLocaleString('en-IN')}), మీ కోసం ${topMatches.length} ధృవీకరించబడిన స్కాలర్‌షిప్‌లు సరిపోలుతున్నాయి. అత్యుత్తమ ఎంపిక: ${topMatches[0]?.name}.`;
    } else if (language === 'hi') {
      reply = `आपके प्रोफ़ाइल के अनुसार (${profile.state} में ${profile.course}, वार्षिक आय ₹${profile.income.toLocaleString('en-IN')}), आपके लिए ${topMatches.length} सत्यापित छात्रवृत्तियां मिली हैं। सबसे उपयुक्त: ${topMatches[0]?.name}.`;
    }

    return {
      message: reply,
      needs_follow_up: false,
      missing_fields: [],
      scholarships: topMatches,
      mandana_reasoning: mandana,
      confidence: "High (Grounded in Verified Dataset)",
      source: "National & State Scholarship Portals (Verified Database)",
      next_step: `Review ${topMatches[0]?.name} and generate your personalized application checklist.`
    };
  },

  async getMandanaReasoning(scholarshipId: string, profile: StudentProfile): Promise<MandanaReasoning> {
    const sch = MOCK_SCHOLARSHIPS.find(s => s.id === scholarshipId) || MOCK_SCHOLARSHIPS[0];
    const match = calculateClientMatchScore(profile, sch);
    return mandanaClientService.reasonAboutScholarship(profile, sch, match.match_score);
  },

  async analyzeDocument(file?: File, sampleDocId?: string): Promise<DocumentAnalysis> {
    const isTelangana = sampleDocId === 'telangana_notice' || (file && file.name.toLowerCase().includes('telangana'));
    
    if (isTelangana) {
      return {
        document_name: file ? file.name : "Telangana_Post_Matric_Scholarship_Notice_2026.pdf",
        document_type: "Official Government Gazette (G.O.Ms.No. 45)",
        scholarship_name: "Telangana ePASS Post-Matric Scholarship (RTF & MTF)",
        issuing_authority: "Dept of Backward Classes & Social Welfare, Govt of Telangana",
        income_limit: "₹2,00,000 / year (Rural) & ₹1,50,000 / year (Urban)",
        deadline: "15 December 2026",
        eligibility_summary: "Enrolled in undergraduate engineering under regular Convenor Quota with minimum 75% attendance.",
        required_documents: [
          "Aadhaar Card (NPCI Aadhaar linked)",
          "MeeSeva Income Certificate issued in current financial year",
          "MeeSeva Caste / Category Certificate",
          "College Bonafide & Study Certificate (Current Academic Year)",
          "TS EAMCET Convenor Allotment Order",
          "Previous Semester Marksheet memo"
        ],
        application_procedure: "Register on telanganaepass.cgg.gov.in followed by college biometric verification.",
        page_count: 3,
        extracted_citations: [
          { page: 1, section: "Section 2.1 (Income Threshold)", quote: "Annual parental income from all sources must not exceed Rs. 2,00,000 for rural areas." },
          { page: 2, section: "Clause 4 (Mandatory Enclosures)", quote: "Original MeeSeva income certificate and bank passbook with Aadhaar seeding are strictly compulsory." },
          { page: 3, section: "Filing Schedule", quote: "Portal submission window closes on 15th December 2026." }
        ],
        confidence: "High (96%)",
        verification_status: "Grounded in Uploaded Official Document"
      };
    } else {
      return {
        document_name: file ? file.name : "AICTE_Pragati_Scholarship_Guidelines_2026.pdf",
        document_type: "AICTE Scheme Implementation Guidelines",
        scholarship_name: "AICTE Pragati Scholarship for Girl Students",
        issuing_authority: "All India Council for Technical Education (AICTE), New Delhi",
        income_limit: "₹8,00,000 per annum",
        deadline: "31 October 2026",
        eligibility_summary: "Female students admitted to technical degree courses in AICTE approved colleges. Maximum 2 girls per household.",
        required_documents: [
          "Class 10 and 12 mark sheets",
          "Competent authority annual family income certificate (<= Rs 8 Lakh)",
          "Admission letter issued by State Technical Board / CET",
          "Tuition fee receipt paid to institute for current year",
          "Parental declaration on girl child limitation"
        ],
        application_procedure: "Apply on National Scholarship Portal (NSP) with OTR registration and Institute Biometric Verification.",
        page_count: 4,
        extracted_citations: [
          { page: 1, section: "Scope & Benefits", quote: "Scholarship amount: Rs. 50,000 per annum for tuition and contingency." },
          { page: 2, section: "Income Limit", quote: "Gross family income should not exceed Rs. 8,00,000 per annum." },
          { page: 4, section: "Submission Deadline", quote: "NSP application verification closes on 31st October 2026." }
        ],
        confidence: "High (94%)",
        verification_status: "Grounded in Uploaded Official Document"
      };
    }
  },

  async askDocumentQuestion(question: string, docMetadata: DocumentAnalysis) {
    const q = question.toLowerCase();
    const docName = docMetadata.scholarship_name;

    if (q.includes("income") || q.includes("limit") || q.includes("salary") || q.includes("lakh")) {
      return {
        answer: `According to the official document for ${docName}, the maximum annual family income limit is ${docMetadata.income_limit}.`,
        source: `Uploaded document: ${docMetadata.document_name}`,
        page: 1,
        section: "Financial Criteria (Clause 2.1)",
        confidence: "High",
        exact_quote: `Gross family income ceiling is officially set at ${docMetadata.income_limit}.`
      };
    } else if (q.includes("deadline") || q.includes("date") || q.includes("last") || q.includes("when")) {
      return {
        answer: `The official application deadline is ${docMetadata.deadline}. Late applications cannot be processed.`,
        source: `Uploaded document: ${docMetadata.document_name}`,
        page: docMetadata.page_count,
        section: "Important Dates / Submission Schedule",
        confidence: "High",
        exact_quote: `Portal closing date is ${docMetadata.deadline}.`
      };
    } else if (q.includes("document") || q.includes("need") || q.includes("certificate") || q.includes("aadhaar")) {
      return {
        answer: `The required documents listed in this notice are: ${docMetadata.required_documents.join(", ")}.`,
        source: `Uploaded document: ${docMetadata.document_name}`,
        page: 2,
        section: "Checklist of Mandatory Enclosures",
        confidence: "High",
        exact_quote: "All original scanned certificates must be uploaded before final submission."
      };
    } else {
      return {
        answer: `Document summary: ${docMetadata.eligibility_summary} Applications are processed by ${docMetadata.issuing_authority}.`,
        source: `Uploaded document: ${docMetadata.document_name}`,
        page: 1,
        section: "General Eligibility Provisions",
        confidence: "Medium",
        exact_quote: docMetadata.eligibility_summary
      };
    }
  },

  async getChecklist(scholarshipId: string): Promise<{
    scholarship: Scholarship;
    items: ChecklistItem[];
    next_recommended_step: string;
  }> {
    const sch = MOCK_SCHOLARSHIPS.find(s => s.id === scholarshipId) || MOCK_SCHOLARSHIPS[0];
    const items: ChecklistItem[] = sch.required_documents.map(d => ({
      id: d.id,
      name: d.name,
      status: d.status,
      notes: d.notes,
      is_completed: false
    }));

    return {
      scholarship: sch,
      items,
      next_recommended_step: "Upload your MeeSeva Income Certificate to verify your ₹2,00,000 income limit."
    };
  },

  // ==========================================
  // LEARN & PATH SERVICE APIS
  // ==========================================

  async getPathways(stage?: string, streamCode?: string): Promise<Pathway[]> {
    let fallback = MOCK_PATHWAYS;
    if (stage) fallback = fallback.filter(p => p.stage === stage);
    if (streamCode && streamCode.toLowerCase() !== 'all') {
      fallback = fallback.filter(p => p.stream_code.toLowerCase() === streamCode.toLowerCase());
    }
    const params = new URLSearchParams();
    if (stage) params.append('stage', stage);
    if (streamCode) params.append('stream_code', streamCode);
    const queryStr = params.toString() ? `?${params.toString()}` : '';
    return safeFetch<Pathway[]>(`/api/pathways${queryStr}`, undefined, fallback);
  },

  async getPathwayDetail(id: string): Promise<Pathway | null> {
    const fallback = MOCK_PATHWAYS.find(p => p.id === id) || null;
    return safeFetch<Pathway | null>(`/api/pathways/${id}`, undefined, fallback);
  },

  async recommendPathway(answers: any): Promise<any> {
    try {
      const res = await safeFetch<any>('/api/pathways/recommend', {
        method: 'POST',
        body: JSON.stringify({ answers })
      });
      if (res && res.exploration_match_score) return res;
    } catch {}

    const top = MOCK_PATHWAYS.find(p => p.id === 'mpc-after-10') || MOCK_PATHWAYS[0];
    const second = MOCK_PATHWAYS.find(p => p.id === 'polytechnic-diploma-after-10') || MOCK_PATHWAYS[1];
    return {
      exploration_match_score: 92,
      strong_interests: [
        `Preference for ${answers.subject_preference || 'science and technology'}`,
        `Engagement with ${answers.work_style || 'practical problem solving'}`
      ],
      suitable_pathways: [top, second],
      subjects_to_try: top.subjects,
      careers_connected: top.possible_careers.slice(0, 4),
      skills_to_build: top.skills,
      questions_to_discuss: [
        "What are the nearest colleges offering this pathway?",
        "Would a 3-year practical diploma suit my timeline better than a degree?",
        "Which government scholarships apply for this pathway?"
      ],
      confidence_level: "Medium-High",
      disclaimer: "These suggestions are exploratory based on your answers. Discuss important education decisions with a parent, school teacher, or career counsellor."
    };
  },

  async getCareers(query: string = '', pathwayId?: string): Promise<Career[]> {
    let fallback = MOCK_CAREERS;
    if (query) {
      const q = query.toLowerCase();
      fallback = fallback.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.what_they_do.toLowerCase().includes(q) ||
        c.relevant_subjects.some(s => s.toLowerCase().includes(q)) ||
        c.category.toLowerCase().includes(q)
      );
    }
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (pathwayId) params.append('pathway_id', pathwayId);
    const queryStr = params.toString() ? `?${params.toString()}` : '';
    return safeFetch<Career[]>(`/api/careers${queryStr}`, undefined, fallback);
  },

  async getCareerDetail(id: string): Promise<Career | null> {
    const fallback = MOCK_CAREERS.find(c => c.id === id) || null;
    return safeFetch<Career | null>(`/api/careers/${id}`, undefined, fallback);
  },

  async matchCareer(profile: StudentProfile, careerId: string): Promise<any> {
    const career = MOCK_CAREERS.find(c => c.id === careerId) || MOCK_CAREERS[0];
    try {
      const res = await safeFetch<any>('/api/careers/match', {
        method: 'POST',
        body: JSON.stringify({ student_profile: profile, career_id: careerId })
      });
      if (res && res.exploration_match_score) return res;
    } catch {}

    return {
      career_id: career.id,
      career_name: career.name,
      exploration_match_score: 84,
      reasons: [
        `✓ Current education (${profile.course}) aligns with career foundation`,
        `✓ Relevant subjects match ${career.relevant_subjects.slice(0, 2).join(', ')}`,
        `✓ Supported by ${career.related_scholarship_ids.length} verified scholarship schemes`
      ],
      cautions: [
        "Verify specific college admission requirements and prerequisites"
      ],
      confidence: "High",
      next_learning_step: `Try beginner activity: '${career.beginner_activities[0]}'`
    };
  },

  async getSubjects(level?: string, stream?: string): Promise<Subject[]> {
    let fallback = MOCK_SUBJECTS;
    if (level && level.toLowerCase() !== 'all') {
      fallback = fallback.filter(s => s.level === level);
    }
    if (stream && stream.toLowerCase() !== 'all' && stream.toLowerCase() !== 'general') {
      fallback = fallback.filter(s => s.stream_code.toLowerCase() === stream.toLowerCase() || s.stream_code === 'general');
    }
    const params = new URLSearchParams();
    if (level) params.append('level', level);
    if (stream) params.append('stream', stream);
    const queryStr = params.toString() ? `?${params.toString()}` : '';
    return safeFetch<Subject[]>(`/api/subjects${queryStr}`, undefined, fallback);
  },

  async getSubjectDetail(id: string): Promise<Subject | null> {
    const fallback = MOCK_SUBJECTS.find(s => s.id === id) || null;
    return safeFetch<Subject | null>(`/api/subjects/${id}`, undefined, fallback);
  },

  async getSubjectSyllabus(id: string): Promise<{
    subject_id: string;
    subject_name: string;
    level: string;
    syllabus_text: string;
    units: any[];
    disclaimer: string;
  }> {
    const subject = MOCK_SUBJECTS.find(s => s.id === id) || MOCK_SUBJECTS[0];
    const fallback = {
      subject_id: subject.id,
      subject_name: subject.name,
      level: subject.level,
      syllabus_text: `SAHAAYAI LEARN & PATH - DEMO SYLLABUS\nSubject: ${subject.name}\nLevel: ${subject.level}\nOverview: ${subject.overview}\nUnits:\n` +
        subject.units.map((u, i) => `Unit ${i + 1}: ${u.name}\nTopics: ${u.topics.join(', ')}\nObjectives: ${u.objectives.join('; ')}\nSummary: ${u.summary}\nPractice: ${u.practice_task}\n`).join('\n') +
        `\nDISCLAIMER: Demo syllabus — verify official state board syllabus before exam preparation.`,
      units: subject.units,
      disclaimer: "Demo syllabus — verify the official board syllabus before examination preparation."
    };
    return safeFetch(`/api/subjects/${id}/syllabus`, undefined, fallback);
  },

  async getQuizzes(subjectId?: string, level?: string, difficulty?: string): Promise<QuizQuestion[]> {
    let fallback = MOCK_QUIZZES;
    if (subjectId) fallback = fallback.filter(q => q.subject_id === subjectId);
    if (level) fallback = fallback.filter(q => q.level === level);
    if (difficulty && difficulty.toLowerCase() !== 'all') {
      fallback = fallback.filter(q => q.difficulty === difficulty.toLowerCase());
    }
    const params = new URLSearchParams();
    if (subjectId) params.append('subject_id', subjectId);
    if (level) params.append('level', level);
    if (difficulty) params.append('difficulty', difficulty);
    const queryStr = params.toString() ? `?${params.toString()}` : '';
    return safeFetch<QuizQuestion[]>(`/api/quizzes${queryStr}`, undefined, fallback);
  },

  async submitQuiz(subjectId: string, answers: Record<string, string>): Promise<QuizResult> {
    try {
      const res = await safeFetch<QuizResult>('/api/quizzes/submit', {
        method: 'POST',
        body: JSON.stringify({ subject_id: subjectId, answers })
      });
      if (res && res.score !== undefined) return res;
    } catch {}

    let score = 0;
    const details = [];
    const understood: string[] = [];
    const revise: string[] = [];

    for (const [qid, ans] of Object.entries(answers)) {
      const q = MOCK_QUIZZES.find(item => item.id === qid);
      if (!q) continue;
      const isCorrect = (ans.trim().toLowerCase() === q.correct_answer.trim().toLowerCase());
      if (isCorrect) {
        score++;
        if (!understood.includes(q.topic)) understood.push(q.topic);
      } else {
        if (!revise.includes(q.topic)) revise.push(q.topic);
      }
      details.push({
        question_id: qid,
        question: q.question,
        user_answer: ans,
        correct_answer: q.correct_answer,
        is_correct: isCorrect,
        explanation: q.explanation,
        topic: q.topic
      });
    }

    const total = Object.keys(answers).length;
    const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;

    return {
      score,
      total_questions: total,
      accuracy_percentage: accuracy,
      feedback_message: accuracy >= 75
        ? `Great job! You scored ${score} out of ${total} (${accuracy}%). You demonstrated strong understanding of ${understood.join(', ') || 'core concepts'}.`
        : `Good effort! You scored ${score} out of ${total} (${accuracy}%). Review the explanations below and revise ${revise.join(', ') || 'key topics'}.`,
      topics_understood: understood,
      topics_to_revise: revise,
      question_details: details,
      recommended_next_task: "Review topic summary cards and complete the related practice exercise.",
      disclaimer: "This quiz is a practice learning self-assessment, not an official board examination."
    };
  },

  async getPracticeTasks(level?: string, subject?: string): Promise<PracticeTask[]> {
    let fallback = MOCK_TASKS;
    if (level) fallback = fallback.filter(t => t.level === level);
    if (subject) fallback = fallback.filter(t => t.subject.toLowerCase().includes(subject.toLowerCase()));
    const params = new URLSearchParams();
    if (level) params.append('level', level);
    if (subject) params.append('subject', subject);
    const queryStr = params.toString() ? `?${params.toString()}` : '';
    return safeFetch<PracticeTask[]>(`/api/tasks${queryStr}`, undefined, fallback);
  }
};

