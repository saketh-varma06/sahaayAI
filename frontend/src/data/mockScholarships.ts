import { Scholarship } from '../types';

export const MOCK_SCHOLARSHIPS: Scholarship[] = [
  {
    id: "telangana-epass-postmatric",
    name: "Telangana ePASS Post-Matric Scholarship (RTF & MTF)",
    provider: "Department of Backward Classes & Social Welfare, Govt of Telangana",
    state: "Telangana",
    education_level: "Undergraduate",
    course: "Engineering / B.Tech / Professional",
    target_years: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
    income_limit: 200000,
    income_limit_display: "₹2,00,000 / year (Rural) & ₹1,50,000 / year (Urban)",
    minimum_percentage: 50.0,
    categories: ["SC", "ST", "BC", "EBC", "Minority", "Disabled"],
    gender: "All",
    benefit: "100% Tuition Fee Reimbursement (RTF) + ₹20,000 Maintenance Allowance (MTF)",
    deadline: "2026-12-15",
    days_remaining: 69,
    urgency: "plenty_of_time",
    required_documents: [
      { id: "doc-aadhaar", name: "Aadhaar Card (Student & Parents)", status: "Required", notes: "Must be linked to active bank account" },
      { id: "doc-income", name: "Income Certificate from MeeSeva / Tahsildar", status: "Required", notes: "Must be issued in current financial year" },
      { id: "doc-caste", name: "Caste / Category Certificate", status: "Required", notes: "Issued by MeeSeva portal" },
      { id: "doc-bonafide", name: "Bonafide & Study Certificate (Current Year)", status: "Required", notes: "Signed by Principal of the college" },
      { id: "doc-marks", name: "Previous Semester Marksheets (1st Year)", status: "Required", notes: "Attested marks memo" },
      { id: "doc-bank", name: "Nationalized Bank Passbook Copy", status: "Required", notes: "NPCI Aadhaar mapping active" },
      { id: "doc-cet", name: "TS EAMCET / Convener Allotment Order", status: "Required", notes: "Proof of regular convenor quota admission" }
    ],
    eligibility: "Students admitted under Convenor quota in engineering colleges in Telangana with family annual income <= ₹2 Lakh.",
    application_url: "https://telanganaepass.cgg.gov.in",
    source: "Official Telangana ePASS Portal (G.O.Ms.No. 45 / Social Welfare Dept)",
    verification_status: "Verified Official Scheme",
    confidence_rating: "High (Verified)",
    important_conditions: [
      "Must have minimum 75% college attendance per semester",
      "Only valid for Convenor quota students, management quota is not eligible",
      "Aadhaar bank account must have NPCI/DBT mapping enabled"
    ],
    application_process: [
      "Obtain MeeSeva Income & Caste certificates dated within current cycle",
      "Register on telanganaepass.cgg.gov.in under Post-Matric Renewals / Fresh",
      "Fill college admission code, SSC Hall Ticket, and Bank Account details",
      "Upload scanned copies of required documents in PDF format (<100KB)",
      "Submit application and take printout to submit to college scholarship desk"
    ]
  },
  {
    id: "aicte-pragati-girls",
    name: "AICTE Pragati Scholarship for Girl Students",
    provider: "All India Council for Technical Education (AICTE), Ministry of Education",
    state: "All India",
    education_level: "Undergraduate",
    course: "Engineering / B.Tech / Technical",
    target_years: ["1st Year", "2nd Year (Lateral Entry)"],
    income_limit: 800000,
    income_limit_display: "₹8,00,000 / year",
    minimum_percentage: 60.0,
    categories: ["All", "General", "OBC", "SC", "ST", "EWS"],
    gender: "Female",
    benefit: "₹50,000 per annum (covers college fee, books, laptop & stationery)",
    deadline: "2026-10-31",
    days_remaining: 24,
    urgency: "closing_this_month",
    required_documents: [
      { id: "doc-aadhaar", name: "Aadhaar Card", status: "Required", notes: "Identity proof" },
      { id: "doc-income", name: "Family Income Certificate (<= ₹8 Lakh)", status: "Required", notes: "Competent authority certificate" },
      { id: "doc-bonafide", name: "AICTE Approved College Bonafide", status: "Required", notes: "Format available on NSP" },
      { id: "doc-admission", name: "Centralized Admission Allotment Letter", status: "Required", notes: "Govt/State counselling quota" },
      { id: "doc-tuition-rec", name: "Tuition Fee Receipt for current academic year", status: "Required", notes: "Original stamped receipt" },
      { id: "doc-parents-decl", name: "Parent Declaration of Girl Child (Max 2 girls per family)", status: "Required", notes: "Signed affidavit" }
    ],
    eligibility: "Girl students admitted to AICTE approved technical degree courses (1st year or 2nd year lateral entry) with family income <= ₹8 Lakh.",
    application_url: "https://scholarships.gov.in",
    source: "National Scholarship Portal (NSP) - AICTE Scheme Guidelines 2026",
    verification_status: "Verified Official Scheme",
    confidence_rating: "High (Verified)",
    important_conditions: [
      "Maximum two girl children per family qualify",
      "Hostel and book expenses can be claimed against bills",
      "Application must be verified by Institute Nodal Officer (INO) on NSP"
    ],
    application_process: [
      "Register on National Scholarship Portal (NSP) using OTR",
      "Select Scheme: AICTE Pragati Scholarship for Girls (Degree)",
      "Upload Income, Bonafide and 12th/Diploma marksheets",
      "Submit online and notify College Nodal Officer for biometric verification"
    ]
  },
  {
    id: "reliance-foundation-ug",
    name: "Reliance Foundation Undergraduate Scholarship 2026-27",
    provider: "Reliance Foundation",
    state: "All India",
    education_level: "Undergraduate",
    course: "Engineering / B.Tech / Science / Commerce",
    target_years: ["1st Year", "2nd Year"],
    income_limit: 1500000,
    income_limit_display: "Up to ₹15,00,000 / year (Priority <= ₹2.5 Lakh)",
    minimum_percentage: 60.0,
    categories: ["All"],
    gender: "All",
    benefit: "Up to ₹2,00,000 for the duration of the degree course",
    deadline: "2026-10-18",
    days_remaining: 11,
    urgency: "closing_soon",
    required_documents: [
      { id: "doc-aadhaar", name: "Aadhaar Card", status: "Required", notes: "Government photo identity" },
      { id: "doc-income", name: "Family Income Proof (ITR / Income Certificate)", status: "Required", notes: "Preference to family income < ₹2.5L" },
      { id: "doc-marks", name: "Class 12th Board Marksheet & Entrance Rank Card", status: "Required", notes: "Minimum 60% in Class 12" },
      { id: "doc-bonafide", name: "Current College Enrollment Proof & ID", status: "Required", notes: "Letter from Head of Dept" },
      { id: "doc-sop", name: "Statement of Purpose & Career Goals", status: "Needs Verification", notes: "Brief 300 words online essay" }
    ],
    eligibility: "Regular full-time undergraduate students in recognized Indian institutes. Minimum 60% in Class 12.",
    application_url: "https://scholarships.reliancefoundation.org",
    source: "Reliance Foundation Official Portal 2026",
    verification_status: "Verified Private Grant",
    confidence_rating: "High (Verified)",
    important_conditions: [
      "Online aptitude test is mandatory after initial document screening",
      "Scholars also get access to leadership mentoring and alumni network"
    ],
    application_process: [
      "Apply online on Reliance Foundation Scholarship portal",
      "Upload personal, academic, and household income documents",
      "Appear for 60-minute online aptitude evaluation test",
      "Final selection announced based on merit-cum-means criteria"
    ]
  },
  {
    id: "ffe-engineering-scholarship",
    name: "Foundation for Excellence (FFE) Engineering Scholarship",
    provider: "Foundation for Excellence India Trust",
    state: "All India",
    education_level: "Undergraduate",
    course: "Engineering / B.Tech / BE",
    target_years: ["1st Year", "2nd Year"],
    income_limit: 300000,
    income_limit_display: "₹3,00,000 / year",
    minimum_percentage: 70.0,
    categories: ["All"],
    gender: "All",
    benefit: "₹40,000 to ₹50,000 per year + Soft Skills & Mentorship",
    deadline: "2026-11-20",
    days_remaining: 44,
    urgency: "plenty_of_time",
    required_documents: [
      { id: "doc-aadhaar", name: "Aadhaar Card", status: "Required", notes: "Student ID" },
      { id: "doc-income", name: "Tahsildar Income Certificate / Salary Slip / Form 16", status: "Required", notes: "Total income < ₹3,00,000" },
      { id: "doc-entrance", name: "State CET / JEE Main Rank Card", status: "Required", notes: "Competitive entrance rank proof" },
      { id: "doc-marks", name: "10th and 12th Standard Marksheets", status: "Required", notes: ">70% aggregate" },
      { id: "doc-college-fee", name: "College Fee Structure & Actual Paid Receipt", status: "Required", notes: "Itemized fee breakdown" }
    ],
    eligibility: "1st or 2nd year B.Tech students who got admission through state entrance (EAMCET/JEE) with family income <= ₹3 Lakh.",
    application_url: "https://ffe.org/scholarships",
    source: "Foundation for Excellence Official Guidelines",
    verification_status: "Verified Trust Foundation",
    confidence_rating: "High",
    important_conditions: [
      "Must have secured admission through open merit entrance rank",
      "Home visit / physical verification by FFE Facilitator is conducted"
    ],
    application_process: [
      "Submit preliminary eligibility form on FFE portal",
      "Local volunteer facilitator schedules telephone/in-person verification",
      "Final interview and scholarship sanction by trustees"
    ]
  },
  {
    id: "hdfc-parivartan-ecss",
    name: "HDFC Bank Parivartan's Educational Crisis Support (ECSS)",
    provider: "HDFC Bank CSR",
    state: "All India",
    education_level: "Undergraduate",
    course: "Engineering / General / Professional",
    target_years: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
    income_limit: 250000,
    income_limit_display: "₹2,50,000 / year",
    minimum_percentage: 55.0,
    categories: ["All"],
    gender: "All",
    benefit: "Up to ₹75,000 per year towards institutional tuition fees",
    deadline: "2026-10-25",
    days_remaining: 18,
    urgency: "closing_this_month",
    required_documents: [
      { id: "doc-aadhaar", name: "Aadhaar Card", status: "Required", notes: "Identity proof" },
      { id: "doc-income", name: "Income Certificate / Gram Panchayat letter", status: "Required", notes: "Annual income <= ₹2.5L" },
      { id: "doc-marks", name: "Previous Year Marksheet (minimum 55%)", status: "Required", notes: "College certified" },
      { id: "doc-admission", name: "Current College ID & Fee Receipt", status: "Required", notes: "Proof of active enrollment" },
      { id: "doc-bank", name: "Student Bank Account Passbook", status: "Required", notes: "Cancelled cheque or front page" }
    ],
    eligibility: "Students facing financial crisis or low family income (<= ₹2.5L) pursuing UG professional or general courses.",
    application_url: "https://www.buddy4study.com/page/hdfc-bank-parivartans-ecss-scholarship",
    source: "HDFC Bank CSR Foundation Notice 2026",
    verification_status: "Verified Corporate Scheme",
    confidence_rating: "High",
    important_conditions: [
      "Preference given to students facing severe personal or medical hardship in the family"
    ],
    application_process: [
      "Register on application portal with mobile and email",
      "Fill academic score and personal crisis description",
      "Upload documents and submit before deadline"
    ]
  },
  {
    id: "santoor-women-scholarship",
    name: "Santoor Women's Scholarship 2026",
    provider: "Wipro Consumer Care and Wipro Cares",
    state: "Telangana, Andhra Pradesh, Karnataka, Chhattisgarh",
    education_level: "Undergraduate",
    course: "Engineering / Humanities / Sciences / Commerce",
    target_years: ["1st Year", "2nd Year"],
    income_limit: 300000,
    income_limit_display: "₹3,00,000 / year",
    minimum_percentage: 60.0,
    categories: ["All"],
    gender: "Female",
    benefit: "₹24,000 per year until degree completion",
    deadline: "2026-10-15",
    days_remaining: 8,
    urgency: "closing_soon",
    required_documents: [
      { id: "doc-aadhaar", name: "Aadhaar Card", status: "Required", notes: "Identity proof" },
      { id: "doc-pass10-12", name: "Class 10 and 12 Marksheets from Govt School/Junior College", status: "Required", notes: "Must have studied in govt institution" },
      { id: "doc-bonafide", name: "College Admission Bonafide Certificate", status: "Required", notes: "Showing current undergraduate enrollment" },
      { id: "doc-bank", name: "Personal Bank Passbook Copy", status: "Required", notes: "In applicant's sole name" }
    ],
    eligibility: "Girl students from AP, Telangana, Karnataka who passed 10th & 12th from government schools and enrolled in higher education.",
    application_url: "https://santoorscholarship.com",
    source: "Wipro Cares Foundation 2026 Official Circular",
    verification_status: "Verified Foundation Grant",
    confidence_rating: "High",
    important_conditions: [
      "Must have completed Class 10 and Class 12 from a Government or Govt-aided school/college"
    ],
    application_process: [
      "Fill online application on santoorscholarship.com",
      "Attach attested copies of government school study certificate",
      "Telephonic verification by Wipro team"
    ]
  },
  {
    id: "siemens-scholarship-program",
    name: "Siemens Scholarship Program for Engineering Students",
    provider: "Siemens India Corporate Social Responsibility",
    state: "All India",
    education_level: "Undergraduate",
    course: "Engineering (Mechanical / Electrical / CS / Electronics / IT)",
    target_years: ["1st Year", "2nd Year"],
    income_limit: 200000,
    income_limit_display: "₹2,00,000 / year",
    minimum_percentage: 60.0,
    categories: ["All"],
    gender: "All",
    benefit: "100% Tuition Fee + Allowances for Books, Laptop & Industry Internship at Siemens",
    deadline: "2026-10-12",
    days_remaining: 5,
    urgency: "closing_soon",
    required_documents: [
      { id: "doc-aadhaar", name: "Aadhaar Card", status: "Required", notes: "Identity" },
      { id: "doc-income", name: "Govt Income Certificate (<= ₹2 Lakh)", status: "Required", notes: "Crucial requirement" },
      { id: "doc-marks", name: "10th (min 60%) & 12th (min 50% in PCM)", status: "Required", notes: "Certified mark sheets" },
      { id: "doc-gov-college", name: "Admission Letter in Govt/Govt-Aided Engineering College", status: "Required", notes: "Strictly Govt or Govt-aided institutes only" }
    ],
    eligibility: "1st/2nd year engineering students in Government or Govt-aided colleges with family income under ₹2,00,000/year.",
    application_url: "https://www.siemens.co.in/scholarship",
    source: "Siemens India Official CSR Program Notice",
    verification_status: "Verified Industry Grant",
    confidence_rating: "High",
    important_conditions: [
      "Strictly limited to Government or Govt-Aided engineering colleges",
      "Scholars participate in Siemens specialized holistic training program"
    ],
    application_process: [
      "Fill online registration form on Siemens CSR website",
      "Document assessment and initial telephonic screening",
      "Personal interview and home verification by Siemens team"
    ]
  },
  {
    id: "central-sector-scheme-csss",
    name: "Central Sector Scheme of Scholarships for College & University Students (CSSS)",
    provider: "Department of Higher Education, Ministry of Education, Govt of India",
    state: "All India",
    education_level: "Undergraduate",
    course: "Engineering / Medical / Arts / Science / Commerce",
    target_years: ["1st Year", "2nd Year (Renewal)", "3rd Year (Renewal)", "4th Year (Renewal)"],
    income_limit: 450000,
    income_limit_display: "₹4,50,000 / year",
    minimum_percentage: 80.0,
    categories: ["All", "General", "OBC", "SC", "ST", "EWS"],
    gender: "All",
    benefit: "₹12,000 per annum for undergraduate degree years",
    deadline: "2026-11-30",
    days_remaining: 54,
    urgency: "plenty_of_time",
    required_documents: [
      { id: "doc-aadhaar", name: "Aadhaar Card", status: "Required", notes: "Identity proof" },
      { id: "doc-income", name: "Income Certificate issued by Revenue Authority", status: "Required", notes: "Annual family income < ₹4.5 Lakh" },
      { id: "doc-marks", name: "Class 12th Marksheet (Top 80th percentile)", status: "Required", notes: "Above 80th percentile in state board" },
      { id: "doc-bonafide", name: "Institution Bonafide Certificate", status: "Required", notes: "From recognized university/college" },
      { id: "doc-bank", name: "Aadhaar-Seeded Bank Account", status: "Required", notes: "Direct Benefit Transfer (DBT)" }
    ],
    eligibility: "Students above the 80th percentile of successful candidates in the relevant stream from a State Examination Board with family income <= ₹4.5 Lakh.",
    application_url: "https://scholarships.gov.in",
    source: "National Scholarship Portal (NSP) CSSS Guidelines",
    verification_status: "Verified Official Scheme",
    confidence_rating: "High (Verified)",
    important_conditions: [
      "Must not be receiving any other Centrally-sponsored scholarship",
      "Renewal requires minimum 50% marks in each college annual exam"
    ],
    application_process: [
      "Register on NSP portal with Aadhaar",
      "Select Central Sector Scheme under Dept of Higher Education",
      "Verify board roll number and year of passing",
      "Submit for institute verification"
    ]
  }
];

export const DEMO_STUDENT_PROFILE = {
  name: "Ananya",
  state: "Telangana",
  district: "Hyderabad",
  education_level: "Undergraduate",
  course: "B.Tech Computer Science",
  year_of_study: "2nd Year",
  institution_type: "Affiliated Engineering College",
  income: 200000,
  category: "OBC",
  academic_percentage: 78.5,
  gender: "Female",
  disability_status: "None"
};
