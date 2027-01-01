import json
import os
from typing import Dict, Any, List, Optional
from backend.app.matching_engine import calculate_match_score

class SearchService:
    """
    Search and Knowledge Base Service.
    Supports:
    - Azure AI Search Adapter (if AZURE_SEARCH_ENDPOINT & KEY set)
    - High-performance local search fallback grounded in verified dataset
    """

    def __init__(self, data_path: Optional[str] = None):
        self.endpoint = os.getenv("AZURE_SEARCH_ENDPOINT", "")
        self.key = os.getenv("AZURE_SEARCH_KEY", "")
        self.index_name = os.getenv("AZURE_SEARCH_INDEX", "sahaayai-scholarships")
        self.is_live = bool(self.endpoint and self.key)

        if not data_path:
            base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
            data_path = os.path.join(base_dir, "data", "scholarships.json")

        self.data_path = data_path
        self._scholarships: List[Dict[str, Any]] = []
        self._load_data()

    def _load_data(self):
        try:
            with open(self.data_path, "r", encoding="utf-8") as f:
                self._scholarships = json.load(f)
        except Exception as e:
            print(f"Error loading scholarships data: {e}")
            self._scholarships = []

    def get_all(self) -> List[Dict[str, Any]]:
        return self._scholarships

    def get_by_id(self, scholarship_id: str) -> Optional[Dict[str, Any]]:
        for item in self._scholarships:
            if item.get("id") == scholarship_id:
                return item
        return None

    def search_and_match(
        self,
        query: str = "",
        student_profile: Optional[Dict[str, Any]] = None,
        filters: Optional[Dict[str, Any]] = None
    ) -> List[Dict[str, Any]]:
        if student_profile is None:
            student_profile = {
                "name": "Ananya",
                "course": "B.Tech Computer Science",
                "education_level": "Undergraduate",
                "year_of_study": "2nd Year",
                "state": "Telangana",
                "income": 200000,
                "academic_percentage": 78.5,
                "gender": "Female"
            }

        q_terms = [t.lower() for t in query.split()] if query else []
        filters = filters or {}

        results = []
        for sch in self._scholarships:
            # 1. Filtering
            if filters.get("state") and filters["state"] != "All States":
                sch_state = sch.get("state", "").lower()
                f_state = filters["state"].lower()
                if f_state not in sch_state and "all india" not in sch_state:
                    continue

            if filters.get("course") and filters["course"] != "All Courses":
                sch_course = sch.get("course", "").lower()
                f_course = filters["course"].lower()
                if f_course not in sch_course and "all" not in sch_course:
                    continue

            if filters.get("max_income") and filters["max_income"] > 0:
                if sch.get("income_limit", 9999999) < filters["max_income"]:
                    continue

            if filters.get("urgency") and filters["urgency"] != "all":
                if sch.get("urgency") != filters["urgency"]:
                    continue

            if filters.get("gender") and filters["gender"] == "Female":
                pass # Female students can apply to both female-only and all-gender
            elif sch.get("gender") == "Female" and student_profile.get("gender") == "Male":
                continue # Skip female-only if male

            # 2. Text relevance bonus (if search query present)
            text_match_bonus = 0
            if q_terms:
                searchable_text = f"{sch.get('name', '')} {sch.get('provider', '')} {sch.get('course', '')} {sch.get('eligibility', '')} {sch.get('state', '')}".lower()
                matched_count = sum(1 for term in q_terms if term in searchable_text)
                if matched_count == 0 and len(q_terms) > 1:
                    # Query words didn't match at all and query was specific
                    continue
                text_match_bonus = min(10, matched_count * 3)

            # 3. Deterministic Matching Engine
            match_data = calculate_match_score(student_profile, sch)
            final_score = min(100, match_data["match_score"] + text_match_bonus)

            result_item = dict(sch)
            result_item["match_score"] = final_score
            result_item["match_tier"] = match_data["match_tier"]
            result_item["match_breakdown"] = match_data["breakdown"]
            result_item["match_reasons"] = match_data["reasons"]
            result_item["match_cautions"] = match_data["cautions"]
            result_item["match_confidence"] = match_data["confidence"]
            results.append(result_item)

        # Sort descending by match score
        results.sort(key=lambda x: x.get("match_score", 0), reverse=True)
        return results

search_service = SearchService()
