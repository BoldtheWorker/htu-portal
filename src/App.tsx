import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Courses from "./pages/Courses";
import Schedule from "./pages/Schedule";
import Grades from "./pages/Grades";
import Registration from "./pages/Registration";
import Financial from "./pages/Financial";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import BioData from "./pages/BioData";
import StatementOfResults from "./pages/StatementOfResults";
import Graduation from "./pages/Graduation";
import IndustrialAttachment from "./pages/IndustrialAttachment";
import Survey from "./pages/Survey";
import Announcements from "./pages/Announcements";
import Accommodation from "./pages/Accommodation";
import ActivityLogs from "./pages/ActivityLogs";
import ResetPassword from "./pages/ResetPassword";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/bio-data" element={<BioData />} />
          <Route path="/statement-of-results" element={<StatementOfResults />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/grades" element={<Grades />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/graduation" element={<Graduation />} />
          <Route path="/industrial-attachment" element={<IndustrialAttachment />} />
          <Route path="/survey" element={<Survey />} />
          <Route path="/announcements" element={<Announcements />} />
          <Route path="/accommodation" element={<Accommodation />} />
          <Route path="/financial" element={<Financial />} />
          <Route path="/activity-logs" element={<ActivityLogs />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
