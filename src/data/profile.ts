export const profile = {
  name: "Simon A. Carlyle",
  location: "Santa Ana, CA",
  email: "simona2481@gmail.com",
  cell: "(714) 851-4672",
  home: "(714) 389-4424",
  headline: "Accounting student and bookkeeper, on the path to CPA licensure.",
  summary:
    "Detail-oriented accounting student pursuing CPA licensure, with hands-on bookkeeping experience and degrees in both accounting (in progress) and computer science. Currently performing full-cycle bookkeeping for a physician-owned practice in QuickBooks Online. Seeking a part-time or internship role in financial accounting, bookkeeping, taxation, or auditing.",
};

export const education = [
  {
    school: "Western Governors University",
    credential: "Bachelor of Science, Accounting",
    place: "Remote learning",
    when: "Expected September 2027",
  },
  {
    school: "Chapman University",
    credential: "Bachelor of Science, Computer Science · minor in Analytics",
    place: "Orange, CA",
    when: "Graduated December 2025",
  },
];

export const experience = [
  {
    org: "Rose Cunningham-Ahumada, D.O. Inc.",
    role: "Bookkeeper",
    place: "Santa Ana, CA",
    when: "October 2026 – Present",
    points: [
      "Perform full-cycle bookkeeping in QuickBooks Online for a newly formed California physician-owned professional corporation.",
      "Established the chart of accounts, covering initial investment, bank accounts, a vehicle, office equipment, and furniture.",
      "Prepare and issue client invoices, process payroll in line with California tax rules, and issue owner reimbursements.",
    ],
  },
  {
    org: "Jon Schrank CFP, OSAIC",
    role: "Administrative Assistant",
    place: "Orange, CA",
    when: "March 2026 – May 2026",
    points: [
      "Organized and maintained client information and financial documents in a professional CFP office.",
      "Categorized and sorted business expense receipts and bills to support accurate record-keeping.",
      "Handled confidential financial materials and communicated in a professional setting.",
    ],
  },
  {
    org: "Newport Sea Base, OCBSA",
    role: "STEM Merit Badge Instructor",
    place: "Newport Beach, CA",
    when: "May 2025 – Present",
    points: [
      "Developed and delivered structured lesson plans and documentation for merit badges for scouts ages 11–17.",
      "Trained new staff on curriculum delivery and administrative record-keeping.",
      "Worked with youth and adult staff to resolve operational issues and keep program standards.",
    ],
  },
];

export const coursework = [
  { name: "Financial Accounting", when: "August 2026" },
  { name: "Taxation I", when: "October 2026" },
  { name: "Intermediate Accounting I", when: "February 2027" },
  { name: "Accounting Applications, QuickBooks", when: "Spring 2026" },
];

export const skills = [
  "Intuit Bookkeeping Certification",
  "Intuit ProAdvisor QuickBooks Level 1",
  "Excel — formulas, pivot tables, VLOOKUP and XLOOKUP",
  "Tableau and Alteryx",
  "Eagle Scout, 2020",
];

export type Project = {
  title: string;
  summary: string;
  tags: string[];
  image?: string;
  href?: string;
};

/** Add project entries here when images and write-ups are ready. */
export const projects: Project[] = [];
