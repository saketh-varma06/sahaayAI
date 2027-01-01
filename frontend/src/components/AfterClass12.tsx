import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Briefcase, 
  GraduationCap, 
  Sparkles, 
  ArrowRight, 
  Compass, 
  ShieldAlert, 
  CheckCircle, 
  BookOpen, 
  Award, 
  Check, 
  ExternalLink,
  ChevronRight,
  Route,
  Layers,
  HelpCircle
} from 'lucide-react';

export const AfterClass12: React.FC = () => {
  const { 
    setCurrentPage, 
    setSelectedCareer, 
    addGoal, 
    studentProfile 
  } = useApp();

  const [selectedStream, setSelectedStream] = useState<'MPC' | 'BiPC' | 'MEC' | 'CEC' | 'Humanities' | 'Vocational' | 'Other'>('MPC');
  const [selectedCategoryIdx, setSelectedCategoryIdx] = useState<number>(0);

  // Categories data for each Class 12 stream
  const streamData: Record<string, Array<{
    name: string;
    description: string;
    courses: string[];
    subjects: string[];
    skills: string[];
    careers: string[];
    entranceExams: string[];
    eligibilityCheck: string[];
    relatedScholarships: string[];
  }>> = {
    MPC: [
      {
        name: "Engineering and Technology",
        description: "Four-year technical degree focusing on engineering principles, hardware, systems, and mechanics.",
        courses: ["B.Tech / B.E. (Mechanical, Civil, Electrical, ECE, Chemical)"],
        subjects: ["Advanced Mathematics", "Physics", "Chemistry", "Engineering Graphics"],
        skills: ["System design", "Analytical thinking", "CAD / Simulation", "Troubleshooting"],
        careers: ["Civil Engineer", "Mechanical Engineer", "Electrical Engineer", "Robotics Specialist"],
        entranceExams: ["JEE Main & Advanced", "State CETs (e.g. TG EAPCET, AP EAPCET)", "BITSAT", "VITEEE"],
        eligibilityCheck: ["Passed 10+2 with Physics, Maths & Chemistry", "Minimum 50-60% aggregate depending on institution", "Verify domicile certificates for state quota"],
        relatedScholarships: ["Telangana ePASS Post-Matric", "AICTE Pragati (for girls)", "Reliance Foundation Undergraduate"]
      },
      {
        name: "Computer Science and Software",
        description: "Focuses on software engineering, algorithm design, application building, and computing architectures.",
        courses: ["B.Tech Computer Science (CSE)", "BCA (Bachelor of Computer Applications)", "B.Sc. Computer Science"],
        subjects: ["Discrete Mathematics", "Programming Logic", "Computer Architecture", "Algorithms"],
        skills: ["Coding (Python/Java/C++)", "Data Structures", "Web / Mobile development", "Version control"],
        careers: ["Software Developer", "Full Stack Engineer", "Cloud Engineer", "Mobile App Developer"],
        entranceExams: ["JEE Main", "State EAPCETs", "CUET (for central universities)", "University-specific entrance"],
        eligibilityCheck: ["Mathematics compulsory at 10+2 level", "Check laptop or computer lab access requirements"],
        relatedScholarships: ["AICTE Pragati", "Siemens Scholarship", "Santoor Women's Scholarship"]
      },
      {
        name: "Data and Artificial Intelligence",
        description: "Specialized branch at the intersection of statistics, machine learning, and computational data processing.",
        courses: ["B.Tech AI & Data Science", "B.Sc. Data Analytics", "Integrated M.Sc. Data Science"],
        subjects: ["Linear Algebra", "Probability & Statistics", "Python Programming", "Machine Learning Fundamentals"],
        skills: ["Statistical reasoning", "Data visualization", "SQL & Database querying", "Model training"],
        careers: ["Data Analyst", "Machine Learning Engineer", "Business Intelligence Specialist"],
        entranceExams: ["State CETs", "JEE Main", "National Board entrance tests"],
        eligibilityCheck: ["Strong foundation in intermediate mathematics required"],
        relatedScholarships: ["Reliance Foundation Undergraduate", "Central Sector Scheme (CSSS)"]
      },
      {
        name: "Architecture and Design",
        description: "Blends mathematics, structural physics, aesthetic design, and space planning.",
        courses: ["B.Arch (Bachelor of Architecture)", "B.Des (Bachelor of Design)"],
        subjects: ["Mathematics", "Architectural Drawing", "Physics of Structures", "Visual Arts"],
        skills: ["Spatial visualization", "Freehand sketching", "3D Modeling", "Building regulations"],
        careers: ["Architect", "Urban Planner", "Interior Designer", "Landscape Designer"],
        entranceExams: ["NATA (National Aptitude Test in Architecture)", "JEE Main Paper 2", "UCEED"],
        eligibilityCheck: ["Physics, Chemistry, Maths mandatory for B.Arch with minimum 50%"],
        relatedScholarships: ["Post-Matric Scholarship Scheme", "State Merit Scholarships"]
      },
      {
        name: "Pure Sciences & Research",
        description: "Deep fundamental exploration of physical and mathematical phenomena for research and academia.",
        courses: ["B.Sc. (Hons) Physics / Mathematics / Chemistry", "Integrated M.Sc. (BS-MS)"],
        subjects: ["Classical Mechanics", "Quantum Concepts", "Advanced Calculus", "Organic Chemistry"],
        skills: ["Scientific method", "Laboratory experimentation", "Mathematical proofs"],
        careers: ["Research Scientist", "Lecturer / Professor", "Laboratory Analyst", "Meteorologist"],
        entranceExams: ["IISER IAT", "NEST", "CUET-UG"],
        eligibilityCheck: ["Minimum percentage in PCM; check university specific cutoffs"],
        relatedScholarships: ["INSPIRE Scholarship for Higher Education (SHE)", "State Post-Matric"]
      },
      {
        name: "Defence and Technical Services",
        description: "Technical commissioned officer and engineering roles in Indian Armed Forces.",
        courses: ["National Defence Academy (NDA - Army/Navy/Air Force wings)", "Technical Entry Scheme (TES)"],
        subjects: ["Physics", "Mathematics", "General Ability & English"],
        skills: ["Physical fitness", "Leadership", "Spatial orientation", "Quick decision making"],
        careers: ["Commissioned Military Officer", "Aeronautical Engineer (IAF)", "Naval Technical Officer"],
        entranceExams: ["NDA & NA Examination (UPSC)", "10+2 TES Interview (SSB)"],
        eligibilityCheck: ["Nationality, age brackets (typically 16.5 - 19.5 yrs), medical and eyesight standards"],
        relatedScholarships: ["Armed Forces Education Concessions", "State Ex-Servicemen Welfare"]
      },
      {
        name: "Commerce & Economics Pathways",
        description: "Analytical finance and economics pathways open to mathematics students.",
        courses: ["B.Sc. Economics", "B.Com Honours", "Actuarial Science Foundation"],
        subjects: ["Mathematical Economics", "Statistics", "Principles of Microeconomics"],
        skills: ["Financial modeling", "Economic forecasting", "Risk calculation"],
        careers: ["Economist", "Actuary", "Financial Risk Analyst", "Investment Associate"],
        entranceExams: ["CUET-UG", "ACET (Actuarial Common Entrance Test)"],
        eligibilityCheck: ["Mathematics at Class 12 is mandatory for top economics honours and actuarial science"],
        relatedScholarships: ["Central Sector Scheme", "Tata Trusts Education Grants"]
      },
      {
        name: "Management & Entrepreneurship",
        description: "Business administration, supply chain, and organizational leadership.",
        courses: ["BBA (Bachelor of Business Administration)", "BMS (Bachelor of Management Studies)", "Integrated IPM (IIMs)"],
        subjects: ["Business Mathematics", "Organizational Behavior", "Marketing Principles"],
        skills: ["Public speaking", "Team leadership", "Financial literacy", "Negotiation"],
        careers: ["Business Operations Manager", "Marketing Executive", "Entrepreneur"],
        entranceExams: ["IPMAT (IIM Indore/Rohtak)", "JIPMAT", "CUET-UG", "NPAT"],
        eligibilityCheck: ["Any stream eligible; mathematics helpful for quantitative reasoning sections"],
        relatedScholarships: ["State Post-Matric", "Post-Matric for Minorities"]
      },
      {
        name: "Diploma or Skill-Based Options",
        description: "Advanced post-intermediate vocational diplomas and accelerated certification tracks.",
        courses: ["Advanced Diploma in Industrial Automation", "Full-Stack Web Development Bootcamp", "Aviation Technical Certification"],
        subjects: ["Applied Electronics", "Software Frameworks", "Quality Control"],
        skills: ["Job-specific tool proficiency", "Field troubleshooting"],
        careers: ["Junior Web Developer", "Automation Technician", "Network Support Specialist"],
        entranceExams: ["Institute-specific screening", "Skill council assessments"],
        eligibilityCheck: ["Class 12 pass; verify National Skill Development Corporation (NSDC) alignment"],
        relatedScholarships: ["Pradhan Mantri Kaushal Vikas Yojana (PMKVY)", "State Skill Allowances"]
      }
    ],

    BiPC: [
      {
        name: "Medicine & Surgery (MBBS / BDS)",
        description: "Clinical patient care, diagnosis, surgery, and dental healthcare.",
        courses: ["MBBS (Bachelor of Medicine & Bachelor of Surgery)", "BDS (Bachelor of Dental Surgery)"],
        subjects: ["Human Anatomy", "Physiology", "Biochemistry", "Pathology"],
        skills: ["Clinical diagnosis", "Patient empathy", "Steady hands", "Medical ethics"],
        careers: ["General Physician", "Surgeon", "Dentist", "Medical Researcher"],
        entranceExams: ["NEET-UG (National Eligibility cum Entrance Test)"],
        eligibilityCheck: ["Physics, Chemistry, Biology at 10+2 with minimum 50% (40% for reserved categories)"],
        relatedScholarships: ["Telangana ePASS Post-Matric", "Central Sector Scheme", "Kotak Kanya Scholarship"]
      },
      {
        name: "Pharmacy & Clinical Research",
        description: "Drug formulation, pharmacology, medicinal chemistry, and pharmaceutical manufacturing.",
        courses: ["B.Pharm (Bachelor of Pharmacy)", "Pharm.D (Doctor of Pharmacy)"],
        subjects: ["Pharmaceutics", "Pharmacology", "Medicinal Chemistry", "Pharmacognosy"],
        skills: ["Chemical compounding", "Quality assurance", "Clinical documentation"],
        careers: ["Pharmacist", "Clinical Research Associate", "Drug Inspector", "Regulatory Affairs Specialist"],
        entranceExams: ["State EAPCET / CET", "GPAT (for PG)", "NEET-UG (for certain states)"],
        eligibilityCheck: ["Physics, Chemistry, Biology or Maths passed at 10+2 level"],
        relatedScholarships: ["AICTE Pragati", "Post-Matric Scholarship Scheme"]
      },
      {
        name: "Nursing & Allied Health Sciences",
        description: "Vital patient care, hospital management, medical laboratory diagnostics, and physiotherapy.",
        courses: ["B.Sc. Nursing", "BPT (Physiotherapy)", "B.Sc. Medical Laboratory Technology (MLT)", "B.Sc. Radiology"],
        subjects: ["Anatomy", "Microbiology", "Clinical Nursing", "Diagnostic Techniques"],
        skills: ["Patient monitoring", "Emergency response", "Diagnostic testing"],
        careers: ["Staff Nurse", "Physiotherapist", "Medical Lab Technologist", "Radiology Technician"],
        entranceExams: ["NEET-UG (for B.Sc. Nursing in central institutes)", "State Paramedical Board CET"],
        eligibilityCheck: ["10+2 with PCB and English with minimum 45-50%"],
        relatedScholarships: ["State Post-Matric", "Begum Hazrat Mahal National Scholarship"]
      },
      {
        name: "Agriculture & Veterinary Science",
        description: "Crop science, sustainable farming, soil health, and animal husbandry.",
        courses: ["B.Sc. (Hons) Agriculture", "B.V.Sc & AH (Bachelor of Veterinary Science & Animal Husbandry)", "B.Sc. Horticulture"],
        subjects: ["Agronomy", "Genetics & Plant Breeding", "Soil Science", "Animal Nutrition"],
        skills: ["Farm management", "Crop disease identification", "Animal health assessment"],
        careers: ["Agriculture Extension Officer", "Veterinary Doctor", "Agronomist", "Farm Manager"],
        entranceExams: ["ICAR AIEEA (CUET)", "State Agriculture EAPCET / CET", "NEET (for B.V.Sc)"],
        eligibilityCheck: ["PCB or Agriculture at 10+2; farmer quota reservations apply in many states"],
        relatedScholarships: ["ICAR National Talent Scholarship", "State Post-Matric Scheme"]
      },
      {
        name: "Biotechnology & Microbiology",
        description: "Laboratory research combining biology with engineering principles to develop bioproducts and medicines.",
        courses: ["B.Tech Biotechnology", "B.Sc. Microbiology", "B.Sc. Biochemistry"],
        subjects: ["Molecular Biology", "Genetic Engineering", "Cell Biology", "Fermentation Technology"],
        skills: ["PCR testing", "Sterile lab technique", "Bioinformatics", "Microscopy"],
        careers: ["Biotechnologist", "Microbiologist", "Bioinformatics Analyst", "Quality Control Chemist"],
        entranceExams: ["CUET-UG", "State CETs", "IISER IAT"],
        eligibilityCheck: ["Biology and Chemistry compulsory at 10+2 level"],
        relatedScholarships: ["INSPIRE Scholarship (SHE)", "Reliance Foundation Undergraduate"]
      }
    ],

    MEC: [
      {
        name: "Chartered Accountancy & Professional Accounting",
        description: "Prestigious accounting, auditing, taxation, and corporate governance pathway.",
        courses: ["CA (Foundation -> Intermediate -> Final)", "CMA (Cost and Management Accountant)", "ACCA"],
        subjects: ["Accounting Principles", "Mercantile Law", "Business Economics", "Quantitative Aptitude"],
        skills: ["Auditing", "Taxation compliance", "Financial analysis", "Attention to numerical detail"],
        careers: ["Chartered Accountant", "Internal Auditor", "Tax Consultant", "Chief Financial Officer"],
        entranceExams: ["CA Foundation (ICAI)", "CMA Foundation (ICMAI)"],
        eligibilityCheck: ["Registration with ICAI after 10+2; passing 50% overall in 10+2 recommended"],
        relatedScholarships: ["ICAI Financial Assistance Scheme", "State Post-Matric Scheme"]
      },
      {
        name: "Commerce, Banking & Financial Analytics",
        description: "Commercial banking, investment analysis, stock markets, and economics.",
        courses: ["B.Com (Banking & Finance)", "B.Sc. Financial Economics", "BBA Finance"],
        subjects: ["Banking Operations", "Corporate Finance", "Financial Markets", "Macroeconomics"],
        skills: ["Balance sheet analysis", "Risk modeling", "Investment evaluation", "Excel & Financial tools"],
        careers: ["Bank Probationary Officer", "Credit Analyst", "Equity Research Associate", "Financial Advisor"],
        entranceExams: ["CUET-UG", "NPAT", "Banking exams (IBPS / SBI PO after graduation)"],
        eligibilityCheck: ["Commerce or Maths at 10+2; verify specific university criteria"],
        relatedScholarships: ["Central Sector Scheme", "State Post-Matric"]
      },
      {
        name: "Business Administration & Analytics",
        description: "Managing corporate operations, marketing, strategy, and business data analytics.",
        courses: ["BBA (Analytics)", "BMS (Management Studies)", "Integrated MBA (IIMs)"],
        subjects: ["Business Statistics", "Operations Management", "Business Analytics", "Marketing Management"],
        skills: ["Data-driven decision making", "Project planning", "Communication"],
        careers: ["Business Analyst", "Operations Specialist", "Product Marketing Associate"],
        entranceExams: ["IPMAT", "JIPMAT", "CUET-UG"],
        eligibilityCheck: ["Minimum 60% in 10+2 for top IIM IPMAT programs"],
        relatedScholarships: ["Tata Trusts Grants", "State Merit Scholarships"]
      }
    ],

    CEC: [
      {
        name: "Integrated Law (B.A. LL.B / B.Com LL.B)",
        description: "Five-year integrated legal education covering corporate, criminal, and constitutional law.",
        courses: ["5-Year Integrated B.A. LL.B (Hons)", "B.Com LL.B"],
        subjects: ["Constitutional Law", "Law of Contracts", "Jurisprudence", "Legal Reasoning"],
        skills: ["Legal research", "Persuasive argumentation", "Drafting contracts", "Analytical reading"],
        careers: ["Advocate / Lawyer", "Corporate Legal Counsel", "Judicial Officer", "Legal Advisor"],
        entranceExams: ["CLAT (Common Law Admission Test)", "AILET (NLU Delhi)", "State Law CETs (e.g. TG LAWCET)"],
        eligibilityCheck: ["Minimum 45% aggregate in 10+2 for General (40% for SC/ST)"],
        relatedScholarships: ["Telangana ePASS Post-Matric", "Bar Council of India trust grants"]
      },
      {
        name: "Civil Services & Public Administration",
        description: "Government administration, public policy analysis, and social governance.",
        courses: ["B.A. Public Administration & Political Science", "B.A. Governance", "B.Com"],
        subjects: ["Public Administration", "Indian Polity", "Development Economics", "Ethics"],
        skills: ["Policy analysis", "Public communication", "Administrative ethics", "General awareness"],
        careers: ["Government Administrative Officer (UPSC / State PSC)", "Policy Analyst", "Social Development Officer"],
        entranceExams: ["UPSC Civil Services Examination (after graduation)", "State PSC Group 1 & 2 exams"],
        eligibilityCheck: ["Any graduation degree makes candidate eligible for UPSC / State PSC examinations"],
        relatedScholarships: ["State Pre-Examination Coaching Schemes", "Post-Matric Scholarships"]
      },
      {
        name: "Journalism & Mass Media",
        description: "Print, digital, broadcast journalism, and public relations.",
        courses: ["BJMC (Bachelor of Journalism and Mass Communication)", "B.A. Journalism"],
        subjects: ["Reporting & Editing", "Media Law & Ethics", "Broadcast Production", "Digital Journalism"],
        skills: ["Investigative interviewing", "Storytelling", "Video editing", "Fact-checking"],
        careers: ["Journalist / Reporter", "News Anchor", "Public Relations Specialist", "Content Editor"],
        entranceExams: ["IIMC Entrance", "CUET-UG", "University mass comm tests"],
        eligibilityCheck: ["10+2 pass with good English or regional language proficiency"],
        relatedScholarships: ["Press Club Memorial Grants", "State Post-Matric"]
      }
    ],

    Humanities: [
      {
        name: "Psychology & Behavioral Sciences",
        description: "Study of human mind, cognitive processes, emotional health, and counselling.",
        courses: ["B.A. / B.Sc. Psychology", "B.A. Applied Psychology"],
        subjects: ["Cognitive Psychology", "Abnormal Psychology", "Developmental Psychology", "Research Methodology"],
        skills: ["Active listening", "Empathy", "Psychological testing", "Counseling techniques"],
        careers: ["Counsellor", "Clinical Psychologist (after M.Phil/Psy.D)", "Organizational HR Specialist", "School Psychologist"],
        entranceExams: ["CUET-UG", "University specific entrance tests"],
        eligibilityCheck: ["10+2 from any stream; RCI license required for clinical psychology practice"],
        relatedScholarships: ["Central Sector Scheme", "State Post-Matric"]
      },
      {
        name: "Design, Fine Arts & Visual Communication",
        description: "Industrial design, fashion, animation, graphics, and visual arts.",
        courses: ["B.Des (Bachelor of Design)", "BFA (Bachelor of Fine Arts)", "B.Sc. Animation & VFX"],
        subjects: ["Design Thinking", "Typography", "Visual Storytelling", "Color Theory"],
        skills: ["Portfolio development", "Design software (Adobe suite, Figma)", "Creative ideation"],
        careers: ["Graphic & UI/UX Designer", "Product Designer", "Animator", "Art Director"],
        entranceExams: ["NID DAT (National Institute of Design)", "UCEED (IITs)", "NIFT (Fashion Tech)"],
        eligibilityCheck: ["Class 12 pass from any stream; entrance includes creative aptitude and studio test"],
        relatedScholarships: ["NID Merit Scholarships", "State Post-Matric"]
      },
      {
        name: "Social Work & Public Policy",
        description: "Community empowerment, rural development, child welfare, and policy formulation.",
        courses: ["BSW (Bachelor of Social Work)", "B.A. Social Sciences (TISS)"],
        subjects: ["Social Work Methods", "Rural Sociology", "Human Rights", "Field Work Practice"],
        skills: ["Community mobilization", "Conflict resolution", "Grant writing", "Empathetic communication"],
        careers: ["Social Worker", "NGO Program Coordinator", "Rural Development Officer", "CSR Executive"],
        entranceExams: ["TISS-BAT (CUET-UG)", "University entrance tests"],
        eligibilityCheck: ["Class 12 from any recognized board"],
        relatedScholarships: ["Tata Trusts Grants", "State Post-Matric"]
      }
    ],

    Vocational: [
      {
        name: "Vocational & Applied Technical Degrees",
        description: "Three-year Bachelor of Vocation (B.Voc) degrees integrating 60% industry training with 40% academics.",
        courses: ["B.Voc in Software Development", "B.Voc in Healthcare & MLT", "B.Voc in Automobile Maintenance"],
        subjects: ["Trade-specific practical modules", "Entrepreneurship", "Communication"],
        skills: ["Industry tool competence", "Quality assurance", "Workshop safety"],
        careers: ["Junior System Engineer", "Healthcare Technologist", "Service Center Supervisor"],
        entranceExams: ["CUET-UG B.Voc", "Direct state university admissions"],
        eligibilityCheck: ["Class 12 pass from vocational or regular streams; multiple entry/exit points (Diploma -> Advanced Diploma -> Degree)"],
        relatedScholarships: ["UGC Vocational Grants", "State Post-Matric"]
      }
    ],

    Other: [
      {
        name: "Flexible Multi-Disciplinary Pathways",
        description: "Liberal arts, multi-disciplinary undergraduate programs, and distance education.",
        courses: ["B.A. Liberal Arts", "Open University Degrees (IGNOU / BRAOU)", "Integrated Skill Diplomas"],
        subjects: ["Critical Thinking", "Interdisciplinary electives", "Digital Literacy"],
        skills: ["Adaptability", "Independent research", "Written communication"],
        careers: ["Civil Services Aspirant", "Content Specialist", "Community Coordinator"],
        entranceExams: ["CUET-UG", "Open university direct admission"],
        eligibilityCheck: ["Recognized 10+2 qualification; verify UGC recognition of distance programs"],
        relatedScholarships: ["State Post-Matric", "UGC Distance Education Fee Concessions"]
      }
    ]
  };

  const categories = streamData[selectedStream] || streamData['MPC'];
  const activeCategory = categories[selectedCategoryIdx] || categories[0];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-semibold">
          <Briefcase className="w-3.5 h-3.5" />
          <span>Post-Class 12 Exploration</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Explore your options after Class 12
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-3xl">
          Select your Class 12 stream to view degree courses, professional pathways, skill options, entrance exams, and connected scholarships.
        </p>

        {/* Stream Selector Buttons */}
        <div className="space-y-2 pt-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
            Select Your Completed or Current Stream:
          </label>
          <div className="flex items-center flex-wrap gap-2">
            {(['MPC', 'BiPC', 'MEC', 'CEC', 'Humanities', 'Vocational', 'Other'] as const).map((stream) => (
              <button
                key={stream}
                onClick={() => {
                  setSelectedStream(stream);
                  setSelectedCategoryIdx(0);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  selectedStream === stream
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {stream}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Layout: Category Tabs on Left, Detailed View on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Category List */}
        <div className="lg:col-span-4 space-y-2">
          <div className="flex items-center justify-between px-1 pb-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Pathways for {selectedStream} ({categories.length})
            </span>
          </div>

          <div className="space-y-2">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedCategoryIdx(idx)}
                className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between ${
                  selectedCategoryIdx === idx
                    ? 'bg-blue-50/80 border-blue-500 text-blue-900 shadow-xs font-semibold'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                }`}
              >
                <div>
                  <h3 className="text-sm font-bold">{cat.name}</h3>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{cat.courses[0]}</p>
                </div>
                <ChevronRight className={`w-4 h-4 flex-shrink-0 ${selectedCategoryIdx === idx ? 'text-blue-600' : 'text-slate-400'}`} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Detail Pane */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
          
          {/* Category Header */}
          <div className="border-b border-slate-100 pb-4 space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">
                {selectedStream} Pathway
              </span>
              <span className="text-xs font-mono text-slate-500">
                Verification: DEMO_DATA
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {activeCategory.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeCategory.description}
            </p>
          </div>

          {/* Courses & Subjects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1.5">
              <span className="font-bold text-slate-900 block text-xs">Example Courses:</span>
              <ul className="list-disc list-inside text-slate-700 space-y-1">
                {activeCategory.courses.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 space-y-1.5">
              <span className="font-bold text-slate-900 block text-xs">Common Subjects Involved:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {activeCategory.subjects.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 bg-white border border-slate-200 rounded text-slate-700">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Skills & Careers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl border border-slate-200 space-y-1.5">
              <span className="font-bold text-slate-900 block text-xs">Skills to Build:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {activeCategory.skills.map((sk, i) => (
                  <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded font-medium">
                    {sk}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-200 space-y-1.5">
              <span className="font-bold text-slate-900 block text-xs">Possible Careers:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {activeCategory.careers.map((cr, i) => (
                  <span key={i} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded font-medium">
                    {cr}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Entrance Exams with Safeguard Label */}
          <div className="bg-amber-50/50 border border-amber-200 rounded-xl p-4 space-y-2 text-xs">
            <div className="flex items-center space-x-2">
              <Award className="w-4 h-4 text-amber-600" />
              <span className="font-bold text-amber-900">Entrance Exams to Explore:</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeCategory.entranceExams.map((ex, i) => (
                <span key={i} className="px-2.5 py-1 bg-white border border-amber-200 text-amber-800 rounded-md font-semibold">
                  {ex}
                </span>
              ))}
            </div>
            <p className="text-[11px] text-amber-700 italic pt-1">
              * Note: Commonly associated entrance exams; verify current requirements for the institution and academic year. No specific entrance exam is mandatory for every college.
            </p>
          </div>

          {/* Documents / Eligibility to Verify */}
          <div className="space-y-2 text-xs">
            <span className="font-bold text-slate-900 block">Documents & Eligibility Conditions to Verify:</span>
            <ul className="space-y-1">
              {activeCategory.eligibilityCheck.map((el, i) => (
                <li key={i} className="flex items-start space-x-2 text-slate-600">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{el}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Related Scholarships */}
          <div className="bg-emerald-50/60 border border-emerald-200 rounded-xl p-4 space-y-2 text-xs">
            <span className="font-bold text-emerald-900 block">Related Scholarship Opportunities:</span>
            <div className="flex flex-wrap gap-2">
              {activeCategory.relatedScholarships.map((sch, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage('scholarships')}
                  className="px-2.5 py-1 bg-white border border-emerald-300 text-emerald-800 font-semibold rounded-lg hover:bg-emerald-100 transition-colors"
                >
                  {sch} →
                </button>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              onClick={() => {
                addGoal(`Prepare for ${activeCategory.name} entrance & foundation`, 'career', new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0]);
                setCurrentPage('learning-plan');
              }}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs transition-colors shadow-sm"
            >
              Add to My Learning Plan
            </button>
            <button
              onClick={() => setCurrentPage('learn-subjects')}
              className="px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs transition-colors"
            >
              Learn Foundational Subjects
            </button>
          </div>

        </div>
      </div>

      {/* VISUAL 9-STEP ROADMAP DETAIL */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div>
          <div className="flex items-center space-x-2">
            <Route className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Visual Pathway Roadmap: From School to Career
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Education is a multi-step journey. Follow this structured roadmap to navigate exams, skill building, and scholarships.
          </p>
        </div>

        {/* 9 Steps Visual Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-3">
          {[
            { step: 1, title: "Current Qualification", desc: "Complete Class 10 / Class 12 exams" },
            { step: 2, title: "Choose Stream / Course", desc: "Select aligned academic or diploma pathway" },
            { step: 3, title: "Build Foundation", desc: "Master core subjects & conceptual clarity" },
            { step: 4, title: "Entrance Exams", desc: "Explore institution screening tests" },
            { step: 5, title: "Apply to Institutes", desc: "Compare costs, quota, and location" },
            { step: 6, title: "Build Practical Skills", desc: "Hands-on projects & technical tools" },
            { step: 7, title: "Internships / Projects", desc: "Gain real-world experience" },
            { step: 8, title: "Explore Scholarships", desc: "Apply for government & trust support" },
            { step: 9, title: "Career / Higher Studies", desc: "Employment, civil exams, or masters" }
          ].map((s) => (
            <div key={s.step} className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1 relative">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                {s.step}
              </span>
              <h3 className="font-bold text-slate-900 text-xs mt-2">{s.title}</h3>
              <p className="text-[11px] text-slate-500 leading-tight">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Multiple Routes Rather Than a Single Route */}
        <div className="space-y-4 pt-4 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900">
              Multiple Alternative Routes to Success (Not Just One Path)
            </h3>
            <span className="text-xs text-slate-400">Multiple Options Available</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            
            {/* Route A: Degree */}
            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
              <span className="px-2 py-0.5 bg-blue-100 text-blue-800 font-bold rounded text-[11px]">Route 1: Degree Route</span>
              <h4 className="font-bold text-slate-900">Traditional 3 or 4-Year Bachelor Degree</h4>
              <p className="text-slate-600 text-xs">B.Tech, B.Sc., B.Com, B.A. leading to postgraduate study or campus placements.</p>
              <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-amber-900 text-[11px]">
                <span className="font-bold">Important to verify:</span> High tuition fees, university accreditation (NAAC/UGC), hostel costs.
              </div>
            </div>

            {/* Route B: Diploma & Lateral Entry */}
            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
              <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold rounded text-[11px]">Route 2: Diploma Route</span>
              <h4 className="font-bold text-slate-900">Hands-on Technical Diploma & Lateral Entry</h4>
              <p className="text-slate-600 text-xs">Polytechnic or vocational diploma with option to enter 2nd year B.Tech via ECET.</p>
              <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-amber-900 text-[11px]">
                <span className="font-bold">Important to verify:</span> State lateral entry reservation percentage and branch availability.
              </div>
            </div>

            {/* Route C: Skill & Certification */}
            <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
              <span className="px-2 py-0.5 bg-purple-100 text-purple-800 font-bold rounded text-[11px]">Route 3: Skill & Apprenticeship</span>
              <h4 className="font-bold text-slate-900">National Apprenticeship & Industry Certifications</h4>
              <p className="text-slate-600 text-xs">Trade apprenticeship (NAPS), coding certifications, or practical accounting practice.</p>
              <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-amber-900 text-[11px]">
                <span className="font-bold">Important to verify:</span> Stipend rules, trade accreditation, employer recognition of certificate.
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* Educational Guidance Safeguard */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-600 flex items-start space-x-2">
        <ShieldAlert className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
        <p>
          SahaayAI does not claim that any single entrance exam guarantees admission or that one stream guarantees a high-paying job. Explore multiple alternative routes and consult with teachers, parents, or academic advisors before finalizing entrance preparations.
        </p>
      </div>

    </div>
  );
};
