import os
from typing import Dict, Any, List, Optional

class MandanaService:
    """
    Mandana AI / KriyagniAI Reasoning Layer.
    Pipeline: RETRIEVE → ANALYZE → MANDANA REASONING → RECOMMEND
    
    Provides structured cognitive synthesis:
    - LEAN: What the evidence suggests
    - TENSION: What could make the conclusion wrong or uncertain (counter-evidence / edge cases)
    - TAKE: The practical, grounded recommendation
    - CONFIDENCE: High / Medium / Low (with uncertainty rationale)
    - ASK: One useful follow-up question if information is missing
    """

    def __init__(self):
        self.api_key = os.getenv("MANDANA_API_KEY", "")
        self.endpoint = os.getenv("MANDANA_ENDPOINT", "")
        self.is_live = bool(self.api_key and self.endpoint)

    def reason_about_scholarship(
        self,
        student_profile: Dict[str, Any],
        scholarship: Dict[str, Any],
        match_breakdown: Dict[str, Any]
    ) -> Dict[str, Any]:
        """
        Synthesizes structured reasoning for a specific scholarship candidate.
        """
        sch_name = scholarship.get("name", "Scholarship")
        sch_limit = scholarship.get("income_limit", 250000)
        sch_state = scholarship.get("state", "All India")
        st_income = student_profile.get("income", 200000)
        st_course = student_profile.get("course", "Engineering")
        st_year = student_profile.get("year_of_study", "2nd Year")
        st_state = student_profile.get("state", "Telangana")
        score = match_breakdown.get("match_score", 0)

        # 1. LEAN
        if score >= 85:
            lean = (
                f"You are strongly eligible for '{sch_name}'. Your profile ({st_course}, {st_year}, {st_state}) "
                f"aligns with the scheme mandates, and your family income (₹{st_income:,}) is safely within the ceiling of ₹{sch_limit:,}."
            )
        elif score >= 65:
            lean = (
                f"You appear moderately eligible for '{sch_name}'. Core educational and income parameters "
                f"match, though institutional or category qualifiers require close inspection."
            )
        else:
            lean = (
                f"Eligibility for '{sch_name}' is marginal or conditional based on your current inputs."
            )

        # 2. TENSION
        tensions = []
        if "telangana" in sch_state.lower() and "epass" in scholarship.get("id", "").lower():
            tensions.append("Telangana ePASS strictly mandates regular Convenor Quota admission (via TS EAMCET). Management/NRI quota seats are disqualified.")
            tensions.append("MeeSeva income certificate must bear issue dates within the active financial assessment period.")
        elif "pragati" in scholarship.get("id", "").lower():
            tensions.append("AICTE Pragati is exclusively sanctioned to female students in AICTE-approved institutions (maximum 2 daughters per household).")
        elif "siemens" in scholarship.get("id", "").lower():
            tensions.append("Siemens scholarship exclusively funds Government or Govt-Aided engineering colleges; private unaided colleges are disqualified.")
        elif sch_limit <= 250000 and st_income > 200000:
            tensions.append(f"Your reported income (₹{st_income:,}) leaves a narrow buffer against the ₹{sch_limit:,} ceiling; revenue department certification must not exceed this.")
        else:
            tensions.append("Application guidelines may require fresh renewal bonafide verification from the college scholarship nodal officer.")

        tension_text = " ".join(tensions)

        # 3. TAKE
        if score >= 85:
            take = (
                f"Prioritize adding '{sch_name}' to your checklist immediately. "
                f"Ensure your MeeSeva income certificate and college bonafide are ready before the {scholarship.get('deadline')} deadline."
            )
        elif score >= 65:
            take = (
                f"Keep '{sch_name}' on your secondary watchlist. Verify college affiliation and quota category with your administrative office."
            )
        else:
            take = (
                f"Focus on stronger matching opportunities first unless your nodal officer confirms special dispensation."
            )

        # 4. CONFIDENCE
        if score >= 85 and scholarship.get("verification_status") == "Verified Official Scheme":
            confidence = "High (Verified Ground Truth)"
            confidence_level = "High"
        elif score >= 70:
            confidence = "Medium-High"
            confidence_level = "Medium"
        else:
            confidence = "Conditional (Requires Document Verification)"
            confidence_level = "Low"

        # 5. ASK
        if not student_profile.get("category"):
            ask = "Do you have an active Caste/Category certificate or EWS certificate from MeeSeva?"
        elif not student_profile.get("institution_type"):
            ask = "Is your college a Government institution or a Private unaided affiliated college?"
        else:
            ask = "Would you like me to generate your document readiness checklist for this scholarship now?"

        return {
            "lean": lean,
            "tension": tension_text,
            "take": take,
            "confidence": confidence,
            "confidence_level": confidence_level,
            "ask": ask,
            "pipeline_stage": "RECOMMEND",
            "model_provider": "Mandana Reasoning Engine (Adapter Mode: Local Grounded Fallback)" if not self.is_live else "Mandana AI Live Service"
        }

    def reason_about_query(
        self,
        query: str,
        student_profile: Dict[str, Any],
        matched_scholarships: List[Dict[str, Any]],
        missing_fields: List[str]
    ) -> Dict[str, Any]:
        """
        Reasoning over user conversational input and identifying ambiguities.
        """
        if missing_fields:
            fields_str = " and ".join(missing_fields).replace("_", " ")
            return {
                "lean": f"The student is seeking opportunities but missing critical filtering dimensions: {fields_str}.",
                "tension": "Recommending scholarships without state domicile or year of study could surface completely irrelevant state or lateral entry schemes.",
                "take": "Prompt the student for the missing specific parameters before generating definitive eligibility scores.",
                "confidence": "Medium",
                "confidence_level": "Medium",
                "ask": f"Could you confirm your {fields_str} so I can compute accurate eligibility scores?",
                "pipeline_stage": "ANALYZE"
            }

        top_match = matched_scholarships[0] if matched_scholarships else None
        top_name = top_match.get("name") if top_match else "Available scholarships"
        
        return {
            "lean": f"Profile matches {len(matched_scholarships)} verified opportunities, led by {top_name}.",
            "tension": "Deadlines vary from early October to late December; missing document readiness will forfeit eligibility.",
            "take": "Direct the student toward the highest match and verify required certificates immediately.",
            "confidence": "High",
            "confidence_level": "High",
            "ask": "Would you like to review the step-by-step checklist or upload your official notice for verification?",
            "pipeline_stage": "RECOMMEND"
        }

    def reason_about_career_query(
        self,
        query: str,
        student_profile: Dict[str, Any],
        matched_options: List[Dict[str, Any]]
    ) -> Dict[str, Any]:
        """
        Cognitive reasoning over student career inquiries following:
        STUDENT PROFILE → RETRIEVE PATHWAY DATA → ANALYZE CONSTRAINTS → MANDANA REASONING → RECOMMEND
        """
        q_lower = query.lower()

        if "weak in maths" in q_lower or "weak in math" in q_lower:
            return {
                "lean": "You are curious about computer and technology pathways, but expressed anxiety or hesitation regarding pure mathematics.",
                "tension": "Certain academic B.Tech programs mandate rigorous calculus and discrete math; however, practical web development, UI/UX design, BCA, and ITI/Diploma tracks rely more on hands-on logic and tools than pure calculus.",
                "take": "Explore BCA, Diploma in Computer Engineering, or Web Development certifications while building basic algebra with our beginner practice quizzes.",
                "confidence": "Medium-High",
                "confidence_level": "Medium",
                "ask": "Would you prefer a 3-year practical diploma, a software development certification track, or a regular undergraduate degree?",
                "pipeline_stage": "RECOMMEND",
                "model_provider": "Demo reasoning layer — Mandana integration adapter ready"
            }
        elif "10th" in q_lower or "class 10" in q_lower or "after 10" in q_lower:
            return {
                "lean": "You completed Class 10 and are evaluating intermediate academic streams vs hands-on polytechnic diplomas.",
                "tension": "Intermediate MPC locks into heavy academic theory for 2 years, whereas Polytechnic Diploma offers early practical workshops and direct lateral entry to 2nd year B.Tech via ECET.",
                "take": "Compare MPC with Polytechnic Computer Engineering side-by-side using our pathway comparison table.",
                "confidence": "High",
                "confidence_level": "High",
                "ask": "Do you prefer classroom theory preparing for national entrance exams, or hands-on laboratory workshops?",
                "pipeline_stage": "RECOMMEND",
                "model_provider": "Demo reasoning layer — Mandana integration adapter ready"
            }
        elif "mpc" in q_lower and "bipc" in q_lower:
            return {
                "lean": "You are deciding between MPC (Mathematics, Physics, Chemistry) and BiPC (Biology, Physics, Chemistry).",
                "tension": "MPC opens technology, engineering, data science, and architecture; BiPC leads to healthcare, medicine, pharmacy, and agriculture. Switching streams later is difficult in state boards.",
                "take": "Review the core subject topics in both streams and attempt the Class 10 Math and Science quizzes to test your genuine comfort level.",
                "confidence": "High",
                "confidence_level": "High",
                "ask": "Do you enjoy working through numerical equations and machines more, or understanding living systems and healthcare?",
                "pipeline_stage": "RECOMMEND",
                "model_provider": "Demo reasoning layer — Mandana integration adapter ready"
            }
        else:
            return {
                "lean": "Your inquiry indicates interest in exploring multiple viable educational and skill pathways.",
                "tension": "Eligibility requirements and entrance exam cutoffs vary across universities and academic years; no single path suits all learners.",
                "take": "Review multiple routes (Degree, Diploma, Skill certification) and discuss options with a teacher or parent.",
                "confidence": "Medium",
                "confidence_level": "Medium",
                "ask": "Which subjects do you enjoy studying the most right now?",
                "pipeline_stage": "RECOMMEND",
                "model_provider": "Demo reasoning layer — Mandana integration adapter ready"
            }

mandana_service = MandanaService()

