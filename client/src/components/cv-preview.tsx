import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, ZoomIn } from "lucide-react";
import { CVData } from "@shared/schema";
import ClassicTemplate from "@/components/templates/classic-template";
import ModernTemplate from "@/components/templates/modern-template";
import SectionReorderDialog from "@/components/section-reorder-dialog";

interface CVPreviewProps {
  cvData: CVData;
  onDataChange: (data: CVData) => void;
}

export default function CVPreview({ cvData, onDataChange }: CVPreviewProps) {
  const [showReorderDialog, setShowReorderDialog] = useState(false);

  const handleReorderSections = (newOrder: string[]) => {
    onDataChange({
      ...cvData,
      sectionOrder: newOrder
    });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium text-gray-900">Live Preview</h2>
          <div className="flex items-center space-x-3">
            <Button 
              variant="ghost" 
              size="sm"
              className="text-gray-500 hover:text-gray-700"
              data-testid="button-zoom"
            >
              <ZoomIn className="w-4 h-4 mr-1" />
              85%
            </Button>
            <div className="w-px h-4 bg-gray-300"></div>
            <Button 
              variant="ghost" 
              size="sm"
              className="text-secondary hover:text-gray-700"
              onClick={() => setShowReorderDialog(true)}
              data-testid="button-reorder-sections"
            >
              <ArrowUpDown className="w-4 h-4 mr-1" />
              Reorder Sections
            </Button>
          </div>
        </div>
      </div>

      <SectionReorderDialog
        isOpen={showReorderDialog}
        onClose={() => setShowReorderDialog(false)}
        sectionOrder={cvData.sectionOrder}
        onReorder={handleReorderSections}
      />
      
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-2xl mx-auto">
          <div 
            className="bg-white shadow-lg transform origin-top-left scale-85" 
            style={{
              width: "210mm",
              minHeight: "297mm",
              padding: "2rem",
            }}
          >
            {cvData.template === 'modern' ? (
              <ModernTemplate cvData={cvData} />
            ) : (
              <ClassicTemplate cvData={cvData} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
