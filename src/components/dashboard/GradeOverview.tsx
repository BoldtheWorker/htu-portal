import { TrendingUp } from "lucide-react";

interface GradeItemProps {
  course: string;
  code: string;
  grade: string;
  percentage: number;
  credits: number;
}

const gradeColors: Record<string, string> = {
  "A+": "text-success",
  "A": "text-success",
  "A-": "text-success",
  "B+": "text-info",
  "B": "text-info",
  "B-": "text-info",
  "C+": "text-warning",
  "C": "text-warning",
  "C-": "text-warning",
  "D": "text-destructive",
  "F": "text-destructive",
};

function GradeItem({ course, code, grade, percentage, credits }: GradeItemProps) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-border last:border-0">
      <div className="flex-1 min-w-0">
        <p className="text-xs text-muted-foreground font-medium">{code}</p>
        <p className="font-medium text-foreground truncate">{course}</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right">
          <p className={`text-lg font-bold ${gradeColors[grade] || "text-foreground"}`}>
            {grade}
          </p>
          <p className="text-xs text-muted-foreground">{percentage}%</p>
        </div>
        <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
          <div 
            className="h-full rounded-full bg-gradient-to-r from-primary to-accent"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function GradeOverview() {
  const grades: GradeItemProps[] = [
    { course: "Data Structures & Algorithms", code: "CS301", grade: "A", percentage: 92, credits: 3 },
    { course: "Database Systems", code: "CS302", grade: "A-", percentage: 88, credits: 3 },
    { course: "Software Engineering", code: "CS303", grade: "B+", percentage: 85, credits: 3 },
    { course: "Computer Networks", code: "CS304", grade: "A", percentage: 91, credits: 3 },
  ];

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-foreground">Current Grades</h3>
          <p className="text-sm text-muted-foreground">Fall 2024 Semester</p>
        </div>
        <div className="flex items-center gap-2 text-success">
          <TrendingUp size={18} />
          <span className="text-sm font-medium">+0.15 GPA</span>
        </div>
      </div>
      
      <div className="space-y-1">
        {grades.map((grade) => (
          <GradeItem key={grade.code} {...grade} />
        ))}
      </div>

      <button className="w-full mt-4 py-2.5 text-sm font-medium text-primary hover:text-primary/80 hover:bg-primary/5 rounded-lg transition-colors">
        View All Grades →
      </button>
    </div>
  );
}
