export interface ContactInfo {
  name: string;
  title: string;
  phone?: string;
  email: string;
  website?: string;
  websiteUrl?: string;
  location: string;
  linkedIn: string;
  linkedInUrl: string;
  avatarUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isOngoing?: boolean;
  tag?: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  honors?: string | null;
  period?: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  url?: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
  level: number; // 1 to 5
}

export interface SummaryHighlight {
  label: string;
  value: string;
  desc: string;
  icon: "users" | "trending" | "award" | "check";
}

export interface CVData {
  header: ContactInfo;
  summary: string[];
  summaryHighlights: SummaryHighlight[];
  experience: ExperienceItem[];
  skills: {
    "coreCompetencies": [
      "Project & Programme Management",
      "Project Planning & Delivery",
      "Event Planning & Management",
      "Stakeholder Management",
      "Project Coordination",
      "Business Analysis & Data Analytics",
      "Team Leadership",
      "Budget Management",
      "Supplier Management & Procurement",
      "Process Improvement",
      "Risk Management",
      "KPI Tracking & Reporting",
      "Fundraising",
      "Content Creation",
      "Agile & Waterfall Methodologies"
    ],
    "technicalTools": [
      "Microsoft Excel & Dashboards",
      "Microsoft Office",
      "Microsoft Project",
      "Google Workspace",
      "Jira",
      "Asana",
      "Machine Learning",
      "Python, SQL and HTML/CSS (foundational)"
    ],
    "professionalStrengths": [
      "Analytical Thinking",
      "Stakeholder Communication",
      "Planning & Organization",
      "Attention to Detail",
      "Problem Solving",
      "Cross-Cultural Collaboration"
    ]
  },
  education: [
    {
      institution: "EDHEC Business School",
      degree: "MSc in Data Management & Business Analytics (2023)",
      honors: "Best Student Award – Highest GPA in the cohort"
    },
    {
      institution: "Bocconi University",
      degree: "Bachelor’s Degree in Institutions & Financial Markets Management",
      honors: null
    }
  ],
  certifications: [
    {
      title: "Google Project Management Professional Certificate (in progress)",
      issuer: "Coursera"
    },
    {
      title: "Python and Machine Learning for Asset Management",
      issuer: "EDHEC Business School on Coursera"
    },
    {
      title: "CORe – Credential of Readiness (Pass with Honors)",
      issuer: "Harvard Business School Online"
    },
    {
      title: "Full-Stack Developer Program",
      issuer: "Coding Dojo"
    }
  ],
  languages: [
    {
      language: "Italian",
      proficiency: "Native",
      level: 5
    },
    {
      language: "English",
      proficiency: "Fluent",
      level: 5
    },
    {
      language: "French",
      proficiency: "Intermediate",
      level: 2
    },
    {
      language: "German",
      proficiency: "Elementary (A2)",
      level: 1
    }
  ]
};
