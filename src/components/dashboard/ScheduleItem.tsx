import { Clock, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScheduleItemProps {
  time: string;
  endTime: string;
  title: string;
  location: string;
  type: "lecture" | "lab" | "tutorial" | "exam";
  isNext?: boolean;
}

const typeStyles = {
  lecture: "bg-primary/10 text-primary border-primary/20",
  lab: "bg-success/10 text-success border-success/20",
  tutorial: "bg-warning/10 text-warning border-warning/20",
  exam: "bg-destructive/10 text-destructive border-destructive/20",
};

const typeDotStyles = {
  lecture: "bg-primary",
  lab: "bg-success",
  tutorial: "bg-warning",
  exam: "bg-destructive",
};

export function ScheduleItem({ 
  time, 
  endTime, 
  title, 
  location, 
  type,
  isNext 
}: ScheduleItemProps) {
  return (
    <div className={cn(
      "flex gap-4 p-3 rounded-xl transition-all duration-200",
      isNext ? "bg-primary/5 border border-primary/20" : "hover:bg-muted/50"
    )}>
      {/* Time */}
      <div className="flex flex-col items-center min-w-[60px]">
        <span className="text-sm font-semibold text-foreground">{time}</span>
        <div className="w-px h-4 bg-border my-1" />
        <span className="text-xs text-muted-foreground">{endTime}</span>
      </div>

      {/* Dot indicator */}
      <div className="flex flex-col items-center pt-1">
        <div className={cn("w-3 h-3 rounded-full", typeDotStyles[type])} />
        <div className="w-px flex-1 bg-border mt-1" />
      </div>

      {/* Content */}
      <div className="flex-1 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className={cn(
            "px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wide border",
            typeStyles[type]
          )}>
            {type}
          </span>
          {isNext && (
            <span className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-[10px] font-semibold uppercase animate-pulse-soft">
              Up Next
            </span>
          )}
        </div>
        <h4 className="font-medium text-foreground">{title}</h4>
        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
          <MapPin size={12} />
          <span>{location}</span>
        </div>
      </div>
    </div>
  );
}
