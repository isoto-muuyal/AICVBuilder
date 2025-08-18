import { CVData } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

interface ModernTemplateProps {
  cvData: CVData;
}

export default function ModernTemplate({ cvData }: ModernTemplateProps) {
  const { personalInfo, workExperience, education, skills, projects, sectionOrder } = cvData;

  const renderSection = (sectionKey: string) => {
    switch (sectionKey) {
      case 'personalInfo':
        return (
          <div key="personalInfo">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 -m-8 mb-6 rounded-lg">
              <h1 className="text-3xl font-bold mb-2" data-testid="text-name">
                {personalInfo.name || "Your Name"}
              </h1>
              <h2 className="text-xl opacity-90 mb-4" data-testid="text-title">
                {personalInfo.title || "Professional Title"}
              </h2>
              <div className="flex flex-wrap gap-4 text-sm opacity-90">
                <span data-testid="text-email">{personalInfo.email || "your.email@example.com"}</span>
                <span data-testid="text-phone">{personalInfo.phone || "+1 (555) 123-4567"}</span>
              </div>
            </div>

            {/* Professional Summary */}
            {personalInfo.summary && (
              <div className="mt-6">
                <h3 className="text-lg font-bold text-blue-600 mb-3 pb-1 border-b-2 border-blue-100">
                  Professional Summary
                </h3>
                <p className="text-gray-700 leading-relaxed" data-testid="text-summary">
                  {personalInfo.summary}
                </p>
              </div>
            )}
          </div>
        );

      case 'workExperience':
        return workExperience.length > 0 ? (
          <div key="workExperience">
            <h3 className="text-lg font-bold text-blue-600 mb-4 pb-1 border-b-2 border-blue-100">
              Work Experience
            </h3>
            <div className="space-y-5">
              {workExperience.map((experience, index) => (
                <div key={experience.id} className="relative pl-6">
                  <div className="absolute left-0 top-2 w-3 h-3 bg-blue-500 rounded-full"></div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-gray-900" data-testid={`text-experience-position-${index}`}>
                        {experience.position || "Job Position"}
                      </h4>
                      <p className="text-blue-600 font-medium" data-testid={`text-experience-company-${index}`}>
                        {experience.company || "Company Name"}
                      </p>
                    </div>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded" data-testid={`text-experience-dates-${index}`}>
                      {experience.startDate && experience.endDate 
                        ? `${experience.startDate} - ${experience.endDate}` 
                        : "Date Range"}
                    </span>
                  </div>
                  {experience.description && (
                    <p className="text-gray-700 text-sm leading-relaxed" data-testid={`text-experience-description-${index}`}>
                      {experience.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : null;

      case 'education':
        return education.length > 0 ? (
          <div key="education">
            <h3 className="text-lg font-bold text-blue-600 mb-3 pb-1 border-b-2 border-blue-100">
              Education
            </h3>
            <div className="space-y-3">
              {education.map((edu, index) => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <h4 className="font-bold text-gray-900" data-testid={`text-education-degree-${index}`}>
                      {edu.degree || "Degree"}
                    </h4>
                    <p className="text-blue-600" data-testid={`text-education-institution-${index}`}>
                      {edu.institution || "Institution"}
                    </p>
                  </div>
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded" data-testid={`text-education-dates-${index}`}>
                    {edu.startDate && edu.endDate 
                      ? `${edu.startDate} - ${edu.endDate}` 
                      : "Date Range"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null;

      case 'skills':
        return skills.length > 0 ? (
          <div key="skills">
            <h3 className="text-lg font-bold text-blue-600 mb-3 pb-1 border-b-2 border-blue-100">
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <Badge
                  key={index}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:opacity-90"
                  data-testid={`badge-skill-preview-${index}`}
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        ) : null;

      case 'projects':
        return projects.length > 0 ? (
          <div key="projects">
            <h3 className="text-lg font-bold text-blue-600 mb-3 pb-1 border-b-2 border-blue-100">
              Projects
            </h3>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <div key={project.id} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-gray-900" data-testid={`text-project-name-${index}`}>
                      {project.name || "Project Name"}
                    </h4>
                    {project.link && (
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 text-sm hover:underline font-medium"
                        data-testid={`link-project-${index}`}
                      >
                        View Project →
                      </a>
                    )}
                  </div>
                  {project.description && (
                    <p className="text-gray-700 text-sm leading-relaxed" data-testid={`text-project-description-${index}`}>
                      {project.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        ) : null;

      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {sectionOrder.map(sectionKey => renderSection(sectionKey)).filter(Boolean)}
    </div>
  );
}
