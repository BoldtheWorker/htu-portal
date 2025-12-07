import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { User, Bell, Shield, Globe, Palette } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

const Settings = () => {
  const settingSections = [
    {
      icon: User,
      title: "Profile Information",
      description: "Update your personal details and contact information",
    },
    {
      icon: Bell,
      title: "Notifications",
      description: "Manage how you receive updates and alerts",
    },
    {
      icon: Shield,
      title: "Security",
      description: "Password, two-factor authentication, and sessions",
    },
    {
      icon: Globe,
      title: "Language & Region",
      description: "Set your preferred language and time zone",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-4xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">Manage your account preferences</p>
        </div>

        {/* Profile Section */}
        <div className="stat-card">
          <div className="flex items-start gap-6">
            <Avatar className="h-20 w-20 border-4 border-primary/20">
              <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face" />
              <AvatarFallback className="text-xl">AK</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-foreground">Ahmad Khalil</h2>
              <p className="text-muted-foreground">CS-2024-1234</p>
              <p className="text-sm text-muted-foreground mt-1">
                Computer Science • Year 3 • Fall 2024
              </p>
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm">Change Photo</Button>
                <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                  Remove
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="stat-card">
          <h3 className="font-semibold text-foreground mb-4">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" defaultValue="Ahmad" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" defaultValue="Khalil" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" defaultValue="ahmad.khalil@htu.edu.jo" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" defaultValue="+962 79 123 4567" />
            </div>
          </div>
          <Button className="mt-6">Save Changes</Button>
        </div>

        {/* Notification Preferences */}
        <div className="stat-card">
          <h3 className="font-semibold text-foreground mb-4">Notification Preferences</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Email Notifications</p>
                <p className="text-sm text-muted-foreground">Receive updates about grades and announcements</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">SMS Alerts</p>
                <p className="text-sm text-muted-foreground">Get urgent notifications via text message</p>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Assignment Reminders</p>
                <p className="text-sm text-muted-foreground">Remind me 24 hours before deadlines</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Grade Updates</p>
                <p className="text-sm text-muted-foreground">Notify when new grades are posted</p>
              </div>
              <Switch defaultChecked />
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {settingSections.map((section) => (
            <div 
              key={section.title}
              className="stat-card cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <section.icon size={22} />
                </div>
                <div>
                  <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {section.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">{section.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
