from typing import Dict, Any, List

def calculate_match_score(student_profile: Dict[str, Any], scholarship: Dict[str, Any]) -> Dict[str, Any]:
    """
    Deterministic scoring system (Max 100 points):
    - Course match: 25 points
    - Income eligibility: 25 points
    - State match: 15 points
    - Education level: 15 points
    - Academic requirement: 10 points
    - Deadline relevance: 10 points
    """
    score = 0
    breakdown = {}
    reasons: List[str] = []
    cautions: List[str] = []

    # 1. Course Match (25 pts)
    student_course = (student_profile.get("course") or "").lower()
    scholarship_course = (scholarship.get("course") or "").lower()
    
    if not student_course:
        course_score = 15  # Partial assumption if not specified
        reasons.append("Course not fully specified; broad match assumed")
    elif any(eng_term in student_course for eng_term in ["eng", "b.tech", "btech", "b.e", "be", "technology", "cse", "computer"]):
        if any(eng_term in scholarship_course for eng_term in ["eng", "b.tech", "technical", "stem", "professional", "all"]):
            course_score = 25
            reasons.append("✓ Engineering / B.Tech course matches scheme eligibility")
        else:
            course_score = 5
            cautions.append("Course may not match scholarship domain")
    elif "all" in scholarship_course or "general" in scholarship_course or student_course in scholarship_course:
        course_score = 25
        reasons.append(f"✓ Eligible for {student_course} stream")
    else:
        course_score = 10
        cautions.append("Verify course eligibility with college nodal officer")
    
    score += course_score
    breakdown["course_score"] = {"points": course_score, "max": 25, "label": "Course & Stream Match"}

    # 2. Income Eligibility (25 pts)
    student_income = student_profile.get("income", 200000)
    income_limit = scholarship.get("income_limit", 250000)

    if student_income <= income_limit:
        income_score = 25
        reasons.append(f"✓ Family income (₹{student_income:,}) is well within limit (₹{income_limit:,})")
    elif student_income <= income_limit * 1.15:
        income_score = 10
        cautions.append(f"⚠ Income is borderline close to maximum cap of ₹{income_limit:,}")
    else:
        income_score = 0
        cautions.append(f"✗ Income exceeds stated limit of ₹{income_limit:,}")

    score += income_score
    breakdown["income_score"] = {"points": income_score, "max": 25, "label": "Income Eligibility"}

    # 3. State Match (15 pts)
    student_state = (student_profile.get("state") or "").strip().lower()
    scholarship_state = (scholarship.get("state") or "").strip().lower()

    if "all india" in scholarship_state or "all" in scholarship_state:
        state_score = 15
        reasons.append("✓ National level scheme open to all Indian states")
    elif student_state and (student_state in scholarship_state or scholarship_state in student_state):
        state_score = 15
        reasons.append(f"✓ Domicile matched: {scholarship.get('state')}")
    elif not student_state:
        state_score = 10
        reasons.append("State not specified in profile; needs domicile confirmation")
    else:
        state_score = 0
        cautions.append(f"Scheme restricted to {scholarship.get('state')}; check domicile rules")

    score += state_score
    breakdown["state_score"] = {"points": state_score, "max": 15, "label": "State & Domicile"}

    # 4. Education Level & Year (15 pts)
    student_level = (student_profile.get("education_level") or "Undergraduate").lower()
    scholarship_level = (scholarship.get("education_level") or "Undergraduate").lower()
    student_year = (student_profile.get("year_of_study") or "2nd Year").lower()
    target_years = [y.lower() for y in scholarship.get("target_years", ["1st year", "2nd year", "3rd year", "4th year"])]

    level_match = student_level in scholarship_level or scholarship_level in student_level
    year_match = any(student_year in y or y in student_year for y in target_years)

    if level_match and year_match:
        education_score = 15
        reasons.append(f"✓ Current academic level ({student_profile.get('year_of_study', '2nd Year')} UG) is eligible")
    elif level_match:
        education_score = 10
        reasons.append("Undergraduate level matches; check renewal vs fresh criteria")
    else:
        education_score = 5
        cautions.append("Education level requires verification")

    score += education_score
    breakdown["education_score"] = {"points": education_score, "max": 15, "label": "Education Level & Year"}

    # 5. Academic Requirement (10 pts)
    student_pct = student_profile.get("academic_percentage", 75.0)
    min_pct = scholarship.get("minimum_percentage", 50.0)

    if student_pct >= min_pct:
        academic_score = 10
        reasons.append(f"✓ Academic score ({student_pct}%) meets minimum cutoff ({min_pct}%)")
    else:
        academic_score = 2
        cautions.append(f"Academic percentage ({student_pct}%) is below stated cutoff ({min_pct}%)")

    score += academic_score
    breakdown["academic_score"] = {"points": academic_score, "max": 10, "label": "Academic Cutoff"}

    # 6. Deadline Relevance (10 pts)
    days_remaining = scholarship.get("days_remaining", 30)
    if days_remaining > 7:
        deadline_score = 10
        reasons.append(f"✓ Application active ({days_remaining} days remaining until deadline)")
    elif days_remaining > 0:
        deadline_score = 7
        cautions.append(f"⚠ Closing very soon ({days_remaining} days left)")
    else:
        deadline_score = 0
        cautions.append("Application deadline has passed")

    score += deadline_score
    breakdown["deadline_score"] = {"points": deadline_score, "max": 10, "label": "Deadline Feasibility"}

    # Final score normalization (0 to 100)
    total_score = min(100, max(0, score))

    # Match rating label
    if total_score >= 85:
        match_tier = "Strong Match"
    elif total_score >= 65:
        match_tier = "Moderate Match"
    else:
        match_tier = "Low / Conditional Match"

    return {
        "match_score": total_score,
        "match_tier": match_tier,
        "breakdown": breakdown,
        "reasons": reasons,
        "cautions": cautions,
        "confidence": "High" if total_score >= 80 else ("Medium" if total_score >= 60 else "Low")
    }
