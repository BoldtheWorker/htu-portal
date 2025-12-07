import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Notifications = () => {
  const notifications = [
    { id: 1, title: "Assignment Due Tomorrow", message: "CS301 - Data Structures Assignment #5 is due tomorrow at 11:59 PM.", time: "2 hours ago", type: "warning", read: false },
    { id: 2, title: "Grade Posted", message: "Your grade for CS302 - Database Systems Midterm has been posted.", time: "5 hours ago", type: "success", read: false },
    { id: 3, title: "New Course Material", message: "Dr. Mohammad Al-Jarrah uploaded new lecture slides for Week 12.", time: "Yesterday", type: "info", read: true },
    { id: 4, title: "Registration Reminder", message: "Spring 2025 registration opens in 3 days. Plan your schedule now.", time: "2 days ago", type: "info", read: true },
    { id: 5, title: "Library Book Due", message: "The book 'Introduction to Algorithms' is due in 5 days.", time: "3 days ago", type: "warning", read: true },
    { id: 6, title: "Payment Received", message: "Your payment of $1,500 has been successfully processed.", time: "1 week ago", type: "success", read: true },
  ];

  const typeStyles = {
    warning: "border-l-warning bg-warning/5",
    success: "border-l-success bg-success/5",
    info: "border-l-info bg-info/5",
    error: "border-l-destructive bg-destructive/5",
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Notifications</h1>
            <p className="text-muted-foreground">Stay updated with your academic activities</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <CheckCheck size={16} />
              Mark All Read
            </Button>
            <Button variant="outline" size="sm" className="gap-2 text-destructive hover:text-destructive">
              <Trash2 size={16} />
              Clear All
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {notifications.map((notification) => (
            <div 
              key={notification.id}
              className={cn(
                "stat-card border-l-4 cursor-pointer transition-all",
                typeStyles[notification.type as keyof typeof typeStyles],
                !notification.read && "ring-1 ring-primary/20"
              )}
            >
              <div className="flex items-start gap-4">
                <div className={cn(
                  "p-2 rounded-full shrink-0",
                  notification.type === "warning" && "bg-warning/20 text-warning",
                  notification.type === "success" && "bg-success/20 text-success",
                  notification.type === "info" && "bg-info/20 text-info"
                )}>
                  <Bell size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-foreground">{notification.title}</h3>
                    {!notification.read && (
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{notification.message}</p>
                  <p className="text-xs text-muted-foreground/70 mt-2">{notification.time}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
