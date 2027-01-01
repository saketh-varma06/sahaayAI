# sahaayAI (सहाय AI / సహాయ్ AI)

### “Find the right opportunity. Understand it. Take the next step.”

An intelligent multilingual student opportunity assistant that transforms scattered, confusing scholarship circulars and government gazettes into a verified, personalized action roadmap.

## 🚀 Live Demo

**👉 [https://saketh-varma06.github.io/sahaayAI/](https://saketh-varma06.github.io/sahaayAI/)**

| | |
| :--- | :--- |
| **Live site** | https://saketh-varma06.github.io/sahaayAI/ |
| **GitHub repo** | https://github.com/saketh-varma06/sahaayAI |
| **Frontend** | React + TypeScript + Vite + Tailwind CSS |
| **Backend** | Python FastAPI (in [`backend/`](backend/)) |
| **Languages** | English · Telugu · Hindi |

> The deployed site runs in **demo mode** with the built-in verified dataset and
> client-side matching, so every feature works standalone. Run the FastAPI
> backend locally (see [Setup](#8-setup--execution-instructions)) and set
> `VITE_API_URL` at build time to connect the frontend to a live backend.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-Python-009688?logo=fastapi&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

---

> **Development Environment & Intelligence Attributions**
> 
> **Antigravity** was used as the development/building environment for scaffolding, full-stack implementation, testing, and system architecture. **Microsoft AI services** (Microsoft Foundry, Azure AI Search, Azure Document Intelligence, Azure Speech) and **Mandana AI (Kriyagni)** provide the intelligence, document understanding, and cognitive reasoning capabilities. Clean service adapters ensure 100% offline fallback resilience (`DEMO_MODE=true`).

---

## 1. Problem Statement

Many students—particularly those from rural regions, tier-2/3 institutions, and economically vulnerable households—struggle to access verified education funding.
- **Scattered Information**: Schemes are buried across state portals (e.g., Telangana ePASS), national repositories (NSP), CSR foundations, and PDF gazettes.
- **Complex Eligibility**: Rules like Convenor vs Management quota, income ceilings, and attendance cutoffs are difficult to decipher.
- **Lost Deadlines & Incomplete Documents**: Students miss cutoffs because they don't know which revenue certificates (e.g., Tahsildar / MeeSeva income certificate, Bonafide) must be acquired weeks in advance.

sahaayAI is **not** another generic ChatGPT clone. Its foundational pipeline is:

$$\text{UNDERSTAND} \longrightarrow \text{FIND} \longrightarrow \text{VERIFY} \longrightarrow \text{EXPLAIN} \longrightarrow \text{CHECKLIST} \longrightarrow \text{ACT}$$

---

## 2. Product Differentiator

Every recommendation made by sahaayAI provides three immutable trust anchors:
1. **SOURCE**: Exact official notification, Government Order (G.O.), or circular citation.
2. **CONFIDENCE**: Grounded confidence rating with explicit highlighting of unverified assumptions.
3. **NEXT STEP**: Concrete document acquisition task before portal closure.

```
┌────────────────────────────────────────────────────────┐
│ Why you qualify (Telangana ePASS - 92% Match)          │
│                                                        │
│ ✓ Engineering student (B.Tech 2nd Year)                │
│ ✓ Family income (₹2,00,000) within ₹2 Lakh limit       │
│ ✓ Telangana state domicile                             │
│ ✓ Academic score (78.5% meets 50% cutoff)              │
│                                                        │
│ Confidence: High (Verified Ground Truth)               │
│ Source: Telangana ePASS Official Gazette G.O.Ms.No. 45 │
│ Next Step: Obtain MeeSeva Income Certificate           │
└────────────────────────────────────────────────────────┘
```

---

## 3. Mandana AI (Kriyagni) Cognitive Role

Mandana AI operates as a dedicated reasoning engine in the pipeline:
$$\text{RETRIEVE} \longrightarrow \text{ANALYZE} \longrightarrow \text{\textbf{MANDANA REASONING}} \longrightarrow \text{RECOMMEND}$$

Mandana synthesizes recommendations using a structured cognitive framework:
- **LEAN**: What the available evidence and student parameters suggest.
- **TENSION**: Counter-evidence, disqualifying caveats (e.g., Convenor quota requirements, college accreditation, certificate validity windows).
- **TAKE**: Actionable, grounded recommendation for the student.
- **CONFIDENCE**: High / Medium / Low with explicit uncertainty explanation.
- **ASK**: A single high-yield clarifying question to resolve edge cases.

---

## 4. Microsoft Hackathon Technology Alignment

sahaayAI is engineered to interface directly with Microsoft AI technologies through modular service adapters:

| Microsoft Service | Role in sahaayAI | Offline / Demo Adapter Fallback |
| :--- | :--- | :--- |
| **Microsoft Foundry / Azure OpenAI** | Intent extraction, conversational synthesis | Grounded natural language intent engine |
| **Azure AI Search** | Semantic & vector retrieval over circulars | High-performance BM25 & metadata filter engine |
| **Azure Document Intelligence** | PDF circular & gazette parsing | Smart clause & table extraction engine |
| **Azure Speech Services** | Speech-to-text voice interaction | Web Speech API browser fallback |
| **Azure Cosmos DB / SQL** | Student profiles & checklist state | Local SQLite & client persistent store |

> **Zero-Breakage Guarantee (`DEMO_MODE=true`)**: If Azure API keys are not supplied during judging or review, sahaayAI activates its pre-loaded verified knowledge base with deterministic scoring and local document intelligence.

---

## 5. System Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                       FRONTEND (React + TypeScript + Vite)             │
│   Tailwind CSS • Lucide Icons • i18n (English, Telugu, Hindi)          │
│   Landing Page • AI Assistant • Discovery Board • Checklist • Doc AI   │
└──────────────────────────────────┬─────────────────────────────────────┘
                                   │ REST APIs / JSON
┌──────────────────────────────────▼─────────────────────────────────────┐
│                       BACKEND (Python FastAPI)                         │
│                                                                        │
│   ┌─────────────────────┐    ┌─────────────────────┐                   │
│   │   aiService         │    │   searchService     │                   │
│   │   (Azure OpenAI/NL) │    │   (Azure Search)    │                   │
│   └──────────┬──────────┘    └──────────┬──────────┘                   │
│              │                          │                              │
│   ┌──────────▼──────────┐    ┌──────────▼──────────┐                   │
│   │   documentService   │    │   mandanaService    │                   │
│   │   (Doc Intelligence)│    │   (Cognitive Layer) │                   │
│   └─────────────────────┘    └─────────────────────┘                   │
│                                                                        │
│   ┌────────────────────────────────────────────────┐                   │
│   │       Deterministic Matching Engine (100 Pts)  │                   │
│   │       Course(25) + Income(25) + State(15)      │                   │
│   │       + Level(15) + Academics(10) + Deadline(10│                   │
│   └────────────────────────────────────────────────┘                   │
│                                                                        │
│   ┌────────────────────────────────────────────────┐                   │
│   │   Verified Scholarship Knowledge Base (JSON)   │                   │
│   │   Telangana ePASS, Pragati, Reliance, Siemens… │                   │
│   └────────────────────────────────────────────────┘                   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 6. Key Features Implemented

### P0 Features (Completed & Live)
1. **Interactive Landing Page**: Modern Microsoft AI design with hero CTA, trust statement, and 3-step value pillars.
2. **Main Conversational AI Assistant**: Natural language query parsing, smart follow-up question generation for missing profile parameters.
3. **Verified Scholarship Knowledge Base**: 15 richly structured Indian scholarship records with Telangana state schemes, national schemes, and girl student grants.
4. **Deterministic Matching Engine**: 100-point transparent scoring system (Course: 25, Income: 25, State: 15, Level: 15, Academics: 10, Deadline: 10).
5. **Scholarship Discovery Board**: Comprehensive search and multi-dimensional filters (State, Course, Income, Urgency) with cards displaying Match %, Why You Match, and Source.
6. **Detailed Scholarship Modal**: Full eligibility checks, condition caveats, step-by-step application instructions, and share features.
7. **Personalized Checklist**: Interactive document preparation checklist with progress bar (e.g. 80%), upload simulation, and next recommended action.
8. **Document Intelligence**: Upload official scholarship notices (PDF/PNG/JPG) or select pre-loaded Telangana/AICTE gazettes. Extracts income limits, deadlines, required documents, and answers grounded questions with exact page and section citations.
9. **Mandana Reasoning Layer**: Dedicated LEAN, TENSION, TAKE, CONFIDENCE, ASK breakdown for every opportunity.

### P1 Features (Completed & Live)
10. **Multilingual Support**: Real-time interface and assistant translations in **English**, **Telugu (తెలుగు)**, and **Hindi (हिन्दी)**.
11. **Voice Input**: Microphone interaction with browser speech recognition fallback.
12. **Deadline Intelligence & Dashboard**: Urgency classification (🔴 Closing soon, 🟡 Closing this month, 🟢 Plenty of time) with simulated calendar reminders.
13. **3-Minute Guided Demo Tour**: Interactive step-by-step walkthrough built into the interface specifically for hackathon judges.

---

## 7. The Core 3-Minute Demo Story

Follow this exact sequence to demonstrate the power of sahaayAI:

### Persona: Ananya
- **Course**: B.Tech Computer Science (2nd Year)
- **Location**: Telangana
- **Family Income**: ₹2,00,000 / year
- **Academic Score**: 78.5%

### 11-Step Flow
1. **Open sahaayAI**: Observe the mission tagline and verified grounding statement.
2. **Student Inquires**: Type or select the demo query:
   > *"I am studying engineering and my family income is ₹2 lakh. Which scholarships can I apply for? What documents do I need?"*
3. **Smart Follow-Up**: If state or year is omitted, sahaayAI prompts for the missing parameters. When provided (Telangana + 2nd Year), it matches verified schemes.
4. **Surfaces Matched Scholarships**: Ranked cards appear with **Telangana ePASS Post-Matric Scholarship** at the top with a **92–100% Match**.
5. **Inspect the Top Match**: Open the details to see the breakdown:
   - ✓ Engineering / B.Tech course matches scheme eligibility (25/25 pts)
   - ✓ Family income (₹2,00,000) is within limit (25/25 pts)
   - ✓ Telangana Domicile matched (15/15 pts)
   - ✓ Current academic level (2nd Year UG) is eligible (15/15 pts)
   - ✓ Academic score (78.5%) meets cutoff (10/10 pts)
6. **Review Mandana Reasoning**: Inspect LEAN (evidence), TENSION (MeeSeva cycle and Convenor quota restriction), TAKE (actionable advice), and CONFIDENCE (High).
7. **Generate Application Checklist**: Click *"Add to My Checklist"*. View the document tracker showing MeeSeva income certificate, Bonafide, TS EAMCET allotment order, and bank details.
8. **Test Document Intelligence**: Navigate to **Document AI** and click the sample *Telangana ePASS Gazette Notice*. Watch the instant extraction of income limit (₹2 Lakh) and deadline (15 December 2026).
9. **Ask the Document**: Click *"What is the annual income limit?"* and see the answer grounded with citation: *Page 1 (Clause 2.1)*.
10. **Deadline Intelligence**: Navigate to **Dashboard** to see the urgency tiers, simulated deadline reminders, and application progress tracker.
11. **Concluding Takeaway**:
    > *"sahaayAI doesn't just tell students what opportunities exist. It tells them: **WHY** they qualify, **WHAT** they need, **WHEN** to act, and **WHERE** the information came from."*

---

## 8. Setup & Execution Instructions

### Prerequisites
- Node.js (v18+) & npm
- Python (v3.10+)

### Quick Start (Both Servers)

#### 1. Backend Server
```bash
# From workspace root
pip install -r backend/requirements.txt
python -m uvicorn backend.app.main:app --host 127.0.0.1 --port 8000
```
Backend will be live at `http://127.0.0.1:8000`. Swagger API documentation is accessible at `http://127.0.0.1:8000/docs`.

#### 2. Frontend Development Server
```bash
cd frontend
npm install
npm run dev -- --host 127.0.0.1 --port 5173
```
The frontend talks to `http://localhost:8000` automatically during local
development. For a deployed backend, build with
`VITE_API_URL=https://your-backend-url npm run build`; without it, the
built site runs standalone in demo mode with the built-in dataset.
Open `http://127.0.0.1:5173/` in your browser.

#### 3. Test Integration Suite
```bash
# Verify all endpoints and demo flows
python backend/test_system.py
```

---

## 9. Responsible AI & Trust Safeguards

1. **Grounded Attribution**: Every opportunity card explicitly lists its official source (e.g., G.O.Ms.No. 45 / AICTE Guidelines).
2. **Confidence & Uncertainty Warning**: When an eligibility parameter cannot be verified (e.g., category certificate validity), sahaayAI alerts the student:
   > *"I couldn't confidently verify this requirement. Please check the official notification before submitting."*
3. **No Fabricated Information**: In demo mode, sample data is clearly tagged as verified demo data rather than synthetic hallucination.
4. **Privacy First**: Sensitive student parameters (income, category) are stored locally in the session and never sent to third-party ad networks.

---

## 10. Future Scope

- **Direct Digilocker Integration**: One-click verification and auto-filling of MeeSeva caste and income certificates.
- **WhatsApp & SMS Bot**: Integration via Azure Communication Services for rural students with low-bandwidth smartphones.
- **State Portal Form Auto-Fill**: Browser extension assistant to help students paste verified checklist details into official state portals without error.

---

*Built for the Microsoft AI Hackathon by the sahaayAI team.*
