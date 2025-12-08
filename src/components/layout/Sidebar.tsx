import {
  LayoutDashboard,
  BookOpen,
  Calendar,
  GraduationCap,
  FileText,
  CreditCard,
  Bell,
  Settings,
  LogOut,
  ChevronLeft,
  Menu,
  User,
  ScrollText,
  Briefcase,
  ClipboardList,
  Megaphone,
  Building2,
  Activity,
  KeyRound,
  X
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import userProfileImage from "@/assets/user-profile.png";
import { useIsMobile } from "@/hooks/use-mobile";

const navItems = [
  { title: "Dashboard", icon: LayoutDashboard, path: "/" },
  { title: "Bio Data", icon: User, path: "/bio-data" },
  { title: "Statement of Results", icon: ScrollText, path: "/statement-of-results" },
  { title: "My Courses", icon: BookOpen, path: "/courses" },
  { title: "Schedule", icon: Calendar, path: "/schedule" },
  { title: "Grades", icon: GraduationCap, path: "/grades" },
  { title: "Registration", icon: FileText, path: "/registration" },
  { title: "Graduation", icon: GraduationCap, path: "/graduation", badge: "New" },
  { title: "Industrial Attachment", icon: Briefcase, path: "/industrial-attachment" },
  { title: "Survey", icon: ClipboardList, path: "/survey" },
  { title: "Announcements", icon: Megaphone, path: "/announcements" },
  { title: "Accommodation", icon: Building2, path: "/accommodation" },
  { title: "Financial", icon: CreditCard, path: "/financial" },
];

const secondaryItems = [
  { title: "Activity Logs", icon: Activity, path: "/activity-logs" },
  { title: "Notifications", icon: Bell, path: "/notifications" },
  { title: "Reset Password", icon: KeyRound, path: "/reset-password" },
  { title: "Settings", icon: Settings, path: "/settings" },
];

function SidebarContent({ collapsed, setCollapsed, onNavigate }: {
  collapsed: boolean;
  setCollapsed?: (v: boolean) => void;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border shrink-0">
        {!collapsed && (
          <div className="flex items-center gap-3 animate-fade-in">
            <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <span className="text-sidebar-primary-foreground font-bold text-lg">H</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-sidebar-foreground">HTU</h1>
              <p className="text-xs text-sidebar-foreground/60">Student Portal</p>
            </div>
          </div>
        )}
        {collapsed && (
          <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center mx-auto">
            <span className="text-sidebar-primary-foreground font-bold text-lg">H</span>
          </div>
        )}
        {setCollapsed && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              "p-2 rounded-lg hover:bg-sidebar-accent transition-colors",
              collapsed && "mx-auto mt-2"
            )}
          >
            {collapsed ? <Menu size={20} /> : <ChevronLeft size={20} />}
          </button>
        )}
      </div>

      {/* Navigation - scrollable */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto min-h-0">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={cn("nav-item", collapsed && "justify-center px-2")}
              activeClassName="nav-item-active"
            >
              <item.icon size={20} className="shrink-0" />
              {!collapsed && (
                <span className="flex items-center gap-2">
                  {item.title}
                  {item.badge && (
                    <span className="px-1.5 py-0.5 text-[10px] font-semibold rounded bg-primary text-primary-foreground">
                      {item.badge}
                    </span>
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </div>

        <div className="my-4 border-t border-sidebar-border" />

        <div className="space-y-1">
          {secondaryItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={cn("nav-item", collapsed && "justify-center px-2")}
              activeClassName="nav-item-active"
            >
              <item.icon size={20} className="shrink-0" />
              {!collapsed && <span>{item.title}</span>}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* User Profile */}
      <div className="p-3 border-t border-sidebar-border shrink-0">
        <div className={cn(
          "flex items-center gap-3 p-2 rounded-lg hover:bg-sidebar-accent transition-colors cursor-pointer",
          collapsed && "justify-center"
        )}>
          <Avatar className="h-9 w-9 border-2 border-sidebar-primary/30">
            <AvatarImage src={userProfileImage} />
            <AvatarFallback className="bg-sidebar-accent text-sidebar-foreground">MN</AvatarFallback>
          </Avatar>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Moses Nyarko</p>
              <p className="text-xs text-sidebar-foreground/60 truncate">CS-2024-1234</p>
            </div>
          )}
          {!collapsed && (
            <button className="p-1.5 rounded hover:bg-sidebar-border transition-colors">
              <LogOut size={16} className="text-sidebar-foreground/60" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu size={24} />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="p-0 w-[280px] bg-sidebar text-sidebar-foreground border-sidebar-border flex flex-col h-full [&>button]:hidden">
        <div className="flex flex-col h-full overflow-hidden">
          {/* Close button */}
          <div className="absolute right-3 top-3 z-10">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-sidebar-foreground hover:bg-sidebar-accent"
              onClick={() => setOpen(false)}
            >
              <X size={18} />
            </Button>
          </div>
          <SidebarContent collapsed={false} onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const isMobile = useIsMobile();

  // Don't render the fixed sidebar on mobile
  if (isMobile) return null;

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 h-screen bg-sidebar text-sidebar-foreground transition-all duration-300 z-50 flex flex-col",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <SidebarContent collapsed={collapsed} setCollapsed={setCollapsed} />
    </aside>
  );
}

export function useSidebarWidth() {
  const isMobile = useIsMobile();
  const [collapsed] = useState(false);

  if (isMobile) return 0;
  return collapsed ? 80 : 256;
}
