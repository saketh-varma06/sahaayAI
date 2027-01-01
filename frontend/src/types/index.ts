export interface StudentProfile {
  name: string;
  state: string;
  district?: string;
  education_level: string;
  course: string;
  year_of_study: string;
  institution_type?: string;
  income: number;
  category?: string;
  academic_percentage: number;
  gender: string;
  disability_status?: string;
}

export interface DocumentRequirement {
  id: string;
  name: string;
  status: 'Required' | 'Optional' | 'Needs Verification';
  notes?: string;
}

export interface MatchScoreBreakdownItem {
  points: number;
  max: number;
  label: string;
}

export interface MatchScoreBreakdown {
  course_score: MatchScoreBreakdownItem;
  income_score: MatchScoreBreakdownItem;
  state_score: MatchScoreBreakdownItem;
  education_score: MatchScoreBreakdownItem;
  academic_score: MatchScoreBreakdownItem;
  deadline_score: MatchScoreBreakdownItem;
}

export interface Scholarship {
  id: string;
  name: string;
  provider: string;
  state: string;
  education_level: string;
  course: string;
  target_years: string[];
  income_limit: number;
  income_limit_display: string;
  minimum_percentage: number;
  categories: string[];
  gender: string;
  benefit: string;
  deadline: string;
  days_remaining: number;
  urgency: 'closing_soon' | 'closing_this_month' | 'plenty_of_time';
  required_documents: DocumentRequirement[];
  eligibility: string;
  application_url: string;
  source: string;
  verification_status: string;
  confidence_rating: string;
  important_conditions: string[];
  application_process: string[];
  // Match computed fields
  match_score?: number;
  match_tier?: string;
  match_breakdown?: MatchScoreBreakdown;
  match_reasons?: string[];
  match_cautions?: string[];
  match_confidence?: string;
}

export interface ChecklistItem {
  id: string;
  name: string;
  status: 'Required' | 'Optional' | 'Needs Verification';
  notes?: string;
  is_completed: boolean;
  uploaded_file_name?: string;
}

export interface MandanaReasoning {
  lean: string;
  tension: string;
  take: string;
  confidence: string;
  confidence_level: 'High' | 'Medium' | 'Low';
  ask: string;
  pipeline_stage?: 'RETRIEVE' | 'ANALYZE' | 'MANDANA REASONING' | 'RECOMMEND';
  model_provider?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  scholarships?: Scholarship[];
  mandana_reasoning?: MandanaReasoning;
  missing_fields?: string[];
  confidence?: string;
  source?: string;
  next_step?: string;
  is_loading?: boolean;
}

export interface DocumentCitation {
  page: number;
  section: string;
  quote: string;
}

export interface DocumentAnalysis {
  document_name: string;
  document_type: string;
  scholarship_name: string;
  issuing_authority: string;
  income_limit: string;
  deadline: string;
  eligibility_summary: string;
  required_documents: string[];
  application_procedure: string;
  page_count: number;
  extracted_citations: DocumentCitation[];
  confidence: string;
  verification_status: string;
}

export type SupportedLanguage = 'en' | 'te' | 'hi';

// ==========================================
// SAHAAYAI LEARN & PATH TYPES
// ==========================================

export interface PathwayRoute {
  id?: string;
  name: string;
  description: string;
  duration_label?: string;
  possible_outcomes?: string[];
  important_to_verify?: string[];
}

export interface Pathway {
  id: string;
  stage: 'after_10' | 'after_12';
  stream_code: string;
  name: string;
  subtitle?: string;
  description?: string;
  category?: string;
  focus?: string;
  subjects: string[];
  suitable_for: string[];
  possible_courses: string[];
  possible_careers: string[];
  entrance_exams: string[];
  skills: string[];
  learning_style?: string;
  duration_label?: string;
  duration_info?: string;
  routes?: PathwayRoute[];
  related_scholarship_ids?: string[];
  important_to_verify?: string[];
  source?: string;
  sources?: string[];
  verification_status: string;
}

export interface Career {
  id: string;
  name: string;
  category: string;
  what_they_do: string;
  relevant_subjects: string[];
  suggested_courses: string[];
  pathways: string[];
  skills_required: string[];
  work_environments: string[];
  beginner_activities: string[];
  possible_higher_studies: string[];
  related_scholarship_ids: string[];
  reality_check: string;
  salary_disclaimer?: string;
  education_routes?: string[] | Array<{
    route_name: string;
    path: string;
    suitability?: string;
    duration?: string;
    important_to_verify?: string;
  }> | any[];
  source: string;
  verification_status: string;
}

export interface SubjectUnit {
  unit_id?: string;
  name: string;
  topics: string[];
  objectives: string[];
  summary: string;
  example: string;
  practice_task: string;
}

export interface Subject {
  id: string;
  name: string;
  level: 'class_10' | 'class_11' | 'class_12' | 'foundation' | 'intermediate' | string;
  stream_code: string;
  category: string;
  overview: string;
  units: SubjectUnit[];
  estimated_difficulty?: string;
  source?: string;
  verification_status: string;
}

export interface QuizQuestion {
  id: string;
  subject_id: string;
  subject?: string;
  subject_name?: string;
  level: string;
  type?: 'mcq' | 'true_false' | string;
  question: string;
  options: string[];
  correct_answer: string;
  explanation: string;
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | string;
  translations?: Record<string, {
    question: string;
    options?: string[];
    explanation?: string;
  }>;
}

export interface QuizResult {
  score: number;
  total_questions: number;
  accuracy_percentage: number;
  feedback_message: string;
  topics_understood: string[];
  topics_to_revise: string[];
  question_details: Array<{
    question_id: string;
    question: string;
    user_answer: string;
    correct_answer: string;
    is_correct: boolean;
    explanation: string;
    topic: string;
  }>;
  recommended_next_task: string;
  disclaimer: string;
}

export interface PracticeTask {
  id: string;
  title: string;
  subject: string;
  level: string;
  task_type?: string;
  estimated_time: string;
  required_materials: string | string[];
  difficulty: string;
  instructions: string[];
  submission_method: string;
  evaluation_criteria: string | string[];
  verification_status: string;
  is_completed?: boolean;
}

export interface LearningGoal {
  id: string;
  title: string;
  category: 'subject' | 'quiz' | 'career' | 'scholarship' | 'project';
  target_date: string;
  is_completed: boolean;
  status: 'active' | 'completed' | 'paused';
}

export interface LearningPlan {
  career_goal: string;
  current_stage: string;
  selected_pathway: string;
  subjects_studied: string[];
  weekly_goals: LearningGoal[];
  quiz_history: Array<{
    subject: string;
    score: number;
    total: number;
    date: string;
    accuracy: number;
  }>;
  roadmap_step: number;
}

