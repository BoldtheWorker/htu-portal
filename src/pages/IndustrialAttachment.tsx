import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Upload, FileText, Building, Calendar, MapPin, Clock, CheckCircle } from "lucide-react";

const IndustrialAttachment = () => {
  const attachmentData = {
    status: "Not Started",
    requiredDuration: "3 months",
    previousAttachments: [],
    guidelines: [
      "Must be completed before final year",
      "Minimum duration of 3 months",
      "Must be relevant to your field of study",
      "Submit placement letter before starting",
      "Submit completion report within 2 weeks of ending",
    ],
    documents: [
      { name: "Introductory Letter", status: "available", action: "Download" },
      { name: "Placement Letter", status: "pending", action: "Upload" },
      { name: "Logbook", status: "available", action: "Download" },
      { name: "Supervisor Evaluation Form", status: "pending", action: "Upload" },
      { name: "Completion Report", status: "pending", action: "Upload" },
    ],
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Industrial Attachment</h1>
            <p className="text-muted-foreground">Manage your internship and attachment requirements</p>
          </div>
          <Button className="gap-2">
            <Briefcase size={16} />
            Submit Placement
          </Button>
        </div>

        {/* Status Card */}
        <Card className="border-border/50 bg-gradient-to-r from-secondary/5 to-primary/5">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center">
                <Briefcase className="text-secondary" size={32} />
              </div>
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-xl font-semibold">Attachment Status</h2>
                <div className="flex items-center gap-4 mt-2 justify-center md:justify-start">
                  <Badge variant="secondary">{attachmentData.status}</Badge>
                  <span className="text-sm text-muted-foreground">
                    Required Duration: {attachmentData.requiredDuration}
                  </span>
                </div>
              </div>
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Completion</p>
                <p className="text-3xl font-bold text-muted-foreground">0%</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Guidelines */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText size={20} className="text-primary" />
                Guidelines & Requirements
              </CardTitle>
              <CardDescription>Important information about industrial attachment</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {attachmentData.guidelines.map((guideline, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle size={16} className="text-primary mt-0.5 shrink-0" />
                    <span className="text-sm">{guideline}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Documents */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload size={20} className="text-primary" />
                Required Documents
              </CardTitle>
              <CardDescription>Download templates and upload completed forms</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {attachmentData.documents.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                  <div className="flex items-center gap-3">
                    <FileText size={18} className="text-muted-foreground" />
                    <span className="text-sm font-medium">{doc.name}</span>
                  </div>
                  <Button
                    variant={doc.status === "available" ? "outline" : "default"}
                    size="sm"
                  >
                    {doc.action}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Placement Form */}
          <Card className="border-border/50 md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building size={20} className="text-primary" />
                Submit Placement Details
              </CardTitle>
              <CardDescription>Enter your attachment placement information</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Company Name</label>
                    <input
                      type="text"
                      placeholder="Enter company name"
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Position/Role</label>
                    <input
                      type="text"
                      placeholder="Enter your role"
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <MapPin size={14} />
                      Location
                    </label>
                    <input
                      type="text"
                      placeholder="Enter location"
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Supervisor Name</label>
                    <input
                      type="text"
                      placeholder="Enter supervisor name"
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Calendar size={14} />
                      Start Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center gap-2">
                      <Clock size={14} />
                      End Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <Button className="gap-2">
                  <Upload size={16} />
                  Submit Placement
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default IndustrialAttachment;
