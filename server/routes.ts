import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { cvSchema, aiEnhancementRequestSchema } from "@shared/schema";
import { z } from "zod";
import puppeteer from "puppeteer";

// Hugging Face Inference API for free text generation
const HF_API_URL = 'https://api-inference.huggingface.co/models/google/flan-t5-base';
const HF_API_KEY = process.env.HUGGINGFACE_API_KEY || ''; // Optional, but helps with rate limits

async function queryHuggingFace(prompt: string): Promise<string> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    // Add API key if available (helps with rate limits but not required)
    if (HF_API_KEY) {
      headers['Authorization'] = `Bearer ${HF_API_KEY}`;
    }

    const response = await fetch(HF_API_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_length: 200,
          temperature: 0.7,
          do_sample: true,
        },
      }),
    });

    if (!response.ok) {
      if (response.status === 503) {
        // Model is loading, wait and retry
        await new Promise(resolve => setTimeout(resolve, 2000));
        return queryHuggingFace(prompt);
      }
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const result = await response.json();
    
    if (Array.isArray(result) && result[0]?.generated_text) {
      return result[0].generated_text.trim();
    } else if (result.generated_text) {
      return result.generated_text.trim();
    } else {
      throw new Error('Unexpected response format from Hugging Face API');
    }
  } catch (error) {
    console.error('Hugging Face API error:', error);
    throw new Error('Failed to enhance text. Please try again.');
  }
}

// Fallback text enhancement function when external APIs are unavailable
function enhanceTextFallback(text: string, type: 'summary' | 'experience' | 'project'): string {
  if (!text.trim()) return text;

  const actionVerbs = ['Developed', 'Implemented', 'Designed', 'Created', 'Led', 'Managed', 'Optimized', 'Built', 'Delivered', 'Achieved'];
  const professionalWords = {
    'made': 'developed',
    'did': 'executed',
    'worked on': 'collaborated on',
    'helped': 'assisted',
    'used': 'utilized',
    'good': 'excellent',
    'nice': 'professional',
    'cool': 'innovative',
    'alot': 'a lot',
    'recieve': 'receive',
    'seperate': 'separate',
    'definately': 'definitely',
    'occured': 'occurred',
    'managment': 'management',
    'developement': 'development',
    'sucessful': 'successful',
    'responsable': 'responsible',
    'expereince': 'experience',
    'skillz': 'skills',
    'experiance': 'experience',
    'mananger': 'manager',
    'sucessfully': 'successfully',
    'teh': 'the',
    'acheive': 'achieve',
    'acheivement': 'achievement',
    'collaberation': 'collaboration',
    'publically': 'publicly',
    'occassion': 'occasion',
    'maintainance': 'maintenance',
    'performace': 'performance',
    'fot': 'for',
    'studay': 'study',
    'studant': 'student'
  };

  let enhanced = text;

  // Fix common spelling mistakes and improve words
  Object.entries(professionalWords).forEach(([incorrect, correct]) => {
    const regex = new RegExp(`\\b${incorrect}\\b`, 'gi');
    enhanced = enhanced.replace(regex, correct);
  });

  // Basic improvements based on type
  switch (type) {
    case 'summary':
      if (!enhanced.includes('experience') && !enhanced.includes('skilled')) {
        enhanced = `Experienced professional with expertise in ${enhanced.toLowerCase()}`;
      }
      break;
    
    case 'experience':
      // Start with action verb if not already present
      const startsWithActionVerb = actionVerbs.some(verb => 
        enhanced.toLowerCase().startsWith(verb.toLowerCase())
      );
      if (!startsWithActionVerb) {
        const randomVerb = actionVerbs[Math.floor(Math.random() * actionVerbs.length)];
        enhanced = `${randomVerb} ${enhanced.toLowerCase()}`;
      }
      break;
    
    case 'project':
      if (!enhanced.toLowerCase().includes('project')) {
        enhanced = `Project: ${enhanced}`;
      }
      break;
  }

  // Ensure proper capitalization
  enhanced = enhanced.charAt(0).toUpperCase() + enhanced.slice(1);

  return enhanced;
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Create or update CV
  app.post("/api/cv", async (req, res) => {
    try {
      const validatedData = cvSchema.parse(req.body);
      const cv = await storage.createCv(validatedData);
      res.json(cv);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Validation error", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create CV" });
      }
    }
  });

  // Get CV by ID
  app.get("/api/cv/:id", async (req, res) => {
    try {
      const cv = await storage.getCv(req.params.id);
      if (!cv) {
        return res.status(404).json({ error: "CV not found" });
      }
      res.json(cv);
    } catch (error) {
      res.status(500).json({ error: "Failed to retrieve CV" });
    }
  });

  // Update CV
  app.patch("/api/cv/:id", async (req, res) => {
    try {
      const partialData = req.body;
      const cv = await storage.updateCv(req.params.id, partialData);
      if (!cv) {
        return res.status(404).json({ error: "CV not found" });
      }
      res.json(cv);
    } catch (error) {
      res.status(500).json({ error: "Failed to update CV" });
    }
  });

  // AI text enhancement using Hugging Face
  app.post("/api/ai/enhance", async (req, res) => {
    try {
      const { text, type } = aiEnhancementRequestSchema.parse(req.body);
      
      if (!text.trim()) {
        return res.status(400).json({ error: "Text is required for enhancement" });
      }

      let prompt = "";
      switch (type) {
        case 'summary':
          prompt = `Rewrite this professional summary to be more compelling and achievement-focused: ${text}`;
          break;
        case 'experience':
          prompt = `Improve this work experience description with stronger action verbs and achievements: ${text}`;
          break;
        case 'project':
          prompt = `Enhance this project description to highlight technical skills and impact: ${text}`;
          break;
      }

      let enhancedText: string;
      
      try {
        enhancedText = await queryHuggingFace(prompt);
        
        // Clean up the response - remove the original prompt if it's included
        if (enhancedText.includes(text)) {
          enhancedText = enhancedText.replace(text, '').trim();
        }
        
        // If the response is empty or too short, use fallback enhancement
        if (!enhancedText || enhancedText.length < 10) {
          enhancedText = enhanceTextFallback(text, type);
        }
      } catch (error) {
        console.log("Using fallback enhancement due to API error:", error);
        enhancedText = enhanceTextFallback(text, type);
      }

      res.json({ enhancedText });
      
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Validation error", details: error.errors });
      } else {
        console.error("AI enhancement error:", error);
        res.status(500).json({ error: "Failed to enhance text. Please try again." });
      }
    }
  });

  // Generate PDF
  app.post("/api/cv/:id/pdf", async (req, res) => {
    try {
      const cv = await storage.getCv(req.params.id);
      if (!cv) {
        return res.status(404).json({ error: "CV not found" });
      }

      // Generate HTML for PDF
      const htmlContent = generateCVHTML(cv);
      
      const browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox']
      });
      
      const page = await browser.newPage();
      await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
      
      const pdf = await page.pdf({
        format: 'A4',
        printBackground: true,
        margin: {
          top: '0.5in',
          right: '0.5in',
          bottom: '0.5in',
          left: '0.5in'
        }
      });

      await browser.close();

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${(cv.personalInfo as any)?.name || 'CV'}.pdf"`);
      res.send(pdf);
      
    } catch (error) {
      console.error("PDF generation error:", error);
      res.status(500).json({ error: "Failed to generate PDF" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}

function generateCVHTML(cv: any): string {
  const personalInfo = cv.personalInfo;
  const workExperience = cv.workExperience || [];
  const education = cv.education || [];
  const skills = cv.skills || [];
  const projects = cv.projects || [];

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.5; color: #333; margin: 0; padding: 20px; }
        .header { border-bottom: 2px solid #333; padding-bottom: 20px; margin-bottom: 20px; }
        .name { font-size: 28px; font-weight: bold; margin-bottom: 8px; }
        .title { font-size: 18px; color: #666; margin-bottom: 15px; }
        .contact { font-size: 14px; color: #666; }
        .section { margin-bottom: 25px; }
        .section-title { font-size: 16px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 15px; }
        .job { margin-bottom: 20px; }
        .job-header { display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px; }
        .job-title { font-weight: bold; }
        .company { color: #666; }
        .dates { font-size: 14px; color: #666; }
        .description { font-size: 14px; line-height: 1.6; }
        .skills-list { display: flex; flex-wrap: wrap; gap: 8px; }
        .skill { background: #f0f0f0; padding: 4px 12px; border-radius: 15px; font-size: 14px; }
        .project { margin-bottom: 15px; }
        .project-name { font-weight: bold; margin-bottom: 4px; }
        .project-link { color: #2563EB; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="header">
        <div class="name">${personalInfo.name || ''}</div>
        <div class="title">${personalInfo.title || ''}</div>
        <div class="contact">
          ${personalInfo.email || ''} | ${personalInfo.phone || ''}
        </div>
      </div>
      
      ${personalInfo.summary ? `
      <div class="section">
        <div class="section-title">Professional Summary</div>
        <div class="description">${personalInfo.summary}</div>
      </div>
      ` : ''}
      
      ${workExperience.length > 0 ? `
      <div class="section">
        <div class="section-title">Work Experience</div>
        ${workExperience.map((job: any) => `
        <div class="job">
          <div class="job-header">
            <div>
              <div class="job-title">${job.position || ''}</div>
              <div class="company">${job.company || ''}</div>
            </div>
            <div class="dates">${job.startDate || ''} - ${job.endDate || ''}</div>
          </div>
          <div class="description">${job.description || ''}</div>
        </div>
        `).join('')}
      </div>
      ` : ''}
      
      ${education.length > 0 ? `
      <div class="section">
        <div class="section-title">Education</div>
        ${education.map((edu: any) => `
        <div class="job">
          <div class="job-header">
            <div>
              <div class="job-title">${edu.degree || ''}</div>
              <div class="company">${edu.institution || ''}</div>
            </div>
            <div class="dates">${edu.startDate || ''} - ${edu.endDate || ''}</div>
          </div>
        </div>
        `).join('')}
      </div>
      ` : ''}
      
      ${skills.length > 0 ? `
      <div class="section">
        <div class="section-title">Skills</div>
        <div class="skills-list">
          ${skills.map((skill: string) => `<div class="skill">${skill}</div>`).join('')}
        </div>
      </div>
      ` : ''}
      
      ${projects.length > 0 ? `
      <div class="section">
        <div class="section-title">Projects</div>
        ${projects.map((project: any) => `
        <div class="project">
          <div style="display: flex; justify-content: space-between; align-items: start;">
            <div class="project-name">${project.name || ''}</div>
            ${project.link ? `<a href="${project.link}" class="project-link">View Project</a>` : ''}
          </div>
          <div class="description">${project.description || ''}</div>
        </div>
        `).join('')}
      </div>
      ` : ''}
    </body>
    </html>
  `;
}
