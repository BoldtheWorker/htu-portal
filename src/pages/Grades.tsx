import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Award, TrendingUp, BookOpen } from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";

const Grades = () => {
  const semesters = [
    {
      name: "Fall 2024 (Current)",
      gpa: "3.72",
      credits: 15,
      courses: [
        { code: "CS301", name: "Data Structures & Algorithms", credits: 3, grade: "A", percentage: 92 },
        { code: "CS302", name: "Database Systems", credits: 3, grade: "A-", percentage: 88 },
        { code: "CS303", name: "Software Engineering", credits: 3, grade: "B+", percentage: 85 },
        { code: "CS304", name: "Computer Networks", credits: 3, grade: "A", percentage: 91 },
        { code: "MATH201", name: "Linear Algebra", credits: 3, grade: "A-", percentage: 89 },
      ]
    },
    {
      name: "Spring 2024",
      gpa: "3.65",
      credits: 15,
      courses: [
        { code: "CS201", name: "Object-Oriented Programming", credits: 3, grade: "A", percentage: 94 },
        { code: "CS202", name: "Discrete Mathematics", credits: 3, grade: "B+", percentage: 86 },
        { code: "CS203", name: "Computer Architecture", credits: 3, grade: "A-", percentage: 88 },
        { code: "ENGL102", name: "Technical Writing", credits: 3, grade: "A", percentage: 92 },
        { code: "PHYS101", name: "Physics I", credits: 3, grade: "B", percentage: 82 },
      ]
    }
  ];

  const gradeColors: Record<string, string> = {
    "A+": "text-success",
    "A": "text-success",
    "A-": "text-success",
    "B+": "text-info",
    "B": "text-info",
    "B-": "text-info",
    "C+": "text-warning",
    "C": "text-warning",
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Academic Record</h1>
          <p className="text-muted-foreground">View your grades and GPA history</p>
        </div>

        {/* GPA Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <StatCard
            title="Cumulative GPA"
            value="3.72"
            subtitle="Out of 4.0"
            icon={Award}
            variant="primary"
          />
          <StatCard
            title="Total Credits"
            value="96"
            subtitle="of 132 required"
            icon={BookOpen}
          />
          <StatCard
            title="Semester GPA"
            value="3.72"
            subtitle="Fall 2024"
            icon={TrendingUp}
            trend={{ value: 1.9, positive: true }}
          />
        </div>

        {/* Semester Grades */}
        {semesters.map((semester) => (
          <div key={semester.name} className="stat-card">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
              <div>
                <h2 className="text-lg font-semibold text-foreground">{semester.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {semester.credits} Credits • GPA: {semester.gpa}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">{semester.gpa}</p>
                <p className="text-xs text-muted-foreground">Semester GPA</p>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-sm text-muted-foreground border-b border-border">
                    <th className="pb-3 font-medium">Course</th>
                    <th className="pb-3 font-medium">Credits</th>
                    <th className="pb-3 font-medium">Grade</th>
                    <th className="pb-3 font-medium">Percentage</th>
                    <th className="pb-3 font-medium w-32">Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {semester.courses.map((course) => (
                    <tr key={course.code} className="border-b border-border/50 last:border-0">
                      <td className="py-3">
                        <p className="text-xs text-muted-foreground">{course.code}</p>
                        <p className="font-medium text-foreground">{course.name}</p>
                      </td>
                      <td className="py-3 text-muted-foreground">{course.credits}</td>
                      <td className="py-3">
                        <span className={`text-lg font-bold ${gradeColors[course.grade] || "text-foreground"}`}>
                          {course.grade}
                        </span>
                      </td>
                      <td className="py-3 text-muted-foreground">{course.percentage}%</td>
                      <td className="py-3">
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div 
                            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
                            style={{ width: `${course.percentage}%` }}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default Grades;
