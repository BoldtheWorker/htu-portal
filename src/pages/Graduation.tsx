import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { GraduationCap, CheckCircle, Clock, AlertCircle, FileText, Calendar, DollarSign } from "lucide-react";

const Graduation = () => {
  const graduationData = {
    status: "In Progress",
    expectedDate: "July 2026",
    progressPercentage: 65,
    requirements: [
      { name: "Minimum Credits (120)", status: "in-progress", current: 96, required: 120 },
      { name: "Core Courses Completed", status: "completed", current: 18, required: 18 },
      { name: "Elective Courses (5)", status: "in-progress", current: 3, required: 5 },
      { name: "Minimum CGPA (2.0)", status: "completed", current: 3.72, required: 2.0 },
      { name: "Industrial Attachment", status: "pending", current: 0, required: 1 },
      { name: "Project/Thesis", status: "pending", current: 0, required: 1 },
      { name: "Clearance Fee Paid", status: "pending", current: 0, required: 1 },
    ],
    milestones: [
      { title: "Application Opens", date: "March 1, 2026", status: "upcoming" },
      { title: "Application Deadline", date: "April 15, 2026", status: "upcoming" },
      { title: "Gown Fitting", date: "June 10-15, 2026", status: "upcoming" },
      { title: "Rehearsal", date: "July 18, 2026", status: "upcoming" },
      { title: "Graduation Ceremony", date: "July 20, 2026", status: "upcoming" },
    ],
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle size={18} className="text-green-500" />;
      case "in-progress":
        return <Clock size={18} className="text-yellow-500" />;
      default:
        return <AlertCircle size={18} className="text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500/10 text-green-600 border-0">Completed</Badge>;
      case "in-progress":
        return <Badge className="bg-yellow-500/10 text-yellow-600 border-0">In Progress</Badge>;
      default:
        return <Badge variant="secondary">Pending</Badge>;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-foreground">Graduation</h1>
              <Badge className="bg-primary text-primary-foreground">New</Badge>
            </div>
            <p className="text-muted-foreground">Track your graduation requirements and progress</p>
          </div>
          <Button className="gap-2">
            <FileText size={16} />
            Apply for Graduation
          </Button>
        </div>

        {/* Progress Overview */}
        <Card className="border-border/50 bg-gradient-to-r from-primary/5 to-accent/5">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                <GraduationCap className="text-primary" size={40} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-xl font-semibold">Graduation Progress</h2>
                <p className="text-muted-foreground mb-3">Expected Graduation: {graduationData.expectedDate}</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Overall Completion</span>
                    <span className="font-semibold">{graduationData.progressPercentage}%</span>
                  </div>
                  <Progress value={graduationData.progressPercentage} className="h-3" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Requirements Checklist */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Graduation Requirements</CardTitle>
              <CardDescription>Complete all requirements to be eligible for graduation</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {graduationData.requirements.map((req, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-3">
                    {getStatusIcon(req.status)}
                    <div>
                      <p className="font-medium text-sm">{req.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {req.current} / {req.required}
                      </p>
                    </div>
                  </div>
                  {getStatusBadge(req.status)}
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Milestones Timeline */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar size={20} className="text-primary" />
                Graduation Milestones
              </CardTitle>
              <CardDescription>Important dates for graduation 2026</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-4">
                {graduationData.milestones.map((milestone, index) => (
                  <div key={index} className="flex gap-4 items-start">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-primary/30 border-2 border-primary" />
                      {index < graduationData.milestones.length - 1 && (
                        <div className="w-0.5 h-12 bg-border" />
                      )}
                    </div>
                    <div className="pb-4">
                      <p className="font-medium">{milestone.title}</p>
                      <p className="text-sm text-muted-foreground">{milestone.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Fees Card */}
          <Card className="border-border/50 md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign size={20} className="text-primary" />
                Graduation Fees
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-muted/30 text-center">
                  <p className="text-2xl font-bold text-primary">GH₵ 500</p>
                  <p className="text-sm text-muted-foreground">Clearance Fee</p>
                  <Badge variant="secondary" className="mt-2">Not Paid</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted/30 text-center">
                  <p className="text-2xl font-bold text-primary">GH₵ 200</p>
                  <p className="text-sm text-muted-foreground">Gown Rental</p>
                  <Badge variant="secondary" className="mt-2">Not Paid</Badge>
                </div>
                <div className="p-4 rounded-lg bg-muted/30 text-center">
                  <p className="text-2xl font-bold text-primary">GH₵ 150</p>
                  <p className="text-sm text-muted-foreground">Certificate Fee</p>
                  <Badge variant="secondary" className="mt-2">Not Paid</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Graduation;
