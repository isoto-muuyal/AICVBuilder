import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { GripVertical, Plus, Trash2, Zap, Loader2 } from "lucide-react";
import { CVData, WorkExperience, Education, Project } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import DateInput from "@/components/date-input";

interface CVFormProps {
  cvData: CVData;
  onDataChange: (data: CVData) => void;
}

export default function CVForm({ cvData, onDataChange }: CVFormProps) {
  const [enhancingText, setEnhancingText] = useState<string | null>(null);
  const [newSkill, setNewSkill] = useState("");
  const { toast } = useToast();

  const handlePersonalInfoChange = (field: string, value: string) => {
    onDataChange({
      ...cvData,
      personalInfo: {
        ...cvData.personalInfo,
        [field]: value,
      },
    });
  };

  const handleWorkExperienceChange = (index: number, field: string, value: string) => {
    const updatedExperience = [...cvData.workExperience];
    updatedExperience[index] = {
      ...updatedExperience[index],
      [field]: value,
    };
    onDataChange({
      ...cvData,
      workExperience: updatedExperience,
    });
  };

  const addWorkExperience = () => {
    const newExperience: WorkExperience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      description: "",
    };
    onDataChange({
      ...cvData,
      workExperience: [...cvData.workExperience, newExperience],
    });
  };

  const removeWorkExperience = (index: number) => {
    const updatedExperience = cvData.workExperience.filter((_, i) => i !== index);
    onDataChange({
      ...cvData,
      workExperience: updatedExperience,
    });
  };

  const handleEducationChange = (index: number, field: string, value: string) => {
    const updatedEducation = [...cvData.education];
    updatedEducation[index] = {
      ...updatedEducation[index],
      [field]: value,
    };
    onDataChange({
      ...cvData,
      education: updatedEducation,
    });
  };

  const addEducation = () => {
    const newEducation: Education = {
      id: Date.now().toString(),
      institution: "",
      degree: "",
      startDate: "",
      endDate: "",
    };
    onDataChange({
      ...cvData,
      education: [...cvData.education, newEducation],
    });
  };

  const removeEducation = (index: number) => {
    const updatedEducation = cvData.education.filter((_, i) => i !== index);
    onDataChange({
      ...cvData,
      education: updatedEducation,
    });
  };

  const handleProjectChange = (index: number, field: string, value: string) => {
    const updatedProjects = [...cvData.projects];
    updatedProjects[index] = {
      ...updatedProjects[index],
      [field]: value,
    };
    onDataChange({
      ...cvData,
      projects: updatedProjects,
    });
  };

  const addProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: "",
      description: "",
      link: "",
    };
    onDataChange({
      ...cvData,
      projects: [...cvData.projects, newProject],
    });
  };

  const removeProject = (index: number) => {
    const updatedProjects = cvData.projects.filter((_, i) => i !== index);
    onDataChange({
      ...cvData,
      projects: updatedProjects,
    });
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      onDataChange({
        ...cvData,
        skills: [...cvData.skills, newSkill.trim()],
      });
      setNewSkill("");
    }
  };

  const removeSkill = (index: number) => {
    const updatedSkills = cvData.skills.filter((_, i) => i !== index);
    onDataChange({
      ...cvData,
      skills: updatedSkills,
    });
  };

  const handleAIEnhancement = async (text: string, type: 'summary' | 'experience' | 'project', callback: (enhancedText: string) => void) => {
    if (!text.trim()) {
      toast({
        title: "No Text to Enhance",
        description: "Please enter some text before using AI enhancement.",
        variant: "destructive",
      });
      return;
    }

    try {
      setEnhancingText(text);
      
      const response = await apiRequest("POST", "/api/ai/enhance", {
        text: text.trim(),
        type,
      });
      
      const result = await response.json();
      
      if (result.enhancedText) {
        callback(result.enhancedText);
        toast({
          title: "Text Enhanced",
          description: "Your text has been improved with AI.",
        });
      }
    } catch (error) {
      toast({
        title: "Enhancement Failed",
        description: "There was an error enhancing your text. Please try again.",
        variant: "destructive",
      });
    } finally {
      setEnhancingText(null);
    }
  };

  const selectTemplate = (template: 'classic' | 'modern') => {
    onDataChange({
      ...cvData,
      template,
    });
  };

  return (
    <div className="p-6 space-y-6">
      {/* Template Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Choose Template</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant={cvData.template === 'classic' ? 'default' : 'outline'}
              onClick={() => selectTemplate('classic')}
              className="h-20 flex-col"
              data-testid="button-template-classic"
            >
              <div className="font-medium mb-1">Classic</div>
              <div className="text-xs text-muted-foreground">Professional & Clean</div>
            </Button>
            <Button
              variant={cvData.template === 'modern' ? 'default' : 'outline'}
              onClick={() => selectTemplate('modern')}
              className="h-20 flex-col"
              data-testid="button-template-modern"
            >
              <div className="font-medium mb-1">Modern</div>
              <div className="text-xs text-muted-foreground">Creative & Stylish</div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Personal Information */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Personal Information</CardTitle>
          <GripVertical className="w-5 h-5 text-gray-400" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              value={cvData.personalInfo.name}
              onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
              placeholder="Enter your full name"
              data-testid="input-name"
            />
          </div>
          <div>
            <Label htmlFor="title">Professional Title</Label>
            <Input
              id="title"
              value={cvData.personalInfo.title}
              onChange={(e) => handlePersonalInfoChange('title', e.target.value)}
              placeholder="e.g., Senior Software Engineer"
              data-testid="input-title"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={cvData.personalInfo.email}
                onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                placeholder="your.email@example.com"
                data-testid="input-email"
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={cvData.personalInfo.phone}
                onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                placeholder="+1 (555) 123-4567"
                data-testid="input-phone"
              />
            </div>
          </div>
          <div>
            <Label htmlFor="summary">Professional Summary</Label>
            <Textarea
              id="summary"
              rows={3}
              value={cvData.personalInfo.summary}
              onChange={(e) => handlePersonalInfoChange('summary', e.target.value)}
              placeholder="Write a brief professional summary..."
              data-testid="textarea-summary"
            />
            <Button
              onClick={() => handleAIEnhancement(
                cvData.personalInfo.summary,
                'summary',
                (enhancedText) => handlePersonalInfoChange('summary', enhancedText)
              )}
              disabled={enhancingText === cvData.personalInfo.summary}
              size="sm"
              variant="secondary"
              className="mt-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90"
              data-testid="button-enhance-summary"
            >
              {enhancingText === cvData.personalInfo.summary ? (
                <Loader2 className="w-4 h-4 mr-1 animate-spin" />
              ) : (
                <Zap className="w-4 h-4 mr-1" />
              )}
              Improve with AI
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Work Experience */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Work Experience</CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              onClick={addWorkExperience}
              variant="outline"
              size="sm"
              data-testid="button-add-experience"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Experience
            </Button>
            <GripVertical className="w-5 h-5 text-gray-400" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {cvData.workExperience.map((experience, index) => (
            <Card key={experience.id} className="border border-gray-200">
              <CardContent className="pt-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 space-y-3">
                    <Input
                      value={experience.company}
                      onChange={(e) => handleWorkExperienceChange(index, 'company', e.target.value)}
                      placeholder="Company name"
                      className="font-medium"
                      data-testid={`input-experience-company-${index}`}
                    />
                    <Input
                      value={experience.position}
                      onChange={(e) => handleWorkExperienceChange(index, 'position', e.target.value)}
                      placeholder="Job position"
                      data-testid={`input-experience-position-${index}`}
                    />
                  </div>
                  <Button
                    onClick={() => removeWorkExperience(index)}
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 ml-4"
                    data-testid={`button-remove-experience-${index}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-3">
                  <DateInput
                    value={experience.startDate}
                    onChange={(value) => handleWorkExperienceChange(index, 'startDate', value)}
                    placeholder="Start Date"
                    data-testid={`input-experience-start-${index}`}
                  />
                  <DateInput
                    value={experience.endDate}
                    onChange={(value) => handleWorkExperienceChange(index, 'endDate', value)}
                    placeholder="End Date"
                    data-testid={`input-experience-end-${index}`}
                  />
                </div>
                <Textarea
                  rows={3}
                  value={experience.description}
                  onChange={(e) => handleWorkExperienceChange(index, 'description', e.target.value)}
                  placeholder="Describe your responsibilities and achievements..."
                  data-testid={`textarea-experience-description-${index}`}
                />
                <Button
                  onClick={() => handleAIEnhancement(
                    experience.description,
                    'experience',
                    (enhancedText) => handleWorkExperienceChange(index, 'description', enhancedText)
                  )}
                  disabled={enhancingText === experience.description}
                  size="sm"
                  variant="secondary"
                  className="mt-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90"
                  data-testid={`button-enhance-experience-${index}`}
                >
                  {enhancingText === experience.description ? (
                    <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                  ) : (
                    <Zap className="w-4 h-4 mr-1" />
                  )}
                  Improve with AI
                </Button>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Education */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Education</CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              onClick={addEducation}
              variant="outline"
              size="sm"
              data-testid="button-add-education"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Education
            </Button>
            <GripVertical className="w-5 h-5 text-gray-400" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {cvData.education.map((education, index) => (
            <Card key={education.id} className="border border-gray-200">
              <CardContent className="pt-4">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1 space-y-3">
                    <Input
                      value={education.institution}
                      onChange={(e) => handleEducationChange(index, 'institution', e.target.value)}
                      placeholder="Institution name"
                      className="font-medium"
                      data-testid={`input-education-institution-${index}`}
                    />
                    <Input
                      value={education.degree}
                      onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                      placeholder="Degree"
                      data-testid={`input-education-degree-${index}`}
                    />
                  </div>
                  <Button
                    onClick={() => removeEducation(index)}
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 ml-4"
                    data-testid={`button-remove-education-${index}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <DateInput
                    value={education.startDate}
                    onChange={(value) => handleEducationChange(index, 'startDate', value)}
                    placeholder="Start Year"
                    data-testid={`input-education-start-${index}`}
                  />
                  <DateInput
                    value={education.endDate}
                    onChange={(value) => handleEducationChange(index, 'endDate', value)}
                    placeholder="End Year"
                    data-testid={`input-education-end-${index}`}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>

      {/* Skills */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Skills</CardTitle>
          <GripVertical className="w-5 h-5 text-gray-400" />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Input
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              placeholder="Add a skill"
              onKeyPress={(e) => e.key === 'Enter' && addSkill()}
              data-testid="input-new-skill"
            />
            <Button onClick={addSkill} variant="outline" data-testid="button-add-skill">
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {cvData.skills.map((skill, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="cursor-pointer hover:bg-red-100"
                onClick={() => removeSkill(index)}
                data-testid={`badge-skill-${index}`}
              >
                {skill} ×
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Projects */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg">Projects</CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              onClick={addProject}
              variant="outline"
              size="sm"
              data-testid="button-add-project"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Project
            </Button>
            <GripVertical className="w-5 h-5 text-gray-400" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {cvData.projects.map((project, index) => (
            <Card key={project.id} className="border border-gray-200">
              <CardContent className="pt-4">
                <div className="flex justify-between items-start mb-3">
                  <Input
                    value={project.name}
                    onChange={(e) => handleProjectChange(index, 'name', e.target.value)}
                    placeholder="Project name"
                    className="font-medium flex-1"
                    data-testid={`input-project-name-${index}`}
                  />
                  <Button
                    onClick={() => removeProject(index)}
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700 ml-4"
                    data-testid={`button-remove-project-${index}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                <Input
                  value={project.link || ""}
                  onChange={(e) => handleProjectChange(index, 'link', e.target.value)}
                  placeholder="Project URL (optional)"
                  className="mb-2"
                  data-testid={`input-project-link-${index}`}
                />
                <Textarea
                  rows={2}
                  value={project.description}
                  onChange={(e) => handleProjectChange(index, 'description', e.target.value)}
                  placeholder="Describe the project..."
                  data-testid={`textarea-project-description-${index}`}
                />
                <Button
                  onClick={() => handleAIEnhancement(
                    project.description,
                    'project',
                    (enhancedText) => handleProjectChange(index, 'description', enhancedText)
                  )}
                  disabled={enhancingText === project.description}
                  size="sm"
                  variant="secondary"
                  className="mt-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:opacity-90"
                  data-testid={`button-enhance-project-${index}`}
                >
                  {enhancingText === project.description ? (
                    <Loader2 className="w-4 h-4 mr-1 animate-spin" />
                  ) : (
                    <Zap className="w-4 h-4 mr-1" />
                  )}
                  Improve with AI
                </Button>
              </CardContent>
            </Card>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
