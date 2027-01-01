import urllib.request
import json
import sys

BASE_URL = "http://127.0.0.1:8000"

def get(path):
    req = urllib.request.Request(f"{BASE_URL}{path}")
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode("utf-8"))

def post(path, data):
    req = urllib.request.Request(
        f"{BASE_URL}{path}",
        data=json.dumps(data).encode("utf-8"),
        headers={"Content-Type": "application/json"}
    )
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode("utf-8"))

def run_tests():
    print("=== Testing SahaayAI Backend & Learn & Path API Endpoints ===")
    
    # 1. Health
    h = get("/api/health")
    print("1. /api/health ->", h)
    assert h["status"] == "healthy"
    
    # 2. Pathways after 10
    p10 = get("/api/pathways?stage=after_10")
    print(f"2. /api/pathways?stage=after_10 -> {len(p10)} pathways loaded")
    assert len(p10) >= 7, "Expected at least 7 pathways after 10"
    codes = [p["stream_code"] for p in p10]
    print("   Streams found:", codes)
    assert "MPC" in codes and "BiPC" in codes and "MEC" in codes and "CEC" in codes and "POLYTECHNIC" in codes
    
    # 3. Pathways after 12
    p12 = get("/api/pathways?stage=after_12")
    print(f"3. /api/pathways?stage=after_12 -> {len(p12)} pathways loaded")
    assert len(p12) >= 5, "Expected pathways after 12"
    
    # 4. Stream recommendation
    rec = post("/api/pathways/recommend", {
        "enjoy_subjects": ["Mathematics", "Physical Science"],
        "activity_preference": "solving numerical problems and building software",
        "work_style": "both theory and practical",
        "career_curiosity": "Software, AI, Engineering"
    })
    print(f"4. /api/pathways/recommend -> Top recommendation: {rec.get('primary_recommendation', {}).get('name')}, Confidence: {rec.get('confidence')}")
    assert "recommendations" in rec and len(rec["recommendations"]) > 0
    
    # 5. Careers
    careers = get("/api/careers")
    print(f"5. /api/careers -> {len(careers)} total careers")
    assert len(careers) >= 18, f"Expected at least 18 careers, got {len(careers)}"
    
    # 6. Career search
    search_res = get("/api/careers?query=computers")
    print(f"6. /api/careers?query=computers -> {len(search_res)} results: {[c['name'] for c in search_res]}")
    assert any("Software" in c["name"] for c in search_res)
    
    # 7. Career Match deterministic
    c_match = post("/api/careers/match", {
        "interests": ["coding", "mathematics"],
        "preferred_subjects": ["Mathematics", "Computer Science"],
        "stream": "MPC"
    })
    print(f"7. /api/careers/match -> {len(c_match.get('matches', []))} career matches. Top: {c_match['matches'][0]['career']['name']} with {c_match['matches'][0]['match_percentage']}%")
    assert len(c_match.get("matches", [])) > 0
    
    # 8. Subjects
    subj10 = get("/api/subjects?level=class_10")
    print(f"8. /api/subjects?level=class_10 -> {len(subj10)} subjects: {[s['name'] for s in subj10]}")
    assert len(subj10) >= 5
    
    # 9. Quizzes
    q_math = get("/api/quizzes?subject_id=class10-mathematics")
    print(f"9. /api/quizzes?subject_id=class10-mathematics -> {len(q_math)} questions found")
    assert len(q_math) >= 5
    
    # 10. Quiz Submit
    q_sub = post("/api/quizzes/submit", {
        "subject_id": "class10-mathematics",
        "answers": {
            q_math[0]["id"]: q_math[0]["correct_answer"]
        }
    })
    print(f"10. /api/quizzes/submit -> Score: {q_sub.get('score')}/{q_sub.get('total_questions')}, Accuracy: {q_sub.get('accuracy_percentage')}%, Feedback: {q_sub.get('feedback_message')}")
    assert q_sub["score"] >= 1
    
    # 11. Practice Tasks
    tasks = get("/api/tasks")
    print(f"11. /api/tasks -> {len(tasks)} tasks loaded: {[t['title'] for t in tasks[:3]]}")
    assert len(tasks) >= 6
    
    # 12. Chat with Mandana Reasoning
    chat_resp = post("/api/chat", {
        "message": "I completed 10th and I like computers. What can I choose?",
        "language": "en"
    })
    print(f"12. /api/chat -> Source: {chat_resp.get('source')}, Confidence: {chat_resp.get('confidence')}")
    ans_snippet = chat_resp.get("response", "")[:150].replace("\n", " ")
    print(f"    Snippet: {ans_snippet}...")
    mandana = chat_resp.get("mandana_reasoning", {})
    print(f"    Mandana Reasoning: LEAN: {mandana.get('lean', '')[:40]}... | TENSION: {mandana.get('tension', '')[:40]}... | TAKE: {mandana.get('take', '')[:40]}...")
    assert "lean" in mandana and "tension" in mandana and "take" in mandana
    
    # 13. Scholarships preserved
    schol = get("/api/scholarships")
    print(f"13. /api/scholarships -> {len(schol)} existing scholarships preserved")
    assert len(schol) >= 5
    
    print("\nALL 13 TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    run_tests()
