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
  const [isSaving, setIsSaving] = useState(false);
  const { toast } = useToast();

  const handleSave = async () => {
    try {
      setIsSaving(true);
      
      const response = await apiRequest("POST", "/api/cv", cvData);
      const savedCV = await response.json();
      
      toast({
        title: "CV Saved",
        description: "Your CV has been successfully saved.",
      });
      
      return savedCV;
    } catch (error) {
      toast({
        title: "Save Failed",
        description: "There was an error saving your CV. Please try again.",
        variant: "destructive",
      });
      throw error;
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadPDF = async () => {
    try {
      setIsDownloading(true);
      
      // First save the CV to get an ID
      const savedCV = await handleSave();
      
      // Open printable version in a new window
      const printWindow = window.open(`/api/cv/${savedCV.id}/print`, '_blank');
      
      if (printWindow) {
        printWindow.onload = () => {
          setTimeout(() => {
            printWindow.print();
            printWindow.close();
          }, 500);
        };
      }
      
      toast({
        title: "Print Dialog Opened",
        description: "A print dialog has been opened. Save as PDF from the print options.",
      });
    } catch (error) {
      toast({
        title: "Print Failed",
        description: "There was an error opening the print dialog. Please try again.",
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
                onClick={handleSave}
                disabled={isSaving}
                data-testid="button-save"
              >
                <Save className="w-4 h-4 mr-2" />
                {isSaving ? 'Saving...' : 'Save'}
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
