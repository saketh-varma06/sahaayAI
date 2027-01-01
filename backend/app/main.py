import os
from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, List, Optional

from backend.app.services.searchService import search_service
from backend.app.services.aiService import ai_service
from backend.app.services.documentService import document_service
from backend.app.services.mandanaService import mandana_service
from backend.app.services.careerService import career_service
from backend.app.services.quizService import quiz_service
from backend.app.matching_engine import calculate_match_score

app = FastAPI(
    title="SahaayAI API",
    description="Multilingual Student Opportunity Assistant with Grounded Matching and Mandana Reasoning",
    version="1.0.0"
)

# Enable CORS for local dev and frontend integrations
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class StudentProfile(BaseModel):
    name: Optional[str] = "Ananya"
    state: Optional[str] = "Telangana"
    district: Optional[str] = "Hyderabad"
    education_level: Optional[str] = "Undergraduate"
    course: Optional[str] = "B.Tech Computer Science"
    year_of_study: Optional[str] = "2nd Year"
    institution_type: Optional[str] = "Government / Affiliated Engineering"
    income: Optional[int] = 200000
    category: Optional[str] = "OBC"
    academic_percentage: Optional[float] = 78.5
    gender: Optional[str] = "Female"
    disability_status: Optional[str] = "None"

class ChatRequest(BaseModel):
    query: str
    student_profile: Optional[Dict[str, Any]] = None
    language: Optional[str] = "en"

class MatchRequest(BaseModel):
    student_profile: Dict[str, Any]
    filters: Optional[Dict[str, Any]] = None
    query: Optional[str] = ""

class MandanaReasonRequest(BaseModel):
    scholarship_id: str
    student_profile: Dict[str, Any]

class DocumentQuestionRequest(BaseModel):
    question: str
    document_metadata: Dict[str, Any]

class PathwayRecommendRequest(BaseModel):
    answers: Dict[str, Any]

class CareerMatchRequest(BaseModel):
    student_profile: Dict[str, Any]
    career_id: str

class QuizSubmitRequest(BaseModel):
    subject_id: str
    answers: Dict[str, str]

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "demo_mode": os.getenv("DEMO_MODE", "true").lower() == "true",
        "services": {
            "ai_service": "Azure AI Adapter (Fallback Active)" if not ai_service.is_live else "Azure AI Live",
            "search_service": "Azure Search Adapter (Local Grounded KB Active)" if not search_service.is_live else "Azure Search Live",
            "document_service": "Azure Document Intelligence (Local Extraction Active)" if not document_service.is_live else "Azure Document Intelligence Live",
            "mandana_reasoning": "Mandana Reasoning Engine (Cognitive Layer Active)" if not mandana_service.is_live else "Mandana AI Live",
            "career_guidance": "SahaayAI Learn & Path (Rule-based Exploration Engine)",
            "quiz_engine": "Interactive Practice & Assessment Engine"
        },
        "version": "1.1.0",
        "dataset_records_count": len(search_service.get_all()),
        "learn_path_stats": {
            "pathways_count": len(career_service.get_pathways()),
            "careers_count": len(career_service.get_careers()),
            "subjects_count": len(quiz_service.get_subjects()),
            "quizzes_count": len(quiz_service.get_quizzes()),
            "practice_tasks_count": len(quiz_service.get_practice_tasks())
        }
    }

@app.get("/api/scholarships")
def get_scholarships(
    state: Optional[str] = None,
    course: Optional[str] = None,
    max_income: Optional[int] = None,
    urgency: Optional[str] = None
):
    filters = {}
    if state:
        filters["state"] = state
    if course:
        filters["course"] = course
    if max_income:
        filters["max_income"] = max_income
    if urgency:
        filters["urgency"] = urgency

    return search_service.search_and_match(query="", filters=filters)

@app.get("/api/scholarships/{scholarship_id}")
def get_scholarship_detail(scholarship_id: str):
    sch = search_service.get_by_id(scholarship_id)
    if not sch:
        raise HTTPException(status_code=404, detail="Scholarship not found")
    return sch

@app.post("/api/match")
def match_scholarships(req: MatchRequest):
    results = search_service.search_and_match(
        query=req.query or "",
        student_profile=req.student_profile,
        filters=req.filters
    )
    return {
        "count": len(results),
        "student_profile": req.student_profile,
        "results": results
    }

@app.post("/api/chat")
def chat_assistant(req: ChatRequest):
    profile = req.student_profile or {
        "name": "Ananya",
        "state": "Telangana",
        "course": "B.Tech Computer Science",
        "year_of_study": "2nd Year",
        "income": 200000,
        "academic_percentage": 78.5,
        "gender": "Female"
    }
    return ai_service.process_chat(
        query=req.query,
        student_profile=profile,
        language=req.language or "en"
    )

@app.post("/api/mandana/reason")
def mandana_reasoning_endpoint(req: MandanaReasonRequest):
    sch = search_service.get_by_id(req.scholarship_id)
    if not sch:
        raise HTTPException(status_code=404, detail="Scholarship not found")
    
    match_breakdown = calculate_match_score(req.student_profile, sch)
    reasoning = mandana_service.reason_about_scholarship(
        student_profile=req.student_profile,
        scholarship=sch,
        match_breakdown=match_breakdown
    )
    return {
        "scholarship_id": req.scholarship_id,
        "scholarship_name": sch.get("name"),
        "match_score": match_breakdown["match_score"],
        "reasoning": reasoning
    }

@app.post("/api/document/analyze")
async def analyze_document(
    file: Optional[UploadFile] = File(None),
    sample_doc_id: Optional[str] = Form(None)
):
    if file:
        content = await file.read()
        filename = file.filename
        return document_service.analyze_document(filename=filename, content=content)
    elif sample_doc_id:
        # User chose one of the ready-to-test sample notices
        if sample_doc_id == "telangana_notice":
            filename = "Telangana_Post_Matric_Scholarship_Official_Notice_2026.pdf"
            sample_content = b"Telangana ePASS Post-Matric Scholarship Scheme. Annual Income <= Rs. 2,00,000. Last date: 15 December 2026."
        else:
            filename = "AICTE_Pragati_Scholarship_Degree_Guidelines_2026.pdf"
            sample_content = b"AICTE Pragati Scholarship for Girl Students. Annual Income <= Rs. 8,00,000. Last date: 31 October 2026."
        return document_service.analyze_document(filename=filename, content=sample_content)
    else:
        raise HTTPException(status_code=400, detail="Either a file upload or sample_doc_id must be provided")

@app.post("/api/document/ask")
def ask_document_question(req: DocumentQuestionRequest):
    return document_service.answer_document_question(
        question=req.question,
        doc_metadata=req.document_metadata
    )

@app.get("/api/checklist/{scholarship_id}")
def generate_checklist(scholarship_id: str):
    sch = search_service.get_by_id(scholarship_id)
    if not sch:
        raise HTTPException(status_code=404, detail="Scholarship not found")
    
    docs = sch.get("required_documents", [])
    checklist_items = []
    for d in docs:
        if isinstance(d, dict):
            checklist_items.append({
                "id": d.get("id"),
                "name": d.get("name"),
                "status": d.get("status", "Required"),
                "notes": d.get("notes", ""),
                "is_completed": False
            })
        else:
            checklist_items.append({
                "id": str(d).lower().replace(" ", "-"),
                "name": str(d),
                "status": "Required",
                "notes": "Verify against portal requirements",
                "is_completed": False
            })

    return {
        "scholarship_id": scholarship_id,
        "scholarship_name": sch.get("name"),
        "provider": sch.get("provider"),
        "deadline": sch.get("deadline"),
        "days_remaining": sch.get("days_remaining"),
        "items": checklist_items,
        "next_recommended_step": "Upload your MeeSeva Income Certificate to verify financial eligibility threshold."
    }

# ==========================================
# SAHAAYAI LEARN & PATH ENDPOINTS
# ==========================================

@app.get("/api/pathways")
def get_pathways(
    stage: Optional[str] = None,
    stream_code: Optional[str] = None
):
    return career_service.get_pathways(stage=stage, stream_code=stream_code)

@app.get("/api/pathways/{pathway_id}")
def get_pathway_detail(pathway_id: str):
    p = career_service.get_pathway_by_id(pathway_id)
    if not p:
        raise HTTPException(status_code=404, detail="Pathway not found")
    return p

@app.post("/api/pathways/recommend")
def recommend_pathway(req: PathwayRecommendRequest):
    return career_service.recommend_pathway(req.answers)

@app.get("/api/careers")
def get_careers(
    query: Optional[str] = "",
    pathway_id: Optional[str] = None
):
    return career_service.get_careers(query=query or "", pathway_id=pathway_id)

@app.get("/api/careers/{career_id}")
def get_career_detail(career_id: str):
    c = career_service.get_career_by_id(career_id)
    if not c:
        raise HTTPException(status_code=404, detail="Career not found")
    return c

@app.post("/api/careers/match")
def match_career(req: CareerMatchRequest):
    c = career_service.get_career_by_id(req.career_id)
    if not c:
        raise HTTPException(status_code=404, detail="Career not found")
    return career_service.match_career(req.student_profile, c)

@app.get("/api/subjects")
def get_subjects(
    level: Optional[str] = None,
    stream: Optional[str] = None
):
    return quiz_service.get_subjects(level=level, stream=stream)

@app.get("/api/subjects/{subject_id}")
def get_subject_detail(subject_id: str):
    s = quiz_service.get_subject_by_id(subject_id)
    if not s:
        raise HTTPException(status_code=404, detail="Subject not found")
    return s

@app.get("/api/subjects/{subject_id}/syllabus")
def get_subject_syllabus(subject_id: str):
    s = quiz_service.get_subject_by_id(subject_id)
    if not s:
        raise HTTPException(status_code=404, detail="Subject not found")
    syllabus_text = quiz_service.generate_demo_syllabus_text(subject_id)
    return {
        "subject_id": subject_id,
        "subject_name": s.get("name"),
        "level": s.get("level"),
        "syllabus_text": syllabus_text,
        "units": s.get("units", []),
        "disclaimer": "Demo syllabus — verify the official board syllabus before examination preparation."
    }

@app.get("/api/quizzes")
def get_quizzes(
    subject_id: Optional[str] = None,
    level: Optional[str] = None,
    difficulty: Optional[str] = None
):
    return quiz_service.get_quizzes(subject_id=subject_id, level=level, difficulty=difficulty)

@app.post("/api/quizzes/submit")
def submit_quiz(req: QuizSubmitRequest):
    return quiz_service.evaluate_quiz({
        "subject_id": req.subject_id,
        "answers": req.answers
    })

@app.get("/api/tasks")
def get_practice_tasks(
    level: Optional[str] = None,
    subject: Optional[str] = None
):
    return quiz_service.get_practice_tasks(level=level, subject=subject)

