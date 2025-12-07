import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone, MapPin, Calendar, GraduationCap, Building, Edit } from "lucide-react";
import userProfileImage from "@/assets/user-profile.png";

const BioData = () => {
  const studentData = {
    personalInfo: {
      fullName: "Moses Nyarko",
      studentId: "CS-2024-1234",
      dateOfBirth: "March 15, 2002",
      gender: "Male",
      nationality: "Ghanaian",
      email: "moses.nyarko@htu.edu.gh",
      phone: "+233 24 123 4567",
      address: "Accra, Greater Accra Region",
    },
    academicInfo: {
      program: "Bachelor of Science in Computer Science",
      faculty: "Faculty of Computing and Information Systems",
      department: "Computer Science",
      level: "300",
      yearOfAdmission: "2022",
      expectedGraduation: "2026",
      status: "Active",
    },
    emergencyContact: {
      name: "Grace Nyarko",
      relationship: "Mother",
      phone: "+233 24 987 6543",
    },
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Bio Data</h1>
            <p className="text-muted-foreground">Your personal and academic information</p>
          </div>
          <Button variant="outline" className="gap-2">
            <Edit size={16} />
            Request Update
          </Button>
        </div>

        {/* Profile Header */}
        <Card className="border-border/50">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar className="h-24 w-24 border-4 border-primary/20">
                <AvatarImage src={userProfileImage} />
                <AvatarFallback className="text-2xl">MN</AvatarFallback>
              </Avatar>
              <div className="text-center md:text-left">
                <h2 className="text-2xl font-bold">{studentData.personalInfo.fullName}</h2>
                <p className="text-muted-foreground">{studentData.personalInfo.studentId}</p>
                <div className="flex items-center gap-2 mt-2 justify-center md:justify-start">
                  <Badge variant="default">Level {studentData.academicInfo.level}</Badge>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-600">{studentData.academicInfo.status}</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User size={20} className="text-primary" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InfoRow label="Full Name" value={studentData.personalInfo.fullName} />
              <InfoRow label="Date of Birth" value={studentData.personalInfo.dateOfBirth} icon={<Calendar size={16} />} />
              <InfoRow label="Gender" value={studentData.personalInfo.gender} />
              <InfoRow label="Nationality" value={studentData.personalInfo.nationality} />
              <InfoRow label="Email" value={studentData.personalInfo.email} icon={<Mail size={16} />} />
              <InfoRow label="Phone" value={studentData.personalInfo.phone} icon={<Phone size={16} />} />
              <InfoRow label="Address" value={studentData.personalInfo.address} icon={<MapPin size={16} />} />
            </CardContent>
          </Card>

          {/* Academic Information */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <GraduationCap size={20} className="text-primary" />
                Academic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <InfoRow label="Program" value={studentData.academicInfo.program} />
              <InfoRow label="Faculty" value={studentData.academicInfo.faculty} icon={<Building size={16} />} />
              <InfoRow label="Department" value={studentData.academicInfo.department} />
              <InfoRow label="Level" value={studentData.academicInfo.level} />
              <InfoRow label="Year of Admission" value={studentData.academicInfo.yearOfAdmission} />
              <InfoRow label="Expected Graduation" value={studentData.academicInfo.expectedGraduation} />
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="border-border/50 md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone size={20} className="text-primary" />
                Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <InfoRow label="Contact Name" value={studentData.emergencyContact.name} />
                <InfoRow label="Relationship" value={studentData.emergencyContact.relationship} />
                <InfoRow label="Phone Number" value={studentData.emergencyContact.phone} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

const InfoRow = ({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) => (
  <div className="flex flex-col">
    <span className="text-xs text-muted-foreground uppercase tracking-wide">{label}</span>
    <span className="text-sm font-medium flex items-center gap-2">
      {icon && <span className="text-muted-foreground">{icon}</span>}
      {value}
    </span>
  </div>
);

export default BioData;
