import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { CourseCard } from "@/components/dashboard/CourseCard";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

const Courses = () => {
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
    {
      code: "MATH201",
      name: "Linear Algebra",
      instructor: "Dr. Khaled Mansour",
      time: "Tue, Thu 9:00 AM",
      room: "Building D - Room 401",
      progress: 80,
      color: "#EC4899"
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Courses</h1>
            <p className="text-muted-foreground">Fall 2024 • 5 Courses • 15 Credit Hours</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
              <Input placeholder="Search courses..." className="pl-10 w-64" />
            </div>
            <Button variant="outline" size="icon">
              <Filter size={18} />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map((course) => (
            <CourseCard key={course.code} {...course} />
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Courses;
