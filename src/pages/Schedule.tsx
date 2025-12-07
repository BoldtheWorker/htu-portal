import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Schedule = () => {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];
  const hours = ["8:00", "9:00", "10:00", "11:00", "12:00", "1:00", "2:00", "3:00", "4:00", "5:00"];

  const classes = [
    { day: 0, startHour: 2, duration: 2, title: "CS301", subtitle: "Data Structures", room: "A-201", color: "#3B82F6" },
    { day: 0, startHour: 7, duration: 2, title: "CS303", subtitle: "Software Eng.", room: "A-302", color: "#F59E0B" },
    { day: 1, startHour: 2, duration: 2, title: "CS304", subtitle: "Networks", room: "C-101", color: "#8B5CF6" },
    { day: 1, startHour: 5, duration: 2, title: "CS302", subtitle: "Database", room: "B-105", color: "#10B981" },
    { day: 2, startHour: 2, duration: 2, title: "CS301", subtitle: "Data Structures", room: "A-201", color: "#3B82F6" },
    { day: 2, startHour: 7, duration: 2, title: "CS303", subtitle: "Software Eng.", room: "A-302", color: "#F59E0B" },
    { day: 3, startHour: 2, duration: 2, title: "CS304", subtitle: "Networks", room: "C-101", color: "#8B5CF6" },
    { day: 3, startHour: 5, duration: 2, title: "CS302", subtitle: "Database", room: "B-105", color: "#10B981" },
    { day: 4, startHour: 1, duration: 2, title: "MATH201", subtitle: "Linear Algebra", room: "D-401", color: "#EC4899" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Weekly Schedule</h1>
            <p className="text-muted-foreground">Fall 2024 Semester</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon">
              <ChevronLeft size={18} />
            </Button>
            <span className="px-4 py-2 bg-card rounded-lg border border-border font-medium">
              Week of Dec 1 - Dec 5
            </span>
            <Button variant="outline" size="icon">
              <ChevronRight size={18} />
            </Button>
          </div>
        </div>

        <div className="stat-card overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Header */}
            <div className="grid grid-cols-6 border-b border-border">
              <div className="p-3 text-sm font-medium text-muted-foreground">Time</div>
              {days.map((day, i) => (
                <div 
                  key={day} 
                  className={cn(
                    "p-3 text-center font-medium",
                    i === 0 && "text-primary bg-primary/5"
                  )}
                >
                  <p className="text-sm text-muted-foreground">{day}</p>
                  <p className="text-lg">{1 + i}</p>
                </div>
              ))}
            </div>

            {/* Time Grid */}
            <div className="relative">
              {hours.map((hour, hourIndex) => (
                <div key={hour} className="grid grid-cols-6 border-b border-border/50 h-16">
                  <div className="p-2 text-sm text-muted-foreground flex items-start">
                    {hour}
                  </div>
                  {days.map((_, dayIndex) => (
                    <div key={dayIndex} className="border-l border-border/50 relative" />
                  ))}
                </div>
              ))}

              {/* Classes */}
              {classes.map((cls, index) => (
                <div
                  key={index}
                  className="absolute rounded-lg p-2 text-xs shadow-sm border cursor-pointer hover:shadow-md transition-shadow overflow-hidden"
                  style={{
                    left: `calc(${(cls.day + 1) * (100 / 6)}% + 2px)`,
                    top: `calc(${cls.startHour * 64}px + 2px)`,
                    width: `calc(${100 / 6}% - 4px)`,
                    height: `${cls.duration * 64 - 4}px`,
                    backgroundColor: `${cls.color}15`,
                    borderColor: `${cls.color}40`,
                  }}
                >
                  <p className="font-semibold" style={{ color: cls.color }}>{cls.title}</p>
                  <p className="text-muted-foreground truncate">{cls.subtitle}</p>
                  <p className="text-muted-foreground/70 mt-1">{cls.room}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Schedule;
