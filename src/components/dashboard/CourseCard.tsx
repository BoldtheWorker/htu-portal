import { Clock, MapPin, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface CourseCardProps {
  code: string;
  name: string;
  instructor: string;
  time: string;
  room: string;
  progress: number;
  color: string;
}

export function CourseCard({ 
  code, 
  name, 
  instructor, 
  time, 
  room, 
  progress,
  color 
}: CourseCardProps) {
  return (
    <div className="stat-card group cursor-pointer overflow-hidden">
      <div 
        className="absolute top-0 left-0 w-1 h-full rounded-l-xl transition-all duration-300 group-hover:w-1.5" 
        style={{ backgroundColor: color }}
      />
      <div className="pl-3">
        <div className="flex items-start justify-between mb-3">
          <div>
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              {code}
            </span>
            <h3 className="font-semibold text-foreground mt-0.5 group-hover:text-primary transition-colors">
              {name}
            </h3>
          </div>
          <span 
            className="px-2 py-1 rounded-full text-xs font-medium"
            style={{ backgroundColor: `${color}20`, color }}
          >
            {progress}%
          </span>
        </div>

        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <User size={14} />
            <span>{instructor}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Clock size={14} />
              <span>{time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span>{room}</span>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-1.5 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progress}%`, backgroundColor: color }}
          />
        </div>
      </div>
    </div>
  );
}
