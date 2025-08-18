import { type CV, type InsertCv, type CVData } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  createCv(cvData: CVData): Promise<CV>;
  getCv(id: string): Promise<CV | undefined>;
  updateCv(id: string, cvData: Partial<CVData>): Promise<CV | undefined>;
  deleteCv(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private cvs: Map<string, CV>;

  constructor() {
    this.cvs = new Map();
  }

  async createCv(cvData: CVData): Promise<CV> {
    const id = randomUUID();
    const now = new Date();
    const cv: CV = {
      id,
      personalInfo: cvData.personalInfo,
      workExperience: cvData.workExperience,
      education: cvData.education,
      skills: cvData.skills,
      projects: cvData.projects,
      template: cvData.template,
      sectionOrder: cvData.sectionOrder,
      createdAt: now,
      updatedAt: now,
    };
    
    this.cvs.set(id, cv);
    return cv;
  }

  async getCv(id: string): Promise<CV | undefined> {
    return this.cvs.get(id);
  }

  async updateCv(id: string, cvData: Partial<CVData>): Promise<CV | undefined> {
    const existingCv = this.cvs.get(id);
    if (!existingCv) {
      return undefined;
    }

    const updatedCv: CV = {
      ...existingCv,
      ...cvData,
      updatedAt: new Date(),
    };

    this.cvs.set(id, updatedCv);
    return updatedCv;
  }

  async deleteCv(id: string): Promise<boolean> {
    return this.cvs.delete(id);
  }
}

export const storage = new MemStorage();
