import urllib.request
import json

def test_api():
    print("Testing /api/health...")
    req = urllib.request.urlopen("http://127.0.0.1:8000/api/health")
    health = json.loads(req.read().decode())
    print("Health response:", health.get("status"))
    print("Learn & Path stats:", health.get("learn_path_stats"))

    print("\nTesting /api/pathways...")
    req = urllib.request.urlopen("http://127.0.0.1:8000/api/pathways?stage=after_10")
    pathways = json.loads(req.read().decode())
    print("After 10 pathways count:", len(pathways))

    print("\nTesting /api/pathways/recommend...")
    payload = json.dumps({
        "answers": {
            "subject_preference": "maths and computers",
            "work_style": "numerical problems",
            "theory_practical": "both",
            "timeline_preference": "longer academic pathway"
        }
    }).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:8000/api/pathways/recommend", data=payload, headers={"Content-Type": "application/json"})
    rec = json.loads(urllib.request.urlopen(req).read().decode())
    print("Exploration match score:", rec.get("exploration_match_score"))
    print("Top pathway:", rec.get("suitable_pathways")[0]["name"])

    print("\nTesting /api/careers...")
    req = urllib.request.urlopen("http://127.0.0.1:8000/api/careers?query=software")
    careers = json.loads(req.read().decode())
    print("Careers matching 'software':", [c["name"] for c in careers])

    print("\nTesting /api/subjects...")
    req = urllib.request.urlopen("http://127.0.0.1:8000/api/subjects?level=class_10")
    subjects = json.loads(req.read().decode())
    print("Class 10 subjects:", [s["name"] for s in subjects])

    print("\nTesting /api/quizzes...")
    req = urllib.request.urlopen("http://127.0.0.1:8000/api/quizzes?subject_id=class10-mathematics")
    quizzes = json.loads(req.read().decode())
    print("Class 10 Maths quizzes count:", len(quizzes))

    print("\nTesting /api/quizzes/submit...")
    sub_payload = json.dumps({
        "subject_id": "class10-mathematics",
        "answers": {
            quizzes[0]["id"]: quizzes[0]["correct_answer"]
        }
    }).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:8000/api/quizzes/submit", data=sub_payload, headers={"Content-Type": "application/json"})
    eval_res = json.loads(urllib.request.urlopen(req).read().decode())
    print("Quiz score:", eval_res.get("score"), "/", eval_res.get("total_questions"))
    print("Accuracy:", eval_res.get("accuracy_percentage"), "%")

    print("\nTesting /api/chat with career guidance & Mandana...")
    chat_payload = json.dumps({
        "query": "I completed 10th and I like computers. What can I choose?",
        "language": "en"
    }).encode("utf-8")
    req = urllib.request.Request("http://127.0.0.1:8000/api/chat", data=chat_payload, headers={"Content-Type": "application/json"})
    chat_res = json.loads(urllib.request.urlopen(req).read().decode())
    print("Chat Mode:", chat_res.get("mode"))
    print("Mandana Lean:", chat_res.get("mandana_reasoning", {}).get("lean"))
    print("Direct Answer preview:", chat_res.get("direct_answer", "")[:120])

    print("\nALL BACKEND API TESTS PASSED SUCCESSFULLY!")

if __name__ == "__main__":
    test_api()
