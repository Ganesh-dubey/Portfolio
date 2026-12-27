export interface EducationEntry {
  degree: string;
  school: string;
  period: string;
  grade?: string;
  highlights?: string[];
  coursework?: string[];
}

export const education: EducationEntry[] = [
  {
    degree: "B.E. in Artificial Intelligence & Data Science",
    school: "Padmabhushan Vasantdada Patil Pratishthan's College of Engineering, University of Mumbai",
    period: "2023 – 2026",
    grade: "7.50 CGPA",
  },
  {
    degree: "Diploma in Electronics & Telecommunication Engineering",
    school: "Vivekanand Education Society's Polytechnic (VESP), Mumbai",
    period: "2020 – 2023",
    grade: "68.65%",
  },
];
