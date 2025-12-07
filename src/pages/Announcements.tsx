import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Megaphone, Pin, Calendar, Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const Announcements = () => {
  const announcements = [
    {
      id: 1,
      title: "Final Examination Timetable Released",
      content: "The final examination timetable for the first semester 2023/2024 has been released. Students are advised to check their examination schedule and report any clashes to the Examinations Office within 48 hours.",
      date: "December 5, 2024",
      category: "Examinations",
      isPinned: true,
      isNew: true,
    },
    {
      id: 2,
      title: "Library Extended Hours During Exams",
      content: "The main library will operate extended hours during the examination period. Opening hours: 7:00 AM - 12:00 AM (Midnight). Group study rooms can be booked online.",
      date: "December 4, 2024",
      category: "Library",
      isPinned: true,
      isNew: true,
    },
    {
      id: 3,
      title: "Registration for Second Semester 2023/2024",
      content: "Online registration for the second semester will open on January 8, 2024. Students must clear all outstanding fees before registering. Late registration attracts a penalty fee.",
      date: "December 1, 2024",
      category: "Registration",
      isPinned: false,
      isNew: false,
    },
    {
      id: 4,
      title: "Career Fair 2024",
      content: "The annual HTU Career Fair will be held on December 15, 2024 at the Great Hall. Over 50 companies will be present. Students are encouraged to bring their CVs and dress professionally.",
      date: "November 28, 2024",
      category: "Events",
      isPinned: false,
      isNew: false,
    },
    {
      id: 5,
      title: "Scholarship Applications Open",
      content: "Applications for the 2024/2025 academic year scholarships are now open. Eligible students should submit their applications through the student portal. Deadline: January 31, 2025.",
      date: "November 25, 2024",
      category: "Financial Aid",
      isPinned: false,
      isNew: false,
    },
    {
      id: 6,
      title: "Wi-Fi Network Maintenance",
      content: "Scheduled maintenance on the campus Wi-Fi network will occur on December 10, 2024 from 2:00 AM to 6:00 AM. Internet services may be intermittent during this period.",
      date: "November 22, 2024",
      category: "IT Services",
      isPinned: false,
      isNew: false,
    },
  ];

  const categories = ["All", "Examinations", "Registration", "Events", "Financial Aid", "Library", "IT Services"];

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      Examinations: "bg-red-500/10 text-red-600",
      Registration: "bg-blue-500/10 text-blue-600",
      Events: "bg-purple-500/10 text-purple-600",
      "Financial Aid": "bg-green-500/10 text-green-600",
      Library: "bg-yellow-500/10 text-yellow-600",
      "IT Services": "bg-orange-500/10 text-orange-600",
    };
    return colors[category] || "bg-muted text-muted-foreground";
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Announcements</h1>
            <p className="text-muted-foreground">Stay updated with the latest news and notices</p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
            <Input
              placeholder="Search announcements..."
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Announcements List */}
        <div className="space-y-4">
          {announcements.map((announcement) => (
            <Card
              key={announcement.id}
              className={`border-border/50 hover:shadow-md transition-shadow ${
                announcement.isPinned ? "border-l-4 border-l-primary" : ""
              }`}
            >
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {announcement.isPinned && <Pin size={16} className="text-primary" />}
                    <CardTitle className="text-lg">{announcement.title}</CardTitle>
                    {announcement.isNew && (
                      <Badge className="bg-primary text-primary-foreground text-xs">New</Badge>
                    )}
                  </div>
                  <Badge className={`${getCategoryColor(announcement.category)} border-0`}>
                    {announcement.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {announcement.content}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar size={14} />
                    <span>{announcement.date}</span>
                  </div>
                  <Button variant="ghost" size="sm">
                    Read More
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center">
          <Button variant="outline">Load More Announcements</Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Announcements;
