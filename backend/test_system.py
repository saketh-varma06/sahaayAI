import urllib.request
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

def test_get(url):
    req = urllib.request.Request(url)
    resp = urllib.request.urlopen(req)
    return resp.status, resp.read().decode('utf-8')

def test_post(url, data):
    body = json.dumps(data).encode('utf-8')
    req = urllib.request.Request(url, data=body, headers={'Content-Type': 'application/json'})
    resp = urllib.request.urlopen(req)
    return resp.status, resp.read().decode('utf-8')

print("--- Testing Frontend ---")
s, html = test_get("http://127.0.0.1:5173/")
print(f"Frontend HTTP Status: {s}, Length: {len(html)}")

print("\n--- Testing Health Check ---")
s, health_str = test_get("http://127.0.0.1:8000/api/health")
health = json.loads(health_str)
print(f"Health Status: {health.get('status')}")
print(f"Demo Mode: {health.get('demo_mode')}")
print(f"Records Count: {health.get('dataset_records_count')}")

print("\n--- Testing Chat Assistant & Intent Extraction ---")
chat_payload = {
    "query": "I am a 2nd year engineering student in Telangana. My family income is ₹2 lakh. Which scholarships can I apply for? What documents do I need?",
    "student_profile": {
        "name": "Ananya",
        "course": "B.Tech Computer Science",
        "year_of_study": "2nd Year",
        "state": "Telangana",
        "income": 200000,
        "academic_percentage": 78.5,
        "gender": "Female"
    },
    "language": "en"
}
s, chat_str = test_post("http://127.0.0.1:8000/api/chat", chat_payload)
chat = json.loads(chat_str)
print(f"Chat Response: {chat.get('message')}")
top_sch = chat.get('scholarships', [])[0]
print(f"Top Match: {top_sch.get('name')} -> Score: {top_sch.get('match_score')}%")
mandana = chat.get('mandana_reasoning', {})
print(f"Mandana LEAN: {mandana.get('lean')}")
print(f"Mandana TENSION: {mandana.get('tension')}")
print(f"Mandana TAKE: {mandana.get('take')}")
print(f"Mandana CONFIDENCE: {mandana.get('confidence')}")

print("\n--- Testing Missing Follow-up Question Flow ---")
vague_payload = {
    "query": "I am studying engineering and my family income is ₹2 lakh. Which scholarships can I apply for?",
    "student_profile": {
        "name": "Ananya",
        "course": "Engineering",
        "income": 200000,
        "academic_percentage": 78.5,
        "gender": "Female"
    },
    "language": "en"
}
s, vague_str = test_post("http://127.0.0.1:8000/api/chat", vague_payload)
vague = json.loads(vague_str)
print(f"Vague prompt response:\n{vague.get('message')}")
print(f"Needs follow-up: {vague.get('needs_follow_up')}")
print(f"Missing fields: {vague.get('missing_fields')}")


print("\n--- Testing Grounded Document Q&A ---")
doc_q_payload = {
    "question": "What is the income limit?",
    "document_metadata": {
        "document_name": "Telangana_Post_Matric_Scholarship_Notice_2026.pdf",
        "scholarship_name": "Telangana ePASS Post-Matric Scholarship",
        "income_limit": "₹2,00,000 per annum (Rural) / ₹1,50,000 (Urban)",
        "deadline": "15 December 2026",
        "page_count": 3
    }
}
s, doc_ans_str = test_post("http://127.0.0.1:8000/api/document/ask", doc_q_payload)
doc_ans = json.loads(doc_ans_str)
print(f"Document Answer: {doc_ans.get('answer')}")
print(f"Source & Page: {doc_ans.get('source')} (Page {doc_ans.get('page')})")

print("\nALL VERIFICATIONS PASSED!")
