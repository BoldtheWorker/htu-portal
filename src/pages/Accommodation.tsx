import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Bed, Users, MapPin, Phone, Mail, Calendar, CheckCircle, AlertCircle } from "lucide-react";

const Accommodation = () => {
  const accommodationData = {
    currentBooking: null,
    availableHostels: [
      {
        id: 1,
        name: "Unity Hall",
        type: "Male",
        roomTypes: ["Single", "Double", "Triple"],
        amenities: ["Wi-Fi", "Study Room", "Laundry", "Common Room"],
        priceRange: "GH₵ 1,500 - GH₵ 3,000",
        availability: 45,
        image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400",
      },
      {
        id: 2,
        name: "Queens Hall",
        type: "Female",
        roomTypes: ["Single", "Double"],
        amenities: ["Wi-Fi", "Study Room", "Kitchen", "Security"],
        priceRange: "GH₵ 2,000 - GH₵ 3,500",
        availability: 28,
        image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400",
      },
      {
        id: 3,
        name: "Graduate Hostel",
        type: "Mixed",
        roomTypes: ["Single", "Studio"],
        amenities: ["Wi-Fi", "Private Bathroom", "Kitchen", "Parking"],
        priceRange: "GH₵ 3,500 - GH₵ 5,000",
        availability: 12,
        image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400",
      },
    ],
    applicationStatus: {
      status: "not_applied",
      deadline: "January 15, 2025",
    },
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Accommodation</h1>
            <p className="text-muted-foreground">Apply for on-campus housing</p>
          </div>
          <Button className="gap-2">
            <Building2 size={16} />
            Apply for Hostel
          </Button>
        </div>

        {/* Application Status */}
        <Card className="border-border/50 bg-gradient-to-r from-secondary/5 to-primary/5">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Bed className="text-secondary" size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Accommodation Status</h2>
                  <p className="text-sm text-muted-foreground">Academic Year 2024/2025</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <Badge variant="outline" className="bg-yellow-500/10 text-yellow-600 border-0">
                    <AlertCircle size={14} className="mr-1" />
                    Not Applied
                  </Badge>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Application Deadline</p>
                  <p className="font-semibold">{accommodationData.applicationStatus.deadline}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Available Hostels */}
        <div>
          <h2 className="text-lg font-semibold mb-4">Available Hostels</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accommodationData.availableHostels.map((hostel) => (
              <Card key={hostel.id} className="border-border/50 overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Building2 size={48} className="text-primary/40" />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{hostel.name}</CardTitle>
                    <Badge variant="outline">{hostel.type}</Badge>
                  </div>
                  <CardDescription>{hostel.priceRange} / semester</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-1">
                    {hostel.roomTypes.map((type) => (
                      <Badge key={type} variant="secondary" className="text-xs">
                        {type}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {hostel.amenities.map((amenity) => (
                      <span key={amenity} className="text-xs text-muted-foreground flex items-center gap-1">
                        <CheckCircle size={12} className="text-green-500" />
                        {amenity}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-border/50">
                    <span className="text-sm">
                      <span className="font-semibold text-green-600">{hostel.availability}</span>
                      <span className="text-muted-foreground"> rooms available</span>
                    </span>
                    <Button size="sm">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Information */}
        <Card className="border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone size={20} className="text-primary" />
              Accommodation Office
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Location</p>
                  <p className="text-sm text-muted-foreground">Administration Block, Room 105</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-sm text-muted-foreground">+233 30 250 1234</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-sm text-muted-foreground">accommodation@htu.edu.gh</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Accommodation;
