export interface ExamMilestone {
  label: string;
  month: number; // 1-12
  day: number;
  endMonth?: number;
  endDay?: number;
  timing?: string;
}

export interface RawExamDefinition {
  id: string;
  name: string;
  shortName: string;
  scope: "Nationwide (India)" | "Worldwide (Global)";
  subject: "Physics" | "Chemistry" | "Biology" | "Mathematics";
  secondarySubjects?: string[];
  conductingBody: string;
  classes: number[];
  ageLimit: string;
  milestones: ExamMilestone[];
  registrationWindowTemplate: string;
  mode: string;
  fee: string;
  pattern: string;
  syllabus: string;
  stageInfo: string;
  officialUrl: string;
  portalLabel: string;
  importance: string;
  badgeColor: string;
  badgeBg: string;
}

export interface CompetitiveExam {
  id: string;
  name: string;
  shortName: string;
  scope: "Nationwide (India)" | "Worldwide (Global)";
  subject: "Physics" | "Chemistry" | "Biology" | "Mathematics";
  secondarySubjects?: string[];
  conductingBody: string;
  classes: number[];
  ageLimit: string;
  examDateDisplay: string;
  rawDateDisplay: string;
  nextMilestone: string;
  targetDate: string; // ISO: YYYY-MM-DD
  daysRemaining: number;
  countdownBadge: string;
  statusTag: string;
  cycleYear: number;
  examTiming: string;
  registrationWindow: string;
  mode: string;
  fee: string;
  pattern: string;
  syllabus: string;
  stageInfo: string;
  officialUrl: string;
  portalLabel: string;
  importance: string;
  badgeColor: string;
  badgeBg: string;
}

export const RAW_EXAMS: RawExamDefinition[] = [
  // 1. SOF NSO
  {
    id: "sof_nso",
    name: "National Science Olympiad (SOF NSO)",
    shortName: "SOF NSO (Level 1 & 2)",
    scope: "Worldwide (Global)",
    subject: "Physics",
    secondarySubjects: ["Chemistry", "Biology", "Integrated Science"],
    conductingBody: "Science Olympiad Foundation (SOF) — Operating across 30+ Countries",
    classes: [8, 9, 10],
    ageLimit: "Regular enrolled school students in Classes 1–12",
    milestones: [
      { label: "Level 1 (Slot 1)", month: 10, day: 17, timing: "During School Hours (60 Mins)" },
      { label: "Level 1 (Slot 2)", month: 11, day: 11, timing: "During School Hours (60 Mins)" },
      { label: "Level 1 (Slot 3 Final)", month: 12, day: 2, timing: "During School Hours (60 Mins)" },
      { label: "Level 2 International Finals", month: 2, day: 14, timing: "2:00 PM – 3:00 PM IST" },
    ],
    registrationWindowTemplate: "July 1 – August 31 (via participating schools)",
    mode: "Offline OMR at school / Online for international candidates",
    fee: "₹150 (India) / $9 (International)",
    pattern: "50 Objective Questions (Class 8–10): Logical Reasoning (10 Qs), Science (35 Qs), Achievers HOTS (5 Qs). Total 60 Marks.",
    syllabus: "CBSE/ICSE/State Board curriculum for Class 8, 9, and 10 with advanced analytical thinking.",
    stageInfo: "Level 1 in Oct–Dec. Top 5% candidates qualify for Level 2 held in mid-February.",
    officialUrl: "https://sofworld.org/nso",
    portalLabel: "Official SOF NSO Portal",
    importance: "Global Participation (70,000+ Schools)",
    badgeColor: "#065F46",
    badgeBg: "#D1FAE5",
  },

  // 2. IJSO
  {
    id: "ijso",
    name: "International Junior Science Olympiad (IJSO)",
    shortName: "IJSO (Global Final)",
    scope: "Worldwide (Global)",
    subject: "Physics",
    secondarySubjects: ["Chemistry", "Biology"],
    conductingBody: "International Junior Science Olympiad Committee & HBCSE-TIFR",
    classes: [9, 10],
    ageLimit: "Must be 15 years old or younger on December 31 of competition year",
    milestones: [
      { label: "Annual Global Championship", month: 12, day: 3, endDay: 13, timing: "10-Day International Championship" },
    ],
    registrationWindowTemplate: "Via Indian National Junior Science Olympiad (INJSO) selection camp at HBCSE Mumbai",
    mode: "In-Person Global Laboratory & Theory Tests",
    fee: "Fully Sponsored by Govt. of India for the Indian National Delegation (6 students)",
    pattern: "Test 1: Multiple Choice (Physics, Chemistry, Biology); Test 2: Theoretical Long Problems; Test 3: Collaborative Experimental Laboratory Practical (teams of 3).",
    syllabus: "Comprehensive international secondary science curriculum with university-level foundational experimental rigor.",
    stageInfo: "The pinnacle of junior science competitions worldwide with 50+ countries competing for Gold, Silver, and Bronze medals.",
    officialUrl: "https://olympiads.hbcse.tifr.res.in/",
    portalLabel: "HBCSE Olympiad Selection Portal",
    importance: "Highest Global Honor in Junior Science",
    badgeColor: "#6B21A8",
    badgeBg: "#F3E8FF",
  },

  // 3. SOF IMO
  {
    id: "sof_imo",
    name: "International Mathematics Olympiad (SOF IMO)",
    shortName: "SOF IMO (Level 1 & 2)",
    scope: "Worldwide (Global)",
    subject: "Mathematics",
    secondarySubjects: [],
    conductingBody: "Science Olympiad Foundation (SOF) — Operating across 30+ Nations",
    classes: [8, 9, 10],
    ageLimit: "School-going students in Classes 1–12",
    milestones: [
      { label: "Level 1 (Slot 1)", month: 10, day: 21, timing: "During School Hours (60 Mins)" },
      { label: "Level 1 (Slot 2)", month: 11, day: 18, timing: "During School Hours (60 Mins)" },
      { label: "Level 1 (Slot 3 Final)", month: 12, day: 15, timing: "During School Hours (60 Mins)" },
      { label: "Level 2 International Finals", month: 2, day: 14, timing: "11:00 AM – 12:00 PM IST" },
    ],
    registrationWindowTemplate: "July 1 – August 31 (via schools)",
    mode: "Offline OMR / Online for Overseas Schools",
    fee: "₹150 (India) / $9 (International)",
    pattern: "50 Questions (Class 8–10): Logical Reasoning (15 Qs), Mathematical Reasoning (20 Qs), Everyday Mathematics (10 Qs), Achievers Section (5 HOTS Qs). Total 60 Marks.",
    syllabus: "School Mathematics (Rational Numbers, Linear Equations, Quadrilaterals, Exponents, Mensuration, Statistics) + High-order applied reasoning.",
    stageInfo: "Level 1 in Autumn. Top 5% of class proceed to Level 2 in mid-February for international rank medals.",
    officialUrl: "https://sofworld.org/imo",
    portalLabel: "Official SOF IMO Portal",
    importance: "World's Largest School Math Olympiad",
    badgeColor: "#15803D",
    badgeBg: "#DCFCE7",
  },

  // 4. SilverZone iOS
  {
    id: "silverzone_ios",
    name: "International Olympiad of Science (SilverZone iOS)",
    shortName: "SilverZone iOS",
    scope: "Worldwide (Global)",
    subject: "Chemistry",
    secondarySubjects: ["Physics", "Integrated Science"],
    conductingBody: "SilverZone Foundation (New Delhi) — Over 35 Countries",
    classes: [8, 9, 10],
    ageLimit: "School students from recognized boards",
    milestones: [
      { label: "Slot 1 Exam", month: 11, day: 18, timing: "60 Minutes (50 Questions)" },
      { label: "Slot 2 Exam", month: 12, day: 16, timing: "60 Minutes (50 Questions)" },
      { label: "Level 2 National Finals", month: 1, day: 28, timing: "10:30 AM – 11:30 AM IST" },
    ],
    registrationWindowTemplate: "July 1 – August 31",
    mode: "Offline at School / Online for Individual Registrations",
    fee: "₹150 (India) / $8 (Abroad)",
    pattern: "50 Objective Questions: Applied Science (30 Qs), Reasoning & Aptitude (10 Qs), Scholar’s Zone HOTS (10 Qs). Total 100 Marks.",
    syllabus: "CBSE/ICSE/State Board syllabus with special emphasis on Chemical Reactions, Acids/Bases, Atomic Theory, Periodic Classifications, and Environmental Science.",
    stageInfo: "Level 1 in Nov/Dec; Top 500 state rankers qualify for Level 2 in January; Top 100 internationally qualify for Level 3 in New Delhi.",
    officialUrl: "https://www.silverzone.org/",
    portalLabel: "Official SilverZone Portal",
    importance: "Recognized National & International Science Standard",
    badgeColor: "#C2410C",
    badgeBg: "#FFEDD5",
  },

  // 5. AMC 8 & 10
  {
    id: "amc_8_10",
    name: "American Mathematics Competitions (AMC 8 & AMC 10)",
    shortName: "AMC 8 / AMC 10 (MAA USA)",
    scope: "Worldwide (Global)",
    subject: "Mathematics",
    secondarySubjects: [],
    conductingBody: "Mathematical Association of America (MAA)",
    classes: [8, 9, 10],
    ageLimit: "AMC 8: Grade 8 or below (under 14.5 yrs); AMC 10: Grade 10 or below (under 17.5 yrs)",
    milestones: [
      { label: "AMC 10 A & B", month: 11, day: 8, timing: "75 Minutes (25 Questions)" },
      { label: "AMC 8 Worldwide Competition", month: 1, day: 22, endDay: 28, timing: "40 Minutes (25 Questions)" },
    ],
    registrationWindowTemplate: "AMC 8: Nov 1 – Dec 20 | AMC 10: Sep 1 – Oct 20 (via approved centers)",
    mode: "Online or In-Person Proctored",
    fee: "$2.50 – $4.00 per contest (Approx ₹500 – ₹1200 depending on center proctoring)",
    pattern: "25 Multiple-choice questions. In AMC 10: 6 points for correct answer, 1.5 points for blank, 0 points for incorrect (Total 150 points).",
    syllabus: "Creative secondary mathematics: Pre-calculus, Probability, Advanced Plane Geometry, Number Theory, and Sequences.",
    stageInfo: "Top 2.5% in AMC 10 qualify for AIME (American Invitational Mathematics Examination). Globally recognized by MIT, Stanford, Oxford.",
    officialUrl: "https://maa.org/math-competitions/",
    portalLabel: "Official MAA USA Portal",
    importance: "Gold Standard Global Ivy League Credential",
    badgeColor: "#B91C1C",
    badgeBg: "#FEE2E2",
  },

  // 6. NSEJS & INJSO
  {
    id: "nsejs",
    name: "National Standard Examination in Junior Science (NSEJS / INJSO)",
    shortName: "NSEJS / INJSO (IAPT & HBCSE)",
    scope: "Nationwide (India)",
    subject: "Physics",
    secondarySubjects: ["Chemistry", "Biology"],
    conductingBody: "Indian Association of Physics Teachers (IAPT) & HBCSE-TIFR",
    classes: [8, 9, 10],
    ageLimit: "Born between July 1, 2011 and June 30, 2013 (typically <= 15 years)",
    milestones: [
      { label: "INJSO Stage 2 National Exam", month: 1, day: 31, timing: "1:30 PM – 4:30 PM IST (3 Hours)" },
      { label: "NSEJS Stage 1 National Exam", month: 11, day: 28, timing: "2:30 PM – 4:30 PM IST (2 Hours)" },
    ],
    registrationWindowTemplate: "August 21 – September 15 (via enrolled school test centers)",
    mode: "Offline OMR (Pen and Paper)",
    fee: "₹200 per student (One-time official fee)",
    pattern: "60 Questions (48 Single-choice + 12 Multi-choice), Total 216 Marks. Negative marking applies (-1 for Part A, -2 for Part B).",
    syllabus: "CBSE/ICSE Class 9 & 10 Physics (Kinematics, Newton's Laws, Work-Energy, Gravitation, Light, Sound), Chemistry (Matter, Atoms, Reactions), and Basic Biology.",
    stageInfo: "Stage 1 (NSEJS in Nov) -> Stage 2 (INJSO in Jan/Feb) -> Stage 3 (OCSC Training Camp at HBCSE Mumbai) -> Stage 4 (IJSO Global Team India).",
    officialUrl: "https://www.iapt.org.in/",
    portalLabel: "Official IAPT Portal",
    importance: "Highest Prestige National Science Olympiad",
    badgeColor: "#1E40AF",
    badgeBg: "#DBEAFE",
  },

  // 7. IOQM & INMO
  {
    id: "ioqm",
    name: "Indian Olympiad Qualifier in Mathematics (IOQM / INMO)",
    shortName: "IOQM / INMO (MTA & HBCSE)",
    scope: "Nationwide (India)",
    subject: "Mathematics",
    secondarySubjects: [],
    conductingBody: "Mathematics Teachers' Association of India [MTA(I)] & HBCSE-TIFR",
    classes: [8, 9, 10],
    ageLimit: "School students in Class 8-12 born between August 1, 2007 and July 31, 2014",
    milestones: [
      { label: "INMO Stage 3 National Exam", month: 1, day: 17, timing: "12:00 PM – 4:30 PM IST (4.5 Hours)" },
      { label: "IOQM Stage 1 National Exam", month: 9, day: 5, timing: "10:00 AM – 1:00 PM IST (3 Hours)" },
    ],
    registrationWindowTemplate: "July 10 – August 12 (online direct or via registered centers)",
    mode: "Offline OMR (Integer answers 00 to 99)",
    fee: "₹300 per student",
    pattern: "30 Integer-type Questions (Total 100 Marks): 10 Qs of 2 marks, 10 Qs of 3 marks, 10 Qs of 5 marks. Zero negative marking.",
    syllabus: "Non-routine Olympiad mathematics: Number Theory, Combinatorics, Euclidean Geometry, and Functional Algebra.",
    stageInfo: "Stage 1 towards the International Mathematical Olympiad (IMO). Qualifiers proceed to RMO -> INMO -> IMO Training Camp.",
    officialUrl: "https://www.mtai.org.in/",
    portalLabel: "Official MTA(I) Portal",
    importance: "Official National Pathway to International Math Olympiad",
    badgeColor: "#1E3A8A",
    badgeBg: "#DBEAFE",
  },

  // 8. SASMO
  {
    id: "sasmo",
    name: "Singapore and Asian Schools Math Olympiad (SASMO)",
    shortName: "SASMO (SIMCC Singapore)",
    scope: "Worldwide (Global)",
    subject: "Mathematics",
    secondarySubjects: [],
    conductingBody: "Singapore International Math Contests Centre (SIMCC)",
    classes: [8, 9, 10],
    ageLimit: "Grades 1 to 12 (Secondary 2, 3, and 4 correspond to Indian 8th, 9th, 10th)",
    milestones: [
      { label: "Annual Asian Championship", month: 4, day: 10, endDay: 18, timing: "90 Minutes (25 Questions)" },
    ],
    registrationWindowTemplate: "December 15 – February 28",
    mode: "Online Remote Proctored & In-School Centers",
    fee: "USD $25 – $35 (Approx ₹2,000 – ₹2,800)",
    pattern: "Section A: 15 Multiple Choice Questions (2 marks each); Section B: 10 Non-MCQ Open Numerical Questions (4 marks each). Total 85 Marks.",
    syllabus: "Singapore Math pedagogy: Model method, Cryptarithms, Combinatorics, Spatial logic, Venn logic, and Remainder theorems.",
    stageInfo: "Top 40% medalists receive invitations to SIMOC (Singapore International Math Olympiad Challenge) and STEAM AHEAD.",
    officialUrl: "https://sasmo.sg/",
    portalLabel: "Official SASMO Singapore Portal",
    importance: "Asia's Largest Math Olympiad (50,000+ Participants)",
    badgeColor: "#0369A1",
    badgeBg: "#E0F2FE",
  },

  // 9. Aryabhata Competition
  {
    id: "aictsd_aryabhata",
    name: "Aryabhata National Maths & Science Competition",
    shortName: "Aryabhata Competition (AICTSD)",
    scope: "Nationwide (India)",
    subject: "Mathematics",
    secondarySubjects: ["Physics", "Chemistry"],
    conductingBody: "All India Council for Technical Skill Development (AICTSD)",
    classes: [8, 9, 10],
    ageLimit: "Students aged 10–16 years (School Category)",
    milestones: [
      { label: "National Proctored Online Exam", month: 5, day: 22, timing: "45 Minutes Online Test (30 Questions)" },
    ],
    registrationWindowTemplate: "January 1 – April 30",
    mode: "Online Proctored Exam (Take from Home)",
    fee: "₹290 per student",
    pattern: "30 Objective Questions (Total 60 Marks): Speed Arithmetic, Logical Algebra, Geometry, Applied Physics, and Chemistry.",
    syllabus: "School level basic and intermediate mathematics & applied sciences.",
    stageInfo: "Top 20 candidates attend an online technical interview. National 1st Prize: ₹1,50,000 cash prize, trophy, and robotics training.",
    officialUrl: "https://www.aictsd.com/",
    portalLabel: "Official AICTSD Portal",
    importance: "Prestigious National Skill & Cash Award Competition",
    badgeColor: "#7C2D12",
    badgeBg: "#FFEDD5",
  },

  // 10. INSPIRE MANAK
  {
    id: "inspire_manak",
    name: "INSPIRE Awards - MANAK (Million Minds Augmenting National Aspiration)",
    shortName: "INSPIRE MANAK (DST Govt. of India)",
    scope: "Nationwide (India)",
    subject: "Chemistry",
    secondarySubjects: ["Physics", "Environmental Science", "Innovation"],
    conductingBody: "Department of Science & Technology (DST) & National Innovation Foundation (NIF)",
    classes: [8, 9, 10],
    ageLimit: "Age 10 to 15 years studying in Classes 6th to 10th",
    milestones: [
      { label: "Annual Nominations & Prototype Submission", month: 6, day: 1, endMonth: 8, endDay: 31, timing: "E-MIAS Prototype Submission Window" },
    ],
    registrationWindowTemplate: "Nominated by school Principal via official E-MIAS portal (June 1 – August 31)",
    mode: "Prototype Development & Project Exhibition",
    fee: "100% Free (Govt. of India fully sponsored)",
    pattern: "Submission of an original scientific prototype/idea solving a societal problem in Chemistry, clean water, recycling, or green energy.",
    syllabus: "Applied Science, Chemical Innovation, Sustainable Energy, Environmental Chemistry, and Daily Life Engineering.",
    stageInfo: "Top 100,000 students receive ₹10,000 DBT grant into their bank account to build the working model. National winners present at Rashtrapati Bhavan.",
    officialUrl: "https://www.inspireawards-dst.gov.in/",
    portalLabel: "Official DST INSPIRE Portal",
    importance: "Direct ₹10,000 Grant by Govt of India to 1 Lakh Students",
    badgeColor: "#047857",
    badgeBg: "#ECFDF5",
  },

  // 11. Vidyarthi Vigyan Manthan (VVM)
  {
    id: "vvm",
    name: "Vidyarthi Vigyan Manthan (VVM)",
    shortName: "VVM (VIBHA & NCERT)",
    scope: "Nationwide (India)",
    subject: "Physics",
    secondarySubjects: ["Chemistry", "General Science"],
    conductingBody: "Vijnana Bharati (VIBHA), NCERT (Govt. of India) & NCSM",
    classes: [8, 9, 10],
    ageLimit: "School students in Junior (Class 6-8) and Senior (Class 9-11) groups",
    milestones: [
      { label: "State Level Camp (SLC)", month: 1, day: 10, timing: "Full-Day Experiential Science Camp" },
      { label: "National Science Camp (NLC)", month: 5, day: 16, timing: "National 2-Day Practical Camp" },
      { label: "School Digital Exam (Level 1)", month: 10, day: 24, timing: "90 Mins open app window" },
    ],
    registrationWindowTemplate: "May 15 – September 15 (School or individual student)",
    mode: "Digital Online App-Based (on Smartphone / Tablet / Laptop)",
    fee: "₹200 per student",
    pattern: "100 Multiple Choice Questions (100 Marks): 50% NCERT Science Curriculum, 20% Indian Contributions to Science, 20% Eminent Indian Scientists, 10% Logic & Reasoning.",
    syllabus: "NCERT Science Textbooks (Classes 8th to 10th) + VVM published study material on indigenous scientific heritage.",
    stageInfo: "Level 1 (School Online) -> Level 2 (State Camp - SLC) -> Level 3 (National Camp - NLC) with hands-on experiments and Bhaskara scholarships.",
    officialUrl: "https://vvm.org.in/",
    portalLabel: "Official VVM Portal",
    importance: "Govt of India Recognized Talent Search",
    badgeColor: "#92400E",
    badgeBg: "#FEF3C7",
  },
  // 11. TERI GREEN Olympiad
  {
    id: "teri_green_olympiad",
    name: "TERI GREEN Olympiad (Environment, Life Sciences & Biodiversity)",
    shortName: "TERI Green Olympiad",
    scope: "Worldwide (Global)",
    subject: "Biology",
    secondarySubjects: ["Environmental Sciences", "Integrated Science"],
    conductingBody: "The Energy and Resources Institute (TERI) & Ministry of Environment",
    classes: [8, 9, 10],
    ageLimit: "Enrolled students in secondary grades (Classes 8–10)",
    milestones: [
      { label: "Slot 1 (Schools)", month: 10, day: 16, timing: "10:00 AM – 11:00 AM IST" },
      { label: "Slot 2 (Individual / Overseas)", month: 11, day: 20, timing: "2:00 PM – 3:00 PM IST" }
    ],
    registrationWindowTemplate: "July 15 – September 15",
    mode: "Online Computer-Based Assessment / School Center",
    fee: "₹200 per student",
    pattern: "50 Multiple-Choice Questions (60 Minutes). No negative marking. Tests Cell Biology, Ecology, Resource Management, and Life Processes.",
    syllabus: "Cellular Biology, Plant Tissues, Sustainable Agriculture, Biosphere Reserves, and Global Biodiversity conventions.",
    stageInfo: "National & International ranking certificates with medals for top 1% meritorious scholars worldwide.",
    officialUrl: "https://www.teriin.org/olympiad/",
    portalLabel: "Official TERI Green Olympiad Portal",
    importance: "Ministry of Education & UNESCO Endorsed",
    badgeColor: "#065F46",
    badgeBg: "#D1FAE5"
  },
];

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/**
 * Computes strictly upcoming milestone occurrence on or after referenceDate.
 * Guarantees zero past or stale exams.
 */
export function computeUpcomingExam(
  raw: RawExamDefinition,
  today: Date = new Date()
): CompetitiveExam | null {
  const currentYear = today.getFullYear();
  const todayZero = new Date(today.getFullYear(), today.getMonth(), today.getDate());

  interface Candidate {
    startDate: Date;
    endDate: Date;
    daysLeft: number;
    label: string;
    timing: string;
    year: number;
  }

  const futureCandidates: Candidate[] = [];

  for (const yr of [currentYear, currentYear + 1, currentYear + 2]) {
    for (const ms of raw.milestones) {
      const start = new Date(yr, ms.month - 1, ms.day);
      const endM = ms.endMonth ? ms.endMonth - 1 : ms.month - 1;
      const endD = ms.endDay ? ms.endDay : ms.day;
      const end = new Date(yr, endM, endD);

      if (end >= todayZero) {
        const diffMs = start.getTime() - todayZero.getTime();
        const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
        futureCandidates.push({
          startDate: start,
          endDate: end,
          daysLeft,
          label: ms.label,
          timing: ms.timing || "Check Admit Card",
          year: yr,
        });
      }
    }
  }

  if (futureCandidates.length === 0) return null;

  // Sort strictly by earliest start date
  futureCandidates.sort((a, b) => a.startDate.getTime() - b.startDate.getTime());
  const best = futureCandidates[0];

  const st = best.startDate;
  const en = best.endDate;
  const daysRemaining = best.daysLeft;
  const yr = best.year;

  // Format date display
  const monthStr = MONTH_NAMES[st.getMonth()];
  const dayNum = String(st.getDate()).padStart(2, "0");
  const dayName = DAY_NAMES[st.getDay()];

  let rawDateDisplay = "";
  if (st.getTime() === en.getTime()) {
    rawDateDisplay = `${monthStr} ${dayNum}, ${yr} (${dayName})`;
  } else {
    const endMonthStr = MONTH_NAMES[en.getMonth()];
    const endDayNum = String(en.getDate()).padStart(2, "0");
    if (st.getMonth() === en.getMonth()) {
      rawDateDisplay = `${monthStr} ${dayNum} – ${endDayNum}, ${yr}`;
    } else {
      rawDateDisplay = `${monthStr} ${dayNum} – ${endMonthStr} ${endDayNum}, ${yr}`;
    }
  }

  const examDateDisplay = `${best.label}: ${rawDateDisplay}`;

  // Countdown & status tags
  let statusTag = "";
  let countdownBadge = "";

  if (daysRemaining <= 0) {
    statusTag = "🔴 Happening Today / Ongoing";
    countdownBadge = "🔥 Today!";
  } else if (daysRemaining <= 7) {
    statusTag = `⏳ In ${daysRemaining} Days (Final Prep)`;
    countdownBadge = `⏳ In ${daysRemaining} Days`;
  } else if (daysRemaining <= 30) {
    statusTag = `📅 Upcoming in ${daysRemaining} Days`;
    countdownBadge = `⏳ In ${daysRemaining} Days`;
  } else if (daysRemaining <= 90) {
    statusTag = `🗓️ Scheduled in ${Math.round(daysRemaining / 30)} Months`;
    countdownBadge = `⏳ In ${daysRemaining} Days`;
  } else {
    statusTag = `🎯 Future Planning Window (${yr})`;
    countdownBadge = `⏳ In ${daysRemaining} Days`;
  }

  const isoDate = `${st.getFullYear()}-${String(st.getMonth() + 1).padStart(2, "0")}-${String(st.getDate()).padStart(2, "0")}`;

  return {
    id: raw.id,
    name: raw.name,
    shortName: raw.shortName,
    scope: raw.scope,
    subject: raw.subject,
    secondarySubjects: raw.secondarySubjects,
    conductingBody: raw.conductingBody,
    classes: raw.classes,
    ageLimit: raw.ageLimit,
    examDateDisplay,
    rawDateDisplay,
    nextMilestone: best.label,
    targetDate: isoDate,
    daysRemaining,
    countdownBadge,
    statusTag,
    cycleYear: yr,
    examTiming: best.timing,
    registrationWindow: `${raw.registrationWindowTemplate} (Annual Cycle ${yr})`,
    mode: raw.mode,
    fee: raw.fee,
    pattern: raw.pattern,
    syllabus: raw.syllabus,
    stageInfo: raw.stageInfo,
    officialUrl: raw.officialUrl,
    portalLabel: raw.portalLabel,
    importance: raw.importance,
    badgeColor: raw.badgeColor,
    badgeBg: raw.badgeBg,
  };
}

/**
 * Returns strictly upcoming competitive exams for a given date, class, subject, and scope.
 */
export function getUpcomingExams(
  referenceDate: Date = new Date(),
  classNum?: number,
  subject?: string,
  scope?: string
): CompetitiveExam[] {
  const result: CompetitiveExam[] = [];

  for (const raw of RAW_EXAMS) {
    if (classNum && !raw.classes.includes(classNum)) continue;

    if (scope && scope !== "All") {
      if (scope === "Nationwide" && !raw.scope.includes("Nationwide")) continue;
      if (scope === "Worldwide" && !raw.scope.includes("Worldwide")) continue;
    }

    if (subject && subject !== "All") {
      const matchPrimary = raw.subject.toLowerCase() === subject.toLowerCase();
      const matchSecondary = raw.secondarySubjects?.some(
        (s) => s.toLowerCase() === subject.toLowerCase()
      );
      if (!matchPrimary && !matchSecondary) continue;
    }

    const computed = computeUpcomingExam(raw, referenceDate);
    if (computed) {
      result.push(computed);
    }
  }

  // Sort strictly by ascending target date so soonest upcoming exams appear first
  result.sort((a, b) => {
    return a.daysRemaining - b.daysRemaining;
  });

  return result;
}

// Module-level evaluated upcoming exams for today
export const COMPETITIVE_EXAMS_DATA: CompetitiveExam[] = getUpcomingExams(new Date());
