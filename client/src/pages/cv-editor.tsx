import { useState } from "react";
import { Button } from "@/components/ui/button";
import { FileText, Download, Save } from "lucide-react";
import CVForm from "@/components/cv-form";
import CVPreview from "@/components/cv-preview";
import { CVData } from "@shared/schema";
import { initialCVData } from "@/lib/cv-data";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function CVEditor() {
  const [cvData, setCVData] = useState<CVData>(initialCVData);
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const handleDownloadPDF = async () => {
    try {
      setIsDownloading(true);
      
      // First save the CV to get an ID
      const saveResponse = await apiRequest("POST", "/api/cv", cvData);
      const savedCV = await saveResponse.json();
      
      // Then download the PDF
      const response = await fetch(`/api/cv/${savedCV.id}/pdf`, {
        method: 'POST',
      });
      
      if (!response.ok) {
        throw new Error('Failed to generate PDF');
      }
      
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${cvData.personalInfo.name || 'CV'}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      toast({
        title: "PDF Downloaded",
        description: "Your CV has been successfully downloaded.",
      });
    } catch (error) {
      toast({
        title: "Download Failed",
        description: "There was an error downloading your CV. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-semibold text-gray-900">AI CV Generator</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="outline" 
                size="sm"
                data-testid="button-save"
              >
                <Save className="w-4 h-4 mr-2" />
                Save
              </Button>
              <Button 
                onClick={handleDownloadPDF}
                disabled={isDownloading}
                className="bg-primary hover:bg-blue-700"
                data-testid="button-download-pdf"
              >
                <Download className="w-4 h-4 mr-2" />
                {isDownloading ? 'Generating...' : 'Download PDF'}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Editor */}
      <div className="flex h-[calc(100vh-4rem)] overflow-hidden">
        {/* Form Panel */}
        <div className="w-2/5 bg-white border-r border-gray-200 overflow-y-auto">
          <CVForm 
            cvData={cvData} 
            onDataChange={setCVData}
          />
        </div>

        {/* Preview Panel */}
        <div className="w-3/5 bg-gray-50 overflow-hidden">
          <CVPreview 
            cvData={cvData} 
            onDataChange={setCVData}
          />
        </div>
      </div>
    </div>
  );
}
