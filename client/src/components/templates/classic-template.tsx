import { CVData } from "@shared/schema";
import { Badge } from "@/components/ui/badge";

interface ClassicTemplateProps {
  cvData: CVData;
}

export default function ClassicTemplate({ cvData }: ClassicTemplateProps) {
  const { personalInfo, workExperience, education, skills, projects, sectionOrder } = cvData;

  const renderSection = (sectionKey: string) => {
    switch (sectionKey) {
      case 'personalInfo':
        return (
          <div key="personalInfo">
            {/* Header */}
            <div className="border-b-2 border-gray-800 pb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2" data-testid="text-name">
                {personalInfo.name || "Your Name"}
              </h1>
              <h2 className="text-xl text-gray-600 mb-4" data-testid="text-title">
                {personalInfo.title || "Professional Title"}
              </h2>
              <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                <span data-testid="text-email">{personalInfo.email || "your.email@example.com"}</span>
                <span data-testid="text-phone">{personalInfo.phone || "+1 (555) 123-4567"}</span>
              </div>
            </div>

            {/* Professional Summary */}
            {personalInfo.summary && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">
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
            <h3 className="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wide">
              Work Experience
            </h3>
            <div className="space-y-5">
              {workExperience.map((experience, index) => (
                <div key={experience.id}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900" data-testid={`text-experience-position-${index}`}>
                        {experience.position || "Job Position"}
                      </h4>
                      <p className="text-gray-700" data-testid={`text-experience-company-${index}`}>
                        {experience.company || "Company Name"}
                      </p>
                    </div>
                    <span className="text-sm text-gray-600" data-testid={`text-experience-dates-${index}`}>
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
            <h3 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">
              Education
            </h3>
            <div className="space-y-3">
              {education.map((edu, index) => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900" data-testid={`text-education-degree-${index}`}>
                      {edu.degree || "Degree"}
                    </h4>
                    <p className="text-gray-700" data-testid={`text-education-institution-${index}`}>
                      {edu.institution || "Institution"}
                    </p>
                  </div>
                  <span className="text-sm text-gray-600" data-testid={`text-education-dates-${index}`}>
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
            <h3 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">
              Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <Badge
                  key={index}
                  variant="secondary"
                  className="bg-gray-100 text-gray-700 hover:bg-gray-200"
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
            <h3 className="text-lg font-semibold text-gray-900 mb-3 uppercase tracking-wide">
              Projects
            </h3>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <div key={project.id}>
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-gray-900" data-testid={`text-project-name-${index}`}>
                      {project.name || "Project Name"}
                    </h4>
                    {project.link && (
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary text-sm hover:underline"
                        data-testid={`link-project-${index}`}
                      >
                        View Project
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
