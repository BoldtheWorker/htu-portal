import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { CourseCard } from "@/components/dashboard/CourseCard";
import { ScheduleItem } from "@/components/dashboard/ScheduleItem";
import { AnnouncementCard } from "@/components/dashboard/AnnouncementCard";
import { QuickAction } from "@/components/dashboard/QuickAction";
import { GradeOverview } from "@/components/dashboard/GradeOverview";
import { 
  GraduationCap, 
  BookOpen, 
  Clock, 
  Award,
  FileText,
  CreditCard,
  CalendarCheck,
  HelpCircle
} from "lucide-react";

const Index = () => {
  const courses = [
    {
      code: "CS301",
      name: "Data Structures & Algorithms",
      instructor: "Dr. Mohammad Al-Jarrah",
      time: "Sun, Tue 10:00 AM",
      room: "Building A - Room 201",
      progress: 65,
      color: "#3B82F6"
    },
    {
      code: "CS302",
      name: "Database Systems",
      instructor: "Dr. Layla Hassan",
      time: "Mon, Wed 1:00 PM",
      room: "Building B - Lab 105",
      progress: 48,
      color: "#10B981"
    },
    {
      code: "CS303",
      name: "Software Engineering",
      instructor: "Dr. Omar Nasser",
      time: "Sun, Tue 3:00 PM",
      room: "Building A - Room 302",
      progress: 72,
      color: "#F59E0B"
    },
    {
      code: "CS304",
      name: "Computer Networks",
      instructor: "Dr. Sara Ahmad",
      time: "Mon, Wed 10:00 AM",
      room: "Building C - Room 101",
      progress: 55,
      color: "#8B5CF6"
    },
  ];

  const todaySchedule = [
    { time: "10:00", endTime: "11:30", title: "Data Structures & Algorithms", location: "Building A - Room 201", type: "lecture" as const },
    { time: "12:00", endTime: "1:00", title: "Database Systems Lab", location: "Building B - Lab 105", type: "lab" as const, isNext: true },
    { time: "2:00", endTime: "3:00", title: "CS302 Tutorial", location: "Building A - Room 105", type: "tutorial" as const },
    { time: "3:00", endTime: "4:30", title: "Software Engineering", location: "Building A - Room 302", type: "lecture" as const },
  ];

  const announcements = [
    {
      title: "Final Exam Schedule Released",
      excerpt: "The final examination schedule for Fall 2024 has been published. Please check your exam dates and venues.",
      date: "2 hours ago",
      category: "Academic",
      isPinned: true,
      isNew: true,
    },
    {
      title: "Registration for Spring 2025 Opens",
      excerpt: "Course registration for Spring 2025 semester will begin on December 15th. Early registration available for seniors.",
      date: "Yesterday",
      category: "Administrative",
      isNew: true,
    },
    {
      title: "Career Fair Next Week",
      excerpt: "Join us for the annual HTU Career Fair featuring top tech companies from the region.",
      date: "2 days ago",
      category: "Event",
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Stats Overview */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="animate-slide-up opacity-0 stagger-1">
            <StatCard
              title="Current GPA"
              value="3.72"
              subtitle="Out of 4.0"
              icon={Award}
              variant="primary"
              trend={{ value: 4.2, positive: true }}
            />
          </div>
          <div className="animate-slide-up opacity-0 stagger-2">
            <StatCard
              title="Credits Completed"
              value="96"
              subtitle="of 132 required"
              icon={GraduationCap}
            />
          </div>
          <div className="animate-slide-up opacity-0 stagger-3">
            <StatCard
              title="Enrolled Courses"
              value="5"
              subtitle="15 credit hours"
              icon={BookOpen}
            />
          </div>
          <div className="animate-slide-up opacity-0 stagger-4">
            <StatCard
              title="Attendance Rate"
              value="94%"
              subtitle="This semester"
              icon={Clock}
              variant="success"
            />
          </div>
        </section>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Courses & Schedule */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Courses */}
            <section className="animate-slide-up opacity-0 stagger-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">My Courses</h2>
                <button className="text-sm text-primary font-medium hover:underline">
                  View All →
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {courses.map((course) => (
                  <CourseCard key={course.code} {...course} />
                ))}
              </div>
            </section>

            {/* Grade Overview */}
            <section className="animate-slide-up opacity-0 stagger-3">
              <GradeOverview />
            </section>

            {/* Quick Actions */}
            <section className="animate-slide-up opacity-0 stagger-4">
              <h2 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <QuickAction 
                  icon={FileText} 
                  title="Request Transcript" 
                  description="Official or unofficial" 
                />
                <QuickAction 
                  icon={CreditCard} 
                  title="Pay Tuition" 
                  description="View balance & pay" 
                />
                <QuickAction 
                  icon={CalendarCheck} 
                  title="Book Appointment" 
                  description="Academic advisor" 
                />
                <QuickAction 
                  icon={HelpCircle} 
                  title="IT Support" 
                  description="Technical help desk" 
                />
              </div>
            </section>
          </div>

          {/* Right Column - Schedule & Announcements */}
          <div className="space-y-6">
            {/* Today's Schedule */}
            <section className="stat-card animate-slide-up opacity-0 stagger-2">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-foreground">Today's Schedule</h3>
                  <p className="text-sm text-muted-foreground">Sunday, Dec 1</p>
                </div>
                <button className="text-sm text-primary font-medium hover:underline">
                  Full Week
                </button>
              </div>
              <div className="space-y-1">
                {todaySchedule.map((item, index) => (
                  <ScheduleItem key={index} {...item} />
                ))}
              </div>
            </section>

            {/* Announcements */}
            <section className="animate-slide-up opacity-0 stagger-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Announcements</h3>
                <button className="text-sm text-primary font-medium hover:underline">
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {announcements.map((announcement, index) => (
                  <AnnouncementCard key={index} {...announcement} />
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Index;
