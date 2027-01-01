import json
import os
from typing import Dict, Any, List, Optional

class QuizService:
    """
    Quiz & Practice Engine for SahaayAI LEARN & PATH.
    Manages interactive quizzes, mini-exams, practice tasks,
    syllabus views, and scoring evaluations.
    """

    def __init__(self):
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        self.subjects_file = os.path.join(base_dir, "data", "subjects.json")
        self.quizzes_file = os.path.join(base_dir, "data", "quizzes.json")
        self.tasks_file = os.path.join(base_dir, "data", "practice_tasks.json")
        self._subjects: List[Dict[str, Any]] = []
        self._quizzes: List[Dict[str, Any]] = []
        self._tasks: List[Dict[str, Any]] = []
        self._load_data()

    def _load_data(self):
        try:
            with open(self.subjects_file, "r", encoding="utf-8") as f:
                self._subjects = json.load(f)
        except Exception as e:
            print(f"Error loading subjects: {e}")
            self._subjects = []

        try:
            with open(self.quizzes_file, "r", encoding="utf-8") as f:
                self._quizzes = json.load(f)
        except Exception as e:
            print(f"Error loading quizzes: {e}")
            self._quizzes = []

        try:
            with open(self.tasks_file, "r", encoding="utf-8") as f:
                self._tasks = json.load(f)
        except Exception as e:
            print(f"Error loading tasks: {e}")
            self._tasks = []

    def get_subjects(self, level: Optional[str] = None, stream: Optional[str] = None) -> List[Dict[str, Any]]:
        results = self._subjects
        if level and level.lower() != "all":
            results = [s for s in results if s.get("level") == level]
        if stream and stream.lower() != "all" and stream.lower() != "general":
            results = [s for s in results if s.get("stream_code", "").lower() == stream.lower() or s.get("stream_code") == "general"]
        return results

    def get_subject_by_id(self, subject_id: str) -> Optional[Dict[str, Any]]:
        for s in self._subjects:
            if s.get("id") == subject_id:
                return s
        return None

    def get_quizzes(
        self,
        subject_id: Optional[str] = None,
        level: Optional[str] = None,
        difficulty: Optional[str] = None
    ) -> List[Dict[str, Any]]:
        results = self._quizzes
        if subject_id:
            results = [q for q in results if q.get("subject_id") == subject_id]
        if level:
            results = [q for q in results if q.get("level") == level]
        if difficulty and difficulty.lower() != "all":
            results = [q for q in results if q.get("difficulty") == difficulty.lower()]
        return results

    def evaluate_quiz(self, submission: Dict[str, Any]) -> Dict[str, Any]:
        """
        Evaluates submitted answers:
        submission format:
        {
          "subject_id": "class10-mathematics",
          "answers": {
            "q-m10-001": "3",
            "q-m10-002": "Real and distinct"
          }
        }
        """
        user_answers = submission.get("answers", {})
        total_questions = len(user_answers)
        correct_count = 0
        details = []
        topics_understood = set()
        topics_to_revise = set()

        for q_id, user_ans in user_answers.items():
            question = next((q for q in self._quizzes if q.get("id") == q_id), None)
            if not question:
                continue

            is_correct = (str(user_ans).strip().lower() == str(question.get("correct_answer")).strip().lower())
            if is_correct:
                correct_count += 1
                topics_understood.add(question.get("topic", "General"))
            else:
                topics_to_revise.add(question.get("topic", "General"))

            details.append({
                "question_id": q_id,
                "question": question.get("question"),
                "user_answer": user_ans,
                "correct_answer": question.get("correct_answer"),
                "is_correct": is_correct,
                "explanation": question.get("explanation"),
                "topic": question.get("topic")
            })

        percentage = round((correct_count / total_questions) * 100) if total_questions > 0 else 0

        # Formulate constructive feedback
        if percentage >= 80:
            feedback_message = f"Outstanding work! You scored {correct_count} out of {total_questions} ({percentage}%). You have strong mastery of {', '.join(topics_understood) if topics_understood else 'core topics'}."
        elif percentage >= 60:
            feedback_message = f"Good effort! You scored {correct_count} out of {total_questions} ({percentage}%). You demonstrated good understanding, but you may want to review {', '.join(topics_to_revise) if topics_to_revise else 'certain concepts'}."
        else:
            feedback_message = f"Learning is a process! You scored {correct_count} out of {total_questions} ({percentage}%). Take a look at the explanations and try revising {', '.join(topics_to_revise) if topics_to_revise else 'key chapters'} before retrying."

        return {
            "score": correct_count,
            "total_questions": total_questions,
            "accuracy_percentage": percentage,
            "feedback_message": feedback_message,
            "topics_understood": list(topics_understood),
            "topics_to_revise": list(topics_to_revise),
            "question_details": details,
            "recommended_next_task": "Review lesson summary and complete the 20-minute practice exercise.",
            "disclaimer": "This quiz is a practice learning self-assessment, not an official board examination."
        }

    def get_practice_tasks(self, level: Optional[str] = None, subject: Optional[str] = None) -> List[Dict[str, Any]]:
        results = self._tasks
        if level:
            results = [t for t in results if t.get("level") == level]
        if subject:
            results = [t for t in results if subject.lower() in t.get("subject", "").lower()]
        return results

    def generate_demo_syllabus_text(self, subject_id: str) -> str:
        subject = self.get_subject_by_id(subject_id)
        if not subject:
            return "Subject syllabus not found."

        lines = [
            f"============================================================",
            f"SAHAAYAI LEARN & PATH - DEMO SYLLABUS OUTLINE",
            f"Subject: {subject.get('name')}",
            f"Level: {subject.get('level', '').upper()}",
            f"Category: {subject.get('category')}",
            f"============================================================",
            f"",
            f"OVERVIEW:",
            f"{subject.get('overview')}",
            f"",
            f"UNITS & TOPIC BREAKDOWN:",
        ]

        for i, unit in enumerate(subject.get("units", []), 1):
            lines.append(f"")
            lines.append(f"Unit {i}: {unit.get('name')}")
            lines.append(f"  Topics:")
            for topic in unit.get("topics", []):
                lines.append(f"    - {topic}")
            lines.append(f"  Learning Objectives:")
            for obj in unit.get("objectives", []):
                lines.append(f"    * {obj}")
            lines.append(f"  Key Concept Summary: {unit.get('summary')}")
            lines.append(f"  Practical Task: {unit.get('practice_task')}")

        lines.extend([
            f"",
            f"------------------------------------------------------------",
            f"DISCLAIMER: This is sample demo learning syllabus content.",
            f"Verify official state board or council syllabi before board exam preparation.",
            f"Built for SahaayAI LEARN & PATH - Microsoft AI Hackathon",
            f"============================================================"
        ])

        return "\n".join(lines)

quiz_service = QuizService()
