import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  StudentProfile,
  Scholarship,
  ChecklistItem,
  ChatMessage,
  SupportedLanguage,
  Pathway,
  Career,
  Subject,
  LearningGoal,
  LearningPlan
} from '../types';
import { DEMO_STUDENT_PROFILE, MOCK_SCHOLARSHIPS } from '../data/mockScholarships';
import { MOCK_PATHWAYS, MOCK_CAREERS, MOCK_SUBJECTS } from '../data/mockLearnPath';
import { translations } from '../i18n/translations';
import { apiService } from '../services/api';

interface ChecklistProgress {
  total: number;
  completed: number;
  percentage: number;
}

interface Reminder {
  scholarshipId: string;
  title: string;
  daysLeft: number;
  addedAt: string;
}

interface AppContextType {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  language: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: typeof translations.en;
  studentProfile: StudentProfile;
  updateProfile: (profile: Partial<StudentProfile>) => void;
  resetToAnanyaProfile: () => void;
  selectedScholarship: Scholarship | null;
  setSelectedScholarship: (sch: Scholarship | null) => void;
  isDetailModalOpen: boolean;
  setIsDetailModalOpen: (open: boolean) => void;
  isProfileModalOpen: boolean;
  setIsProfileModalOpen: (open: boolean) => void;
  isDemoTourOpen: boolean;
  setIsDemoTourOpen: (open: boolean) => void;
  checklistScholarship: Scholarship;
  checklistItems: ChecklistItem[];
  toggleChecklistItem: (id: string) => void;
  simulateUploadDocument: (id: string, fileName?: string) => void;
  checklistProgress: ChecklistProgress;
  addScholarshipToChecklist: (sch: Scholarship) => void;
  savedScholarshipIds: string[];
  toggleSaveScholarship: (id: string) => void;
  chatMessages: ChatMessage[];
  sendUserMessage: (text: string) => Promise<void>;
  isChatLoading: boolean;
  reminders: Reminder[];
  addReminder: (scholarshipId: string, title: string, daysLeft: number) => void;
  hasReminder: (scholarshipId: string) => boolean;

  // Learn & Path State
  selectedPathway: Pathway | null;
  setSelectedPathway: (p: Pathway | null) => void;
  selectedCareer: Career | null;
  setSelectedCareer: (c: Career | null) => void;
  selectedSubject: Subject | null;
  setSelectedSubject: (s: Subject | null) => void;
  learningPlan: LearningPlan;
  addGoal: (title: string, category: LearningGoal['category'], targetDate: string) => void;
  toggleGoal: (id: string) => void;
  removeGoal: (id: string) => void;
  recordQuizScore: (subject: string, score: number, total: number) => void;
  updateLearningStage: (stage: string, pathway?: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<string>('landing');
  const [language, setLanguage] = useState<SupportedLanguage>('en');
  const [studentProfile, setStudentProfile] = useState<StudentProfile>(DEMO_STUDENT_PROFILE);
  const [selectedScholarship, setSelectedScholarship] = useState<Scholarship | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState<boolean>(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState<boolean>(false);
  const [isDemoTourOpen, setIsDemoTourOpen] = useState<boolean>(false);

  // Active checklist scholarship (defaults to Telangana ePASS for Ananya)
  const [checklistScholarship, setChecklistScholarship] = useState<Scholarship>(MOCK_SCHOLARSHIPS[0]);
  const [checklistItems, setChecklistItems] = useState<ChecklistItem[]>(() => {
    return MOCK_SCHOLARSHIPS[0].required_documents.map((d, index) => ({
      id: d.id,
      name: d.name,
      status: d.status,
      notes: d.notes,
      is_completed: index < 2 // 2 documents pre-marked for realistic demo progress
    }));
  });

  const [savedScholarshipIds, setSavedScholarshipIds] = useState<string[]>([
    'telangana-epass-postmatric',
    'aicte-pragati-girls'
  ]);

  const [reminders, setReminders] = useState<Reminder[]>([
    {
      scholarshipId: 'siemens-scholarship-program',
      title: 'Siemens Scholarship Deadline',
      daysLeft: 5,
      addedAt: '2026-10-07'
    }
  ]);

  // Learn & Path State
  const [selectedPathway, setSelectedPathway] = useState<Pathway | null>(MOCK_PATHWAYS[0]);
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(MOCK_CAREERS[0]);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(MOCK_SUBJECTS[0]);

  const [learningPlan, setLearningPlan] = useState<LearningPlan>({
    career_goal: "Software Developer",
    current_stage: "Class 10 completed",
    selected_pathway: "MPC (Mathematics, Physics, Chemistry)",
    subjects_studied: [
      "Class 10 Mathematics",
      "Class 10 General Science",
      "MPC Mathematics"
    ],
    weekly_goals: [
      {
        id: "goal-1",
        title: "Complete Mathematics: Linear Equations",
        category: "subject",
        target_date: "2026-10-14",
        is_completed: true,
        status: "completed"
      },
      {
        id: "goal-2",
        title: "Take Physics: Motion quiz",
        category: "quiz",
        target_date: "2026-10-15",
        is_completed: true,
        status: "completed"
      },
      {
        id: "goal-3",
        title: "Read Computer Science career roadmap",
        category: "career",
        target_date: "2026-10-16",
        is_completed: false,
        status: "active"
      },
      {
        id: "goal-4",
        title: "Upload income certificate for Telangana ePASS",
        category: "scholarship",
        target_date: "2026-10-18",
        is_completed: false,
        status: "active"
      },
      {
        id: "goal-5",
        title: "Explore Polytechnic Diploma alternatives",
        category: "career",
        target_date: "2026-10-20",
        is_completed: false,
        status: "active"
      }
    ],
    quiz_history: [
      { subject: "Class 10 Mathematics", score: 8, total: 10, date: "2026-10-06", accuracy: 80 },
      { subject: "MPC Physics", score: 7, total: 10, date: "2026-10-07", accuracy: 70 }
    ],
    roadmap_step: 3
  });

  const addGoal = (title: string, category: LearningGoal['category'], targetDate: string) => {
    const newGoal: LearningGoal = {
      id: `goal-${Date.now()}`,
      title,
      category,
      target_date: targetDate || new Date().toISOString().split('T')[0],
      is_completed: false,
      status: 'active'
    };
    setLearningPlan(prev => ({
      ...prev,
      weekly_goals: [newGoal, ...prev.weekly_goals]
    }));
  };

  const toggleGoal = (id: string) => {
    setLearningPlan(prev => ({
      ...prev,
      weekly_goals: prev.weekly_goals.map(g =>
        g.id === id ? { ...g, is_completed: !g.is_completed, status: !g.is_completed ? 'completed' : 'active' } : g
      )
    }));
  };

  const removeGoal = (id: string) => {
    setLearningPlan(prev => ({
      ...prev,
      weekly_goals: prev.weekly_goals.filter(g => g.id !== id)
    }));
  };

  const recordQuizScore = (subject: string, score: number, total: number) => {
    const accuracy = total > 0 ? Math.round((score / total) * 100) : 0;
    setLearningPlan(prev => ({
      ...prev,
      quiz_history: [
        {
          subject,
          score,
          total,
          date: new Date().toISOString().split('T')[0],
          accuracy
        },
        ...prev.quiz_history
      ]
    }));
  };

  const updateLearningStage = (stage: string, pathway?: string) => {
    setLearningPlan(prev => ({
      ...prev,
      current_stage: stage,
      selected_pathway: pathway || prev.selected_pathway
    }));
  };

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: "Hi Ananya! I’m SahaayAI 👋\n\nI’m here to help you discover verified scholarships, understand complex eligibility criteria, and create your personalized document checklist.\n\nWhat opportunity are you looking for today?",
      timestamp: 'Just now'
    }
  ]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  // Calculate checklist progress
  const totalItems = checklistItems.length;
  const completedItems = checklistItems.filter(i => i.is_completed).length;
  const checklistProgress: ChecklistProgress = {
    total: totalItems,
    completed: completedItems,
    percentage: totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0
  };

  const updateProfile = (profile: Partial<StudentProfile>) => {
    setStudentProfile(prev => ({ ...prev, ...profile }));
  };

  const resetToAnanyaProfile = () => {
    setStudentProfile(DEMO_STUDENT_PROFILE);
  };

  const addScholarshipToChecklist = (sch: Scholarship) => {
    setChecklistScholarship(sch);
    setChecklistItems(
      sch.required_documents.map(d => ({
        id: d.id,
        name: d.name,
        status: d.status,
        notes: d.notes,
        is_completed: false
      }))
    );
    setCurrentPage('checklist');
  };

  const toggleChecklistItem = (id: string) => {
    setChecklistItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, is_completed: !item.is_completed } : item
      )
    );
  };

  const simulateUploadDocument = (id: string, fileName?: string) => {
    const uploadedName = fileName || 'Uploaded_Document_Verified.pdf';
    setChecklistItems(prev =>
      prev.map(item =>
        item.id === id
          ? {
              ...item,
              is_completed: true,
              uploaded_file_name: uploadedName,
              status: 'Required'
            }
          : item
      )
    );
  };

  const toggleSaveScholarship = (id: string) => {
    setSavedScholarshipIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const addReminder = (scholarshipId: string, title: string, daysLeft: number) => {
    if (!reminders.some(r => r.scholarshipId === scholarshipId)) {
      setReminders(prev => [...prev, {
        scholarshipId,
        title,
        daysLeft,
        addedAt: new Date().toISOString().split('T')[0]
      }]);
    }
  };

  const hasReminder = (scholarshipId: string) => {
    return reminders.some(r => r.scholarshipId === scholarshipId);
  };

  const sendUserMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setIsChatLoading(true);

    try {
      const response = await apiService.chat(text, studentProfile, language);
      
      const assistantMsg: ChatMessage = {
        id: `asst-${Date.now()}`,
        sender: 'assistant',
        text: response.message,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        scholarships: response.scholarships,
        mandana_reasoning: response.mandana_reasoning,
        missing_fields: response.missing_fields,
        confidence: response.confidence,
        source: response.source,
        next_step: response.next_step
      };

      setChatMessages(prev => [...prev, assistantMsg]);
    } catch (err) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        sender: 'assistant',
        text: "I couldn't complete the search at this moment. Please verify your query or explore the verified knowledge base.",
        timestamp: 'Just now',
        confidence: 'Low'
      };
      setChatMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const t = translations[language] || translations.en;

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        language,
        setLanguage,
        t,
        studentProfile,
        updateProfile,
        resetToAnanyaProfile,
        selectedScholarship,
        setSelectedScholarship,
        isDetailModalOpen,
        setIsDetailModalOpen,
        isProfileModalOpen,
        setIsProfileModalOpen,
        isDemoTourOpen,
        setIsDemoTourOpen,
        checklistScholarship,
        checklistItems,
        toggleChecklistItem,
        simulateUploadDocument,
        checklistProgress,
        addScholarshipToChecklist,
        savedScholarshipIds,
        toggleSaveScholarship,
        chatMessages,
        sendUserMessage,
        isChatLoading,
        reminders,
        addReminder,
        hasReminder,

        // Learn & Path
        selectedPathway,
        setSelectedPathway,
        selectedCareer,
        setSelectedCareer,
        selectedSubject,
        setSelectedSubject,
        learningPlan,
        addGoal,
        toggleGoal,
        removeGoal,
        recordQuizScore,
        updateLearningStage
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};
