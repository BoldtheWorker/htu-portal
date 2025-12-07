import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Printer, FileText, CheckCircle } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const StatementOfResults = () => {
  const academicRecord = {
    student: {
      name: "Moses Nyarko",
      id: "CS-2024-1234",
      program: "BSc. Computer Science",
      cumulativeGPA: 3.72,
      totalCredits: 96,
    },
    semesters: [
      {
        name: "First Semester 2023/2024",
        gpa: 3.85,
        credits: 18,
        courses: [
          { code: "CS 301", name: "Data Structures & Algorithms", credits: 3, grade: "A", points: 4.0 },
          { code: "CS 303", name: "Database Systems", credits: 3, grade: "A-", points: 3.7 },
          { code: "CS 305", name: "Software Engineering", credits: 3, grade: "A", points: 4.0 },
          { code: "CS 307", name: "Computer Networks", credits: 3, grade: "B+", points: 3.3 },
          { code: "MATH 301", name: "Linear Algebra", credits: 3, grade: "A-", points: 3.7 },
          { code: "GES 301", name: "Entrepreneurship", credits: 3, grade: "A", points: 4.0 },
        ],
      },
      {
        name: "Second Semester 2022/2023",
        gpa: 3.65,
        credits: 18,
        courses: [
          { code: "CS 202", name: "Object-Oriented Programming", credits: 3, grade: "A", points: 4.0 },
          { code: "CS 204", name: "Computer Architecture", credits: 3, grade: "B+", points: 3.3 },
          { code: "CS 206", name: "Discrete Mathematics", credits: 3, grade: "A-", points: 3.7 },
          { code: "CS 208", name: "Web Development", credits: 3, grade: "A", points: 4.0 },
          { code: "STAT 202", name: "Probability & Statistics", credits: 3, grade: "B+", points: 3.3 },
          { code: "GES 202", name: "Communication Skills II", credits: 3, grade: "A-", points: 3.7 },
        ],
      },
    ],
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "text-green-600";
    if (grade.startsWith("B")) return "text-blue-600";
    if (grade.startsWith("C")) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Statement of Results</h1>
            <p className="text-muted-foreground">Official academic transcript</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Printer size={16} />
              Print
            </Button>
            <Button className="gap-2">
              <Download size={16} />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Summary Card */}
        <Card className="border-border/50 bg-gradient-to-r from-primary/5 to-secondary/5">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <FileText className="text-primary" size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">{academicRecord.student.name}</h2>
                  <p className="text-sm text-muted-foreground">{academicRecord.student.id} • {academicRecord.student.program}</p>
                </div>
              </div>
              <div className="flex gap-6 text-center">
                <div>
                  <p className="text-3xl font-bold text-primary">{academicRecord.student.cumulativeGPA}</p>
                  <p className="text-xs text-muted-foreground">Cumulative GPA</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-secondary">{academicRecord.student.totalCredits}</p>
                  <p className="text-xs text-muted-foreground">Total Credits</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Semester Results */}
        {academicRecord.semesters.map((semester, index) => (
          <Card key={index} className="border-border/50">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <CheckCircle size={18} className="text-green-500" />
                {semester.name}
              </CardTitle>
              <div className="flex items-center gap-4">
                <Badge variant="secondary">GPA: {semester.gpa}</Badge>
                <Badge variant="outline">{semester.credits} Credits</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[100px]">Code</TableHead>
                    <TableHead>Course Title</TableHead>
                    <TableHead className="text-center">Credits</TableHead>
                    <TableHead className="text-center">Grade</TableHead>
                    <TableHead className="text-center">Points</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {semester.courses.map((course, courseIndex) => (
                    <TableRow key={courseIndex}>
                      <TableCell className="font-medium">{course.code}</TableCell>
                      <TableCell>{course.name}</TableCell>
                      <TableCell className="text-center">{course.credits}</TableCell>
                      <TableCell className={`text-center font-semibold ${getGradeColor(course.grade)}`}>
                        {course.grade}
                      </TableCell>
                      <TableCell className="text-center">{course.points.toFixed(1)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default StatementOfResults;
