import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Activity, 
  LogIn, 
  LogOut, 
  FileText, 
  CreditCard, 
  BookOpen, 
  Settings, 
  Download,
  Monitor,
  Smartphone,
  Filter
} from "lucide-react";

const ActivityLogs = () => {
  const activities = [
    {
      id: 1,
      action: "Login",
      description: "Logged in from Chrome on Windows",
      timestamp: "Today, 9:45 AM",
      ip: "192.168.1.100",
      device: "desktop",
      icon: LogIn,
      type: "auth",
    },
    {
      id: 2,
      action: "Viewed Grades",
      description: "Accessed grade report for First Semester 2023/2024",
      timestamp: "Today, 9:47 AM",
      device: "desktop",
      icon: FileText,
      type: "academic",
    },
    {
      id: 3,
      action: "Course Registration",
      description: "Registered for CS 401 - Artificial Intelligence",
      timestamp: "Yesterday, 2:30 PM",
      device: "mobile",
      icon: BookOpen,
      type: "academic",
    },
    {
      id: 4,
      action: "Payment Made",
      description: "Paid GH₵ 5,000 for tuition fees",
      timestamp: "Yesterday, 11:15 AM",
      device: "desktop",
      icon: CreditCard,
      type: "financial",
    },
    {
      id: 5,
      action: "Password Changed",
      description: "Successfully updated account password",
      timestamp: "Dec 3, 2024, 4:20 PM",
      device: "desktop",
      icon: Settings,
      type: "security",
    },
    {
      id: 6,
      action: "Downloaded Transcript",
      description: "Downloaded official transcript PDF",
      timestamp: "Dec 2, 2024, 10:00 AM",
      device: "mobile",
      icon: Download,
      type: "academic",
    },
    {
      id: 7,
      action: "Login",
      description: "Logged in from Safari on iPhone",
      timestamp: "Dec 2, 2024, 9:55 AM",
      ip: "192.168.1.105",
      device: "mobile",
      icon: LogIn,
      type: "auth",
    },
    {
      id: 8,
      action: "Logout",
      description: "Logged out from session",
      timestamp: "Dec 1, 2024, 6:30 PM",
      device: "desktop",
      icon: LogOut,
      type: "auth",
    },
  ];

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      auth: "bg-blue-500/10 text-blue-600",
      academic: "bg-green-500/10 text-green-600",
      financial: "bg-yellow-500/10 text-yellow-600",
      security: "bg-red-500/10 text-red-600",
    };
    return colors[type] || "bg-muted text-muted-foreground";
  };

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      auth: "Authentication",
      academic: "Academic",
      financial: "Financial",
      security: "Security",
    };
    return labels[type] || type;
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Activity Logs</h1>
            <p className="text-muted-foreground">Track your account activity and login history</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Filter size={16} />
              Filter
            </Button>
            <Button variant="outline" className="gap-2">
              <Download size={16} />
              Export
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-border/50">
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-bold text-primary">24</p>
              <p className="text-sm text-muted-foreground">Total Activities</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-bold text-blue-500">8</p>
              <p className="text-sm text-muted-foreground">Logins (30 days)</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-bold text-green-500">2</p>
              <p className="text-sm text-muted-foreground">Devices</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-bold text-yellow-500">1</p>
              <p className="text-sm text-muted-foreground">Locations</p>
            </CardContent>
          </Card>
        </div>

        {/* Activity Timeline */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity size={20} className="text-primary" />
              Recent Activity
            </CardTitle>
            <CardDescription>Your account activity for the past 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <activity.icon size={18} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium">{activity.action}</h3>
                      <Badge className={`${getTypeColor(activity.type)} border-0 text-xs`}>
                        {getTypeLabel(activity.type)}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>{activity.timestamp}</span>
                      {activity.ip && <span>IP: {activity.ip}</span>}
                      <span className="flex items-center gap-1">
                        {activity.device === "mobile" ? (
                          <Smartphone size={12} />
                        ) : (
                          <Monitor size={12} />
                        )}
                        {activity.device === "mobile" ? "Mobile" : "Desktop"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline">Load More Activities</Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ActivityLogs;
