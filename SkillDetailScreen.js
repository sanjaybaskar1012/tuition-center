// src/data/academy.js
// ============================================================
// EDIT THIS FILE to update any text shown in the app.
// No need to touch screen/component code for content changes.
// ============================================================

export const academyInfo = {
  name: "EduSkills Academy",
  tagline: "Tuition & Skills Centre, Kumbakonam",
  phone: "8667664248",
  phoneDisplay: "+91 86676 64248",
  whatsappNumber: "918667664248", // international format, no + or spaces
  email: "eduskillsacademy.in@gmail.com",
  address: "Luxury Complex, ARR Road, Kumbakonam – 612 001, Tamil Nadu",
  hours: [
    { days: "Monday – Saturday", time: "6:00 PM – 9:30 PM" },
    { days: "Sunday", time: "Morning batch" },
  ],
  mapsQuery: "Luxury Complex, ARR Road, Kumbakonam 612001",
};

export const founder = {
  name: "R. Mahesh Priya",
  title: "Founder & Lead Faculty",
  qualifications: "Mathematics Research Scholar — HDCA / M.Sc. / PhD Scholar",
  experience: "7 years of tutoring experience in Mathematics, Aptitude, and Spoken English",
  bio:
    "R. Mahesh Priya founded EduSkills Academy with a mission to make quality " +
    "education and future-ready skills accessible to students in Kumbakonam. " +
    "With a strong academic background in Mathematics and years of hands-on " +
    "teaching experience, she focuses on building both strong fundamentals " +
    "and practical, real-world skills in every student who walks through the door.",
};

// ---------------- School Boards ----------------
export const schoolBoards = [
  {
    id: "secondary",
    title: "6th – 10th Standard",
    summary: "CBSE / ICSE / State Board · Tamil & English medium",
    description:
      "Complete subject coverage for students in 6th to 10th standard, across " +
      "CBSE, ICSE, and State Board syllabi. Classes available in both Tamil and " +
      "English medium, covering all core subjects with regular practice tests " +
      "and doubt-clearing sessions.",
    details: [
      "Boards: CBSE, ICSE, State Board",
      "Medium: Tamil & English",
      "All subjects covered",
    ],
  },
  {
    id: "higher-secondary",
    title: "11th – 12th Standard",
    summary: "Maths, Physics, Chemistry, Computer Science, Business Maths",
    description:
      "Focused coaching for higher secondary students aiming to build a strong " +
      "foundation for competitive exams and higher education, with subject " +
      "experts for each stream.",
    details: [
      "Mathematics",
      "Physics",
      "Chemistry",
      "Computer Science",
      "Business Maths",
    ],
  },
  {
    id: "engineering",
    title: "Engineering & Diploma Mathematics",
    summary: "Engineering & diploma maths support, plus project guidance",
    description:
      "Dedicated support for engineering and diploma students struggling with " +
      "mathematics-heavy subjects, along with guidance for academic projects " +
      "and assignments.",
    details: [
      "Engineering Mathematics (all semesters)",
      "Diploma Mathematics",
      "Project guidance & mentoring",
    ],
  },
];

// ---------------- Skills Programs ----------------
export const skillsPrograms = [
  {
    id: "spoken-english",
    title: "Spoken English",
    icon: "chatbubbles-outline",
    summary: "Build confidence in everyday spoken English",
    description:
      "A practical, conversation-first program designed to help students and " +
      "working professionals speak English fluently and confidently in daily " +
      "life, interviews, and the workplace. Focus on pronunciation, vocabulary, " +
      "grammar in use, and real conversation practice.",
    whoFor: "School & college students, job seekers, and working professionals",
    format: "Center-based, with optional online sessions",
  },
  {
    id: "speed-maths",
    title: "Speed Maths",
    icon: "flash-outline",
    summary: "Faster, smarter calculation techniques",
    description:
      "Learn Vedic and mental-math techniques to perform calculations rapidly " +
      "and accurately — extremely useful for competitive exams, billing/finance " +
      "roles, and everyday problem solving.",
    whoFor: "School students and competitive exam aspirants",
    format: "Center-based",
  },
  {
    id: "quantitative-aptitude",
    title: "Quantitative Aptitude",
    icon: "calculator-outline",
    summary: "Crack the aptitude section of any competitive exam",
    description:
      "Structured training in quantitative aptitude topics commonly tested in " +
      "campus placements, banking, government, and other competitive exams, " +
      "with regular practice tests and shortcut techniques.",
    whoFor: "College students preparing for placements & competitive exams",
    format: "Center-based, with optional online sessions",
  },
  {
    id: "ai-tools",
    title: "AI Tools & Technology",
    icon: "sparkles-outline",
    summary: "Practical, hands-on introduction to modern AI tools",
    description:
      "A hands-on program introducing students and professionals to popular AI " +
      "tools and how to use them productively for study, work, and creative " +
      "tasks — no prior technical background required.",
    whoFor: "Students and professionals curious about using AI tools effectively",
    format: "Center-based",
  },
  {
    id: "basic-computing",
    title: "Basic Computing & Coding Skills",
    icon: "laptop-outline",
    summary: "Foundational computer literacy and an intro to coding",
    description:
      "Covers essential computer skills — operating systems, office tools, " +
      "internet & email — along with a beginner-friendly introduction to " +
      "programming concepts and logic building.",
    whoFor: "School students and beginners with little to no computer experience",
    format: "Center-based",
  },
];

// Used to populate the Enroll form's program dropdown
export const enrollProgramOptions = [
  "6th – 10th Standard",
  "11th – 12th Standard",
  "Engineering & Diploma Mathematics",
  "Spoken English",
  "Speed Maths",
  "Quantitative Aptitude",
  "AI Tools & Technology",
  "Basic Computing & Coding Skills",
  "Not sure / Need guidance",
];

export const formspreeEndpoint = "https://formspree.io/f/xqevzqgl";
