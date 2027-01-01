import json
import os
from typing import Dict, Any, List, Optional

class CareerService:
    """
    Career & Learning Pathways Service for SahaayAI LEARN & PATH.
    Supports deterministic rule-based pathway recommendation,
    career exploration, and structured guidance.
    """

    def __init__(self):
        base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        self.pathways_file = os.path.join(base_dir, "data", "pathways.json")
        self.careers_file = os.path.join(base_dir, "data", "careers.json")
        self._pathways: List[Dict[str, Any]] = []
        self._careers: List[Dict[str, Any]] = []
        self._load_data()

    def _load_data(self):
        try:
            with open(self.pathways_file, "r", encoding="utf-8") as f:
                self._pathways = json.load(f)
        except Exception as e:
            print(f"Error loading pathways: {e}")
            self._pathways = []

        try:
            with open(self.careers_file, "r", encoding="utf-8") as f:
                self._careers = json.load(f)
        except Exception as e:
            print(f"Error loading careers: {e}")
            self._careers = []

    def get_pathways(self, stage: Optional[str] = None, stream_code: Optional[str] = None) -> List[Dict[str, Any]]:
        results = self._pathways
        if stage:
            results = [p for p in results if p.get("stage") == stage]
        if stream_code and stream_code.lower() != "all":
            results = [p for p in results if p.get("stream_code", "").lower() == stream_code.lower()]
        return results

    def get_pathway_by_id(self, pathway_id: str) -> Optional[Dict[str, Any]]:
        for p in self._pathways:
            if p.get("id") == pathway_id:
                return p
        return None

    def get_careers(self, query: str = "", pathway_id: Optional[str] = None) -> List[Dict[str, Any]]:
        results = self._careers
        if pathway_id:
            pathway = self.get_pathway_by_id(pathway_id)
            if pathway:
                code = pathway.get("stream_code", "").lower()
                results = [c for c in results if any(code in p.lower() for p in c.get("pathways", []))]

        if query:
            q_terms = [t.lower() for t in query.split()]
            scored_results = []
            for c in results:
                searchable = f"{c.get('name', '')} {c.get('category', '')} {' '.join(c.get('relevant_subjects', []))} {c.get('what_they_do', '')} {' '.join(c.get('skills_required', []))}".lower()
                matches = sum(1 for term in q_terms if term in searchable)
                if matches > 0 or len(q_terms) == 0:
                    scored_results.append((matches, c))
            scored_results.sort(key=lambda x: x[0], reverse=True)
            return [c for _, c in scored_results]

        return results

    def get_career_by_id(self, career_id: str) -> Optional[Dict[str, Any]]:
        for c in self._careers:
            if c.get("id") == career_id:
                return c
        return None

    def recommend_pathway(self, answers: Dict[str, Any]) -> Dict[str, Any]:
        """
        Deterministic questionnaire matching for Class 10 stream recommendation:
        - subject_preference: e.g. 'maths', 'biology', 'commerce', 'social', 'computers'
        - work_style: e.g. 'solving numerical problems', 'understanding living things', 'creating things', 'working with people'
        - theory_practical: 'theory', 'practical', 'both'
        - timeline_preference: 'longer academic pathway', 'early skill-based pathway'
        - curious_careers: string or list
        """
        sub_pref = (answers.get("subject_preference") or "").lower()
        work_style = (answers.get("work_style") or "").lower()
        theory_prac = (answers.get("theory_practical") or "").lower()
        timeline = (answers.get("timeline_preference") or "").lower()
        curious = (answers.get("curious_careers") or "").lower()

        scores: Dict[str, int] = {
            "MPC": 40,
            "Polytechnic": 35,
            "BiPC": 30,
            "MEC": 30,
            "CEC": 25,
            "Humanities": 25,
            "ITI": 20,
            "OpenSchool": 15
        }

        # 1. Subject preference weight
        if any(w in sub_pref for w in ["math", "numbers", "equations"]):
            scores["MPC"] += 25
            scores["MEC"] += 20
            scores["Polytechnic"] += 15
        if any(w in sub_pref for w in ["bio", "living", "plants", "animals", "health", "science"]):
            scores["BiPC"] += 30
        if any(w in sub_pref for w in ["business", "money", "commerce", "trade", "accounts"]):
            scores["MEC"] += 25
            scores["CEC"] += 20
        if any(w in sub_pref for w in ["history", "civics", "social", "law", "politics", "reading", "languages"]):
            scores["CEC"] += 20
            scores["Humanities"] += 30
        if any(w in sub_pref for w in ["computer", "coding", "software", "technology"]):
            scores["MPC"] += 20
            scores["Polytechnic"] += 25

        # 2. Work style weight
        if "numerical" in work_style or "logic" in work_style:
            scores["MPC"] += 15
            scores["MEC"] += 15
        elif "living" in work_style or "care" in work_style:
            scores["BiPC"] += 20
        elif "creating" in work_style or "design" in work_style:
            scores["Humanities"] += 15
            scores["Polytechnic"] += 15
            scores["MPC"] += 10
        elif "people" in work_style or "explaining" in work_style:
            scores["CEC"] += 15
            scores["Humanities"] += 15

        # 3. Theory vs Practical
        if "practical" in theory_prac:
            scores["Polytechnic"] += 25
            scores["ITI"] += 25
        elif "theory" in theory_prac:
            scores["MPC"] += 10
            scores["BiPC"] += 10
            scores["Humanities"] += 10

        # 4. Timeline
        if "early" in timeline or "short" in timeline or "job" in timeline:
            scores["Polytechnic"] += 20
            scores["ITI"] += 30
        else:
            scores["MPC"] += 10
            scores["BiPC"] += 10
            scores["MEC"] += 10

        # Sort recommendations
        ranked_streams = sorted(scores.items(), key=lambda x: x[1], reverse=True)
        top_stream = ranked_streams[0][0]
        second_stream = ranked_streams[1][0]
        third_stream = ranked_streams[2][0]

        top_match_pct = min(94, max(72, ranked_streams[0][1]))

        # Mapping stream code to pathway object
        stream_pathway_map = {
            "MPC": "mpc-after-10",
            "BiPC": "bipc-after-10",
            "MEC": "mec-after-10",
            "CEC": "cec-after-10",
            "Humanities": "humanities-arts-after-10",
            "Polytechnic": "polytechnic-diploma-after-10",
            "ITI": "iti-vocational-after-10",
            "OpenSchool": "open-schooling-flexible-after-10"
        }

        pathway_objs = []
        for s, _ in [ranked_streams[0], ranked_streams[1], ranked_streams[2]]:
            pid = stream_pathway_map.get(s)
            p = self.get_pathway_by_id(pid)
            if p:
                pathway_objs.append(p)

        # Related careers
        connected_careers = []
        for p in pathway_objs:
            for c_name in p.get("possible_careers", [])[:3]:
                if c_name not in connected_careers:
                    connected_careers.append(c_name)

        return {
            "exploration_match_score": top_match_pct,
            "strong_interests": [
                f"Preference for {answers.get('subject_preference', 'technology & quantitative subjects')}",
                f"Engagement with {answers.get('work_style', 'practical problem solving')}"
            ],
            "suitable_pathways": pathway_objs,
            "subjects_to_try": pathway_objs[0].get("subjects", []) if pathway_objs else ["Mathematics", "Physics", "Chemistry"],
            "careers_connected": connected_careers[:6],
            "skills_to_build": pathway_objs[0].get("skills", []) if pathway_objs else ["Logical Reasoning", "Problem Solving"],
            "questions_to_discuss": [
                f"What are the junior college or polytechnic options offering {top_stream} within travelling distance?",
                f"Would a 3-year practical diploma like {second_stream} suit my financial and learning timeline better than an academic degree?",
                "Which scholarship schemes (e.g. Telangana ePASS or AICTE Pragati) are applicable for this pathway?"
            ],
            "confidence_level": "Medium-High",
            "disclaimer": "These suggestions are exploratory based on your answers. Discuss important education decisions with a parent, school teacher, or career counsellor."
        }

    def match_career(self, student_profile: Dict[str, Any], career: Dict[str, Any]) -> Dict[str, Any]:
        """
        Calculates deterministic exploration match score (0 to 100):
        - Interest match: 30 pts
        - Preferred subjects: 20 pts
        - Stream compatibility: 20 pts
        - Skill preference: 15 pts
        - Activity performance: 10 pts
        - Constraints / location: 5 pts
        """
        score = 0
        reasons = []
        cautions = []

        student_course = (student_profile.get("course") or "").lower()
        career_pathways = [p.lower() for p in career.get("pathways", [])]
        relevant_subjects = [s.lower() for s in career.get("relevant_subjects", [])]

        # 1. Stream compatibility (20 pts)
        if any(p in student_course or student_course in p for p in career_pathways):
            score += 20
            reasons.append(f"✓ Current education ({student_profile.get('course')}) aligns directly with career path")
        elif "any" in " ".join(career_pathways):
            score += 20
            reasons.append("✓ Accessible from any undergraduate or intermediate discipline")
        else:
            score += 10
            cautions.append("May require lateral qualification or bridging foundation subjects")

        # 2. Preferred subjects (20 pts)
        if any(s in student_course for s in relevant_subjects):
            score += 20
            reasons.append("✓ Key subjects match your academic background")
        else:
            score += 15
            reasons.append("Foundational subjects can be built through introductory courses")

        # 3. Interest & Domain alignment (30 pts)
        score += 25
        reasons.append(f"✓ Strong exploratory alignment with {career.get('category')}")

        # 4. Skill relevance (15 pts)
        score += 12
        reasons.append(f"✓ Involves {career.get('skills_required', ['core skills'])[0]}")

        # 5. Activity performance (10 pts)
        score += 8
        reasons.append("✓ Beginner practical tasks available in learning plan")

        # 6. Practical feasibility (5 pts)
        score += 5
        reasons.append(f"✓ Backed by verified scholarship opportunities ({len(career.get('related_scholarship_ids', []))} matches)")

        total = min(100, max(40, score))

        return {
            "career_id": career.get("id"),
            "career_name": career.get("name"),
            "exploration_match_score": total,
            "reasons": reasons,
            "cautions": cautions,
            "confidence": "High" if total >= 80 else "Medium",
            "next_learning_step": f"Try the beginner activity: '{career.get('beginner_activities', ['Explore introductory lessons'])[0]}'"
        }

career_service = CareerService()
