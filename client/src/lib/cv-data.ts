import { CVData } from "@shared/schema";

export const initialCVData: CVData = {
  personalInfo: {
    name: "",
    title: "",
    email: "",
    phone: "",
    summary: "",
  },
  workExperience: [],
  education: [],
  skills: [],
  projects: [],
  template: "classic",
  sectionOrder: ["personalInfo", "workExperience", "education", "skills", "projects"],
};
