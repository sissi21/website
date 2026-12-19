export interface ContactInfo { name: string; title: string; phone?: string; email: string; website?: string; websiteUrl?: string; location: string; linkedIn: string; linkedInUrl: string; avatarUrl: string; }
export interface ExperienceItem { id: string; role: string; company: string; location: string; period: string; isOngoing?: boolean; tag?: string; highlights: string[]; }
export interface EducationItem { institution: string; degree: string; honors?: string | null; period?: string; }
export interface CertificationItem { title: string; issuer: string; url?: string; }
export interface LanguageItem { language: string; proficiency: string; level: number; }
export interface SummaryHighlight { label: string; value: string; desc: string; icon: "users" | "trending" | "award" | "check"; }
export interface CVData { header: ContactInfo; summary: string[]; summaryHighlights: SummaryHighlight[]; experience: ExperienceItem[]; skills: { coreCompetencies: string[]; technicalTools: string[]; professionalStrengths: string[]; }; education: EducationItem[]; certifications: CertificationItem[]; languages: LanguageItem[]; }

export const cvData: CVData = {
  "header": {
    "name": "Luisa Cerrato",
    "title": "Project & Programme Management | Event Management | Business Analytics",
    "phone": "0765250662",
    "email": "cerrato.lu@gmail.com",
    "website": "luisacerrato.com",
    "websiteUrl": "https://luisacerrato.com",
    "location": "Zurich, Switzerland",
    "linkedIn": "linkedin.com/in/luisacerrato",
    "linkedInUrl": "https://linkedin.com/in/luisacerrato",
    "avatarUrl": "/avatar.jpg"
  },
  "summary": [
    "I enjoy turning complex projects into clear plans, bringing people together and using data to make better decisions.",
    "My experience spans professional events, cross-functional project coordination, team leadership and business analysis. I currently volunteer with PMI Switzerland's Event and MasterClass Teams, following experience in technology and financial services.",
    "Based in the Zurich area, I am interested in project and programme management, event management and business analytics opportunities in international environments."
  ],
  "summaryHighlights": [
    {
      "label": "Community & Events",
      "value": "10+ Initiatives",
      "desc": "Community events, fundraising and professional development workshops",
      "icon": "users"
    },
    {
      "label": "Project Economics",
      "value": "Up to €5.5M",
      "desc": "Estimated potential savings over eight years in the Alstom consulting project",
      "icon": "trending"
    },
    {
      "label": "Team Performance",
      "value": "+15%",
      "desc": "Team performance improvement within one month at Google via Vaco",
      "icon": "check"
    },
    {
      "label": "Process Improvement",
      "value": "+20%",
      "desc": "Operational efficiency improvement through workflow redesign",
      "icon": "trending"
    }
  ],
  "experience": [
    {
      "id": "pmi-switzerland",
      "role": "Event & MasterClass Team Volunteer",
      "company": "Project Management Institute (PMI) – Switzerland Chapter",
      "location": "Zurich, Switzerland",
      "period": "Oct 2026 – Present",
      "isOngoing": true,
      "tag": "Event Management",
      "highlights": [
        "Co-organized an AI governance MasterClass at IBM Zurich for 26 participants, overseeing speaker invitations, scheduling, logistics and on-site operations.",
        "Managed five suppliers and an event budget of approximately CHF 2,000, including invoices, payments and expense reconciliation.",
        "Contribute to event planning, stakeholder coordination and budget administration.",
        "Authored an article on AI governance and accountability, published by PMI Switzerland."
      ]
    },
    {
      "id": "volunteer",
      "role": "Project & Programme Management Volunteer",
      "company": "ZIS Professional Women's Network",
      "location": "Zurich, Switzerland",
      "period": "Aug 2021 – Dec 2025",
      "tag": "Community & Events",
      "highlights": [
        "Organized 10+ community initiatives, fundraising events and professional development workshops.",
        "Secured sponsorships and coordinated suppliers, procurement, donor logistics and event promotion.",
        "Coordinated 8–10 stakeholders, monitored budgets and tracked project deliverables."
      ]
    },
    {
      "id": "alstom",
      "role": "Project Manager & Business Analyst – Master's Consulting Project",
      "company": "Alstom",
      "location": "Zurich, Switzerland",
      "period": "Mar 2022 – Jun 2023",
      "tag": "Predictive Analytics",
      "highlights": [
        "Coordinated a machine learning project on predictive maintenance for passenger train doors.",
        "Developed a business case estimating €2.5M–€5.5M in potential savings over eight years for a fleet of 99 trains.",
        "Monitored milestones, risks and KPIs using Excel dashboards, translating findings into business recommendations."
      ]
    },
    {
      "id": "google-captain",
      "role": "Search Ads Team Captain",
      "company": "Google via Vaco",
      "location": "Palo Alto, California",
      "period": "Jun 2020 – Jun 2021",
      "tag": "Team Leadership",
      "highlights": [
        "Led a 12-person team within an operation handling approximately 18,000 tasks per week.",
        "Contributed to a 15% improvement in team performance within one month, helping the team rank first among 10 teams.",
        "Increased operational efficiency by 20% through workflow improvements.",
        "Coordinated priorities, deadlines and deliverables with Google's Program Manager and cross-functional teams."
      ]
    },
    {
      "id": "google-analyst",
      "role": "Search Ads Content Reviewer",
      "company": "Google via Vaco",
      "location": "Palo Alto, California",
      "period": "Mar 2020 – Jun 2020",
      "tag": "Quality Assurance",
      "highlights": [
        "Reviewed 300+ ads daily, achieving 96% quality against a team median of 90.5%.",
        "Repeatedly recognized as Best Rater, leading to promotion to Team Captain."
      ]
    },
    {
      "id": "career-break",
      "role": "Career Break & Professional Development",
      "company": "",
      "location": "California, United States",
      "period": "Aug 2013 – Dec 2019",
      "highlights": [
        "International relocation to the United States and professional development in web technologies during visa-related employment restrictions."
      ]
    },
    {
      "id": "poste-italiane",
      "role": "Investment Specialist | Banking Operations",
      "company": "Poste Italiane",
      "location": "Salerno, Italy",
      "period": "Jan 2012 – Jul 2013",
      "tag": "Financial Services",
      "highlights": [
        "Processed securities orders and corporate actions, including new-issue subscriptions and early redemptions of postal savings bonds.",
        "Advised clients on ~€100K in portfolios monthly, assessing risk and tailoring investment proposals.",
        "Conducted KYC/AML checks to meet regulatory requirements, reconciled transactions and resolved discrepancies.",
        "Handled accounts, transfers, payments and cash balancing; supported advisors with client requests."
      ]
    }
  ],
  "skills": {
    "coreCompetencies": [
      "Project & Programme Management",
      "Project Planning & Delivery",
      "Event Planning & Management",
      "Stakeholder Management",
      "Business Analysis & Data Analytics",
      "Team Leadership",
      "Budget Management",
      "Supplier Management & Procurement",
      "Process Improvement",
      "Risk Management",
      "KPI Tracking & Reporting",
      "Financial Analysis",
      "Fundraising & Sponsorship",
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
  "education": [
    {
      "institution": "EDHEC Business School",
      "degree": "MSc in Data Management & Business Analytics",
      "period": "2023",
      "honors": "Best Student Award – Highest GPA in the cohort"
    },
    {
      "institution": "Bocconi University",
      "degree": "Bachelor's Degree in Institutions & Financial Markets Management"
    }
  ],
  "certifications": [
    {
      "title": "Google Project Management Professional Certificate (in progress)",
      "issuer": "Google · Coursera"
    },
    {
      "title": "Python and Machine Learning for Asset Management",
      "issuer": "EDHEC Business School · Coursera"
    },
    {
      "title": "CORe – Credential of Readiness (Pass with Honors)",
      "issuer": "Harvard Business School Online"
    },
    {
      "title": "Full-Stack Developer Program",
      "issuer": "Coding Dojo"
    }
  ],
  "languages": [
    {
      "language": "Italian",
      "proficiency": "Native",
      "level": 5
    },
    {
      "language": "English",
      "proficiency": "Fluent",
      "level": 4
    },
    {
      "language": "French",
      "proficiency": "Intermediate",
      "level": 3
    },
    {
      "language": "German",
      "proficiency": "Elementary (A2)",
      "level": 1
    }
  ]
};
