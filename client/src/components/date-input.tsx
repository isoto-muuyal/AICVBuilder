import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";

interface DateInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  "data-testid"?: string;
}

export default function DateInput({ value, onChange, placeholder, "data-testid": testId }: DateInputProps) {
  const [open, setOpen] = useState(false);

  // Parse the current value to a Date object
  const parseDate = (dateStr: string): Date | undefined => {
    if (!dateStr) return undefined;
    
    // Try to parse various date formats
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? undefined : date;
  };

  const currentDate = parseDate(value);

  const handleDateSelect = (date: Date | undefined) => {
    if (date) {
      // Format as MM/YYYY for CV display
      const formatted = format(date, "MM/yyyy");
      onChange(formatted);
    }
    setOpen(false);
  };

  const handleTextInput = (inputValue: string) => {
    onChange(inputValue);
  };

  return (
    <div className="flex space-x-1">
      <Input
        value={value}
        onChange={(e) => handleTextInput(e.target.value)}
        placeholder={placeholder || "MM/YYYY"}
        className="flex-1"
        data-testid={testId}
      />
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="px-3"
            data-testid={testId ? `${testId}-calendar` : undefined}
          >
            <CalendarIcon className="h-4 w-4" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={currentDate}
            onSelect={handleDateSelect}
            disabled={(date) => date > new Date()}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}