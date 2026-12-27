interface ExperienceEntry {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  current: boolean;
  domain: string;
  points: string[];
  tags: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: "SAP ABAP Trainee",
    company: "Expound Technivo Pvt. Ltd.",
    period: "December 2026 – Present",
    current: true,
    domain: "SAP ABAP",
    points: ["Continued at Expound Technivo as an ABAP trainee after completing my internship in November 2026."],
    tags: ["ABAP"],
  },
  {
    role: "SAP ABAP Intern",
    company: "Expound Technivo Pvt. Ltd.",
    period: "July 2026 – November 2026",
    current: false,
    domain: "SAP S/4HANA Public & Private Cloud",
    points: [
      "Worked with functional consultants to turn sales and production planning requirements into ABAP reports and forms.",
      "Developed and debugged reports, forms and Data Dictionary objects across two SAP cloud environments.",
      "Created custom tables and added validation events to check master data during maintenance.",
    ],
    tags: ["ABAP", "SD", "PP", "DDIC", "TMG"],
  },
];
