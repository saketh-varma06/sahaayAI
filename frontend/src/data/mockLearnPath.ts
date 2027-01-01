import { Pathway, Career, Subject, QuizQuestion, PracticeTask } from '../types';

export const MOCK_PATHWAYS: Pathway[] = [
  {
    "id": "mpc-after-10",
    "stage": "after_10",
    "name": "MPC (Mathematics, Physics, Chemistry)",
    "stream_code": "MPC",
    "category": "Intermediate / Higher Secondary",
    "subjects": [
      "Mathematics",
      "Physics",
      "Chemistry",
      "English",
      "Second Language"
    ],
    "description": "A rigorous foundation in quantitative reasoning, analytical thinking, and physical sciences for students aiming for technology, engineering, architecture, and mathematics.",
    "suitable_for": [
      "Students who enjoy solving numerical problems and mathematical equations",
      "Curious about how machines, software, and physical systems operate",
      "Interested in engineering, technology, computing, or scientific research"
    ],
    "possible_courses": [
      "B.Tech / B.E. (Engineering in CSE, ECE, Mechanical, Civil, AI/ML)",
      "B.Sc Computer Science / Data Science / Mathematics / Physics",
      "B.Arch (Architecture) & Planning",
      "BCA (Bachelor of Computer Applications)",
      "Integrated M.Sc in Mathematics / Physics / Statistics",
      "Commercial Pilot Training / Aviation",
      "Merchant Navy & Technical Defence Entry"
    ],
    "possible_careers": [
      "Software Developer",
      "Data Analyst",
      "Civil Engineer",
      "Robotics Engineer",
      "AI/ML Engineer",
      "Architect",
      "Mathematician",
      "Defence Technical Officer",
      "Scientist"
    ],
    "skills": [
      "Mathematical Problem Solving",
      "Logical Reasoning",
      "Analytical Thinking",
      "Algorithmic Logic"
    ],
    "entrance_exams": [
      "JEE Main & Advanced (National Engineering)",
      "TS EAMCET / AP EAPCET (State Engineering)",
      "BITSAT / State University Tests",
      "NDA (National Defence Academy - Naval/Air Force Wings)",
      "NATA / JEE Main Paper 2 (Architecture)"
    ],
    "duration_info": "Typically 2 years (Class 11 & Class 12 / Intermediate 1st & 2nd Year)",
    "important_to_verify": [
      "Verify state board vs CBSE/ICSE curriculum requirements",
      "Check minimum marks criteria (usually 50-60% in Class 10 Maths & Science)",
      "Ensure balance between board syllabus and entrance exam preparation"
    ],
    "routes": [
      {
        "name": "Standard Degree Route",
        "description": "Intermediate MPC (2 yrs) \u2192 B.Tech / B.Sc (4 / 3 yrs) \u2192 Industry Employment or M.Tech / MS"
      },
      {
        "name": "Diploma / Lateral Route",
        "description": "Can transition to 3-year Polytechnic or take lateral entry into 2nd year engineering"
      },
      {
        "name": "Skill & Certification Route",
        "description": "Intermediate MPC + programming certifications (Python/Web Development) \u2192 Junior Developer or Freelancing"
      },
      {
        "name": "Government Examination Route",
        "description": "NDA entrance, SSC CHSL technical cadres, Indian Coast Guard, State Technical Cadres"
      }
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "aicte-pragati-girls",
      "siemens-scholarship-program",
      "reliance-foundation-ug"
    ],
    "sources": [
      "State Board of Intermediate Education & AICTE Guidelines"
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "bipc-after-10",
    "stage": "after_10",
    "name": "BiPC (Biology, Physics, Chemistry)",
    "stream_code": "BiPC",
    "category": "Intermediate / Higher Secondary",
    "subjects": [
      "Biology (Botany & Zoology)",
      "Physics",
      "Chemistry",
      "English",
      "Second Language"
    ],
    "description": "Focused on the living world, biological systems, healthcare, agriculture, and natural sciences.",
    "suitable_for": [
      "Students fascinated by the human body, animals, plants, and ecosystems",
      "Motivated by caring for others, healthcare, or agricultural development",
      "Comfortable with detailed observational study, memory, and laboratory diagrams"
    ],
    "possible_courses": [
      "MBBS (Medicine & Surgery) & BDS (Dental Surgery)",
      "BAMS / BHMS / BUMS (Ayush & Alternative Medicine)",
      "B.Sc Nursing & B.P.T (Physiotherapy)",
      "B.Pharm & Pharm.D (Pharmacy)",
      "B.Sc Agriculture / Horticulture / Forestry / Sericulture",
      "B.V.Sc & A.H (Veterinary Science & Animal Husbandry)",
      "B.Sc Biotechnology / Microbiology / Biochemistry / Genetics",
      "Allied Health Sciences (Cardiology tech, Radiology tech, Lab tech)"
    ],
    "possible_careers": [
      "Doctor / Surgeon",
      "Dentist",
      "Pharmacist",
      "Nurse",
      "Agriculture Officer",
      "Veterinary Doctor",
      "Biotechnologist",
      "Nutritionist / Dietician",
      "Medical Lab Technologist"
    ],
    "skills": [
      "Scientific Observation",
      "Empathetic Care",
      "Biological Classification",
      "Laboratory Analysis"
    ],
    "entrance_exams": [
      "NEET-UG (National Eligibility cum Entrance Test for Medical/Dental/Ayush)",
      "TS EAMCET / AP EAPCET (Agriculture & Pharmacy streams)",
      "ICAR AIEEA (National Agriculture & Allied Sciences)",
      "State Para-medical & Nursing Entrance Tests"
    ],
    "duration_info": "Typically 2 years (Class 11 & Class 12 / Intermediate)",
    "important_to_verify": [
      "Medical degrees require high competition and extensive preparation",
      "Numerous rewarding non-MBBS healthcare and agriculture pathways exist",
      "Check recognized medical and pharmacy council accreditations"
    ],
    "routes": [
      {
        "name": "Clinical Healthcare Route",
        "description": "BiPC (2 yrs) \u2192 NEET-UG \u2192 MBBS/BDS/BAMS (5.5 yrs) \u2192 Internship & Clinical Practice"
      },
      {
        "name": "Allied Health & Nursing Route",
        "description": "BiPC (2 yrs) \u2192 B.Sc Nursing / Physiotherapy / Lab Science (3-4 yrs) \u2192 Hospital / Diagnostic Services"
      },
      {
        "name": "Agriculture & Research Route",
        "description": "BiPC (2 yrs) \u2192 B.Sc Agriculture / Biotech (4 yrs) \u2192 Agro-industry, Research, or Agriculture Officer exams"
      },
      {
        "name": "Pharmacy & Industry Route",
        "description": "BiPC (2 yrs) \u2192 B.Pharm (4 yrs) \u2192 Pharmaceutical formulation, Quality Control, or Drug Safety"
      }
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "ongc-foundation-scholarship",
      "hdfc-parivartan-ecss",
      "reliance-foundation-ug"
    ],
    "sources": [
      "National Medical Commission (NMC) & ICAR Academic Guidelines"
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "mec-after-10",
    "stage": "after_10",
    "name": "MEC (Mathematics, Economics, Commerce)",
    "stream_code": "MEC",
    "category": "Intermediate / Higher Secondary",
    "subjects": [
      "Mathematics",
      "Economics",
      "Commerce & Accountancy",
      "English",
      "Second Language"
    ],
    "description": "A powerful combination linking commercial and business acumen with quantitative mathematical rigor.",
    "suitable_for": [
      "Students who enjoy both mathematics and business concepts",
      "Interested in how money, markets, banking, and global trade operate",
      "Looking forward to corporate finance, analytics, or professional accounting"
    ],
    "possible_courses": [
      "B.Com (Honours / Computer Applications / Financial Markets)",
      "B.A. Economics (Honours) / Econometrics",
      "BBA / BMS (Bachelor of Business Administration)",
      "CA (Chartered Accountancy - Foundation route)",
      "CMA (Cost and Management Accountancy)",
      "CS (Company Secretary)",
      "B.Sc Statistics & Data Analytics",
      "Integrated MBA programs"
    ],
    "possible_careers": [
      "Chartered Accountant",
      "Financial Analyst",
      "Economist",
      "Investment Banker",
      "Risk Analyst",
      "Business Consultant",
      "Auditor",
      "Actuary",
      "Stock Market Trader"
    ],
    "skills": [
      "Financial Literacy",
      "Statistical Analysis",
      "Business Strategy",
      "Logical Auditing"
    ],
    "entrance_exams": [
      "CA Foundation / CMA Foundation / CS EET",
      "CUET-UG (Central Universities entrance for Economics/B.Com)",
      "IPMAT (Integrated Programme in Management at IIMs)",
      "State University Degree Admissions"
    ],
    "duration_info": "Typically 2 years (Class 11 & Class 12 / Intermediate)",
    "important_to_verify": [
      "Mathematics in MEC keeps quantitative data science and economics doors wide open",
      "Verify registration cycles with ICAI for CA Foundation while studying",
      "Check whether mathematics is mandatory for specific premier commerce colleges"
    ],
    "routes": [
      {
        "name": "Professional Accounting Route",
        "description": "MEC (2 yrs) \u2192 CA Foundation + B.Com \u2192 Articleship \u2192 Qualified Chartered Accountant"
      },
      {
        "name": "Management & Corporate Route",
        "description": "MEC (2 yrs) \u2192 BBA/BMS (3 yrs) \u2192 Corporate Analyst \u2192 MBA in Finance/Marketing"
      },
      {
        "name": "Economics & Analytics Route",
        "description": "MEC (2 yrs) \u2192 B.A./B.Sc Economics (3 yrs) \u2192 Economic Consulting, Policy Think Tanks, or RBI Grade B"
      }
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "central-sector-scheme-csss",
      "kotak-kanya-scholarship",
      "lic-golden-jubilee"
    ],
    "sources": [
      "Institute of Chartered Accountants of India (ICAI) & State Intermediate Boards"
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "cec-after-10",
    "stage": "after_10",
    "name": "CEC (Civics, Economics, Commerce)",
    "stream_code": "CEC",
    "category": "Intermediate / Higher Secondary",
    "subjects": [
      "Civics (Political System & Constitution)",
      "Economics",
      "Commerce",
      "English",
      "Second Language"
    ],
    "description": "Focuses on commercial institutions, trade, governance, public affairs, and legal frameworks without higher mathematics pressure.",
    "suitable_for": [
      "Students interested in law, governance, business operations, and public service",
      "Comfortable with descriptive reading, conceptual understanding, and discussions",
      "Prefer commercial subjects without pure calculus or advanced trigonometry"
    ],
    "possible_courses": [
      "B.Com (General, Tax, Banking, Computers)",
      "B.A. (Public Administration, Political Science, Economics)",
      "5-Year Integrated Law (BA LLB / BBA LLB / B.Com LLB)",
      "BBA (Bachelor of Business Administration)",
      "Bachelor of Journalism & Mass Communication (BJMC)",
      "Bachelor of Social Work (BSW)",
      "Hotel Management & Hospitality degrees"
    ],
    "possible_careers": [
      "Lawyer / Legal Advisor",
      "Civil Servant (UPSC / State PSC)",
      "Bank Officer",
      "Tax Consultant",
      "Journalist",
      "Human Resource Manager",
      "Public Administrator",
      "Retail Manager"
    ],
    "skills": [
      "Legal & Civic Awareness",
      "Verbal & Written Communication",
      "Accounting Basics",
      "Public Policy Understanding"
    ],
    "entrance_exams": [
      "CLAT / AILET / TS LAWCET (Law entrance examinations)",
      "CUET-UG (Law, B.Com, and Arts courses)",
      "State University Degree Counselling",
      "Banking & SSC non-technical competitive examinations"
    ],
    "duration_info": "Typically 2 years (Class 11 & Class 12 / Intermediate)",
    "important_to_verify": [
      "Excellent pathway for integrated 5-year law and civil services preparation",
      "Some universities mandate Class 12 Maths for B.Com (Honours); verify requirements",
      "Focus on active communication and reading habits"
    ],
    "routes": [
      {
        "name": "Legal Career Route",
        "description": "CEC (2 yrs) \u2192 CLAT / TS LAWCET \u2192 5-Year Integrated B.Com LLB \u2192 Bar Council Enrolment & Court Practice"
      },
      {
        "name": "Public Services & Governance Route",
        "description": "CEC (2 yrs) \u2192 Degree in Arts/Commerce \u2192 Civil Services Coaching \u2192 UPSC / Group-1 Administrative Exams"
      },
      {
        "name": "Banking & Commerce Route",
        "description": "CEC (2 yrs) \u2192 B.Com (3 yrs) \u2192 IBPS Bank PO / Clerk Exams or Private Banking Roles"
      }
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "santoor-women-scholarship",
      "tata-trust-means-grant",
      "lic-golden-jubilee"
    ],
    "sources": [
      "State Intermediate Boards & Bar Council of India Guidelines"
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "humanities-arts-after-10",
    "stage": "after_10",
    "name": "Humanities & Arts (HEC / Social Sciences)",
    "stream_code": "Humanities",
    "category": "Intermediate / Higher Secondary",
    "subjects": [
      "History",
      "Political Science",
      "Geography",
      "Sociology",
      "Psychology",
      "Economics",
      "Languages / Literature"
    ],
    "description": "Deep exploration of human culture, society, psychology, governance, historical events, and creative expression.",
    "suitable_for": [
      "Students passionate about history, societal change, reading, and creative writing",
      "Interested in understanding human behavior, culture, and community welfare",
      "Aiming for civil services, media, psychology, design, or social development"
    ],
    "possible_courses": [
      "B.A. (History, Political Science, Psychology, Sociology, English Literature)",
      "Integrated 5-Year Law (BA LLB)",
      "B.Des (Design: Fashion, Industrial, Visual Communication)",
      "BJMC (Journalism and Mass Communication)",
      "B.El.Ed (Elementary Education & Teaching)",
      "B.A. International Relations & Public Policy",
      "B.A. Fine Arts & Performing Arts"
    ],
    "possible_careers": [
      "Civil Services Administrator",
      "Psychologist / Counsellor",
      "Journalist / Editor",
      "Lawyer / Judge",
      "Policy Analyst",
      "Social Worker / NGO Leader",
      "Historian / Curator",
      "Teacher / Professor",
      "UI/UX & Graphic Designer"
    ],
    "skills": [
      "Critical Thinking",
      "Qualitative Research",
      "Social Empathy",
      "Writing & Narrative Construction"
    ],
    "entrance_exams": [
      "CUET-UG (Central Universities like DU, JNU, HCU)",
      "CLAT / State LAWCET (Law)",
      "NID / NIFT / UCEED (Design)",
      "TISS BAT (Social Sciences)",
      "State Degree Admissions"
    ],
    "duration_info": "Typically 2 years (Class 11 & Class 12 / Intermediate)",
    "important_to_verify": [
      "Humanities offers some of the highest-impact civil service and policy careers",
      "Complement studies with digital tools (content creation, graphic design, foreign languages)",
      "Check availability of specific subject combinations in local junior colleges"
    ],
    "routes": [
      {
        "name": "Civil Services & Leadership Route",
        "description": "Humanities (2 yrs) \u2192 B.A. Political Science/History (3 yrs) \u2192 UPSC Civil Services Preparation"
      },
      {
        "name": "Psychology & Wellness Route",
        "description": "Humanities (2 yrs) \u2192 B.A. Psychology (3 yrs) \u2192 M.Sc/M.A. Clinical Psychology \u2192 Licensed Practitioner"
      },
      {
        "name": "Media & Creative Route",
        "description": "Humanities (2 yrs) \u2192 Journalism or Design Degree (3-4 yrs) \u2192 Media Houses, Digital Agencies, Production"
      }
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "central-sector-scheme-csss",
      "santoor-women-scholarship"
    ],
    "sources": [
      "National Council of Educational Research and Training (NCERT)"
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "polytechnic-diploma-after-10",
    "stage": "after_10",
    "name": "Polytechnic Diploma (Engineering & Technical)",
    "stream_code": "Polytechnic",
    "category": "Technical Education",
    "subjects": [
      "Applied Mathematics",
      "Engineering Physics",
      "Engineering Chemistry",
      "Branch Specific Practical Labs",
      "Workshop Practice"
    ],
    "description": "Hands-on, job-oriented technical education emphasizing practical lab workshops, industry fundamentals, and engineering skills immediately after Class 10.",
    "suitable_for": [
      "Students eager for hands-on technical work rather than purely abstract theory",
      "Wanting an affordable, early technical qualification leading to employment or lateral engineering",
      "Interested in computers, machines, circuits, construction, or manufacturing"
    ],
    "possible_courses": [
      "Diploma in Computer Engineering / Information Technology",
      "Diploma in Mechanical Engineering",
      "Diploma in Civil Engineering",
      "Diploma in Electrical and Electronics Engineering (EEE)",
      "Diploma in Electronics and Communication (ECE)",
      "Diploma in Automobile Engineering",
      "Diploma in Agriculture / Mining / Chemical Engineering",
      "Lateral Entry B.Tech (Direct 2nd Year B.Tech admission via ECET)"
    ],
    "possible_careers": [
      "Junior Engineer (JE)",
      "CAD Draughtsman",
      "Network Technician",
      "Machine Operator",
      "Site Supervisor",
      "Hardware Specialist",
      "Plant Maintenance Technician",
      "Senior Engineer (after lateral B.Tech)"
    ],
    "skills": [
      "Hands-on Engineering Skills",
      "CAD & Technical Drawing",
      "Troubleshooting & Repair",
      "Workshop Safety"
    ],
    "entrance_exams": [
      "POLYCET (State Polytechnic Common Entrance Test in Telangana & AP)",
      "State Directorate of Technical Education Admission Windows"
    ],
    "duration_info": "Typically 3 years (6 semesters); varies by program and institution",
    "important_to_verify": [
      "Allows direct entry into 2nd year of B.Tech (Lateral Entry via ECET) without Class 11-12",
      "Verify state board accreditation (SBTET) and AICTE approval",
      "Strong demand for skilled diploma holders in government PSUs (Railways, DRDO, State Power Gen)"
    ],
    "routes": [
      {
        "name": "Direct Industry Employment",
        "description": "Polytechnic Diploma (3 yrs) \u2192 Campus Placement / PSU Apprenticeship \u2192 Junior Technical Officer"
      },
      {
        "name": "Lateral Entry Engineering Route",
        "description": "Polytechnic Diploma (3 yrs) \u2192 ECET Entrance \u2192 Direct 2nd Year B.Tech (3 yrs) \u2192 Full Graduate Engineer"
      },
      {
        "name": "Government Technical Examinations",
        "description": "Diploma \u2192 RRB Junior Engineer, SSC JE, DRDO CEPTAM, ISRO Technical Assistant"
      }
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "sitaram-jindal-foundation",
      "hdfc-parivartan-ecss"
    ],
    "sources": [
      "State Board of Technical Education and Training (SBTET)"
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "iti-vocational-after-10",
    "stage": "after_10",
    "name": "ITI & Vocational Skill Courses",
    "stream_code": "ITI",
    "category": "Vocational Skill Training",
    "subjects": [
      "Trade Theory",
      "Trade Practical",
      "Engineering Drawing",
      "Workshop Calculation & Science",
      "Employability Skills"
    ],
    "description": "Skill-first vocational training administered by National Council for Vocational Training (NCVT) for fast-track employment in specialized industrial trades.",
    "suitable_for": [
      "Students wanting practical, job-ready skills in the shortest possible timeframe",
      "Seeking immediate earning capacity or trade entrepreneurship (opening own workshop)",
      "Enjoys working with tools, electrical circuits, machinery, or hands-on craftsmanship"
    ],
    "possible_courses": [
      "Electrician Trade (2 Years)",
      "Fitter Trade (2 Years)",
      "COPA - Computer Operator & Programming Assistant (1 Year)",
      "Welder (Gas & Electric) (1 Year)",
      "Mechanic Motor Vehicle / Diesel Mechanic (1-2 Years)",
      "Refrigeration and Air Conditioning (RAC) (2 Years)",
      "Plumber Trade (1 Year)",
      "Draughtsman (Civil / Mechanical) (2 Years)",
      "Healthcare Assistant & Agro-processing skills"
    ],
    "possible_careers": [
      "Licensed Electrician",
      "Industrial Fitter",
      "Computer Operator / Data Entry",
      "Certified Welder",
      "Automotive Technician",
      "Solar Panel Installer",
      "Workshop Entrepreneur",
      "Railway Assistant Loco Pilot (ALP)"
    ],
    "skills": [
      "Trade Equipment Handling",
      "Equipment Troubleshooting",
      "Safety Procedures",
      "Applied Craftsmanship"
    ],
    "entrance_exams": [
      "Direct Merit-based Admission through State ITI Portals (Class 10 marks)",
      "Central Staff Training and Research Institute (CSTARI) guidelines"
    ],
    "duration_info": "Typically 1 to 2 years depending on trade (NCVT / SCVT recognized)",
    "important_to_verify": [
      "Ensure the ITI institute is NCVT (National) or SCVT (State) recognized",
      "Graduates can complete a 1-year National Apprenticeship Certificate (NAC)",
      "Eligible for lucrative technical roles in Indian Railways, BHEL, NTPC, ONGC, and overseas trade contracts"
    ],
    "routes": [
      {
        "name": "Apprenticeship & Industrial Jobs",
        "description": "ITI (1-2 yrs) \u2192 Apprenticeship (1 yr) \u2192 PSU / Manufacturing Technician"
      },
      {
        "name": "Trade Self-Employment",
        "description": "ITI Electrician / RAC / Automobile \u2192 Private Service Agency or Workshop with Mudra Loans"
      },
      {
        "name": "Lateral Entry to Polytechnic",
        "description": "2-Year ITI passed students can enter 2nd year of Polytechnic Diploma in several states"
      }
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "sitaram-jindal-foundation"
    ],
    "sources": [
      "Directorate General of Training (DGT), Ministry of Skill Development"
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "open-schooling-flexible-after-10",
    "stage": "after_10",
    "name": "Open Schooling & Flexible Education (NIOS)",
    "stream_code": "OpenSchool",
    "category": "Flexible Distance Education",
    "subjects": [
      "Flexible choice of 5+ subjects from Science, Commerce, Humanities, or Vocational trades"
    ],
    "description": "Recognized, flexible distance education for students who need flexible self-paced learning due to financial, health, family, remote location, sports, or work constraints.",
    "suitable_for": [
      "Students who need to work while studying or support family livelihood",
      "Facing health, geographic, or economic challenges attending daily full-time junior colleges",
      "Athletes, artists, or self-directed learners who want custom subject combinations"
    ],
    "possible_courses": [
      "NIOS Senior Secondary (Equivalent to Class 12 / Intermediate)",
      "State Open School Society (TOSS in Telangana / APOSS in Andhra Pradesh)",
      "Vocational combination certificates",
      "All regular degree courses, competitive exams (JEE, NEET, CLAT) are legally accessible"
    ],
    "possible_careers": [
      "All regular careers accessible after standard Class 12; recognized across India",
      "Civil Services, Professional Degrees, Government Jobs, Private Employment"
    ],
    "skills": [
      "Self-Directed Learning",
      "Time Management",
      "Modular Exam Planning"
    ],
    "entrance_exams": [
      "Open school certificates are fully recognized by AIU, MHRD, and Association of Indian Universities for JEE, NEET, CUET, and all university admissions"
    ],
    "duration_info": "Self-paced; registration valid for 5 years with On-Demand Examination facility",
    "important_to_verify": [
      "Verify that the enrollment is with NIOS (National) or recognized State Open School (e.g. TOSS)",
      "Must choose minimum 5 subjects including at least one language for recognized certificate",
      "Study centres (AI - Accredited Institutions) provide practical exam facilities"
    ],
    "routes": [
      {
        "name": "Self-Paced Senior Secondary",
        "description": "NIOS Class 12 (Self-paced) \u2192 JEE / NEET / CUET / University Degree \u2192 Higher Education"
      },
      {
        "name": "Vocational Dual Certification",
        "description": "Academic subjects + Vocational trade (e.g., Data Entry, Electrical) \u2192 Fast-track jobs"
      }
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "hdfc-parivartan-ecss"
    ],
    "sources": [
      "National Institute of Open Schooling (NIOS), Ministry of Education"
    ],
    "verification_status": "DEMO_DATA"
  }
];

export const MOCK_CAREERS: Career[] = [
  {
    "id": "software-developer",
    "name": "Software Developer",
    "category": "Technology & Computing",
    "what_they_do": "Designs, writes, and tests computer code to build mobile apps, websites, software systems, and cloud applications that solve real-world problems.",
    "relevant_subjects": [
      "Mathematics",
      "Computer Science",
      "Physics",
      "English"
    ],
    "pathways": [
      "MPC",
      "Polytechnic (Computer Engineering)",
      "Diploma IT",
      "Any Stream + Coding Bootcamps"
    ],
    "suggested_courses": [
      "B.Tech in Computer Science / Information Technology / AI & ML",
      "BCA (Bachelor of Computer Applications)",
      "B.Sc in Computer Science / Data Science",
      "Diploma in Computer Engineering"
    ],
    "skills_required": [
      "Programming (Python, Java, JavaScript)",
      "Logical Problem Solving",
      "Algorithms & Data Structures",
      "Team Collaboration"
    ],
    "work_environments": [
      "Tech companies",
      "Startups",
      "Remote from home",
      "Banking & Finance IT units",
      "Government digital services (NIC)"
    ],
    "beginner_activities": [
      "Learn basic Python or HTML/CSS on free mobile apps or YouTube",
      "Build a simple calculator or personalized portfolio webpage",
      "Solve beginner mathematical logic puzzles and coding challenges"
    ],
    "possible_higher_studies": [
      "M.Tech in CS/AI",
      "MS in Computer Science abroad",
      "MBA in Technology Management"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "aicte-pragati-girls",
      "siemens-scholarship-program",
      "infosys-stem-stars"
    ],
    "reality_check": "Technology changes rapidly; developers must continuously learn new frameworks. Long hours in front of screens are normal, but remote work and creative problem-solving are high.",
    "education_routes": [
      "Degree Route: Class 10 \u2192 Intermediate MPC \u2192 JEE/EAMCET \u2192 B.Tech CSE (4 yrs)",
      "Diploma Route: Class 10 \u2192 POLYCET \u2192 Diploma Computer Engg (3 yrs) \u2192 Lateral B.Tech or Junior Dev role",
      "BCA Route: Class 10 \u2192 Any 10+2 stream with Maths/Comp \u2192 BCA (3 yrs) \u2192 MCA / Software Developer"
    ],
    "source": "AICTE Model Curriculum & Industry Standards 2026",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "data-analyst",
    "name": "Data Analyst",
    "category": "Technology & Analytics",
    "what_they_do": "Collects, organizes, and analyzes business and scientific data to help organizations, hospitals, and governments make informed decisions.",
    "relevant_subjects": [
      "Mathematics",
      "Statistics",
      "Computer Science",
      "Economics"
    ],
    "pathways": [
      "MPC",
      "MEC",
      "B.Sc Statistics",
      "BCA"
    ],
    "suggested_courses": [
      "B.Sc Data Science / Statistics / Mathematics",
      "B.Tech in Computer Science / Data Engineering",
      "B.Com with Analytics / Economics (Honours)",
      "BCA with Data Analytics Electives"
    ],
    "skills_required": [
      "Spreadsheets (Excel/Sheets)",
      "SQL Database Queries",
      "Python/R for Data Analysis",
      "Data Visualization (Power BI/Tableau)"
    ],
    "work_environments": [
      "E-commerce firms",
      "Consultancies",
      "Healthcare organizations",
      "Banks",
      "Public research institutes"
    ],
    "beginner_activities": [
      "Analyze cricket match scores or school exam marks using spreadsheets",
      "Create charts illustrating family monthly budgets or village demographic trends",
      "Complete a beginner SQL course on free mobile platforms"
    ],
    "possible_higher_studies": [
      "M.Sc Data Science",
      "Master in Business Analytics",
      "M.Stat at Indian Statistical Institute"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "reliance-foundation-ug",
      "central-sector-scheme-csss"
    ],
    "reality_check": "Involves clean, methodical work verifying numbers; storytelling with charts is just as important as computing formulas.",
    "education_routes": [
      "MPC Route: 10+2 MPC \u2192 B.Tech or B.Sc Data Science \u2192 Business Analyst",
      "Commerce Route: 10+2 MEC \u2192 B.Com Analytics / B.A. Economics \u2192 Data Analyst"
    ],
    "source": "NASSCOM FutureSkills Prime Career Framework",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "cybersecurity-analyst",
    "name": "Cybersecurity Analyst",
    "category": "Technology & Security",
    "what_they_do": "Protects digital systems, cloud networks, banking apps, and sensitive national data against hackers, cyber attacks, and fraud.",
    "relevant_subjects": [
      "Computer Science",
      "Mathematics",
      "Physics"
    ],
    "pathways": [
      "MPC",
      "Polytechnic (Computer/IT)",
      "B.Tech CSE Cyber Security"
    ],
    "suggested_courses": [
      "B.Tech in Cyber Security / Information Security",
      "B.Sc in Cyber Forensics / Computer Science",
      "Diploma in Computer Networking"
    ],
    "skills_required": [
      "Computer Networks (TCP/IP)",
      "Ethical Hacking Fundamentals",
      "Linux Operating System",
      "Risk Assessment"
    ],
    "work_environments": [
      "Cyber security agencies",
      "Banks and fintech companies",
      "Defence and police cyber cells",
      "Large IT enterprises"
    ],
    "beginner_activities": [
      "Learn how passwords, two-factor authentication, and encryption work",
      "Explore Linux commands on a laptop or free browser sandbox",
      "Read about real-world phishing and cyber defence case studies"
    ],
    "possible_higher_studies": [
      "M.Tech Cyber Security",
      "Industry Certifications: CEH, CompTIA Security+, CISSP"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "aicte-pragati-girls",
      "ffe-engineering-scholarship"
    ],
    "reality_check": "Requires high responsibility and ethics. Incident response can involve emergency alerts outside regular hours.",
    "education_routes": [
      "Degree Route: 10+2 MPC \u2192 B.Tech CSE (Cybersecurity) \u2192 Security Analyst",
      "Certification Route: Any Degree/Diploma + Networking (CCNA) + Ethical Hacking \u2192 SOC Analyst"
    ],
    "source": "National Cyber Security Strategy Guidelines",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "doctor",
    "name": "Doctor (Allopathic / Ayush)",
    "category": "Healthcare & Medicine",
    "what_they_do": "Diagnoses illnesses, prescribes treatments, performs medical procedures, and saves lives in hospitals, clinics, and rural health centers.",
    "relevant_subjects": [
      "Biology (Zoology & Botany)",
      "Chemistry",
      "Physics",
      "English"
    ],
    "pathways": [
      "BiPC"
    ],
    "suggested_courses": [
      "MBBS (Bachelor of Medicine & Bachelor of Surgery - 5.5 Years)",
      "BAMS / BHMS / BUMS (Ayurvedic / Homeopathic / Unani Medicine)",
      "BDS (Bachelor of Dental Surgery)"
    ],
    "skills_required": [
      "Clinical Diagnosis",
      "Patient Empathy",
      "Composure Under Pressure",
      "Continuous Medical Learning"
    ],
    "work_environments": [
      "Government & private hospitals",
      "Primary Health Centres (PHCs)",
      "Specialty clinics",
      "Medical colleges"
    ],
    "beginner_activities": [
      "Volunteer at community health camps or blood donation drives",
      "Learn first-aid basics and cardiopulmonary resuscitation (CPR)",
      "Read anatomy and health science articles in student magazines"
    ],
    "possible_higher_studies": [
      "MD / MS (Doctor of Medicine / Master of Surgery)",
      "Super-specialty (DM / MCh)"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "ongc-foundation-scholarship",
      "hdfc-parivartan-ecss"
    ],
    "reality_check": "Requires intensive, multi-year dedication (5.5 years MBBS + 3 years MD/MS). Night duties, emergency calls, and high emotional resilience are essential.",
    "education_routes": [
      "Standard Route: Class 10 \u2192 Intermediate BiPC \u2192 NEET-UG Entrance \u2192 MBBS (4.5 yrs + 1 yr compulsory internship) \u2192 Registered Medical Practitioner"
    ],
    "source": "National Medical Commission (NMC)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "nurse",
    "name": "Registered Nurse / Nursing Officer",
    "category": "Healthcare & Nursing",
    "what_they_do": "Delivers hands-on medical care, administers medications, monitors patient vital signs, and supports patient recovery and family education.",
    "relevant_subjects": [
      "Biology",
      "Chemistry",
      "English"
    ],
    "pathways": [
      "BiPC",
      "GNM Diploma (Science/Arts)"
    ],
    "suggested_courses": [
      "B.Sc Nursing (4 Years degree program)",
      "GNM (General Nursing and Midwifery - 3 Years diploma)",
      "Post-Basic B.Sc Nursing"
    ],
    "skills_required": [
      "Clinical Patient Care",
      "Medication Safety",
      "Compassion & Patience",
      "Emergency Reaction"
    ],
    "work_environments": [
      "Government AIIMS & district hospitals",
      "Private super-specialty hospitals",
      "International healthcare institutions",
      "Community clinics"
    ],
    "beginner_activities": [
      "Learn about infection control, hand hygiene, and vital health signs",
      "Support family elders with medication schedules and comfort care",
      "Explore nursing career opportunities in military nursing services (MNS)"
    ],
    "possible_higher_studies": [
      "M.Sc Nursing (Critical Care, Pediatric, Community)",
      "Nurse Practitioner qualifications"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "santoor-women-scholarship",
      "kotak-kanya-scholarship"
    ],
    "reality_check": "Physical stamina is needed for long shifts on feet. Huge global demand with high migration opportunities to UK, Gulf, and North America.",
    "education_routes": [
      "B.Sc Nursing Route: Class 10 \u2192 BiPC \u2192 State Nursing Entrance / NEET \u2192 B.Sc Nursing (4 yrs) \u2192 Nursing Officer",
      "GNM Route: Class 10 \u2192 10+2 Any Stream (Preference Science) \u2192 GNM Diploma (3 yrs) \u2192 Hospital Staff Nurse"
    ],
    "source": "Indian Nursing Council (INC)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "pharmacist",
    "name": "Pharmacist",
    "category": "Pharmaceutical Sciences",
    "what_they_do": "Prepares, dispenses, and verifies prescription medications, counsels patients on drug interactions, and conducts quality testing in pharmaceutical labs.",
    "relevant_subjects": [
      "Chemistry",
      "Biology",
      "Mathematics",
      "Physics"
    ],
    "pathways": [
      "BiPC",
      "MPC (Eligible for B.Pharm)"
    ],
    "suggested_courses": [
      "B.Pharm (Bachelor of Pharmacy - 4 Years)",
      "Pharm.D (Doctor of Pharmacy - 6 Years clinical program)",
      "D.Pharm (Diploma in Pharmacy - 2 Years)"
    ],
    "skills_required": [
      "Chemical Formulation",
      "Drug Interaction Awareness",
      "Pharmacy Law & Ethics",
      "Quality Assurance"
    ],
    "work_environments": [
      "Pharmaceutical manufacturing plants",
      "Hospital pharmacies",
      "Retail medical stores",
      "Drug testing laboratories"
    ],
    "beginner_activities": [
      "Learn to read medication labels and expiry dates accurately",
      "Understand how active ingredients (e.g. Paracetamol) work in human bodies",
      "Visit a community pharmacy and observe dispensing procedures"
    ],
    "possible_higher_studies": [
      "M.Pharm in Pharmacology / Pharmaceutics",
      "MBA in Pharmaceutical Management"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "reliance-foundation-ug",
      "tata-trust-means-grant"
    ],
    "reality_check": "Both BiPC and MPC students can study B.Pharm. Career options span from opening your own licensed pharmacy to working in Hyderabad's Pharma City export hubs.",
    "education_routes": [
      "Degree Route: Class 10 \u2192 BiPC / MPC \u2192 TS EAMCET Pharmacy \u2192 B.Pharm (4 yrs) \u2192 Registered Pharmacist (PCI)",
      "Diploma Route: Class 10 \u2192 10+2 Science \u2192 D.Pharm (2 yrs) \u2192 Retail Pharmacy License"
    ],
    "source": "Pharmacy Council of India (PCI)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "agriculture-officer",
    "name": "Agriculture Officer / Agronomist",
    "category": "Agriculture & Rural Development",
    "what_they_do": "Advises farmers on crop yields, soil health, drip irrigation, sustainable fertilizers, and implements government agricultural schemes.",
    "relevant_subjects": [
      "Biology (Botany)",
      "Chemistry",
      "Physics"
    ],
    "pathways": [
      "BiPC",
      "Diploma in Agriculture"
    ],
    "suggested_courses": [
      "B.Sc (Hons) Agriculture (4 Years)",
      "B.Sc Horticulture / Forestry / Sericulture",
      "B.Tech Agricultural Engineering"
    ],
    "skills_required": [
      "Soil Health Testing",
      "Crop Disease Diagnostics",
      "Agri-tech Knowledge",
      "Farmer Communication in Local Language"
    ],
    "work_environments": [
      "State Agriculture Departments",
      "Agro-chemical & seed companies",
      "Agricultural research stations (ICAR/PJTSAU)",
      "NABARD & rural banks"
    ],
    "beginner_activities": [
      "Test soil drainage or seed germination experiments at home",
      "Learn about organic compost and natural pest control methods",
      "Observe seasonal crop rotations and irrigation practices in your locality"
    ],
    "possible_higher_studies": [
      "M.Sc Agriculture (Agronomy, Plant Pathology)",
      "MBA in Agribusiness"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "ongc-foundation-scholarship",
      "reliance-foundation-ug"
    ],
    "reality_check": "Involves regular travel to rural farm fields and exposure to weather. Highly respected role bringing scientific methods to rural prosperity.",
    "education_routes": [
      "Standard Route: Class 10 \u2192 BiPC \u2192 TS EAMCET (Agri stream) / ICAR AIEEA \u2192 B.Sc Agriculture (4 yrs) \u2192 Agriculture Extension Officer (AEO) or Bank Specialist Officer (AFO)"
    ],
    "source": "Indian Council of Agricultural Research (ICAR)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "civil-engineer",
    "name": "Civil Engineer",
    "category": "Engineering & Construction",
    "what_they_do": "Plans, designs, supervises, and constructs buildings, bridges, dams, roads, water supply pipelines, and urban infrastructure.",
    "relevant_subjects": [
      "Mathematics",
      "Physics",
      "Engineering Drawing"
    ],
    "pathways": [
      "MPC",
      "Polytechnic (Civil Engineering)"
    ],
    "suggested_courses": [
      "B.Tech in Civil Engineering (4 Years)",
      "Diploma in Civil Engineering (3 Years)",
      "B.Arch (Architecture)"
    ],
    "skills_required": [
      "Structural Design",
      "AutoCAD & 3D Modeling",
      "Site Project Management",
      "Cost Estimation & Surveying"
    ],
    "work_environments": [
      "Construction project sites",
      "Government Public Works Department (R&B/Irrigation)",
      "Engineering consultancies",
      "Infrastructure developers"
    ],
    "beginner_activities": [
      "Observe construction techniques, beam supports, and materials used in local buildings",
      "Practice drawing accurate scaled sketches of room floor plans",
      "Learn beginner computer-aided drafting (CAD) software"
    ],
    "possible_higher_studies": [
      "M.Tech in Structural Engineering / Geo-technical",
      "NICMAR Construction Management"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "aicte-pragati-girls",
      "siemens-scholarship-program"
    ],
    "reality_check": "Involves outdoor fieldwork on sunny construction sites, safety compliance, and coordinating with diverse on-site contractor teams.",
    "education_routes": [
      "Degree Route: Class 10 \u2192 MPC \u2192 JEE/EAMCET \u2192 B.Tech Civil (4 yrs) \u2192 Site Engineer / Assistant Executive Engineer (AEE)",
      "Polytechnic Route: Class 10 \u2192 POLYCET \u2192 Diploma Civil (3 yrs) \u2192 Sub-Engineer or lateral B.Tech"
    ],
    "source": "Institution of Engineers (India)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "chartered-accountant",
    "name": "Chartered Accountant (CA)",
    "category": "Finance & Commerce",
    "what_they_do": "Audits company financial records, files tax returns, advises businesses on legal financial compliance, and designs cost-saving strategies.",
    "relevant_subjects": [
      "Accountancy",
      "Commerce",
      "Economics",
      "Mathematics"
    ],
    "pathways": [
      "MEC",
      "CEC",
      "Any Stream after 10+2"
    ],
    "suggested_courses": [
      "Chartered Accountancy Course (ICAI Foundation \u2192 Intermediate \u2192 Articleship \u2192 Final)",
      "B.Com (Honours) pursued concurrently",
      "CMA (Cost and Management Accountancy)"
    ],
    "skills_required": [
      "Financial Auditing",
      "Corporate Taxation Law",
      "Analytical Precision",
      "Business Ethics"
    ],
    "work_environments": [
      "Audit & accounting firms (Big 4)",
      "Corporate headquarters",
      "Independent private practice",
      "Government revenue boards"
    ],
    "beginner_activities": [
      "Study family income and expenditure ledger or local shop bookkeeping",
      "Understand GST concepts and invoices from everyday grocery bills",
      "Read business headlines in financial newspapers"
    ],
    "possible_higher_studies": [
      "DISA (Information Systems Audit)",
      "CFA (Chartered Financial Analyst)",
      "Insolvency Professional"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "kotak-kanya-scholarship",
      "central-sector-scheme-csss"
    ],
    "reality_check": "Exams have low pass percentages and require self-discipline and hundreds of hours of study along with 2-3 years of mandatory articleship training.",
    "education_routes": [
      "Foundation Route: Class 10 \u2192 10+2 (MEC/CEC preferred) \u2192 Register with ICAI for CA Foundation \u2192 CA Inter \u2192 3 Years Practical Articleship \u2192 CA Final \u2192 Qualified CA"
    ],
    "source": "Institute of Chartered Accountants of India (ICAI)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "teacher",
    "name": "School Teacher / Educator",
    "category": "Education & Teaching",
    "what_they_do": "Teaches academic subjects, inspires curious minds, prepares lesson plans, assesses student progress, and shapes the next generation of citizens.",
    "relevant_subjects": [
      "Any Subject: Maths, Sciences, Social Studies, English, Telugu, Hindi"
    ],
    "pathways": [
      "Any Stream (MPC, BiPC, MEC, CEC, Humanities)"
    ],
    "suggested_courses": [
      "B.Ed (Bachelor of Education - 2 Years after Graduation)",
      "D.El.Ed (Diploma in Elementary Education - 2 Years after Class 12)",
      "Integrated 4-Year B.A. B.Ed / B.Sc. B.Ed (ITEP)",
      "M.Sc / M.A. in subject (for Junior College Lecturer)"
    ],
    "skills_required": [
      "Subject Mastery",
      "Classroom Communication",
      "Patience & Empathy",
      "Instructional Design"
    ],
    "work_environments": [
      "Government schools (Zilla Parishad / Model Schools)",
      "Private schools & international academies",
      "Junior colleges",
      "Online tutoring platforms"
    ],
    "beginner_activities": [
      "Tutor younger neighbourhood students or siblings in homework",
      "Practice explaining difficult concepts simply with chalk and diagrams",
      "Participate in public speaking and storytelling activities"
    ],
    "possible_higher_studies": [
      "M.Ed (Master of Education)",
      "Ph.D for University Professorship"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "santoor-women-scholarship",
      "tata-trust-means-grant"
    ],
    "reality_check": "Stable career with good work-life balance and school vacations. Government school teaching positions (DSC/TET) involve competitive recruitment examinations.",
    "education_routes": [
      "Secondary School Teacher: 10+2 \u2192 B.Sc / B.A. (3 yrs) \u2192 B.Ed (2 yrs) \u2192 Qualify TET / DSC \u2192 School Assistant",
      "Primary School Teacher: 10+2 Any Stream \u2192 D.El.Ed (2 yrs) \u2192 Qualify TET \u2192 SGT (Secondary Grade Teacher)"
    ],
    "source": "National Council for Teacher Education (NCTE)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "lawyer",
    "name": "Lawyer / Advocate / Legal Counsel",
    "category": "Law & Justice",
    "what_they_do": "Represents clients in courts, drafts contracts, advises businesses and citizens on rights, and ensures legal justice is upheld.",
    "relevant_subjects": [
      "Civics",
      "Political Science",
      "History",
      "English",
      "Logic"
    ],
    "pathways": [
      "CEC",
      "Humanities / Arts",
      "MEC",
      "Any 10+2 Stream"
    ],
    "suggested_courses": [
      "5-Year Integrated Law (BA LLB / BBA LLB / B.Com LLB after Class 12)",
      "3-Year LLB (after any bachelor degree)"
    ],
    "skills_required": [
      "Legal Research",
      "Argumentation & Debate",
      "Drafting Legal Documents",
      "Ethical Integrity"
    ],
    "work_environments": [
      "High Courts & District Courts",
      "Corporate Law Firms",
      "Legal departments of banks and MNCs",
      "Human rights organizations"
    ],
    "beginner_activities": [
      "Read the preamble and fundamental rights in the Indian Constitution",
      "Participate in school debates and mock parliament events",
      "Analyze consumer protection rights and court judgment summaries"
    ],
    "possible_higher_studies": [
      "LL.M (Master of Laws in Constitutional / Corporate Law)",
      "Judicial Services Exam for Judge post"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "kotak-kanya-scholarship",
      "central-sector-scheme-csss"
    ],
    "reality_check": "Court litigation takes time to build a clientele and network. Corporate legal counsel roles offer structured corporate hours and starting salaries.",
    "education_routes": [
      "Integrated Route: Class 10 \u2192 10+2 Any Stream \u2192 CLAT / TS LAWCET \u2192 5-Year Integrated B.A. LLB / BBA LLB \u2192 All India Bar Exam (AIBE) \u2192 Enrolled Advocate"
    ],
    "source": "Bar Council of India (BCI)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "journalist",
    "name": "Journalist / News Reporter",
    "category": "Media & Communication",
    "what_they_do": "Investigates events, interviews public figures, writes news reports, and creates video and audio stories for newspapers, TV, and digital portals.",
    "relevant_subjects": [
      "English",
      "Telugu / Hindi",
      "Political Science",
      "History",
      "Sociology"
    ],
    "pathways": [
      "Humanities / Arts",
      "CEC",
      "Any Stream"
    ],
    "suggested_courses": [
      "BJMC (Bachelor of Journalism & Mass Communication - 3 Years)",
      "B.A. in Media Studies / English Literature / Telugu Literature",
      "Post Graduate Diploma in Journalism (IIMC / Asian College of Journalism)"
    ],
    "skills_required": [
      "News Investigation",
      "Clear Writing & Reporting",
      "Video/Mobile Journalism",
      "Fact Verification"
    ],
    "work_environments": [
      "News channels",
      "Print newspapers",
      "Digital news websites",
      "Radio & podcasting networks",
      "Field reporting"
    ],
    "beginner_activities": [
      "Write news articles about local village or school events for a bulletin board",
      "Practice interviewing grandparents or teachers on community history",
      "Read diverse newspapers in regional language and English"
    ],
    "possible_higher_studies": [
      "Master in Mass Communication",
      "Specialized Investigative Journalism fellowships"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "santoor-women-scholarship"
    ],
    "reality_check": "Deadlines can be fast-paced during breaking news. Social media fact-checking and digital video skills are vital in today's media world.",
    "education_routes": [
      "Media Route: Class 10 \u2192 10+2 Any Stream \u2192 B.A. Journalism / Mass Comm (3 yrs) \u2192 Trainee Reporter"
    ],
    "source": "Press Council of India (PCI)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "graphic-designer",
    "name": "Graphic & UI/UX Designer",
    "category": "Design & Creative Arts",
    "what_they_do": "Creates visual illustrations, logos, app interfaces, brand posters, and animations that communicate ideas clearly to users.",
    "relevant_subjects": [
      "Drawing / Fine Arts",
      "Computer Science",
      "English",
      "Psychology"
    ],
    "pathways": [
      "Humanities / Arts",
      "Any 10+2 Stream",
      "Polytechnic Animation/Graphics"
    ],
    "suggested_courses": [
      "B.Des (Bachelor of Design in Visual Communication / Interaction Design)",
      "BFA (Bachelor of Fine Arts)",
      "Diploma in Graphic Design & Multimedia",
      "B.Sc in Multimedia & Animation"
    ],
    "skills_required": [
      "Visual Composition & Color Theory",
      "Design Software (Figma, Photoshop, Illustrator)",
      "UI/UX User Empathy",
      "Typography"
    ],
    "work_environments": [
      "Advertising agencies",
      "Product tech companies",
      "Design studios",
      "Freelance from anywhere"
    ],
    "beginner_activities": [
      "Practice drawing sketches, hand lettering, and logo ideas on paper",
      "Experiment with free graphic design tools like Canva or Inkscape",
      "Redesign a poster for a local festival or school science fair"
    ],
    "possible_higher_studies": [
      "M.Des at NID / IIT IDC",
      "Interaction Design Specializations"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "sitaram-jindal-foundation"
    ],
    "reality_check": "A strong portfolio of actual design work matters far more than formal degrees. Freelance opportunities are abundant.",
    "education_routes": [
      "Design Degree: Class 10 \u2192 10+2 Any Stream \u2192 UCEED / NID DAT Entrance \u2192 B.Des (4 yrs) \u2192 UI/UX Product Designer",
      "Skill Route: Class 10 \u2192 10+2 \u2192 Graphic Design Certification + Online Portfolio (Behance) \u2192 Agency Designer"
    ],
    "source": "National Institute of Design (NID)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "entrepreneur",
    "name": "Entrepreneur / Business Founder",
    "category": "Business & Entrepreneurship",
    "what_they_do": "Identifies unmet customer needs, builds a business or startup, manages finances, hires talent, and creates employment for the community.",
    "relevant_subjects": [
      "Commerce",
      "Economics",
      "Mathematics",
      "Subject of their business idea"
    ],
    "pathways": [
      "MEC",
      "CEC",
      "MPC",
      "Polytechnic",
      "Any Stream"
    ],
    "suggested_courses": [
      "BBA (Bachelor of Business Administration)",
      "B.Com in Entrepreneurship & Innovation",
      "B.Tech with Incubation Minor",
      "Vocational Skill Diploma with MSME Training"
    ],
    "skills_required": [
      "Business Planning",
      "Financial Budgeting",
      "Sales & Negotiation",
      "Resilience & Risk Management"
    ],
    "work_environments": [
      "Own startup office",
      "Retail outlets",
      "Manufacturing units",
      "Agri-business centres"
    ],
    "beginner_activities": [
      "Organize a small school event stall or project sale to learn costs vs profits",
      "Interview a local shopkeeper or farmer about their biggest operational hurdles",
      "Draft a 1-page business plan for solving a waste management or tutoring need"
    ],
    "possible_higher_studies": [
      "MBA in Entrepreneurship",
      "Incubator programmes (T-Hub, WE-Hub, Atal Incubation)"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "reliance-foundation-ug"
    ],
    "reality_check": "No guaranteed salary at start; involves calculated risk and hard work. Can access government schemes like Mudra loans, PMEGP, and Startup India.",
    "education_routes": [
      "Any Route: Any educational stream provides domain knowledge; combine with basic accounting, sales experience, and MSME incubation."
    ],
    "source": "Ministry of Micro, Small & Medium Enterprises (MSME)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "bank-officer",
    "name": "Bank Probationary Officer (PO) / Clerk",
    "category": "Banking & Financial Services",
    "what_they_do": "Processes loans, manages customer savings, assesses creditworthiness of businesses, and facilitates digital banking transactions.",
    "relevant_subjects": [
      "Commerce",
      "Economics",
      "Mathematics",
      "English",
      "Reasoning"
    ],
    "pathways": [
      "MEC",
      "CEC",
      "MPC",
      "Any Bachelor Degree"
    ],
    "suggested_courses": [
      "Any Bachelor Degree (B.Com, B.Sc, B.A., B.Tech, BBA)"
    ],
    "skills_required": [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "Customer Service",
      "Banking Regulatory Norms"
    ],
    "work_environments": [
      "Public Sector Banks (SBI, PNB, Canara Bank)",
      "Private Banks (HDFC, ICICI)",
      "Regional Rural Banks (RRBs)"
    ],
    "beginner_activities": [
      "Visit a local bank branch and learn how savings accounts, passbooks, and UPI work",
      "Practice solving speed-maths and percentage calculation tricks",
      "Read general awareness current affairs capsules"
    ],
    "possible_higher_studies": [
      "JAIIB / CAIIB Banking certifications",
      "MBA in Banking & Finance"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "central-sector-scheme-csss",
      "hdfc-parivartan-ecss"
    ],
    "reality_check": "Requires passing competitive exams (IBPS PO, SBI PO) with strict negative marking. Excellent job security and benefits in public sector banks.",
    "education_routes": [
      "Degree + Exam Route: Class 10 \u2192 10+2 Any Stream \u2192 Any Degree (3-4 yrs) \u2192 IBPS PO / SBI PO Exam \u2192 Scale-I Bank Officer"
    ],
    "source": "Institute of Banking Personnel Selection (IBPS)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "government-administrator",
    "name": "Civil Servant / Government Administrator (IAS / IPS / Group-1)",
    "category": "Civil Services & Governance",
    "what_they_do": "Administers districts, executes welfare programs, enforces law and order, and shapes government public policies for millions of citizens.",
    "relevant_subjects": [
      "History",
      "Political Science",
      "Geography",
      "Economics",
      "Current Affairs"
    ],
    "pathways": [
      "Humanities / Arts",
      "CEC",
      "MEC",
      "MPC",
      "BiPC (Any Graduate degree)"
    ],
    "suggested_courses": [
      "Any Bachelor's Degree recognized by UGC (B.A., B.Sc., B.Com, B.Tech, MBBS)"
    ],
    "skills_required": [
      "Policy Analysis",
      "Leadership & Integrity",
      "Administrative Problem-Solving",
      "Public Communication"
    ],
    "work_environments": [
      "District Collectorates",
      "State Secretariats",
      "Central Government Ministries",
      "Police Headquarters"
    ],
    "beginner_activities": [
      "Read a national daily newspaper regularly to understand government policies",
      "Learn how your Gram Panchayat, Mandal, and District Collectorate function",
      "Practice essay writing on social topics like education, health, and agriculture"
    ],
    "possible_higher_studies": [
      "Public Policy Degrees (LBSNAA training / Harvard Kennedy School)"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "central-sector-scheme-csss"
    ],
    "reality_check": "UPSC Civil Services is one of India's most competitive exams (<0.1% selection). State Public Service Commissions (TSPSC Group 1, 2) also offer prestigious gazetted roles.",
    "education_routes": [
      "Graduate Route: Class 10 \u2192 10+2 (Any Stream) \u2192 Any Bachelor's Degree (3-4 yrs) \u2192 UPSC / State PSC Examination (Prelims, Mains, Interview) \u2192 Administrative Officer"
    ],
    "source": "Union Public Service Commission (UPSC)",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "lab-technician",
    "name": "Medical Laboratory Technician",
    "category": "Allied Health Sciences",
    "what_they_do": "Performs diagnostic blood tests, pathology tests, and analyzes laboratory samples using precision medical analyzers to help doctors detect diseases.",
    "relevant_subjects": [
      "Biology",
      "Chemistry",
      "Basic Physics"
    ],
    "pathways": [
      "BiPC",
      "DMLT after Class 10/12"
    ],
    "suggested_courses": [
      "B.Sc Medical Laboratory Technology (BMLT - 3 Years)",
      "Diploma in Medical Laboratory Technology (DMLT - 2 Years)"
    ],
    "skills_required": [
      "Pathology Testing",
      "Laboratory Equipment Calibration",
      "Sterilization Protocols",
      "Data Record Keeping"
    ],
    "work_environments": [
      "Hospital clinical laboratories",
      "Diagnostic centres (Vijaya Diagnostics, Apollo)",
      "Blood banks",
      "Public health testing labs"
    ],
    "beginner_activities": [
      "Understand microscope optics and cellular structures in school biology practicals",
      "Learn what blood hemoglobin and platelet counts indicate",
      "Observe sample collection protocols during family medical visits"
    ],
    "possible_higher_studies": [
      "M.Sc MLT in Pathology / Hematology"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "sitaram-jindal-foundation"
    ],
    "reality_check": "Requires precision and hygiene; errors in testing can lead to wrong diagnoses. High local demand in every town and district hospital.",
    "education_routes": [
      "DMLT Route: Class 10 / 10+2 Science \u2192 DMLT Diploma (2 yrs) \u2192 Certified Lab Tech",
      "Degree Route: Class 10 \u2192 BiPC \u2192 B.Sc MLT (3 yrs) \u2192 Senior Lab Technologist / Diagnostic Supervisor"
    ],
    "source": "Paramedical Board of Telangana & National Allied Health Council",
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "environmental-scientist",
    "name": "Environmental Scientist / Green Officer",
    "category": "Environmental Sciences & Sustainability",
    "what_they_do": "Monitors air and water quality, conducts environmental impact assessments, designs waste management systems, and protects forests and water bodies.",
    "relevant_subjects": [
      "Biology",
      "Chemistry",
      "Geography",
      "Physics"
    ],
    "pathways": [
      "BiPC",
      "MPC"
    ],
    "suggested_courses": [
      "B.Sc in Environmental Science / Forestry / Ecology",
      "B.Tech in Environmental Engineering",
      "B.Sc in Life Sciences with Sustainability Minor"
    ],
    "skills_required": [
      "Water & Air Pollution Testing",
      "GIS Mapping",
      "Environmental Law & Compliance",
      "Ecological Conservation"
    ],
    "work_environments": [
      "State Pollution Control Boards",
      "Renewable energy projects",
      "Forest departments",
      "Environmental NGOs and CSR arms"
    ],
    "beginner_activities": [
      "Participate in rainwater harvesting and tree plantation drives in your community",
      "Test drinking water quality using basic water testing field kits",
      "Document native plant and animal species in your local ecosystem"
    ],
    "possible_higher_studies": [
      "M.Sc / M.Tech in Environmental Engineering & Sustainability Management"
    ],
    "related_scholarship_ids": [
      "telangana-epass-postmatric",
      "reliance-foundation-ug",
      "tata-trust-means-grant"
    ],
    "reality_check": "Combines scientific laboratory tests with outdoor field sampling of lakes, forests, and industrial zones.",
    "education_routes": [
      "Science Route: Class 10 \u2192 BiPC / MPC \u2192 B.Sc / B.Tech Environmental Science (3-4 yrs) \u2192 Pollution Control Officer / Sustainability Consultant"
    ],
    "source": "Ministry of Environment, Forest and Climate Change (MoEFCC)",
    "verification_status": "DEMO_DATA"
  }
];

export const MOCK_SUBJECTS: Subject[] = [
  {
    "id": "class10-mathematics",
    "name": "Class 10 Mathematics",
    "level": "class_10",
    "stream_code": "general",
    "category": "Foundational Quantitative Skills",
    "overview": "Builds fundamental algebra, arithmetic, geometry, and coordinate systems essential for intermediate science and commerce streams.",
    "units": [
      {
        "unit_id": "u1",
        "name": "Algebra & Number Systems",
        "topics": [
          "Real Numbers & Euclid's Lemma",
          "Polynomials & Factorization",
          "Pair of Linear Equations in Two Variables",
          "Quadratic Equations"
        ],
        "objectives": [
          "Solve linear equations algebraically and graphically",
          "Find roots of quadratic equations using factoring and formula"
        ],
        "summary": "Equations represent relationships between unknown quantities and real-world costs or measurements.",
        "example": "If 2 pens and 3 notebooks cost \u20b960, and 4 pens and 1 notebook cost \u20b950, find the cost of each item using simultaneous linear equations.",
        "practice_task": "Write down a linear equation to budget your weekly study notebook expenses and solve for unknown quantities."
      },
      {
        "unit_id": "u2",
        "name": "Coordinate Geometry & Trigonometry",
        "topics": [
          "Distance Formula & Section Formula",
          "Trigonometric Ratios (sin, cos, tan)",
          "Trigonometric Identities",
          "Heights & Distances"
        ],
        "objectives": [
          "Calculate distance and midpoints on coordinate plane",
          "Calculate heights of trees or buildings using angle of elevation"
        ],
        "summary": "Trigonometry connects side lengths of right-angled triangles with angles, widely used in navigation, construction, and gaming.",
        "example": "Standing 20 meters away from a mobile tower, the angle of elevation to the top is 45\u00b0. The height of the tower is 20 \u00d7 tan(45\u00b0) = 20 meters.",
        "practice_task": "Estimate the height of a flagpole or school building using your shadow and trigonometry ratios on a sunny morning."
      },
      {
        "unit_id": "u3",
        "name": "Geometry & Mensuration",
        "topics": [
          "Similar Triangles & Pythagoras Theorem",
          "Circles & Tangents",
          "Surface Areas and Volumes of Combined Solids"
        ],
        "objectives": [
          "Apply Pythagoras theorem in everyday measurements",
          "Calculate water storage capacity of cylindrical and conical tanks"
        ],
        "summary": "Mensuration calculates perimeter, area, and 3D volumes of cylinders, cones, and spheres.",
        "example": "A cylindrical farm well of diameter 7m and depth 20m: Volume = \u03c0 \u00d7 r\u00b2 \u00d7 h = (22/7) \u00d7 (3.5)\u00b2 \u00d7 20 = 770 cubic meters.",
        "practice_task": "Calculate the volume of water stored in your home storage bucket or water tank using basic geometry measurements."
      }
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "class10-science",
    "name": "Class 10 General Science",
    "level": "class_10",
    "stream_code": "general",
    "category": "Physical & Life Sciences",
    "overview": "Integrates chemical reactions, physical optics and electricity, and biological life processes in everyday human and natural environments.",
    "units": [
      {
        "unit_id": "u1",
        "name": "Chemical Reactions & Matter",
        "topics": [
          "Types of Chemical Reactions",
          "Acids, Bases and Salts & pH Scale",
          "Metals and Non-metals",
          "Carbon and its Compounds"
        ],
        "objectives": [
          "Identify oxidation and reduction in rusting",
          "Understand pH scale in soil acidity and digestive health"
        ],
        "summary": "Chemical changes rearrange atoms to create new substances with distinct physical and chemical properties.",
        "example": "Rusting of iron: 4Fe + 3O2 + xH2O \u2192 2Fe2O3.xH2O (Hydrated ferric oxide), which can be prevented by painting or galvanizing with zinc.",
        "practice_task": "Test the acidity or alkalinity of lemon juice, soap water, and baking soda using turmeric paper as a natural indicator."
      },
      {
        "unit_id": "u2",
        "name": "Electricity & Magnetism",
        "topics": [
          "Electric Current & Potential Difference",
          "Ohm's Law (V = IR)",
          "Resistors in Series & Parallel",
          "Magnetic Effects of Electric Current"
        ],
        "objectives": [
          "Calculate electric power and monthly domestic electricity bill units",
          "Understand how electromagnets and electric motors work"
        ],
        "summary": "Current is the flow of electric charge driven by voltage potential across a circuit resistance.",
        "example": "If an electric fan operates on 220V drawing 0.5A current: Power = V \u00d7 I = 220 \u00d7 0.5 = 110 Watts. Operating 10 hours uses 1.1 kWh (units).",
        "practice_task": "Inspect your home electricity meter and calculate how many kilowatt-hours (units) were consumed over 24 hours."
      },
      {
        "unit_id": "u3",
        "name": "Life Processes & Environment",
        "topics": [
          "Nutrition in Plants & Animals",
          "Respiration & Aerobic vs Anaerobic",
          "Transportation in Human Circulatory System",
          "Ecosystems & Food Webs"
        ],
        "objectives": [
          "Explain photosynthesis and digestive nutrient absorption",
          "Understand energy pyramids and environmental conservation"
        ],
        "summary": "Living organisms maintain life through continuous energy conversion, circulation of nutrients, and waste excretion.",
        "example": "Photosynthesis: 6CO2 + 6H2O + Sunlight \u2192 C6H12O6 + 6O2, converting solar energy into edible glucose for the biosphere.",
        "practice_task": "Observe stomata in a leaf underside or record your pulse rate before and after 2 minutes of brisk spot jogging."
      }
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "class10-social",
    "name": "Class 10 Social Studies",
    "level": "class_10",
    "stream_code": "general",
    "category": "Society, Governance & Economy",
    "overview": "Covers Indian constitutional framework, geographical resources, historical freedom movements, and economic development concepts.",
    "units": [
      {
        "unit_id": "u1",
        "name": "Democracy & The Constitution",
        "topics": [
          "Preamble & Constitutional Values",
          "Federalism & Division of Powers",
          "Electoral Politics & Election Commission",
          "Social Movements"
        ],
        "objectives": [
          "Understand the fundamental rights guaranteed by Article 14-32",
          "Know how Gram Panchayats and state assemblies function"
        ],
        "summary": "The Constitution is the supreme law of India establishing democratic governance and protecting individual liberties.",
        "example": "Universal Adult Suffrage guarantees that every Indian citizen aged 18 and above has one vote of equal value regardless of caste, gender, or wealth.",
        "practice_task": "List the names of your local ward member, sarpanch, MLA, and MP, and identify two public amenities maintained by them."
      },
      {
        "unit_id": "u2",
        "name": "Resources, Agriculture & Geography",
        "topics": [
          "Land and Soil Resources",
          "Water Resources & Multipurpose River Projects",
          "Agriculture (Kharif, Rabi, Zaid seasons)",
          "Minerals & Energy Resources"
        ],
        "objectives": [
          "Classify major soil types in Deccan plateau",
          "Identify principal food crops (paddy, wheat) and cash crops (cotton, chilli)"
        ],
        "summary": "Sustainable utilization of natural resources is essential for food security and industrial employment.",
        "example": "Kharif crops (e.g. Paddy, Cotton) are sown in June with monsoon arrival and harvested in September-October.",
        "practice_task": "Draw a seasonal agricultural calendar for your district showing sowing and harvesting months of three primary crops."
      },
      {
        "unit_id": "u3",
        "name": "Economic Development & Sectors",
        "topics": [
          "Development Concepts & Per Capita Income",
          "Sectors of Indian Economy (Primary, Secondary, Tertiary)",
          "Money, Banking & Credit",
          "Globalization"
        ],
        "objectives": [
          "Distinguish between formal bank credit and informal moneylender debt",
          "Understand shifting employment from agriculture to services"
        ],
        "summary": "Development includes equitable health, education, and human dignity beyond purely measuring GDP numbers.",
        "example": "A Self-Help Group (SHG) pools savings to provide low-interest loans to women members, avoiding exploitative informal moneylenders.",
        "practice_task": "Interview a local artisan, farmer, and shopkeeper and classify each occupation into primary, secondary, or tertiary sector."
      }
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "class10-english",
    "name": "Class 10 English Language & Communication",
    "level": "class_10",
    "stream_code": "general",
    "category": "Language & Communication",
    "overview": "Builds reading comprehension, practical grammar, letter writing, and professional communication skills required for higher education.",
    "units": [
      {
        "unit_id": "u1",
        "name": "Functional Grammar & Syntax",
        "topics": [
          "Tenses & Subject-Verb Agreement",
          "Active and Passive Voice",
          "Direct and Indirect Speech",
          "Prepositions & Articles"
        ],
        "objectives": [
          "Construct error-free sentences in present, past, and future tenses",
          "Convert spoken conversation into reported indirect speech"
        ],
        "summary": "Mastering grammar rules ensures that your written assignments and professional letters are clear and persuasive.",
        "example": "Active: 'The principal awarded the scholarship.' \u2192 Passive: 'The scholarship was awarded by the principal.'",
        "practice_task": "Write five sentences in present perfect tense describing tasks you have completed today."
      },
      {
        "unit_id": "u2",
        "name": "Writing Skills & Correspondence",
        "topics": [
          "Formal Letter to Authorities / Principal",
          "Application for Fee Concession / Bonafide",
          "Essay Writing & Paragraph Expansion",
          "Notice Writing"
        ],
        "objectives": [
          "Format formal letters with correct salutation, subject line, and signature",
          "Draft concise notices for school bulletin boards"
        ],
        "summary": "Formal correspondence follows standardized professional formats used across government offices and colleges.",
        "example": "Subject line: 'Application for issuance of Study & Bonafide Certificate - Reg.' stating roll number, academic year, and specific purpose.",
        "practice_task": "Draft a formal application letter to your college principal requesting fee reimbursement verification."
      }
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "mpc-mathematics",
    "name": "Intermediate MPC Mathematics",
    "level": "intermediate",
    "stream_code": "MPC",
    "category": "Higher Analytical Mathematics",
    "overview": "Advanced mathematical foundations covering calculus, matrices, vectors, and coordinate geometry for engineering and technology aspirants.",
    "units": [
      {
        "unit_id": "u1",
        "name": "Matrices & Determinants",
        "topics": [
          "Types of Matrices & Operations",
          "Determinants & Properties",
          "Inverse of Matrix & Cramer's Rule",
          "Rank of Matrix"
        ],
        "objectives": [
          "Solve systems of linear equations with multiple variables using matrices",
          "Apply matrices in computer graphics transformations"
        ],
        "summary": "Matrices organize multi-dimensional data and represent linear transformations used in engineering physics and software games.",
        "example": "Finding the determinant of a 2x2 matrix |[a, b], [c, d]| = ad - bc. If determinant \u2260 0, unique solution exists.",
        "practice_task": "Represent three simultaneous daily expenditure equations as a matrix equation AX = B and solve using Cramer's rule."
      },
      {
        "unit_id": "u2",
        "name": "Differential Calculus",
        "topics": [
          "Limits, Continuity & Differentiability",
          "Derivatives of Algebraic & Trig Functions",
          "Chain Rule & Product Rule",
          "Applications of Derivatives (Maxima & Minima)"
        ],
        "objectives": [
          "Compute instantaneous rates of change in velocity and acceleration",
          "Determine maximum and minimum points of practical cost curves"
        ],
        "summary": "Calculus measures how one quantity continuously changes in response to another, central to all engineering physics.",
        "example": "Derivative of position s(t) = 5t\u00b2 + 2t with respect to time gives velocity v(t) = ds/dt = 10t + 2.",
        "practice_task": "Find the dimensions of a rectangular solar plot with fixed perimeter 40m that maximizes its surface area using calculus."
      }
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "mpc-physics",
    "name": "Intermediate MPC Physics",
    "level": "intermediate",
    "stream_code": "MPC",
    "category": "Physical Mechanics & Energy",
    "overview": "Fundamental laws governing mechanical motion, energy conservation, thermodynamics, and electromagnetism.",
    "units": [
      {
        "unit_id": "u1",
        "name": "Mechanics & Laws of Motion",
        "topics": [
          "Kinematics in 1D & 2D (Projectile Motion)",
          "Newton's Laws of Motion & Friction",
          "Work, Energy and Power",
          "Collisions & Conservation of Momentum"
        ],
        "objectives": [
          "Calculate range and trajectory of projectiles",
          "Apply conservation of mechanical energy in oscillating and moving bodies"
        ],
        "summary": "Newtonian mechanics governs macroscopic mechanical forces, friction, rocket propulsion, and vehicular motion.",
        "example": "A ball thrown at angle \u03b8 with velocity u reaches maximum range R = (u\u00b2 sin 2\u03b8) / g at \u03b8 = 45\u00b0.",
        "practice_task": "Measure the time a small stone takes to drop from a 2-meter height and calculate local acceleration due to gravity using s = 0.5gt\u00b2."
      },
      {
        "unit_id": "u2",
        "name": "Thermodynamics & Heat Transfer",
        "topics": [
          "Thermal Properties of Matter",
          "First Law of Thermodynamics (\u0394Q = \u0394U + \u0394W)",
          "Heat Engines & Second Law",
          "Carnot Engine Efficiency"
        ],
        "objectives": [
          "Understand heat transfer via conduction, convection, and radiation",
          "Analyze thermodynamic efficiency limits of internal combustion engines"
        ],
        "summary": "Thermodynamics describes how thermal energy transfers into mechanical work in engines, refrigerators, and power plants.",
        "example": "First law: Heat added to a gas equals increase in internal energy plus work done by the expanding gas on the piston.",
        "practice_task": "Explain why earthen pots (matkas) cool drinking water naturally in summer using evaporative cooling principles."
      }
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "mpc-chemistry",
    "name": "Intermediate MPC Chemistry",
    "level": "intermediate",
    "stream_code": "MPC",
    "category": "Chemical Structure & Bonding",
    "overview": "Atomic orbitals, periodic trends, chemical thermodynamics, and introductory organic reaction mechanisms.",
    "units": [
      {
        "unit_id": "u1",
        "name": "Atomic Structure & Periodic Trends",
        "topics": [
          "Bohr's Model & Quantum Numbers (n, l, m, s)",
          "Electronic Configurations (Aufbau & Pauli)",
          "Periodic Trends in Ionization Enthalpy & Electronegativity"
        ],
        "objectives": [
          "Write orbital electron configurations for first 30 elements",
          "Predict chemical reactivity from periodic table positioning"
        ],
        "summary": "Electrons in discrete quantum orbitals determine the valence, chemical bonds, and optical spectra of elements.",
        "example": "Sodium (Z=11): 1s\u00b2 2s\u00b2 2p\u2076 3s\u00b9 easily loses its single 3s electron to form a stable Na+ cation with neon configuration.",
        "practice_task": "Draw the Bohr orbital diagram and electron configuration for Oxygen (Z=8) and Chlorine (Z=17)."
      },
      {
        "unit_id": "u2",
        "name": "Chemical Bonding & Molecular Structure",
        "topics": [
          "Ionic vs Covalent Bonding",
          "Lewis Dot Structures",
          "VSEPR Theory & Molecular Shapes",
          "Hybridization (sp, sp2, sp3)"
        ],
        "objectives": [
          "Determine 3D molecular geometry of water, methane, and carbon dioxide",
          "Understand hydrogen bonding in DNA and water anomalies"
        ],
        "summary": "Atoms bond by transferring or sharing valence electrons to achieve stable octet noble gas configurations.",
        "example": "Methane (CH4) has sp\u00b3 hybridization resulting in a symmetrical tetrahedral geometry with bond angle 109.5\u00b0.",
        "practice_task": "Build 3D models of methane (CH4) and water (H2O) using clay/dough and toothpicks to visualize bond angles."
      }
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "bipc-biology",
    "name": "Intermediate BiPC Biology",
    "level": "intermediate",
    "stream_code": "BiPC",
    "category": "Life Sciences & Human Biology",
    "overview": "Detailed study of cellular biology, genetics, human anatomy, physiology, and ecological biodiversity.",
    "units": [
      {
        "unit_id": "u1",
        "name": "Cell Biology & Genetics",
        "topics": [
          "Cell Structure & Organelles",
          "Mitosis and Meiosis Cell Division",
          "Mendelian Genetics & Inheritance Laws",
          "Structure of DNA & RNA"
        ],
        "objectives": [
          "Differentiate between mitosis growth division and meiosis germ cell division",
          "Trace monohybrid genetic crosses and dominant/recessive traits"
        ],
        "summary": "The cell is the structural unit of life; genetic codes stored in DNA sequence guide development and inheritance.",
        "example": "Crossing pure tall (TT) and pure dwarf (tt) pea plants yields 100% tall offspring (Tt) in F1 generation due to dominance.",
        "practice_task": "Create a Punnett square predicting eye color or blood group probabilities between parents."
      },
      {
        "unit_id": "u2",
        "name": "Human Physiology & Organ Systems",
        "topics": [
          "Digestive System & Enzyme Action",
          "Circulatory System & Cardiac Cycle",
          "Excretory System & Nephron Function",
          "Neural Control & Endocrine Hormones"
        ],
        "objectives": [
          "Explain blood filtration mechanism in kidney nephrons",
          "Understand hormonal regulation of blood sugar by insulin and glucagon"
        ],
        "summary": "Organ systems coordinate through neuro-endocrine feedback loops to maintain physiological homeostasis.",
        "example": "The human heart pumps oxygenated blood through systemic circulation via the left ventricle aorta at systolic pressure ~120 mm Hg.",
        "practice_task": "Draw and label a nephron with Bowman's capsule, Glomerulus, and collecting duct."
      }
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "mec-economics",
    "name": "Intermediate MEC Economics",
    "level": "intermediate",
    "stream_code": "MEC",
    "category": "Commercial Economics & Markets",
    "overview": "Microeconomic consumer behaviors, market pricing, macroeconomic indicators, and banking systems.",
    "units": [
      {
        "unit_id": "u1",
        "name": "Microeconomics & Market Mechanisms",
        "topics": [
          "Law of Demand & Elasticity",
          "Consumer Utility & Indifference Curves",
          "Cost and Revenue Curves",
          "Market Structures (Monopoly, Perfect Competition)"
        ],
        "objectives": [
          "Calculate price elasticity of demand",
          "Understand market equilibrium where demand curve intersects supply curve"
        ],
        "summary": "Microeconomics analyzes how individual consumers and firms allocate scarce resources to maximize satisfaction and profits.",
        "example": "If price of onions rises by 20% and demand falls by 10%, price elasticity = -10% / 20% = -0.5 (inelastic demand).",
        "practice_task": "Survey your local market for five commodities and identify whether their demand is price elastic or inelastic."
      },
      {
        "unit_id": "u2",
        "name": "Macroeconomics & Monetary Policy",
        "topics": [
          "Gross Domestic Product (GDP) & National Income",
          "Inflation & Consumer Price Index (CPI)",
          "Central Banking & RBI Monetary Policy",
          "Government Budgets & Fiscal Deficit"
        ],
        "objectives": [
          "Understand how Reserve Bank of India controls inflation using Repo Rate",
          "Differentiate revenue expenditure from capital infrastructure investment"
        ],
        "summary": "Macroeconomics evaluates aggregate national indicators including employment, price stability, and economic growth.",
        "example": "When inflation rises, the RBI increases the repo rate, making borrowing costlier and reducing excess money supply in circulation.",
        "practice_task": "Read the latest RBI monetary policy announcement and explain what the current repo rate is in your own words."
      }
    ],
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "cec-civics",
    "name": "Intermediate CEC Civics & Governance",
    "level": "intermediate",
    "stream_code": "CEC",
    "category": "Political Science & Public Systems",
    "overview": "Constitutional law, democratic structures, public administration, and human rights frameworks.",
    "units": [
      {
        "unit_id": "u1",
        "name": "The Indian State & Constitution",
        "topics": [
          "Salient Features of Indian Constitution",
          "Fundamental Rights & Directive Principles",
          "Union Executive (President, Prime Minister)",
          "Parliamentary System & Lawmaking"
        ],
        "objectives": [
          "Understand how bills become laws through Lok Sabha and Rajya Sabha",
          "Analyze the role of independent Judiciary in constitutional review"
        ],
        "summary": "Civics examines the rights and duties of citizens and the balance of powers between Legislature, Executive, and Judiciary.",
        "example": "The Supreme Court acts as the guardian of Fundamental Rights through writ petitions under Article 32 (Habeas Corpus, Mandamus, Quo Warranto).",
        "practice_task": "Create a diagram illustrating the journey of a bill from introduction in parliament to Presidential assent."
      },
      {
        "unit_id": "u2",
        "name": "Local Self-Government & Public Administration",
        "topics": [
          "73rd and 74th Constitutional Amendments",
          "Panchayati Raj Three-Tier System",
          "Municipal Corporations & Urban Governance",
          "Right to Information (RTI) Act"
        ],
        "objectives": [
          "Explain decentralization of power to Gram Panchayats",
          "Draft an RTI application requesting public expenditure information"
        ],
        "summary": "Decentralized governance empowers local communities to manage rural drinking water, sanitation, and school facilities directly.",
        "example": "Gram Sabha gives all registered village voters the legal power to review development projects and social audit expenditure.",
        "practice_task": "Draft a mock Right to Information (RTI) application seeking information on road repair tenders in your locality."
      }
    ],
    "verification_status": "DEMO_DATA"
  }
];

export const MOCK_QUIZZES: QuizQuestion[] = [
  {
    "id": "q-m10-001",
    "subject_id": "class10-mathematics",
    "subject_name": "Class 10 Mathematics",
    "level": "class_10",
    "question": "What is the value of x in the linear equation: 2x + 4 = 10?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "correct_answer": "3",
    "explanation": "Subtract 4 from both sides: 2x = 6. Divide both sides by 2: x = 3.",
    "topic": "Linear Equations",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "2x + 4 = 10 \u0c05\u0c28\u0c47 \u0c38\u0c30\u0c33 \u0c38\u0c2e\u0c40\u0c15\u0c30\u0c23\u0c02\u0c32\u0c4b x \u0c35\u0c3f\u0c32\u0c41\u0c35 \u0c0e\u0c02\u0c24?",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ]
      },
      "hi": {
        "question": "2x + 4 = 10 \u0930\u0948\u0916\u093f\u0915 \u0938\u092e\u0940\u0915\u0930\u0923 \u092e\u0947\u0902 x \u0915\u093e \u092e\u093e\u0928 \u0915\u094d\u092f\u093e \u0939\u0948?",
        "options": [
          "2",
          "3",
          "4",
          "5"
        ]
      }
    }
  },
  {
    "id": "q-m10-002",
    "subject_id": "class10-mathematics",
    "subject_name": "Class 10 Mathematics",
    "level": "class_10",
    "question": "If the discriminant b\u00b2 - 4ac of a quadratic equation is greater than zero, what is the nature of its roots?",
    "options": [
      "Real and distinct",
      "Real and equal",
      "No real roots",
      "Undefined"
    ],
    "correct_answer": "Real and distinct",
    "explanation": "When b\u00b2 - 4ac > 0, the quadratic equation has two real and distinct roots.",
    "topic": "Quadratic Equations",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c12\u0c15 \u0c35\u0c30\u0c4d\u0c17 \u0c38\u0c2e\u0c40\u0c15\u0c30\u0c23\u0c02\u0c32\u0c4b \u0c35\u0c3f\u0c1a\u0c15\u0c4d\u0c37\u0c23 b\u00b2 - 4ac > 0 \u0c05\u0c2f\u0c3f\u0c24\u0c47, \u0c2e\u0c42\u0c32\u0c3e\u0c32\u0c41 \u0c0e\u0c32\u0c3e \u0c09\u0c02\u0c1f\u0c3e\u0c2f\u0c3f?",
        "options": [
          "\u0c35\u0c3e\u0c38\u0c4d\u0c24\u0c35\u0c3e\u0c32\u0c41 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 \u0c35\u0c3f\u0c2d\u0c3f\u0c28\u0c4d\u0c28\u0c3e\u0c32\u0c41",
          "\u0c35\u0c3e\u0c38\u0c4d\u0c24\u0c35\u0c3e\u0c32\u0c41 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 \u0c38\u0c2e\u0c3e\u0c28\u0c3e\u0c32\u0c41",
          "\u0c35\u0c3e\u0c38\u0c4d\u0c24\u0c35 \u0c2e\u0c42\u0c32\u0c3e\u0c32\u0c41 \u0c32\u0c47\u0c35\u0c41",
          "\u0c28\u0c3f\u0c30\u0c4d\u0c35\u0c1a\u0c3f\u0c02\u0c1a\u0c2c\u0c21\u0c32\u0c47\u0c26\u0c41"
        ]
      },
      "hi": {
        "question": "\u092f\u0926\u093f \u0926\u094d\u0935\u093f\u0918\u093e\u0924 \u0938\u092e\u0940\u0915\u0930\u0923 \u092e\u0947\u0902 \u0935\u093f\u0935\u093f\u0915\u094d\u0924\u0915\u0930 b\u00b2 - 4ac > 0 \u0939\u094b, \u0924\u094b \u092e\u0942\u0932\u094b\u0902 \u0915\u0940 \u092a\u094d\u0930\u0915\u0943\u0924\u093f \u0915\u094d\u092f\u093e \u0939\u094b\u0917\u0940?",
        "options": [
          "\u0935\u093e\u0938\u094d\u0924\u0935\u093f\u0915 \u0914\u0930 \u0905\u0938\u092e\u093e\u0928",
          "\u0935\u093e\u0938\u094d\u0924\u0935\u093f\u0915 \u0914\u0930 \u0938\u092e\u093e\u0928",
          "\u0915\u094b\u0908 \u0935\u093e\u0938\u094d\u0924\u0935\u093f\u0915 \u092e\u0942\u0932 \u0928\u0939\u0940\u0902",
          "\u0905\u092a\u0930\u093f\u092d\u093e\u0937\u093f\u0924"
        ]
      }
    }
  },
  {
    "id": "q-m10-003",
    "subject_id": "class10-mathematics",
    "subject_name": "Class 10 Mathematics",
    "level": "class_10",
    "question": "What is the value of sin(30\u00b0) + cos(60\u00b0)?",
    "options": [
      "0.5",
      "1.0",
      "1.5",
      "0"
    ],
    "correct_answer": "1.0",
    "explanation": "sin(30\u00b0) = 1/2 and cos(60\u00b0) = 1/2. Adding them: 1/2 + 1/2 = 1.",
    "topic": "Trigonometry",
    "difficulty": "intermediate",
    "translations": {
      "te": {
        "question": "sin(30\u00b0) + cos(60\u00b0) \u0c35\u0c3f\u0c32\u0c41\u0c35 \u0c0e\u0c02\u0c24?",
        "options": [
          "0.5",
          "1.0",
          "1.5",
          "0"
        ]
      },
      "hi": {
        "question": "sin(30\u00b0) + cos(60\u00b0) \u0915\u093e \u092e\u093e\u0928 \u0915\u094d\u092f\u093e \u0939\u0948?",
        "options": [
          "0.5",
          "1.0",
          "1.5",
          "0"
        ]
      }
    }
  },
  {
    "id": "q-m10-004",
    "subject_id": "class10-mathematics",
    "subject_name": "Class 10 Mathematics",
    "level": "class_10",
    "question": "What is the distance between the points (0, 0) and (3, 4)?",
    "options": [
      "3",
      "4",
      "5",
      "7"
    ],
    "correct_answer": "5",
    "explanation": "Distance formula = \u221a((3-0)\u00b2 + (4-0)\u00b2) = \u221a(9 + 16) = \u221a25 = 5.",
    "topic": "Coordinate Geometry",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "(0, 0) \u0c2e\u0c30\u0c3f\u0c2f\u0c41 (3, 4) \u0c2c\u0c3f\u0c02\u0c26\u0c41\u0c35\u0c41\u0c32 \u0c2e\u0c27\u0c4d\u0c2f \u0c26\u0c42\u0c30\u0c02 \u0c0e\u0c02\u0c24?",
        "options": [
          "3",
          "4",
          "5",
          "7"
        ]
      },
      "hi": {
        "question": "\u092c\u093f\u0902\u0926\u0941\u0913\u0902 (0, 0) \u0914\u0930 (3, 4) \u0915\u0947 \u092c\u0940\u091a \u0915\u0940 \u0926\u0942\u0930\u0940 \u0915\u094d\u092f\u093e \u0939\u0948?",
        "options": [
          "3",
          "4",
          "5",
          "7"
        ]
      }
    }
  },
  {
    "id": "q-m10-005",
    "subject_id": "class10-mathematics",
    "subject_name": "Class 10 Mathematics",
    "level": "class_10",
    "question": "What is the formula for the volume of a right circular cylinder?",
    "options": [
      "\u03c0r\u00b2h",
      "2\u03c0rh",
      "4/3 \u03c0r\u00b3",
      "1/3 \u03c0r\u00b2h"
    ],
    "correct_answer": "\u03c0r\u00b2h",
    "explanation": "Volume of a cylinder is base area times height: V = \u03c0r\u00b2h.",
    "topic": "Mensuration",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c35\u0c43\u0c24\u0c4d\u0c24\u0c3e\u0c15\u0c3e\u0c30 \u0c38\u0c4d\u0c25\u0c42\u0c2a\u0c02 \u0c2f\u0c4a\u0c15\u0c4d\u0c15 \u0c18\u0c28\u0c2a\u0c30\u0c3f\u0c2e\u0c3e\u0c23 \u0c38\u0c42\u0c24\u0c4d\u0c30\u0c02 \u0c0f\u0c2e\u0c3f\u0c1f\u0c3f?",
        "options": [
          "\u03c0r\u00b2h",
          "2\u03c0rh",
          "4/3 \u03c0r\u00b3",
          "1/3 \u03c0r\u00b2h"
        ]
      },
      "hi": {
        "question": "\u090f\u0915 \u0932\u092e\u094d\u092c \u0935\u0943\u0924\u094d\u0924\u0940\u092f \u092c\u0947\u0932\u0928 \u0915\u0947 \u0906\u092f\u0924\u0928 \u0915\u093e \u0938\u0942\u0924\u094d\u0930 \u0915\u094d\u092f\u093e \u0939\u0948?",
        "options": [
          "\u03c0r\u00b2h",
          "2\u03c0rh",
          "4/3 \u03c0r\u00b3",
          "1/3 \u03c0r\u00b2h"
        ]
      }
    }
  },
  {
    "id": "q-m10-006",
    "subject_id": "class10-mathematics",
    "subject_name": "Class 10 Mathematics",
    "level": "class_10",
    "question": "In an Arithmetic Progression (AP) with first term a = 2 and common difference d = 3, what is the 10th term?",
    "options": [
      "27",
      "29",
      "31",
      "33"
    ],
    "correct_answer": "29",
    "explanation": "Formula: a_n = a + (n - 1)d. For 10th term: 2 + (9 \u00d7 3) = 2 + 27 = 29.",
    "topic": "Arithmetic Progressions",
    "difficulty": "intermediate",
    "translations": {
      "te": {
        "question": "\u0c2e\u0c4a\u0c26\u0c1f\u0c3f \u0c2a\u0c26\u0c02 a = 2 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 \u0c38\u0c3e\u0c2e\u0c3e\u0c28\u0c4d\u0c2f \u0c2d\u0c47\u0c26\u0c02 d = 3 \u0c15\u0c32\u0c3f\u0c17\u0c3f\u0c28 \u0c05\u0c02\u0c15\u0c36\u0c4d\u0c30\u0c47\u0c22\u0c3f\u0c32\u0c4b 10\u0c35 \u0c2a\u0c26\u0c02 \u0c0e\u0c02\u0c24?",
        "options": [
          "27",
          "29",
          "31",
          "33"
        ]
      },
      "hi": {
        "question": "\u0938\u092e\u093e\u0928\u093e\u0902\u0924\u0930 \u0936\u094d\u0930\u0947\u0923\u0940 (AP) \u092e\u0947\u0902 \u092a\u0939\u0932\u093e \u092a\u0926 a = 2 \u0914\u0930 \u0938\u093e\u0930\u094d\u0935 \u0905\u0902\u0924\u0930 d = 3 \u0939\u0948, \u0924\u094b 10\u0935\u093e\u0902 \u092a\u0926 \u0915\u094d\u092f\u093e \u0939\u094b\u0917\u093e?",
        "options": [
          "27",
          "29",
          "31",
          "33"
        ]
      }
    }
  },
  {
    "id": "q-m10-007",
    "subject_id": "class10-mathematics",
    "subject_name": "Class 10 Mathematics",
    "level": "class_10",
    "question": "What is the HCF of 24 and 36 using prime factorization?",
    "options": [
      "6",
      "12",
      "18",
      "72"
    ],
    "correct_answer": "12",
    "explanation": "24 = 2\u00b3 \u00d7 3, 36 = 2\u00b2 \u00d7 3\u00b2. HCF = 2\u00b2 \u00d7 3 = 12.",
    "topic": "Real Numbers",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "24 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 36 \u0c32 \u0c17\u0c38\u0c3e\u0c2d\u0c3e (HCF) \u0c0e\u0c02\u0c24?",
        "options": [
          "6",
          "12",
          "18",
          "72"
        ]
      },
      "hi": {
        "question": "24 \u0914\u0930 36 \u0915\u093e \u092e\u0939\u0924\u094d\u0924\u092e \u0938\u092e\u093e\u092a\u0935\u0930\u094d\u0924\u0915 (HCF) \u0915\u094d\u092f\u093e \u0939\u0948?",
        "options": [
          "6",
          "12",
          "18",
          "72"
        ]
      }
    }
  },
  {
    "id": "q-m10-008",
    "subject_id": "class10-mathematics",
    "subject_name": "Class 10 Mathematics",
    "level": "class_10",
    "question": "True or False: The probability of an impossible event is always 0.",
    "options": [
      "True",
      "False"
    ],
    "correct_answer": "True",
    "explanation": "By definition in probability theory, an event that cannot occur has probability 0.",
    "topic": "Probability",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c28\u0c3f\u0c1c\u0c02 \u0c32\u0c47\u0c26\u0c3e \u0c05\u0c2c\u0c26\u0c4d\u0c27\u0c02: \u0c05\u0c38\u0c02\u0c2d\u0c35 \u0c38\u0c02\u0c18\u0c1f\u0c28 \u0c2f\u0c4a\u0c15\u0c4d\u0c15 \u0c38\u0c02\u0c2d\u0c3e\u0c35\u0c4d\u0c2f\u0c24 \u0c0e\u0c32\u0c4d\u0c32\u0c2a\u0c4d\u0c2a\u0c41\u0c21\u0c42 0.",
        "options": [
          "\u0c28\u0c3f\u0c1c\u0c02",
          "\u0c05\u0c2c\u0c26\u0c4d\u0c27\u0c02"
        ]
      },
      "hi": {
        "question": "\u0938\u0924\u094d\u092f \u092f\u093e \u0905\u0938\u0924\u094d\u092f: \u090f\u0915 \u0905\u0938\u0902\u092d\u0935 \u0918\u091f\u0928\u093e \u0915\u0940 \u092a\u094d\u0930\u093e\u092f\u093f\u0915\u0924\u093e \u0939\u092e\u0947\u0936\u093e 0 \u0939\u094b\u0924\u0940 \u0939\u0948\u0964",
        "options": [
          "\u0938\u0924\u094d\u092f",
          "\u0905\u0938\u0924\u094d\u092f"
        ]
      }
    }
  },
  {
    "id": "q-s10-001",
    "subject_id": "class10-science",
    "subject_name": "Class 10 General Science",
    "level": "class_10",
    "question": "According to Ohm's Law, what is the mathematical relationship between Voltage (V), Current (I), and Resistance (R)?",
    "options": [
      "V = I / R",
      "V = I \u00d7 R",
      "I = V \u00d7 R",
      "R = V \u00d7 I"
    ],
    "correct_answer": "V = I \u00d7 R",
    "explanation": "Ohm's law states that potential difference V is directly proportional to current I: V = IR.",
    "topic": "Electricity",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c13\u0c2e\u0c4d \u0c28\u0c3f\u0c2f\u0c2e\u0c02 \u0c2a\u0c4d\u0c30\u0c15\u0c3e\u0c30\u0c02, \u0c35\u0c4b\u0c32\u0c4d\u0c1f\u0c47\u0c1c\u0c4d (V), \u0c35\u0c3f\u0c26\u0c4d\u0c2f\u0c41\u0c24\u0c4d \u0c2a\u0c4d\u0c30\u0c35\u0c3e\u0c39\u0c02 (I), \u0c2e\u0c30\u0c3f\u0c2f\u0c41 \u0c28\u0c3f\u0c30\u0c4b\u0c27\u0c02 (R) \u0c2e\u0c27\u0c4d\u0c2f \u0c38\u0c02\u0c2c\u0c02\u0c27\u0c02 \u0c0f\u0c2e\u0c3f\u0c1f\u0c3f?",
        "options": [
          "V = I / R",
          "V = I \u00d7 R",
          "I = V \u00d7 R",
          "R = V \u00d7 I"
        ]
      },
      "hi": {
        "question": "\u0913\u092e \u0915\u0947 \u0928\u093f\u092f\u092e \u0915\u0947 \u0905\u0928\u0941\u0938\u093e\u0930, \u0935\u094b\u0932\u094d\u091f\u0947\u091c (V), \u0927\u093e\u0930\u093e (I), \u0914\u0930 \u092a\u094d\u0930\u0924\u093f\u0930\u094b\u0927 (R) \u092e\u0947\u0902 \u0915\u094d\u092f\u093e \u0938\u0902\u092c\u0902\u0927 \u0939\u0948?",
        "options": [
          "V = I / R",
          "V = I \u00d7 R",
          "I = V \u00d7 R",
          "R = V \u00d7 I"
        ]
      }
    }
  },
  {
    "id": "q-s10-002",
    "subject_id": "class10-science",
    "subject_name": "Class 10 General Science",
    "level": "class_10",
    "question": "What is the pH value of pure distilled water at 25\u00b0C?",
    "options": [
      "0",
      "7",
      "10",
      "14"
    ],
    "correct_answer": "7",
    "explanation": "Neutral solutions such as pure water have a neutral pH of exactly 7.",
    "topic": "Acids, Bases & Salts",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c38\u0c4d\u0c35\u0c1a\u0c4d\u0c1b\u0c2e\u0c48\u0c28 \u0c28\u0c40\u0c1f\u0c3f pH \u0c35\u0c3f\u0c32\u0c41\u0c35 \u0c0e\u0c02\u0c24?",
        "options": [
          "0",
          "7",
          "10",
          "14"
        ]
      },
      "hi": {
        "question": "\u0936\u0941\u0926\u094d\u0927 \u0906\u0938\u0941\u0924 \u091c\u0932 \u0915\u093e pH \u092e\u093e\u0928 \u0915\u094d\u092f\u093e \u0939\u094b\u0924\u093e \u0939\u0948?",
        "options": [
          "0",
          "7",
          "10",
          "14"
        ]
      }
    }
  },
  {
    "id": "q-s10-003",
    "subject_id": "class10-science",
    "subject_name": "Class 10 General Science",
    "level": "class_10",
    "question": "Which organelle is known as the 'powerhouse of the cell' for synthesizing ATP?",
    "options": [
      "Ribosome",
      "Mitochondria",
      "Golgi apparatus",
      "Nucleus"
    ],
    "correct_answer": "Mitochondria",
    "explanation": "Mitochondria carry out cellular respiration and produce ATP (Adenosine Triphosphate), the cell's energy currency.",
    "topic": "Life Processes",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c15\u0c23\u0c02\u0c32\u0c4b ATP \u0c28\u0c41 \u0c09\u0c24\u0c4d\u0c2a\u0c24\u0c4d\u0c24\u0c3f \u0c1a\u0c47\u0c38\u0c47 '\u0c15\u0c23 \u0c36\u0c15\u0c4d\u0c24\u0c4d\u0c2f\u0c3e\u0c17\u0c3e\u0c30\u0c3e\u0c32\u0c41' \u0c05\u0c28\u0c3f \u0c35\u0c47\u0c1f\u0c3f\u0c28\u0c3f \u0c2a\u0c3f\u0c32\u0c41\u0c38\u0c4d\u0c24\u0c3e\u0c30\u0c41?",
        "options": [
          "\u0c30\u0c48\u0c2c\u0c4b\u0c1c\u0c4b\u0c2e\u0c41\u0c32\u0c41",
          "\u0c2e\u0c48\u0c1f\u0c4b\u0c15\u0c3e\u0c02\u0c21\u0c4d\u0c30\u0c3f\u0c2f\u0c3e",
          "\u0c17\u0c3e\u0c32\u0c4d\u0c1c\u0c40 \u0c38\u0c02\u0c15\u0c4d\u0c32\u0c3f\u0c37\u0c4d\u0c1f\u0c02",
          "\u0c15\u0c47\u0c02\u0c26\u0c4d\u0c30\u0c15\u0c02"
        ]
      },
      "hi": {
        "question": "\u0915\u094b\u0936\u093f\u0915\u093e \u0915\u093e '\u090a\u0930\u094d\u091c\u093e \u0917\u0943\u0939' (\u092a\u093e\u0935\u0930\u0939\u093e\u0909\u0938) \u0915\u093f\u0938\u0947 \u0915\u0939\u093e \u091c\u093e\u0924\u093e \u0939\u0948?",
        "options": [
          "\u0930\u093e\u0907\u092c\u094b\u0938\u094b\u092e",
          "\u092e\u093e\u0907\u091f\u094b\u0915\u0949\u0928\u094d\u0921\u094d\u0930\u093f\u092f\u093e",
          "\u0917\u0949\u0932\u094d\u091c\u0940 \u0915\u093e\u092f",
          "\u0915\u0947\u0928\u094d\u0926\u094d\u0930\u0915"
        ]
      }
    }
  },
  {
    "id": "q-s10-004",
    "subject_id": "class10-science",
    "subject_name": "Class 10 General Science",
    "level": "class_10",
    "question": "Which type of mirror is commonly used as a rear-view mirror in vehicles to give a wide field of view?",
    "options": [
      "Concave mirror",
      "Convex mirror",
      "Plane mirror",
      "Parabolic mirror"
    ],
    "correct_answer": "Convex mirror",
    "explanation": "Convex mirrors always form diminished, erect virtual images and provide a wider field of view for drivers.",
    "topic": "Light - Reflection & Refraction",
    "difficulty": "intermediate",
    "translations": {
      "te": {
        "question": "\u0c35\u0c3e\u0c39\u0c28\u0c3e\u0c32\u0c4d\u0c32\u0c4b \u0c35\u0c46\u0c28\u0c41\u0c15 \u0c26\u0c43\u0c36\u0c4d\u0c2f\u0c3e\u0c28\u0c4d\u0c28\u0c3f \u0c1a\u0c42\u0c21\u0c1f\u0c3e\u0c28\u0c3f\u0c15\u0c3f \u0c0f \u0c30\u0c15\u0c2e\u0c48\u0c28 \u0c05\u0c26\u0c4d\u0c26\u0c02 \u0c09\u0c2a\u0c2f\u0c4b\u0c17\u0c3f\u0c38\u0c4d\u0c24\u0c3e\u0c30\u0c41?",
        "options": [
          "\u0c2a\u0c41\u0c1f\u0c3e\u0c15\u0c3e\u0c30 \u0c26\u0c30\u0c4d\u0c2a\u0c23\u0c02",
          "\u0c15\u0c41\u0c02\u0c2d\u0c3e\u0c15\u0c3e\u0c30 \u0c26\u0c30\u0c4d\u0c2a\u0c23\u0c02",
          "\u0c38\u0c2e\u0c24\u0c32 \u0c26\u0c30\u0c4d\u0c2a\u0c23\u0c02",
          "\u0c2a\u0c3e\u0c30\u0c3e\u0c2c\u0c4a\u0c32\u0c3f\u0c15\u0c4d \u0c26\u0c30\u0c4d\u0c2a\u0c23\u0c02"
        ]
      },
      "hi": {
        "question": "\u0935\u093e\u0939\u0928\u094b\u0902 \u092e\u0947\u0902 \u092a\u0940\u091b\u0947 \u0915\u093e \u0926\u0943\u0936\u094d\u092f \u0926\u0947\u0916\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u0915\u093f\u0938 \u0926\u0930\u094d\u092a\u0923 \u0915\u093e \u0909\u092a\u092f\u094b\u0917 \u0915\u093f\u092f\u093e \u091c\u093e\u0924\u093e \u0939\u0948?",
        "options": [
          "\u0905\u0935\u0924\u0932 \u0926\u0930\u094d\u092a\u0923",
          "\u0909\u0924\u094d\u0924\u0932 \u0926\u0930\u094d\u092a\u0923",
          "\u0938\u092e\u0924\u0932 \u0926\u0930\u094d\u092a\u0923",
          "\u092a\u0930\u0935\u0932\u092f\u093f\u0915 \u0926\u0930\u094d\u092a\u0923"
        ]
      }
    }
  },
  {
    "id": "q-s10-005",
    "subject_id": "class10-science",
    "subject_name": "Class 10 General Science",
    "level": "class_10",
    "question": "What gas is released when a metal reacts with dilute hydrochloric acid?",
    "options": [
      "Oxygen",
      "Carbon dioxide",
      "Hydrogen",
      "Nitrogen"
    ],
    "correct_answer": "Hydrogen",
    "explanation": "Metals react with dilute acids to produce metal salts and liberate Hydrogen gas (H2): Zn + 2HCl \u2192 ZnCl2 + H2.",
    "topic": "Chemical Reactions",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c32\u0c4b\u0c39\u0c3e\u0c32\u0c41 \u0c39\u0c48\u0c21\u0c4d\u0c30\u0c4b\u0c15\u0c4d\u0c32\u0c4b\u0c30\u0c3f\u0c15\u0c4d \u0c06\u0c2e\u0c4d\u0c32\u0c02\u0c24\u0c4b \u0c1a\u0c30\u0c4d\u0c2f \u0c1c\u0c30\u0c3f\u0c2a\u0c3f\u0c28\u0c2a\u0c4d\u0c2a\u0c41\u0c21\u0c41 \u0c0f \u0c35\u0c3e\u0c2f\u0c41\u0c35\u0c41 \u0c35\u0c46\u0c32\u0c41\u0c35\u0c21\u0c41\u0c24\u0c41\u0c02\u0c26\u0c3f?",
        "options": [
          "\u0c06\u0c15\u0c4d\u0c38\u0c3f\u0c1c\u0c28\u0c4d",
          "\u0c15\u0c3e\u0c30\u0c4d\u0c2c\u0c28\u0c4d \u0c21\u0c2f\u0c3e\u0c15\u0c4d\u0c38\u0c48\u0c21\u0c4d",
          "\u0c39\u0c48\u0c21\u0c4d\u0c30\u0c4b\u0c1c\u0c28\u0c4d",
          "\u0c28\u0c48\u0c1f\u0c4d\u0c30\u0c4b\u0c1c\u0c28\u0c4d"
        ]
      },
      "hi": {
        "question": "\u0927\u093e\u0924\u0941\u090f\u0902 \u0924\u0928\u0941 \u0939\u093e\u0907\u0921\u094d\u0930\u094b\u0915\u094d\u0932\u094b\u0930\u093f\u0915 \u0905\u092e\u094d\u0932 \u0915\u0947 \u0938\u093e\u0925 \u0905\u092d\u093f\u0915\u094d\u0930\u093f\u092f\u093e \u0915\u0930\u0928\u0947 \u092a\u0930 \u0915\u094c\u0928 \u0938\u0940 \u0917\u0948\u0938 \u092e\u0941\u0915\u094d\u0924 \u0915\u0930\u0924\u0940 \u0939\u0948\u0902?",
        "options": [
          "\u0911\u0915\u094d\u0938\u0940\u091c\u0928",
          "\u0915\u093e\u0930\u094d\u092c\u0928 \u0921\u093e\u0907\u0911\u0915\u094d\u0938\u093e\u0907\u0921",
          "\u0939\u093e\u0907\u0921\u094d\u0930\u094b\u091c\u0928",
          "\u0928\u093e\u0907\u091f\u094d\u0930\u094b\u091c\u0928"
        ]
      }
    }
  },
  {
    "id": "q-s10-006",
    "subject_id": "class10-science",
    "subject_name": "Class 10 General Science",
    "level": "class_10",
    "question": "What is the green pigment in plant leaves that absorbs sunlight for photosynthesis?",
    "options": [
      "Hemoglobin",
      "Chlorophyll",
      "Carotene",
      "Anthocyanin"
    ],
    "correct_answer": "Chlorophyll",
    "explanation": "Chlorophyll inside chloroplasts captures photon energy from sunlight to drive photosynthesis.",
    "topic": "Life Processes",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c2e\u0c4a\u0c15\u0c4d\u0c15\u0c32 \u0c06\u0c15\u0c41\u0c32\u0c32\u0c4b \u0c15\u0c3f\u0c30\u0c23\u0c1c\u0c28\u0c4d\u0c2f \u0c38\u0c02\u0c2f\u0c4b\u0c17\u0c15\u0c4d\u0c30\u0c3f\u0c2f\u0c15\u0c41 \u0c15\u0c3e\u0c02\u0c24\u0c3f\u0c28\u0c3f \u0c17\u0c4d\u0c30\u0c39\u0c3f\u0c02\u0c1a\u0c47 \u0c06\u0c15\u0c41\u0c2a\u0c1a\u0c4d\u0c1a \u0c35\u0c30\u0c4d\u0c23\u0c26\u0c4d\u0c30\u0c35\u0c4d\u0c2f\u0c02 \u0c0f\u0c26\u0c3f?",
        "options": [
          "\u0c39\u0c3f\u0c2e\u0c4b\u0c17\u0c4d\u0c32\u0c4b\u0c2c\u0c3f\u0c28\u0c4d",
          "\u0c15\u0c4d\u0c32\u0c4b\u0c30\u0c4b\u0c2b\u0c3f\u0c32\u0c4d (\u0c2a\u0c24\u0c4d\u0c30\u0c39\u0c30\u0c3f\u0c24\u0c02)",
          "\u0c15\u0c46\u0c30\u0c4b\u0c1f\u0c3f\u0c28\u0c4d",
          "\u0c06\u0c02\u0c25\u0c4b\u0c38\u0c48\u0c28\u0c3f\u0c28\u0c4d"
        ]
      },
      "hi": {
        "question": "\u092a\u094c\u0927\u094b\u0902 \u0915\u0940 \u092a\u0924\u094d\u0924\u093f\u092f\u094b\u0902 \u092e\u0947\u0902 \u092a\u094d\u0930\u0915\u093e\u0936 \u0938\u0902\u0936\u094d\u0932\u0947\u0937\u0923 \u0915\u0947 \u0932\u093f\u090f \u0938\u0942\u0930\u094d\u092f \u0915\u093e \u092a\u094d\u0930\u0915\u093e\u0936 \u0905\u0935\u0936\u094b\u0937\u093f\u0924 \u0915\u0930\u0928\u0947 \u0935\u093e\u0932\u093e \u0939\u0930\u093e \u0935\u0930\u094d\u0923\u0915 \u0915\u094c\u0928 \u0938\u093e \u0939\u0948?",
        "options": [
          "\u0939\u0940\u092e\u094b\u0917\u094d\u0932\u094b\u092c\u093f\u0928",
          "\u0915\u094d\u0932\u094b\u0930\u094b\u092b\u093f\u0932 (\u092a\u0930\u094d\u0923\u0939\u0930\u093f\u0924)",
          "\u0915\u0948\u0930\u094b\u091f\u0940\u0928",
          "\u090f\u0902\u0925\u094b\u0938\u093e\u092f\u0928\u093f\u0928"
        ]
      }
    }
  },
  {
    "id": "q-s10-007",
    "subject_id": "class10-science",
    "subject_name": "Class 10 General Science",
    "level": "class_10",
    "question": "What is the commercial unit of electrical energy consumed in domestic households?",
    "options": [
      "Joule",
      "Watt",
      "Kilowatt-hour (kWh)",
      "Ampere"
    ],
    "correct_answer": "Kilowatt-hour (kWh)",
    "explanation": "1 commercial unit of electricity = 1 kilowatt-hour (kWh) = 3.6 \u00d7 10\u2076 Joules.",
    "topic": "Electricity",
    "difficulty": "intermediate",
    "translations": {
      "te": {
        "question": "\u0c17\u0c43\u0c39\u0c3e\u0c32\u0c32\u0c4b \u0c35\u0c3f\u0c26\u0c4d\u0c2f\u0c41\u0c24\u0c4d \u0c35\u0c3f\u0c28\u0c3f\u0c2f\u0c4b\u0c17\u0c3e\u0c28\u0c4d\u0c28\u0c3f \u0c15\u0c4a\u0c32\u0c3f\u0c1a\u0c47 \u0c35\u0c3e\u0c23\u0c3f\u0c1c\u0c4d\u0c2f \u0c2a\u0c4d\u0c30\u0c2e\u0c3e\u0c23\u0c02 \u0c0f\u0c26\u0c3f?",
        "options": [
          "\u0c1c\u0c4c\u0c32\u0c4d",
          "\u0c35\u0c3e\u0c1f\u0c4d",
          "\u0c15\u0c3f\u0c32\u0c4b\u0c35\u0c3e\u0c1f\u0c4d-\u0c05\u0c35\u0c30\u0c4d (kWh)",
          "\u0c06\u0c02\u0c2a\u0c3f\u0c2f\u0c30\u0c4d"
        ]
      },
      "hi": {
        "question": "\u0918\u0930\u094b\u0902 \u092e\u0947\u0902 \u0935\u093f\u0926\u094d\u092f\u0941\u0924 \u090a\u0930\u094d\u091c\u093e \u0916\u092a\u0924 \u0915\u0940 \u0935\u094d\u092f\u093e\u0935\u0938\u093e\u092f\u093f\u0915 \u0907\u0915\u093e\u0908 \u0915\u094d\u092f\u093e \u0939\u0948?",
        "options": [
          "\u091c\u0942\u0932",
          "\u0935\u093e\u091f",
          "\u0915\u093f\u0932\u094b\u0935\u093e\u091f-\u0918\u0902\u091f\u093e (kWh)",
          "\u090f\u092e\u094d\u092a\u0940\u092f\u0930"
        ]
      }
    }
  },
  {
    "id": "q-s10-008",
    "subject_id": "class10-science",
    "subject_name": "Class 10 General Science",
    "level": "class_10",
    "question": "Which of the following is an example of an exothermic chemical reaction?",
    "options": [
      "Photosynthesis",
      "Respiration",
      "Evaporation of water",
      "Melting of ice"
    ],
    "correct_answer": "Respiration",
    "explanation": "Respiration breaks down glucose with oxygen, releasing heat energy, making it an exothermic reaction.",
    "topic": "Chemical Reactions",
    "difficulty": "intermediate",
    "translations": {
      "te": {
        "question": "\u0c15\u0c3f\u0c02\u0c26\u0c3f \u0c35\u0c3e\u0c1f\u0c3f\u0c32\u0c4b \u0c09\u0c37\u0c4d\u0c23\u0c2e\u0c4b\u0c1a\u0c15 \u0c30\u0c38\u0c3e\u0c2f\u0c28 \u0c1a\u0c30\u0c4d\u0c2f\u0c15\u0c41 \u0c09\u0c26\u0c3e\u0c39\u0c30\u0c23 \u0c0f\u0c26\u0c3f?",
        "options": [
          "\u0c15\u0c3f\u0c30\u0c23\u0c1c\u0c28\u0c4d\u0c2f \u0c38\u0c02\u0c2f\u0c4b\u0c17\u0c15\u0c4d\u0c30\u0c3f\u0c2f",
          "\u0c36\u0c4d\u0c35\u0c3e\u0c38\u0c15\u0c4d\u0c30\u0c3f\u0c2f",
          "\u0c28\u0c40\u0c1f\u0c3f \u0c2d\u0c3e\u0c37\u0c4d\u0c2a\u0c40\u0c2d\u0c35\u0c28\u0c02",
          "\u0c2e\u0c02\u0c1a\u0c41 \u0c15\u0c30\u0c17\u0c21\u0c02"
        ]
      },
      "hi": {
        "question": "\u0928\u093f\u092e\u094d\u0928\u0932\u093f\u0916\u093f\u0924 \u092e\u0947\u0902 \u0938\u0947 \u090a\u0937\u094d\u092e\u093e\u0915\u094d\u0937\u0947\u092a\u0940 \u0930\u093e\u0938\u093e\u092f\u0928\u093f\u0915 \u0905\u092d\u093f\u0915\u094d\u0930\u093f\u092f\u093e \u0915\u093e \u0909\u0926\u093e\u0939\u0930\u0923 \u0915\u094c\u0928 \u0938\u093e \u0939\u0948?",
        "options": [
          "\u092a\u094d\u0930\u0915\u093e\u0936 \u0938\u0902\u0936\u094d\u0932\u0947\u0937\u0923",
          "\u0936\u094d\u0935\u0938\u0928",
          "\u091c\u0932 \u0915\u093e \u0935\u093e\u0937\u094d\u092a\u0940\u0915\u0930\u0923",
          "\u092c\u0930\u094d\u092b \u0915\u093e \u092a\u093f\u0918\u0932\u0928\u093e"
        ]
      }
    }
  },
  {
    "id": "q-soc-001",
    "subject_id": "class10-social",
    "subject_name": "Class 10 Social Studies",
    "level": "class_10",
    "question": "At what age do Indian citizens acquire Universal Adult Franchise (the legal right to vote)?",
    "options": [
      "16 years",
      "18 years",
      "21 years",
      "25 years"
    ],
    "correct_answer": "18 years",
    "explanation": "The 61st Constitutional Amendment lowered the voting age from 21 to 18 years for all citizens.",
    "topic": "Democracy & Elections",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c2d\u0c3e\u0c30\u0c24\u0c40\u0c2f \u0c2a\u0c4c\u0c30\u0c41\u0c32\u0c15\u0c41 \u0c38\u0c3e\u0c30\u0c4d\u0c35\u0c24\u0c4d\u0c30\u0c3f\u0c15 \u0c35\u0c2f\u0c4b\u0c1c\u0c28 \u0c13\u0c1f\u0c41 \u0c39\u0c15\u0c4d\u0c15\u0c41 \u0c0f \u0c35\u0c2f\u0c38\u0c4d\u0c38\u0c41\u0c32\u0c4b \u0c32\u0c2d\u0c3f\u0c38\u0c4d\u0c24\u0c41\u0c02\u0c26\u0c3f?",
        "options": [
          "16 \u0c38\u0c02\u0c35\u0c24\u0c4d\u0c38\u0c30\u0c3e\u0c32\u0c41",
          "18 \u0c38\u0c02\u0c35\u0c24\u0c4d\u0c38\u0c30\u0c3e\u0c32\u0c41",
          "21 \u0c38\u0c02\u0c35\u0c24\u0c4d\u0c38\u0c30\u0c3e\u0c32\u0c41",
          "25 \u0c38\u0c02\u0c35\u0c24\u0c4d\u0c38\u0c30\u0c3e\u0c32\u0c41"
        ]
      },
      "hi": {
        "question": "\u092d\u093e\u0930\u0924\u0940\u092f \u0928\u093e\u0917\u0930\u093f\u0915\u094b\u0902 \u0915\u094b \u0938\u093e\u0930\u094d\u0935\u092d\u094c\u092e\u093f\u0915 \u0935\u092f\u0938\u094d\u0915 \u092e\u0924\u093e\u0927\u093f\u0915\u093e\u0930 \u0915\u093f\u0938 \u0906\u092f\u0941 \u092e\u0947\u0902 \u092a\u094d\u0930\u093e\u092a\u094d\u0924 \u0939\u094b\u0924\u093e \u0939\u0948?",
        "options": [
          "16 \u0935\u0930\u094d\u0937",
          "18 \u0935\u0930\u094d\u0937",
          "21 \u0935\u0930\u094d\u0937",
          "25 \u0935\u0930\u094d\u0937"
        ]
      }
    }
  },
  {
    "id": "q-soc-002",
    "subject_id": "class10-social",
    "subject_name": "Class 10 Social Studies",
    "level": "class_10",
    "question": "Which sector of the economy includes agriculture, forestry, animal husbandry, and fishing?",
    "options": [
      "Primary Sector",
      "Secondary Sector",
      "Tertiary Sector",
      "Quaternary Sector"
    ],
    "correct_answer": "Primary Sector",
    "explanation": "The Primary sector involves direct extraction and harvesting of natural resources.",
    "topic": "Economic Sectors",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c35\u0c4d\u0c2f\u0c35\u0c38\u0c3e\u0c2f\u0c02, \u0c05\u0c1f\u0c35\u0c40 \u0c38\u0c02\u0c2a\u0c26, \u0c2a\u0c36\u0c41\u0c2a\u0c4b\u0c37\u0c23 \u0c0f \u0c06\u0c30\u0c4d\u0c25\u0c3f\u0c15 \u0c30\u0c02\u0c17\u0c3e\u0c28\u0c3f\u0c15\u0c3f \u0c1a\u0c46\u0c02\u0c26\u0c3f\u0c28\u0c35\u0c3f?",
        "options": [
          "\u0c2a\u0c4d\u0c30\u0c3e\u0c25\u0c2e\u0c3f\u0c15 \u0c30\u0c02\u0c17\u0c02",
          "\u0c26\u0c4d\u0c35\u0c3f\u0c24\u0c40\u0c2f \u0c30\u0c02\u0c17\u0c02",
          "\u0c38\u0c47\u0c35\u0c3e \u0c30\u0c02\u0c17\u0c02 (\u0c24\u0c43\u0c24\u0c40\u0c2f)",
          "\u0c1a\u0c24\u0c41\u0c30\u0c4d\u0c25 \u0c30\u0c02\u0c17\u0c02"
        ]
      },
      "hi": {
        "question": "\u0915\u0943\u0937\u093f, \u0935\u093e\u0928\u093f\u0915\u0940 \u0914\u0930 \u092a\u0936\u0941\u092a\u093e\u0932\u0928 \u0905\u0930\u094d\u0925\u0935\u094d\u092f\u0935\u0938\u094d\u0925\u093e \u0915\u0947 \u0915\u093f\u0938 \u0915\u094d\u0937\u0947\u0924\u094d\u0930 \u092e\u0947\u0902 \u0906\u0924\u0947 \u0939\u0948\u0902?",
        "options": [
          "\u092a\u094d\u0930\u093e\u0925\u092e\u093f\u0915 \u0915\u094d\u0937\u0947\u0924\u094d\u0930",
          "\u0926\u094d\u0935\u093f\u0924\u0940\u092f\u0915 \u0915\u094d\u0937\u0947\u0924\u094d\u0930",
          "\u0924\u0943\u0924\u0940\u092f\u0915 \u0915\u094d\u0937\u0947\u0924\u094d\u0930",
          "\u091a\u0924\u0941\u0930\u094d\u0925\u0915 \u0915\u094d\u0937\u0947\u0924\u094d\u0930"
        ]
      }
    }
  },
  {
    "id": "q-soc-003",
    "subject_id": "class10-social",
    "subject_name": "Class 10 Social Studies",
    "level": "class_10",
    "question": "Who was the Chairman of the Drafting Committee of the Indian Constitution?",
    "options": [
      "Mahatma Gandhi",
      "Dr. B.R. Ambedkar",
      "Jawaharlal Nehru",
      "Sardar Vallabhbhai Patel"
    ],
    "correct_answer": "Dr. B.R. Ambedkar",
    "explanation": "Dr. Bhimrao Ramji Ambedkar served as the Chairman of the Drafting Committee.",
    "topic": "Indian Constitution",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c2d\u0c3e\u0c30\u0c24 \u0c30\u0c3e\u0c1c\u0c4d\u0c2f\u0c3e\u0c02\u0c17 \u0c2e\u0c41\u0c38\u0c3e\u0c2f\u0c3f\u0c26\u0c3e \u0c15\u0c2e\u0c3f\u0c1f\u0c40 \u0c1a\u0c48\u0c30\u0c4d\u0c2e\u0c28\u0c4d \u0c0e\u0c35\u0c30\u0c41?",
        "options": [
          "\u0c2e\u0c39\u0c3e\u0c24\u0c4d\u0c2e\u0c3e \u0c17\u0c3e\u0c02\u0c27\u0c40",
          "\u0c21\u0c3e\u0c15\u0c4d\u0c1f\u0c30\u0c4d \u0c2c\u0c3f.\u0c06\u0c30\u0c4d. \u0c05\u0c02\u0c2c\u0c47\u0c26\u0c4d\u0c15\u0c30\u0c4d",
          "\u0c1c\u0c35\u0c39\u0c30\u0c4d\u200c\u0c32\u0c3e\u0c32\u0c4d \u0c28\u0c46\u0c39\u0c4d\u0c30\u0c42",
          "\u0c38\u0c30\u0c4d\u0c26\u0c3e\u0c30\u0c4d \u0c35\u0c32\u0c4d\u0c32\u0c2d\u0c4d\u200c\u0c2d\u0c3e\u0c2f\u0c4d \u0c2a\u0c1f\u0c47\u0c32\u0c4d"
        ]
      },
      "hi": {
        "question": "\u092d\u093e\u0930\u0924\u0940\u092f \u0938\u0902\u0935\u093f\u0927\u093e\u0928 \u0915\u0940 \u092a\u094d\u0930\u093e\u0930\u0942\u092a \u0938\u092e\u093f\u0924\u093f \u0915\u0947 \u0905\u0927\u094d\u092f\u0915\u094d\u0937 \u0915\u094c\u0928 \u0925\u0947?",
        "options": [
          "\u092e\u0939\u093e\u0924\u094d\u092e\u093e \u0917\u093e\u0902\u0927\u0940",
          "\u0921\u0949. \u092c\u0940.\u0906\u0930. \u0905\u092e\u094d\u092c\u0947\u0921\u0915\u0930",
          "\u091c\u0935\u093e\u0939\u0930\u0932\u093e\u0932 \u0928\u0947\u0939\u0930\u0942",
          "\u0938\u0930\u0926\u093e\u0930 \u0935\u0932\u094d\u0932\u092d\u092d\u093e\u0908 \u092a\u091f\u0947\u0932"
        ]
      }
    }
  },
  {
    "id": "q-soc-004",
    "subject_id": "class10-social",
    "subject_name": "Class 10 Social Studies",
    "level": "class_10",
    "question": "Which soil type covers most of the Deccan plateau and is ideal for cotton cultivation?",
    "options": [
      "Alluvial Soil",
      "Black Soil (Regur)",
      "Red Soil",
      "Laterite Soil"
    ],
    "correct_answer": "Black Soil (Regur)",
    "explanation": "Black soil has high clay content and water retention, making it ideally suited for cotton crops.",
    "topic": "Soil & Agriculture",
    "difficulty": "intermediate",
    "translations": {
      "te": {
        "question": "\u0c26\u0c15\u0c4d\u0c15\u0c28\u0c4d \u0c2a\u0c40\u0c20\u0c2d\u0c42\u0c2e\u0c3f\u0c32\u0c4b \u0c35\u0c3f\u0c38\u0c4d\u0c24\u0c30\u0c3f\u0c02\u0c1a\u0c3f \u0c2a\u0c24\u0c4d\u0c24\u0c3f \u0c2a\u0c02\u0c1f\u0c15\u0c41 \u0c05\u0c24\u0c4d\u0c2f\u0c02\u0c24 \u0c05\u0c28\u0c41\u0c35\u0c48\u0c28 \u0c28\u0c47\u0c32\u0c32\u0c41 \u0c0f\u0c35\u0c3f?",
        "options": [
          "\u0c12\u0c02\u0c21\u0c4d\u0c30\u0c41 \u0c28\u0c47\u0c32\u0c32\u0c41",
          "\u0c28\u0c32\u0c4d\u0c32\u0c30\u0c47\u0c17\u0c21\u0c3f \u0c28\u0c47\u0c32\u0c32\u0c41",
          "\u0c0e\u0c30\u0c4d\u0c30 \u0c28\u0c47\u0c32\u0c32\u0c41",
          "\u0c32\u0c3e\u0c1f\u0c30\u0c48\u0c1f\u0c4d \u0c28\u0c47\u0c32\u0c32\u0c41"
        ]
      },
      "hi": {
        "question": "\u0926\u0915\u094d\u0915\u0928 \u0915\u0947 \u092a\u0920\u093e\u0930 \u092e\u0947\u0902 \u0915\u092a\u093e\u0938 \u0915\u0940 \u0916\u0947\u0924\u0940 \u0915\u0947 \u0932\u093f\u090f \u0938\u092c\u0938\u0947 \u0909\u092a\u092f\u0941\u0915\u094d\u0924 \u092e\u093f\u091f\u094d\u091f\u0940 \u0915\u094c\u0928 \u0938\u0940 \u0939\u0948?",
        "options": [
          "\u091c\u0932\u094b\u0922\u093c \u092e\u093f\u091f\u094d\u091f\u0940",
          "\u0915\u093e\u0932\u0940 \u092e\u093f\u091f\u094d\u091f\u0940 (\u0930\u0947\u0917\u0941\u0930)",
          "\u0932\u093e\u0932 \u092e\u093f\u091f\u094d\u091f\u0940",
          "\u0932\u0948\u091f\u0947\u0930\u093e\u0907\u091f \u092e\u093f\u091f\u094d\u091f\u0940"
        ]
      }
    }
  },
  {
    "id": "q-eng-001",
    "subject_id": "class10-english",
    "subject_name": "Class 10 English",
    "level": "class_10",
    "question": "Choose the correct preposition: 'She has been studying in this college _____ 2024.'",
    "options": [
      "for",
      "since",
      "from",
      "at"
    ],
    "correct_answer": "since",
    "explanation": "'Since' is used to denote a specific point of starting time in the past.",
    "topic": "Grammar - Prepositions",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c38\u0c30\u0c48\u0c28 \u0c35\u0c3f\u0c2d\u0c15\u0c4d\u0c24\u0c3f (Preposition) \u0c28\u0c3f \u0c0e\u0c02\u0c1a\u0c41\u0c15\u0c4b\u0c02\u0c21\u0c3f: 'She has been studying in this college _____ 2024.'",
        "options": [
          "for",
          "since",
          "from",
          "at"
        ]
      },
      "hi": {
        "question": "\u0909\u091a\u093f\u0924 Preposition \u091a\u0941\u0928\u0947\u0902: 'She has been studying in this college _____ 2024.'",
        "options": [
          "for",
          "since",
          "from",
          "at"
        ]
      }
    }
  },
  {
    "id": "q-eng-002",
    "subject_id": "class10-english",
    "subject_name": "Class 10 English",
    "level": "class_10",
    "question": "What is the passive voice of: 'The teacher praised Ananya'?",
    "options": [
      "Ananya praised the teacher.",
      "Ananya was praised by the teacher.",
      "Ananya is praised by the teacher.",
      "Ananya has been praised."
    ],
    "correct_answer": "Ananya was praised by the teacher.",
    "explanation": "Past simple active ('praised') changes to 'was/were + past participle' in passive voice.",
    "topic": "Active & Passive Voice",
    "difficulty": "intermediate",
    "translations": {
      "te": {
        "question": "'The teacher praised Ananya' \u0c05\u0c28\u0c47 \u0c35\u0c3e\u0c15\u0c4d\u0c2f\u0c3e\u0c28\u0c3f\u0c15\u0c3f \u0c15\u0c30\u0c4d\u0c2e\u0c23\u0c3f \u0c2a\u0c4d\u0c30\u0c2f\u0c4b\u0c17\u0c02 (Passive Voice) \u0c0f\u0c26\u0c3f?",
        "options": [
          "Ananya praised the teacher.",
          "Ananya was praised by the teacher.",
          "Ananya is praised by the teacher.",
          "Ananya has been praised."
        ]
      },
      "hi": {
        "question": "'The teacher praised Ananya' \u0915\u093e \u0915\u0930\u094d\u092e\u0935\u093e\u091a\u094d\u092f (Passive Voice) \u0915\u094d\u092f\u093e \u0939\u094b\u0917\u093e?",
        "options": [
          "Ananya praised the teacher.",
          "Ananya was praised by the teacher.",
          "Ananya is praised by the teacher.",
          "Ananya has been praised."
        ]
      }
    }
  },
  {
    "id": "q-mpc-m-001",
    "subject_id": "mpc-mathematics",
    "subject_name": "Intermediate MPC Mathematics",
    "level": "intermediate",
    "question": "What is the derivative of f(x) = x\u00b3 with respect to x?",
    "options": [
      "3x\u00b2",
      "3x",
      "x\u00b2 / 3",
      "x\u2074 / 4"
    ],
    "correct_answer": "3x\u00b2",
    "explanation": "Power rule of differentiation: d/dx(x^n) = n \u00d7 x^(n-1). For x\u00b3: 3x\u00b2.",
    "topic": "Differential Calculus",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "f(x) = x\u00b3 \u0c2f\u0c4a\u0c15\u0c4d\u0c15 \u0c05\u0c35\u0c15\u0c32\u0c28\u0c02 (Derivative) \u0c0f\u0c2e\u0c3f\u0c1f\u0c3f?",
        "options": [
          "3x\u00b2",
          "3x",
          "x\u00b2 / 3",
          "x\u2074 / 4"
        ]
      },
      "hi": {
        "question": "f(x) = x\u00b3 \u0915\u093e \u0905\u0935\u0915\u0932\u091c (Derivative) \u0915\u094d\u092f\u093e \u0939\u0948?",
        "options": [
          "3x\u00b2",
          "3x",
          "x\u00b2 / 3",
          "x\u2074 / 4"
        ]
      }
    }
  },
  {
    "id": "q-mpc-p-001",
    "subject_id": "mpc-physics",
    "subject_name": "Intermediate MPC Physics",
    "level": "intermediate",
    "question": "At what launch angle \u03b8 is the horizontal range of a projectile maximum (neglecting air resistance)?",
    "options": [
      "30\u00b0",
      "45\u00b0",
      "60\u00b0",
      "90\u00b0"
    ],
    "correct_answer": "45\u00b0",
    "explanation": "Horizontal range R = (u\u00b2 sin 2\u03b8) / g. sin 2\u03b8 reaches maximum value 1 when 2\u03b8 = 90\u00b0, so \u03b8 = 45\u00b0.",
    "topic": "Projectile Motion",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c2a\u0c4d\u0c30\u0c15\u0c4d\u0c37\u0c47\u0c2a\u0c15 \u0c17\u0c2e\u0c28\u0c02\u0c32\u0c4b \u0c17\u0c30\u0c3f\u0c37\u0c4d\u0c1f \u0c15\u0c4d\u0c37\u0c3f\u0c24\u0c3f\u0c1c \u0c38\u0c2e\u0c3e\u0c02\u0c24\u0c30 \u0c35\u0c4d\u0c2f\u0c3e\u0c2a\u0c4d\u0c24\u0c3f\u0c28\u0c3f \u0c2a\u0c4a\u0c02\u0c26\u0c21\u0c3e\u0c28\u0c3f\u0c15\u0c3f \u0c2a\u0c4d\u0c30\u0c2f\u0c4b\u0c17 \u0c15\u0c4b\u0c23\u0c02 \u0c0e\u0c02\u0c24 \u0c09\u0c02\u0c21\u0c3e\u0c32\u0c3f?",
        "options": [
          "30\u00b0",
          "45\u00b0",
          "60\u00b0",
          "90\u00b0"
        ]
      },
      "hi": {
        "question": "\u092a\u094d\u0930\u0915\u094d\u0937\u0947\u092a\u094d\u092f \u0917\u0924\u093f \u092e\u0947\u0902 \u0905\u0927\u093f\u0915\u0924\u092e \u0915\u094d\u0937\u0948\u0924\u093f\u091c \u092a\u0930\u093e\u0938 \u092a\u094d\u0930\u093e\u092a\u094d\u0924 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093f\u090f \u092a\u094d\u0930\u0915\u094d\u0937\u0947\u092a\u0923 \u0915\u094b\u0923 \u0915\u093f\u0924\u0928\u093e \u0939\u094b\u0928\u093e \u091a\u093e\u0939\u093f\u090f?",
        "options": [
          "30\u00b0",
          "45\u00b0",
          "60\u00b0",
          "90\u00b0"
        ]
      }
    }
  },
  {
    "id": "q-mpc-c-001",
    "subject_id": "mpc-chemistry",
    "subject_name": "Intermediate MPC Chemistry",
    "level": "intermediate",
    "question": "What is the hybridization and bond angle in a methane (CH4) molecule?",
    "options": [
      "sp\u00b2 and 120\u00b0",
      "sp\u00b3 and 109.5\u00b0",
      "sp and 180\u00b0",
      "dsp\u00b2 and 90\u00b0"
    ],
    "correct_answer": "sp\u00b3 and 109.5\u00b0",
    "explanation": "Carbon in methane undergoes sp\u00b3 hybridization forming a symmetrical tetrahedral shape with 109.5\u00b0 bond angles.",
    "topic": "Chemical Bonding",
    "difficulty": "intermediate",
    "translations": {
      "te": {
        "question": "\u0c2e\u0c40\u0c25\u0c47\u0c28\u0c4d (CH4) \u0c05\u0c23\u0c41\u0c35\u0c41\u0c32\u0c4b \u0c38\u0c02\u0c15\u0c30\u0c40\u0c15\u0c30\u0c23\u0c02 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 \u0c2c\u0c02\u0c27 \u0c15\u0c4b\u0c23\u0c02 \u0c0e\u0c02\u0c24?",
        "options": [
          "sp\u00b2 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 120\u00b0",
          "sp\u00b3 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 109.5\u00b0",
          "sp \u0c2e\u0c30\u0c3f\u0c2f\u0c41 180\u00b0",
          "dsp\u00b2 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 90\u00b0"
        ]
      },
      "hi": {
        "question": "\u092e\u0940\u0925\u0947\u0928 (CH4) \u0905\u0923\u0941 \u092e\u0947\u0902 \u0938\u0902\u0915\u0930\u0923 \u0914\u0930 \u092c\u0902\u0927 \u0915\u094b\u0923 \u0915\u094d\u092f\u093e \u0939\u0948?",
        "options": [
          "sp\u00b2 \u0914\u0930 120\u00b0",
          "sp\u00b3 \u0914\u0930 109.5\u00b0",
          "sp \u0914\u0930 180\u00b0",
          "dsp\u00b2 \u0914\u0930 90\u00b0"
        ]
      }
    }
  },
  {
    "id": "q-bipc-b-001",
    "subject_id": "bipc-biology",
    "subject_name": "Intermediate BiPC Biology",
    "level": "intermediate",
    "question": "What is the structural and functional filtration unit of the human kidney?",
    "options": [
      "Neuron",
      "Nephron",
      "Alveoli",
      "Hepatocyte"
    ],
    "correct_answer": "Nephron",
    "explanation": "Each kidney contains approximately 1 million nephrons responsible for filtering metabolic blood waste.",
    "topic": "Excretory System",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c2e\u0c3e\u0c28\u0c35 \u0c2e\u0c42\u0c24\u0c4d\u0c30\u0c2a\u0c3f\u0c02\u0c21\u0c3e\u0c32 \u0c2f\u0c4a\u0c15\u0c4d\u0c15 \u0c28\u0c3f\u0c30\u0c4d\u0c2e\u0c3e\u0c23\u0c3e\u0c24\u0c4d\u0c2e\u0c15 \u0c2e\u0c30\u0c3f\u0c2f\u0c41 \u0c15\u0c4d\u0c30\u0c3f\u0c2f\u0c3e\u0c24\u0c4d\u0c2e\u0c15 \u0c2a\u0c4d\u0c30\u0c2e\u0c3e\u0c23\u0c02 \u0c0f\u0c26\u0c3f?",
        "options": [
          "\u0c28\u0c4d\u0c2f\u0c42\u0c30\u0c3e\u0c28\u0c4d",
          "\u0c28\u0c46\u0c2b\u0c4d\u0c30\u0c3e\u0c28\u0c4d",
          "\u0c35\u0c3e\u0c2f\u0c41\u0c17\u0c4b\u0c23\u0c41\u0c32\u0c41",
          "\u0c39\u0c46\u0c2a\u0c1f\u0c4b\u0c38\u0c48\u0c1f\u0c4d"
        ]
      },
      "hi": {
        "question": "\u092e\u093e\u0928\u0935 \u0935\u0943\u0915\u094d\u0915 (\u0915\u093f\u0921\u0928\u0940) \u0915\u0940 \u0938\u0902\u0930\u091a\u0928\u093e\u0924\u094d\u092e\u0915 \u0914\u0930 \u0915\u093e\u0930\u094d\u092f\u093e\u0924\u094d\u092e\u0915 \u0928\u093f\u0938\u094d\u092f\u0902\u0926\u0928 \u0907\u0915\u093e\u0908 \u0915\u094d\u092f\u093e \u0939\u0948?",
        "options": [
          "\u0928\u094d\u092f\u0942\u0930\u0949\u0928",
          "\u0928\u0947\u092b\u094d\u0930\u0949\u0928",
          "\u090f\u0932\u094d\u0935\u093f\u092f\u094b\u0932\u0940",
          "\u0939\u0947\u092a\u0947\u091f\u094b\u0938\u093e\u0907\u091f"
        ]
      }
    }
  },
  {
    "id": "q-mec-e-001",
    "subject_id": "mec-economics",
    "subject_name": "Intermediate MEC Economics",
    "level": "intermediate",
    "question": "What happens to the quantity demanded of a normal good when its market price increases, according to the Law of Demand?",
    "options": [
      "Increases",
      "Decreases",
      "Remains constant",
      "Becomes zero"
    ],
    "correct_answer": "Decreases",
    "explanation": "The Law of Demand states an inverse relationship between price and quantity demanded (ceteris paribus).",
    "topic": "Law of Demand",
    "difficulty": "beginner",
    "translations": {
      "te": {
        "question": "\u0c21\u0c3f\u0c2e\u0c3e\u0c02\u0c21\u0c4d \u0c38\u0c42\u0c24\u0c4d\u0c30\u0c02 \u0c2a\u0c4d\u0c30\u0c15\u0c3e\u0c30\u0c02, \u0c12\u0c15 \u0c35\u0c38\u0c4d\u0c24\u0c41\u0c35\u0c41 \u0c27\u0c30 \u0c2a\u0c46\u0c30\u0c3f\u0c17\u0c3f\u0c28\u0c2a\u0c4d\u0c2a\u0c41\u0c21\u0c41 \u0c26\u0c3e\u0c28\u0c3f \u0c21\u0c3f\u0c2e\u0c3e\u0c02\u0c21\u0c4d \u0c2a\u0c30\u0c3f\u0c2e\u0c3e\u0c23\u0c02 \u0c0f\u0c2e\u0c35\u0c41\u0c24\u0c41\u0c02\u0c26\u0c3f?",
        "options": [
          "\u0c2a\u0c46\u0c30\u0c41\u0c17\u0c41\u0c24\u0c41\u0c02\u0c26\u0c3f",
          "\u0c24\u0c17\u0c4d\u0c17\u0c41\u0c24\u0c41\u0c02\u0c26\u0c3f",
          "\u0c38\u0c4d\u0c25\u0c3f\u0c30\u0c02\u0c17\u0c3e \u0c09\u0c02\u0c1f\u0c41\u0c02\u0c26\u0c3f",
          "\u0c38\u0c41\u0c28\u0c4d\u0c28\u0c3e \u0c05\u0c35\u0c41\u0c24\u0c41\u0c02\u0c26\u0c3f"
        ]
      },
      "hi": {
        "question": "\u092e\u093e\u0902\u0917 \u0915\u0947 \u0928\u093f\u092f\u092e \u0915\u0947 \u0905\u0928\u0941\u0938\u093e\u0930, \u091c\u092c \u0915\u093f\u0938\u0940 \u0938\u093e\u092e\u093e\u0928\u094d\u092f \u0935\u0938\u094d\u0924\u0941 \u0915\u0940 \u0915\u0940\u092e\u0924 \u092c\u0922\u093c\u0924\u0940 \u0939\u0948, \u0924\u094b \u092e\u093e\u0902\u0917 \u0915\u0940 \u092e\u093e\u0924\u094d\u0930\u093e \u092a\u0930 \u0915\u094d\u092f\u093e \u092a\u094d\u0930\u092d\u093e\u0935 \u092a\u0921\u093c\u0924\u093e \u0939\u0948?",
        "options": [
          "\u092c\u0922\u093c\u0924\u0940 \u0939\u0948",
          "\u0918\u091f\u0924\u0940 \u0939\u0948",
          "\u0938\u094d\u0925\u093f\u0930 \u0930\u0939\u0924\u0940 \u0939\u0948",
          "\u0936\u0942\u0928\u094d\u092f \u0939\u094b \u091c\u093e\u0924\u0940 \u0939\u0948"
        ]
      }
    }
  },
  {
    "id": "q-cec-c-001",
    "subject_id": "cec-civics",
    "subject_name": "Intermediate CEC Civics",
    "level": "intermediate",
    "question": "Under which Article of the Indian Constitution can citizens approach the Supreme Court for enforcement of Fundamental Rights?",
    "options": [
      "Article 21",
      "Article 32",
      "Article 44",
      "Article 356"
    ],
    "correct_answer": "Article 32",
    "explanation": "Article 32 guarantees the Right to Constitutional Remedies, called the 'heart and soul of the Constitution' by Dr. Ambedkar.",
    "topic": "Fundamental Rights",
    "difficulty": "intermediate",
    "translations": {
      "te": {
        "question": "\u0c2a\u0c4d\u0c30\u0c3e\u0c25\u0c2e\u0c3f\u0c15 \u0c39\u0c15\u0c4d\u0c15\u0c41\u0c32 \u0c05\u0c2e\u0c32\u0c41 \u0c15\u0c4b\u0c38\u0c02 \u0c2a\u0c4c\u0c30\u0c41\u0c32\u0c41 \u0c0f \u0c05\u0c27\u0c3f\u0c15\u0c30\u0c23\u0c02 \u0c2a\u0c4d\u0c30\u0c15\u0c3e\u0c30\u0c02 \u0c38\u0c41\u0c2a\u0c4d\u0c30\u0c40\u0c02\u0c15\u0c4b\u0c30\u0c4d\u0c1f\u0c41\u0c28\u0c41 \u0c06\u0c36\u0c4d\u0c30\u0c2f\u0c3f\u0c02\u0c1a\u0c35\u0c1a\u0c4d\u0c1a\u0c41?",
        "options": [
          "\u0c06\u0c30\u0c4d\u0c1f\u0c3f\u0c15\u0c32\u0c4d 21",
          "\u0c06\u0c30\u0c4d\u0c1f\u0c3f\u0c15\u0c32\u0c4d 32",
          "\u0c06\u0c30\u0c4d\u0c1f\u0c3f\u0c15\u0c32\u0c4d 44",
          "\u0c06\u0c30\u0c4d\u0c1f\u0c3f\u0c15\u0c32\u0c4d 356"
        ]
      },
      "hi": {
        "question": "\u092e\u094c\u0932\u093f\u0915 \u0905\u0927\u093f\u0915\u093e\u0930\u094b\u0902 \u0915\u0947 \u092a\u094d\u0930\u0935\u0930\u094d\u0924\u0928 \u0915\u0947 \u0932\u093f\u090f \u0928\u093e\u0917\u0930\u093f\u0915 \u0938\u0902\u0935\u093f\u0927\u093e\u0928 \u0915\u0947 \u0915\u093f\u0938 \u0905\u0928\u0941\u091a\u094d\u091b\u0947\u0926 \u0915\u0947 \u0924\u0939\u0924 \u0938\u0930\u094d\u0935\u094b\u091a\u094d\u091a \u0928\u094d\u092f\u093e\u092f\u093e\u0932\u092f \u091c\u093e \u0938\u0915\u0924\u0947 \u0939\u0948\u0902?",
        "options": [
          "\u0905\u0928\u0941\u091a\u094d\u091b\u0947\u0926 21",
          "\u0905\u0928\u0941\u091a\u094d\u091b\u0947\u0926 32",
          "\u0905\u0928\u0941\u091a\u094d\u091b\u0947\u0926 44",
          "\u0905\u0928\u0941\u091a\u094d\u091b\u0947\u0926 356"
        ]
      }
    }
  }
];

export const MOCK_TASKS: PracticeTask[] = [
  {
    "id": "task-001",
    "title": "Build a Simple Study Timetable & Weekly Goal",
    "subject": "Study Skills & Planning",
    "level": "class_10",
    "task_type": "Create a simple chart",
    "instructions": [
      "List the subjects you are studying this term",
      "Assign 45-minute study blocks with 10-minute rest intervals",
      "Include two dedicated revision periods during the weekend",
      "Mark one subject where you need extra practice or peer discussion"
    ],
    "estimated_time": "30 minutes",
    "required_materials": [
      "Paper / Notebook",
      "Pen / Ruler",
      "No internet needed"
    ],
    "difficulty": "Beginner",
    "submission_method": "Self-check & review with a mentor, parent, or elder sibling",
    "evaluation_criteria": "Balanced subject distribution, realistic breaks, and weekly revision slot",
    "is_completed": false,
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "task-002",
    "title": "Natural Indicator Chemistry Experiment (Turmeric pH Test)",
    "subject": "General Science",
    "level": "class_10",
    "task_type": "Complete a small experiment",
    "instructions": [
      "Mix half a spoon of turmeric powder with a few drops of water on white paper to make indicator paper",
      "Apply a drop of lemon juice (acid) - note that it stays bright yellow",
      "Apply a drop of washing soap or detergent solution (base) - observe color turn deep reddish-brown",
      "Apply lemon juice over the red stain - observe color return to yellow due to neutralization"
    ],
    "estimated_time": "20 minutes",
    "required_materials": [
      "Kitchen turmeric powder",
      "Lemon or vinegar",
      "Washing soap water",
      "Scrap paper"
    ],
    "difficulty": "Beginner",
    "submission_method": "Record your observations in your science notes",
    "evaluation_criteria": "Accurate recording of color change transitions and understanding acid-base neutralization",
    "is_completed": false,
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "task-003",
    "title": "Shadow & Trigonometry Flagpole Height Estimation",
    "subject": "Mathematics",
    "level": "class_10",
    "task_type": "Solve five problems / Practical measurement",
    "instructions": [
      "Stand under the morning sun with a 1-meter vertical stick or ruler",
      "Measure the length of the stick's shadow on flat ground",
      "Immediately measure the shadow length of a nearby tree, light pole, or building",
      "Using similar triangles (Stick Height / Stick Shadow = Object Height / Object Shadow), calculate the unknown height"
    ],
    "estimated_time": "25 minutes",
    "required_materials": [
      "1-meter stick or measuring tape",
      "Notebook",
      "Sunny morning sunlight"
    ],
    "difficulty": "Intermediate",
    "submission_method": "Write down your step-by-step ratio calculations",
    "evaluation_criteria": "Proper application of tangent angle ratio or similar triangles proportion",
    "is_completed": false,
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "task-004",
    "title": "Village / Neighborhood Economic Activity Census",
    "subject": "Social Studies & Economics",
    "level": "class_10",
    "task_type": "Identify objects or examples around you",
    "instructions": [
      "Identify 10 working adults in your family or neighbourhood",
      "Record their daily occupation (e.g., farmer, shopkeeper, teacher, mechanic)",
      "Classify each into Primary, Secondary, or Tertiary economic sector",
      "Write a short paragraph analyzing which sector employs the most people in your immediate surroundings"
    ],
    "estimated_time": "35 minutes",
    "required_materials": [
      "Notebook",
      "Pen"
    ],
    "difficulty": "Beginner",
    "submission_method": "Share summary with your social studies teacher or peer group",
    "evaluation_criteria": "Correct classification into economic sectors and thoughtful summary paragraph",
    "is_completed": false,
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "task-005",
    "title": "Draft a Formal Application for Fee Concession / Bonafide",
    "subject": "English Communication",
    "level": "class_10",
    "task_type": "Write a short paragraph / Formal correspondence",
    "instructions": [
      "Address the letter to the Principal of your institution",
      "Include proper formal heading: Date, To address, Subject line with 'Reg.'",
      "State your name, roll number, stream/class, and household financial context respectfully",
      "Request verification for scholarship submission or fee concession politely",
      "Close with 'Yours obediently' and signature space"
    ],
    "estimated_time": "25 minutes",
    "required_materials": [
      "Paper",
      "Pen"
    ],
    "difficulty": "Beginner",
    "submission_method": "Practice letter draft kept in your career portfolio",
    "evaluation_criteria": "Correct formal layout, polite tone, clear subject line, and grammatical accuracy",
    "is_completed": false,
    "verification_status": "DEMO_DATA"
  },
  {
    "id": "task-006",
    "title": "Write a Beginner Python Algorithm: Simple Interest Calculator",
    "subject": "Computer Science / MPC",
    "level": "intermediate",
    "task_type": "Create a basic coding exercise",
    "instructions": [
      "Write a short algorithm or pseudocode to calculate Simple Interest: SI = (P * T * R) / 100",
      "Ask the user for Principal (P), Time in years (T), and Rate of Interest (R)",
      "Calculate total repayment amount = Principal + Interest",
      "Test with P = 10000, T = 2 years, R = 7% (Answer should be SI = 1400, Total = 11400)"
    ],
    "estimated_time": "20 minutes",
    "required_materials": [
      "Notebook or any basic phone/computer coding sandbox"
    ],
    "difficulty": "Beginner",
    "submission_method": "Execute code or dry run with pen and paper",
    "evaluation_criteria": "Correct mathematical formula, variable naming, and input/output structure",
    "is_completed": false,
    "verification_status": "DEMO_DATA"
  }
];
