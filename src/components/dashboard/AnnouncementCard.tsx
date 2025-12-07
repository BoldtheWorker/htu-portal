import { Pin, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface AnnouncementCardProps {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  isPinned?: boolean;
  isNew?: boolean;
}

const categoryStyles: Record<string, string> = {
  Academic: "badge-primary",
  Administrative: "badge-info",
  Urgent: "badge-warning",
  Event: "badge-success",
};

export function AnnouncementCard({ 
  title, 
  excerpt, 
  date, 
  category, 
  isPinned,
  isNew 
}: AnnouncementCardProps) {
  return (
    <div className={cn(
      "p-4 rounded-xl border transition-all duration-200 cursor-pointer group",
      isPinned 
        ? "bg-warning/5 border-warning/20 hover:border-warning/40" 
        : "bg-card border-border hover:border-primary/30 hover:shadow-sm"
    )}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            {isPinned && (
              <Pin size={14} className="text-warning shrink-0" />
            )}
            <span className={cn("text-xs font-medium", categoryStyles[category] || "badge-primary")}>
              {category}
            </span>
            {isNew && (
              <span className="px-1.5 py-0.5 rounded bg-destructive/10 text-destructive text-[10px] font-semibold uppercase">
                New
              </span>
            )}
          </div>
          <h4 className="font-medium text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {title}
          </h4>
          <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
            {excerpt}
          </p>
          <p className="text-xs text-muted-foreground/70 mt-2">{date}</p>
        </div>
        <ChevronRight 
          size={18} 
          className="text-muted-foreground/50 group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0 mt-1" 
        />
      </div>
    </div>
  );
}
