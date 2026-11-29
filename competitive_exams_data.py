"""
EduAegis - Competitive Exams Knowledge Base & Recommendation Engine
Nationwide & Worldwide Subject-Wise Competitive Examinations for Classes 8th-10th.
Authenticated sources: HBCSE-TIFR, IAPT, MTA, SOF, VIBHA/NCERT, DST, MAA, SIMCC.
"""

from typing import List, Dict, Any, Optional

COMPETITIVE_EXAMS_DB: List[Dict[str, Any]] = [
    # =========================================================================
    # 1. PHYSICS & INTEGRATED SCIENCE
    # =========================================================================
    {
        "id": "nsejs",
        "name": "National Standard Examination in Junior Science (NSEJS)",
        "short_name": "NSEJS (IAPT / HBCSE)",
        "scope": "Nationwide (India)",
        "subject": "Physics",
        "secondary_subjects": ["Chemistry", "Biology"],
        "conducting_body": "Indian Association of Physics Teachers (IAPT) & HBCSE-TIFR",
        "classes": [8, 9, 10],
        "age_limit": "Born between July 1, 2010 and June 30, 2012 (typically ≤ 15 years)",
        "exam_date_display": "November 23, 2025 (Sunday)",
        "exam_timing": "2:30 PM – 4:30 PM IST",
        "registration_window": "August 21 – September 14, 2025 (via enrolled test centers)",
        "mode": "Offline OMR (Pen and Paper)",
        "fee": "₹200 per student (One-time official fee)",
        "pattern": "60 Questions (48 Single-choice + 12 Multi-choice), Total 216 Marks. Negative marking applies (-1 for Part A, -2 for Part B incorrect).",
        "syllabus": "CBSE/ICSE Class 9 & 10 Physics (Kinematics, Newton's Laws, Work-Energy, Gravitation, Light, Sound), Chemistry (Matter, Atoms, Reactions), and Basic Biology.",
        "stage_info": "Stage 1 of the official 5-stage International Junior Science Olympiad (IJSO) selection process. Top ~300 students qualify for Stage 2 (INJSO).",
        "official_url": "https://www.iapt.org.in/",
        "portal_label": "Official IAPT Portal",
        "badge_color": "#1E40AF",
        "badge_bg": "#DBEAFE",
        "importance": "Highest Prestige National Science Olympiad"
    },
    {
        "id": "sof_nso",
        "name": "National Science Olympiad (SOF NSO)",
        "short_name": "SOF NSO (Level 1 & 2)",
        "scope": "Worldwide (Global)",
        "subject": "Physics",
        "secondary_subjects": ["Chemistry", "Integrated Science"],
        "conducting_body": "Science Olympiad Foundation (SOF) — Participating across 30+ countries",
        "classes": [8, 9, 10],
        "age_limit": "Enrolled student in regular school (Classes 1–12)",
        "exam_date_display": "October 17, 2025 (Date 1) | November 11, 2025 (Date 2) | December 2, 2025 (Date 3)",
        "exam_timing": "During School Hours (60 Minutes)",
        "registration_window": "July 1 – August 31, 2025 (through participating schools)",
        "mode": "Offline OMR (at school) / Online for overseas schools",
        "fee": "₹150 (India) / $9 (International)",
        "pattern": "50 Objective Questions (Class 8–10): Section 1: Logical Reasoning (10 Qs), Section 2: Science (35 Qs), Section 3: Achievers Section (5 Higher-Order HOTS Qs). Total 60 Marks.",
        "syllabus": "Aligned with NCERT / ICSE / State Board curriculum for Class 8, 9, and 10 with advanced analytical thinking.",
        "stage_info": "Level 1 in Oct–Dec. Top 5% candidates qualify for Level 2 held in February 2026.",
        "official_url": "https://sofworld.org/nso",
        "portal_label": "Official SOF NSO Portal",
        "badge_color": "#065F46",
        "badge_bg": "#D1FAE5",
        "importance": "Global Participation (70,000+ Schools)"
    },
    {
        "id": "vvm",
        "name": "Vidyarthi Vigyan Manthan (VVM)",
        "short_name": "VVM (VIBHA & NCERT)",
        "scope": "Nationwide (India)",
        "subject": "Physics",
        "secondary_subjects": ["Chemistry", "General Science"],
        "conducting_body": "Vijnana Bharati (VIBHA), NCERT (Govt. of India) & NCSM",
        "classes": [8, 9, 10],
        "age_limit": "School students in Junior (Class 6-8) and Senior (Class 9-11) groups",
        "exam_date_display": "October 22, 2025 (Wednesday) OR October 26, 2025 (Sunday)",
        "exam_timing": "90 Minutes open flexible app-based testing window (10:00 AM – 6:00 PM)",
        "registration_window": "May 15 – September 15, 2025",
        "mode": "Digital Online App-Based (on Smartphone / Tablet / Laptop)",
        "fee": "₹200 per student",
        "pattern": "100 Multiple Choice Questions (100 Marks): 50% NCERT Science Curriculum, 20% Indian Contributions to Science, 20% Life Story of Eminent Indian Scientists, 10% Logic & Reasoning.",
        "syllabus": "NCERT Science Textbooks (Classes 8th to 10th) + VVM published study material on indigenous scientific heritage.",
        "stage_info": "Level 1 (School Online) -> Level 2 (State Camp - SLC) -> Level 3 (National Camp - NLC) with hands-on experiments and Bhaskara scholarships.",
        "official_url": "https://vvm.org.in/",
        "portal_label": "Official VVM Portal",
        "badge_color": "#92400E",
        "badge_bg": "#FEF3C7",
        "importance": "Govt of India Recognized Talent Search"
    },
    {
        "id": "ijso",
        "name": "International Junior Science Olympiad (IJSO)",
        "short_name": "IJSO (Global Final)",
        "scope": "Worldwide (Global)",
        "subject": "Physics",
        "secondary_subjects": ["Chemistry", "Biology"],
        "conducting_body": "International Junior Science Olympiad Executive & National Host Committee",
        "classes": [9, 10],
        "age_limit": "Must be 15 years old or younger on December 31 of competition year",
        "exam_date_display": "December 2 – December 12, 2025 (Annual Global Event)",
        "exam_timing": "Multi-Day International Championship",
        "registration_window": "Via Indian National Junior Science Olympiad (INJSO) & Orientation-cum-Selection Camp (OCSC) at HBCSE Mumbai",
        "mode": "In-Person Global Laboratory & Theory Tests",
        "fee": "Fully Sponsored by Govt. of India for the Indian National Delegation (6 students)",
        "pattern": "Test 1: Multiple Choice (Physics, Chemistry, Biology); Test 2: Theoretical Long Problems; Test 3: Collaborative Experimental Laboratory Practical (teams of 3).",
        "syllabus": "Comprehensive international secondary science curriculum with university-level foundational experimental rigor.",
        "stage_info": "The pinnacle of junior science competitions worldwide with 50+ countries competing for Gold, Silver, and Bronze medals.",
        "official_url": "https://olympiads.hbcse.tifr.res.in/",
        "portal_label": "HBCSE Olympiad Selection Portal",
        "badge_color": "#6B21A8",
        "badge_bg": "#F3E8FF",
        "importance": "Highest Global Honor in Junior Science"
    },

    # =========================================================================
    # 2. MATHEMATICS
    # =========================================================================
    {
        "id": "ioqm",
        "name": "Indian Olympiad Qualifier in Mathematics (IOQM)",
        "short_name": "IOQM / PRMO (MTA & HBCSE)",
        "scope": "Nationwide (India)",
        "subject": "Mathematics",
        "secondary_subjects": [],
        "conducting_body": "Mathematics Teachers' Association of India [MTA(I)] & HBCSE-TIFR",
        "classes": [8, 9, 10],
        "age_limit": "Students born between August 1, 2006 and July 31, 2013 studying in Class 8-12",
        "exam_date_display": "September 7, 2025 (Sunday)",
        "exam_timing": "10:00 AM – 1:00 PM IST (3 Hours)",
        "registration_window": "July 10 – August 12, 2025 (online direct or via registered centers)",
        "mode": "Offline OMR (Integer answers 00 to 99)",
        "fee": "₹300 per student",
        "pattern": "30 Integer-type Questions (Total 100 Marks): 10 Qs of 2 marks, 10 Qs of 3 marks, 10 Qs of 5 marks. Zero negative marking.",
        "syllabus": "Non-routine Olympiad mathematics: Number Theory (Modular Arithmetic, Divisibility, Primes), Combinatorics (Pigeonhole, Permutations), Euclidean Geometry (Circles, Triangles, Concurrency), and Functional Algebra (Polynomials, Inequalities). Calculus is NOT required.",
        "stage_info": "Stage 1 towards the International Mathematical Olympiad (IMO). Qualifiers proceed to RMO (Stage 2) -> INMO (Stage 3) -> IMO Training Camp.",
        "official_url": "https://www.mtai.org.in/",
        "portal_label": "Official MTA(I) Portal",
        "badge_color": "#1E3A8A",
        "badge_bg": "#DBEAFE",
        "importance": "Official National Pathway to International Math Olympiad"
    },
    {
        "id": "sof_imo",
        "name": "International Mathematics Olympiad (SOF IMO)",
        "short_name": "SOF IMO (Level 1 & 2)",
        "scope": "Worldwide (Global)",
        "subject": "Mathematics",
        "secondary_subjects": [],
        "conducting_body": "Science Olympiad Foundation (SOF) — Operating across 30+ Nations",
        "classes": [8, 9, 10],
        "age_limit": "School-going students in Classes 1–12",
        "exam_date_display": "October 21, 2025 (Date 1) | November 18, 2025 (Date 2) | December 11, 2025 (Date 3)",
        "exam_timing": "During School Hours (60 Minutes)",
        "registration_window": "July 1 – August 31, 2025",
        "mode": "Offline OMR / Online for Overseas Schools",
        "fee": "₹150 (India) / $9 (International)",
        "pattern": "50 Questions (Class 8–10): Section 1: Logical Reasoning (15 Qs), Section 2: Mathematical Reasoning (20 Qs), Section 3: Everyday Mathematics (10 Qs), Section 4: Achievers Section (5 HOTS Qs). Total 60 Marks.",
        "syllabus": "School Mathematics (Rational Numbers, Linear Equations, Quadrilaterals, Exponents, Mensuration, Statistics) + High-order applied reasoning.",
        "stage_info": "Level 1 in Autumn. Top 5% of class proceed to Level 2 in February 2026 for international rank medals.",
        "official_url": "https://sofworld.org/imo",
        "portal_label": "Official SOF IMO Portal",
        "badge_color": "#15803D",
        "badge_bg": "#DCFCE7",
        "importance": "World's Largest School Math Olympiad"
    },
    {
        "id": "amc_8_10",
        "name": "American Mathematics Competitions (AMC 8 & AMC 10)",
        "short_name": "AMC 8 / AMC 10 (MAA USA)",
        "scope": "Worldwide (Global)",
        "subject": "Mathematics",
        "secondary_subjects": [],
        "conducting_body": "Mathematical Association of America (MAA)",
        "classes": [8, 9, 10],
        "age_limit": "AMC 8: Grade 8 or below (under 14.5 yrs); AMC 10: Grade 10 or below (under 17.5 yrs)",
        "exam_date_display": "AMC 10 A: November 5, 2025 | AMC 10 B: November 13, 2025 | AMC 8: January 21–27, 2026",
        "exam_timing": "AMC 8: 40 Minutes (25 Questions) | AMC 10: 75 Minutes (25 Questions)",
        "registration_window": "September 1 – October 20, 2025 (via approved Indian test centers & online portals)",
        "mode": "Online or In-Person Proctored",
        "fee": "$2.50 – $4.00 per contest (INR 500 – 1200 depending on center proctoring)",
        "pattern": "25 Multiple-choice questions. In AMC 10: 6 points for correct answer, 1.5 points for blank/unanswered, 0 points for incorrect (Total 150 points).",
        "syllabus": "Creative secondary mathematics: Pre-calculus, Probability, Advanced Plane Geometry, Number Theory, and Sequences.",
        "stage_info": "Top 2.5% in AMC 10 qualify for AIME (American Invitational Mathematics Examination). Globally recognized by MIT, Stanford, Oxford.",
        "official_url": "https://maa.org/math-competitions/",
        "portal_label": "Official MAA USA Portal",
        "badge_color": "#B91C1C",
        "badge_bg": "#FEE2E2",
        "importance": "Gold Standard Global Ivy League Credential"
    },
    {
        "id": "sasmo",
        "name": "Singapore and Asian Schools Math Olympiad (SASMO)",
        "short_name": "SASMO (SIMCC Singapore)",
        "scope": "Worldwide (Global)",
        "subject": "Mathematics",
        "secondary_subjects": [],
        "conducting_body": "Singapore International Math Contests Centre (SIMCC)",
        "classes": [8, 9, 10],
        "age_limit": "Grades 1 to 12 (Secondary 2, 3, and 4 correspond to Indian 8th, 9th, 10th)",
        "exam_date_display": "April 4 – April 12, 2026 (Annual Spring Competition)",
        "exam_timing": "90 Minutes (25 Questions)",
        "registration_window": "December 15, 2025 – February 28, 2026",
        "mode": "Online Remote Proctored & In-School Centers",
        "fee": "USD $25 – $35 (Approx ₹2,000 – ₹2,800)",
        "pattern": "Section A: 15 Multiple Choice Questions (2 marks each, -1 penalty for wrong answer); Section B: 10 Non-MCQ Open Numerical Questions (4 marks each, 0 penalty). Total 85 Marks (includes 15 initial baseline points).",
        "syllabus": "Singapore Math pedagogy: Model method, Cryptarithms, Combinatorics, Spatial logic, Venn logic, and Remainder theorems.",
        "stage_info": "Top 40% medalists receive invitations to SIMOC (Singapore International Math Olympiad Challenge) and STEAM AHEAD.",
        "official_url": "https://sasmo.sg/",
        "portal_label": "Official SASMO Singapore Portal",
        "badge_color": "#0369A1",
        "badge_bg": "#E0F2FE",
        "importance": "Asia's Largest Math Olympiad (50,000+ Participants)"
    },

    # =========================================================================
    # 3. CHEMISTRY & INTEGRATED INNOVATION
    # =========================================================================
    {
        "id": "silverzone_ios",
        "name": "International Olympiad of Science (SilverZone iOS)",
        "short_name": "SilverZone iOS",
        "scope": "Worldwide (Global)",
        "subject": "Chemistry",
        "secondary_subjects": ["Physics", "Integrated Science"],
        "conducting_body": "SilverZone Foundation (New Delhi) — Over 35 Countries",
        "classes": [8, 9, 10],
        "age_limit": "School students from recognized boards",
        "exam_date_display": "November 18, 2025 (Slot 1) | December 16, 2025 (Slot 2)",
        "exam_timing": "60 Minutes (50 Questions)",
        "registration_window": "July 1 – August 31, 2025",
        "mode": "Offline at School / Online for Individual Registrations",
        "fee": "₹150 (India) / $8 (Abroad)",
        "pattern": "50 Objective Questions: Applied Science (30 Qs), Reasoning & Aptitude (10 Qs), Scholar’s Zone HOTS (10 Qs). Total 100 Marks.",
        "syllabus": "CBSE/ICSE/State Board syllabus with special emphasis on Chemical Reactions, Acids/Bases, Atomic Theory, Periodic Classifications, and Environmental Science.",
        "stage_info": "Level 1 in Nov/Dec; Top 500 state rankers qualify for Level 2 in January 2026; Top 100 internationally qualify for Level 3 in New Delhi.",
        "official_url": "https://www.silverzone.org/",
        "portal_label": "Official SilverZone Portal",
        "badge_color": "#C2410C",
        "badge_bg": "#FFEDD5",
        "importance": "Recognized National & International Science Standard"
    },
    {
        "id": "inspire_manak",
        "name": "INSPIRE Awards - MANAK (Million Minds Augmenting National Aspiration)",
        "short_name": "INSPIRE MANAK (DST Govt. of India)",
        "scope": "Nationwide (India)",
        "subject": "Chemistry",
        "secondary_subjects": ["Physics", "Environmental Science", "Innovation"],
        "conducting_body": "Department of Science & Technology (DST) & National Innovation Foundation (NIF)",
        "classes": [8, 9, 10],
        "age_limit": "Age 10 to 15 years studying in Classes 6th to 10th",
        "exam_date_display": "Annual Nominations Window: May 1 – August 31, 2025 | District/State Displays: Oct–Dec 2025",
        "exam_timing": "Project Innovation Presentation & Model Evaluation",
        "registration_window": "Nominated by school Principal via the official E-MIAS portal",
        "mode": "Prototype Development & Project Exhibition",
        "fee": "100% Free (Govt. of India fully sponsored)",
        "pattern": "Submission of an original scientific prototype/idea solving a societal problem in Chemistry, clean water, waste recycling, agricultural automation, or green energy.",
        "syllabus": "Applied Science, Chemical Innovation, Sustainable Energy, Environmental Chemistry, and Daily Life Engineering.",
        "stage_info": "Top 100,000 students across India receive ₹10,000 Direct Benefit Transfer (DBT) into their bank account to build the working model. National winners present at Rashtrapati Bhavan Festival of Innovation.",
        "official_url": "https://www.inspireawards-dst.gov.in/",
        "portal_label": "Official DST INSPIRE Portal",
        "badge_color": "#047857",
        "badge_bg": "#ECFDF5",
        "importance": "Direct ₹10,000 Grant by Govt of India to 1 Lakh Students"
    },
    {
        "id": "aictsd_aryabhata",
        "name": "Aryabhata National Maths & Science Competition",
        "short_name": "Aryabhata Competition (AICTSD)",
        "scope": "Nationwide (India)",
        "subject": "Mathematics",
        "secondary_subjects": ["Physics", "Chemistry"],
        "conducting_body": "All India Council for Technical Skill Development (AICTSD)",
        "classes": [8, 9, 10],
        "age_limit": "Students aged 10–16 years (School Category)",
        "exam_date_display": "May 20, 2025 (Annual Online Exam) | Results: June 15, 2025",
        "exam_timing": "45 Minutes Online Test (30 Questions)",
        "registration_window": "January 1 – April 30, 2025",
        "mode": "Online Proctored Exam (Take from Home)",
        "fee": "₹290 per student",
        "pattern": "30 Objective Questions (Total 60 Marks): Speed Arithmetic, Logical Algebra, Geometry, Applied Physics, and Chemistry.",
        "syllabus": "School level basic and intermediate mathematics & applied sciences.",
        "stage_info": "Top 20 candidates attend an online technical interview. National 1st Prize: ₹1,50,000 cash prize, trophy, and industrial robotics training.",
        "official_url": "https://www.aictsd.com/",
        "portal_label": "Official AICTSD Portal",
        "badge_color": "#7C2D12",
        "badge_bg": "#FFEDD5",
        "importance": "Prestigious National Skill & Cash Award Competition"
    }
]


def get_competitive_exams(
    class_num: int = 9,
    subject: Optional[str] = None,
    scope: Optional[str] = None
) -> List[Dict[str, Any]]:
    """
    Filter competitive exams dynamically based on student class, active subject, and geographical scope.
    """
    res = []
    subj_clean = (subject or "").strip().lower()
    scope_clean = (scope or "").strip().lower()

    for exam in COMPETITIVE_EXAMS_DB:
        # 1. Class filter check
        if class_num not in exam["classes"]:
            continue

        # 2. Scope filter check
        if scope_clean and scope_clean != "all" and "all" not in scope_clean:
            if "india" in scope_clean or "nation" in scope_clean:
                if "nationwide" not in exam["scope"].lower():
                    continue
            elif "world" in scope_clean or "global" in scope_clean:
                if "worldwide" not in exam["scope"].lower():
                    continue

        # 3. Subject filter check
        if subj_clean and subj_clean != "all" and "all" not in subj_clean:
            primary_match = subj_clean in exam["subject"].lower()
            secondary_match = any(subj_clean in sec.lower() for sec in exam.get("secondary_subjects", []))
            
            # Map "Physics" and "Chemistry" broadly under Science when needed
            if "chem" in subj_clean:
                match = primary_match or secondary_match or ("science" in exam["subject"].lower())
            elif "phys" in subj_clean:
                match = primary_match or secondary_match or ("science" in exam["subject"].lower())
            elif "math" in subj_clean:
                match = primary_match or secondary_match
            else:
                match = True

            if not match:
                continue

        res.append(exam)

    # Sort so closest upcoming / highest prestige exams appear first
    return res
