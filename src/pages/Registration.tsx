import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Search, Plus, Clock, Users, AlertCircle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Registration = () => {
  const availableCourses = [
    { code: "CS401", name: "Artificial Intelligence", credits: 3, instructor: "Dr. Ahmad Faris", seats: 5, maxSeats: 30, time: "Sun, Tue 10:00 AM", prereq: "CS301" },
    { code: "CS402", name: "Machine Learning", credits: 3, instructor: "Dr. Nour Al-Din", seats: 12, maxSeats: 25, time: "Mon, Wed 2:00 PM", prereq: "CS401, MATH201" },
    { code: "CS403", name: "Cloud Computing", credits: 3, instructor: "Dr. Khalid Yousef", seats: 18, maxSeats: 30, time: "Sun, Tue 1:00 PM", prereq: "CS304" },
    { code: "CS404", name: "Cybersecurity", credits: 3, instructor: "Dr. Fatima Salem", seats: 0, maxSeats: 25, time: "Mon, Wed 10:00 AM", prereq: "CS304" },
    { code: "CS405", name: "Mobile App Development", credits: 3, instructor: "Dr. Rami Haddad", seats: 22, maxSeats: 30, time: "Tue, Thu 3:00 PM", prereq: "CS303" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Course Registration</h1>
            <p className="text-muted-foreground">Spring 2025 • Registration Open Until Dec 20</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-success/10 text-success rounded-lg text-sm font-medium">
              Current: 0 Credits Selected
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="stat-card">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input placeholder="Search by course code or name..." className="pl-10" />
            </div>
            <Button variant="outline">Filter by Department</Button>
            <Button variant="outline">Filter by Time</Button>
          </div>
        </div>

        {/* Available Courses */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Available Courses</h2>
          
          {availableCourses.map((course) => {
            const isFull = course.seats === 0;
            const isLowSeats = course.seats > 0 && course.seats <= 5;
            
            return (
              <div 
                key={course.code} 
                className={cn(
                  "stat-card",
                  isFull && "opacity-60"
                )}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-sm font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded">
                        {course.code}
                      </span>
                      <span className="text-sm text-muted-foreground">{course.credits} Credits</span>
                      {isFull && (
                        <span className="badge-warning flex items-center gap-1">
                          <AlertCircle size={12} />
                          Full
                        </span>
                      )}
                      {isLowSeats && (
                        <span className="badge-warning flex items-center gap-1">
                          <AlertCircle size={12} />
                          {course.seats} seats left
                        </span>
                      )}
                    </div>
                    <h3 className="font-semibold text-lg text-foreground">{course.name}</h3>
                    <p className="text-sm text-muted-foreground">{course.instructor}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Clock size={14} />
                        <span>{course.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Users size={14} />
                        <span>{course.seats}/{course.maxSeats} seats</span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-muted-foreground/70 mt-2">
                      Prerequisites: {course.prereq}
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-end gap-2">
                    <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full",
                          isFull ? "bg-destructive" : isLowSeats ? "bg-warning" : "bg-success"
                        )}
                        style={{ width: `${((course.maxSeats - course.seats) / course.maxSeats) * 100}%` }}
                      />
                    </div>
                    <Button 
                      disabled={isFull}
                      className={cn(
                        "gap-2",
                        !isFull && "bg-primary hover:bg-primary/90"
                      )}
                    >
                      <Plus size={16} />
                      {isFull ? "Join Waitlist" : "Add Course"}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Registration;
