interface SkillCategory {
  category: string;
  skills: string[];
}

export const skills: SkillCategory[] = [
  { category: "Languages", skills: ["ABAP", "SQL", "Python (foundational)"] },
  { category: "Cloud", skills: ["SAP S/4HANA Public Cloud", "SAP S/4HANA Private Cloud", "Clean Core extensibility"] },
  { category: "Backend", skills: ["CDS Views", "OData APIs", "ABAP debugging"] },
  { category: "Reports & forms", skills: ["Interactive ALV", "Adobe Forms", "Smart Forms", "Print drivers"] },
  { category: "Databases", skills: ["Data Dictionary (DDIC)", "Table Maintenance Generator (TMG)", "Validation events"] },
  { category: "SAP modules", skills: ["Sales & Distribution (SD)", "Production Planning (PP)"] },
  { category: "Tools", skills: ["ADT / Eclipse", "SAP GUI", "Postman", "Git", "VS Code", "SAP Learning Hub"] },
];
