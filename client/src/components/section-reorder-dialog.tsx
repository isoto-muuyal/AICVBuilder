import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { GripVertical, ArrowUp, ArrowDown } from "lucide-react";

interface SectionReorderDialogProps {
  isOpen: boolean;
  onClose: () => void;
  sectionOrder: string[];
  onReorder: (newOrder: string[]) => void;
}

const sectionLabels = {
  personalInfo: "Personal Information",
  workExperience: "Work Experience", 
  education: "Education",
  skills: "Skills",
  projects: "Projects"
};

export default function SectionReorderDialog({
  isOpen,
  onClose,
  sectionOrder,
  onReorder
}: SectionReorderDialogProps) {
  const [currentOrder, setCurrentOrder] = useState([...sectionOrder]);

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newOrder = [...currentOrder];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    if (targetIndex >= 0 && targetIndex < newOrder.length) {
      [newOrder[index], newOrder[targetIndex]] = [newOrder[targetIndex], newOrder[index]];
      setCurrentOrder(newOrder);
    }
  };

  const handleSave = () => {
    onReorder(currentOrder);
    onClose();
  };

  const handleCancel = () => {
    setCurrentOrder([...sectionOrder]);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Reorder CV Sections</DialogTitle>
          <DialogDescription>
            Drag sections or use the arrows to change the order they appear in your CV.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {currentOrder.map((sectionKey, index) => (
            <Card key={sectionKey} className="border">
              <CardContent className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <GripVertical className="w-5 h-5 text-gray-400" />
                    <span className="font-medium">
                      {sectionLabels[sectionKey as keyof typeof sectionLabels]}
                    </span>
                  </div>
                  <div className="flex space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => moveSection(index, 'up')}
                      disabled={index === 0}
                      data-testid={`button-move-up-${sectionKey}`}
                    >
                      <ArrowUp className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => moveSection(index, 'down')}
                      disabled={index === currentOrder.length - 1}
                      data-testid={`button-move-down-${sectionKey}`}
                    >
                      <ArrowDown className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleCancel} data-testid="button-cancel-reorder">
            Cancel
          </Button>
          <Button onClick={handleSave} data-testid="button-save-reorder">
            Save Order
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}