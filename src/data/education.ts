export interface Education {
  diplomaName: string;
  schoolName: string;
  location: string;
  diplomaYear: number | { start: { month: number | undefined; year: number }; end: { month: number | undefined; year: number } };
  description: string;
  tasks: string;
  techStack?: string[];
}

export const education: Education[] = [
  {
    diplomaName: "education.details.bac.name",
    schoolName: "education.details.bac.school",
    location: "Digne-les-bains",
    diplomaYear: 2016,
    description: "education.details.bac.description",
    tasks: "education.details.bac.tasks",
    techStack: ["C", "Arduino", "HTML", "CSS", "Réseaux"]
  },
  {
    diplomaName: "education.details.dut.name",
    schoolName: "education.details.dut.school",
    location: "Aix-en-Provence",
    diplomaYear: 2018,
    description: "education.details.dut.description",
    tasks: "education.details.dut.tasks",
    techStack: ["C", "Java", "C++", "HTML5", "CSS3", "JavaScript", "PHP", "SQL", "Android"]
  },
  {
    diplomaName: "education.details.licence.name",
    schoolName: "education.details.licence.school",
    location: "Marseille",
    diplomaYear: 2019,
    description: "education.details.licence.description",
    tasks: "education.details.licence.tasks",
    techStack: ["Java", "C", "TCP/IP", "SQL", "UML"]
  },
  {
    diplomaName: "education.details.master.name",
    schoolName: "education.details.master.school",
    location: "Marseille",
    diplomaYear: 2021,
    description: "education.details.master.description",
    tasks: "education.details.master.tasks",
    techStack: ["C++", "GLSL", "OpenGL", "Géométrie algorithmique"]
  },
  {
    diplomaName: "education.details.42.name",
    schoolName: "education.details.42.school",
    location: "Paris",
    diplomaYear: { start: { month: 8, year: 2026 }, end: { month: 8, year: 2026 } },
    description: "education.details.42.description",
    tasks: "education.details.42.tasks",
    techStack: ["C", "Algorithmes", "Gestion mémoire", "Git"]
  },
  {
    diplomaName: "education.details.42_core.name",
    schoolName: "education.details.42_core.school",
    location: "Paris",
    diplomaYear: { start: { month: undefined, year: -1 }, end: { month: undefined, year: -1 } },
    description: "education.details.42_core.description",
    tasks: "education.details.42_core.tasks",
    techStack: ["C", "Python", "Unix", "Algorithmes", "Gestion mémoire"]
  }
];