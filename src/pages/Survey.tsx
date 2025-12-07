import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ClipboardList, CheckCircle, Clock, AlertCircle, ChevronRight } from "lucide-react";

const Survey = () => {
  const surveys = [
    {
      id: 1,
      title: "Course Evaluation - First Semester 2023/2024",
      description: "Evaluate your courses and instructors for this semester",
      deadline: "December 20, 2024",
      status: "pending",
      courses: 6,
      completed: 2,
    },
    {
      id: 2,
      title: "Student Satisfaction Survey",
      description: "Help us improve campus facilities and services",
      deadline: "January 15, 2025",
      status: "pending",
      questions: 25,
    },
    {
      id: 3,
      title: "Library Services Feedback",
      description: "Share your experience with library resources",
      deadline: "November 30, 2024",
      status: "completed",
      completedDate: "November 25, 2024",
    },
    {
      id: 4,
      title: "Course Evaluation - Second Semester 2022/2023",
      description: "Evaluate your courses and instructors",
      deadline: "June 15, 2023",
      status: "completed",
      completedDate: "June 10, 2023",
    },
  ];

  const pendingSurveys = surveys.filter((s) => s.status === "pending");
  const completedSurveys = surveys.filter((s) => s.status === "completed");

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={18} className="text-green-500" />;
      case "pending":
        return <Clock size={18} className="text-yellow-500" />;
      default:
        return <AlertCircle size={18} className="text-muted-foreground" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Surveys</h1>
          <p className="text-muted-foreground">Complete surveys to help improve your academic experience</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="border-border/50">
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-bold text-primary">{surveys.length}</p>
              <p className="text-sm text-muted-foreground">Total Surveys</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-bold text-yellow-500">{pendingSurveys.length}</p>
              <p className="text-sm text-muted-foreground">Pending</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-bold text-green-500">{completedSurveys.length}</p>
              <p className="text-sm text-muted-foreground">Completed</p>
            </CardContent>
          </Card>
          <Card className="border-border/50">
            <CardContent className="pt-4 text-center">
              <p className="text-3xl font-bold text-secondary">100%</p>
              <p className="text-sm text-muted-foreground">Completion Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Pending Surveys */}
        {pendingSurveys.length > 0 && (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList size={20} className="text-yellow-500" />
                Pending Surveys
              </CardTitle>
              <CardDescription>Complete these surveys before the deadline</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingSurveys.map((survey) => (
                <div
                  key={survey.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    {getStatusIcon(survey.status)}
                    <div>
                      <h3 className="font-medium">{survey.title}</h3>
                      <p className="text-sm text-muted-foreground">{survey.description}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <Badge variant="outline" className="text-xs">
                          Due: {survey.deadline}
                        </Badge>
                        {survey.courses && (
                          <Badge variant="secondary" className="text-xs">
                            {survey.completed}/{survey.courses} courses evaluated
                          </Badge>
                        )}
                        {survey.questions && (
                          <Badge variant="secondary" className="text-xs">
                            {survey.questions} questions
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button className="gap-2">
                    Start Survey
                    <ChevronRight size={16} />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Completed Surveys */}
        {completedSurveys.length > 0 && (
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle size={20} className="text-green-500" />
                Completed Surveys
              </CardTitle>
              <CardDescription>Your previously completed surveys</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {completedSurveys.map((survey) => (
                <div
                  key={survey.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/20"
                >
                  <div className="flex items-center gap-4">
                    {getStatusIcon(survey.status)}
                    <div>
                      <h3 className="font-medium text-muted-foreground">{survey.title}</h3>
                      <p className="text-sm text-muted-foreground/70">{survey.description}</p>
                      <Badge variant="outline" className="text-xs mt-2">
                        Completed: {survey.completedDate}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View Response
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Survey;
