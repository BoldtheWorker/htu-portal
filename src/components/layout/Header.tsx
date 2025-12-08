import { Bell, Search, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { MobileSidebar } from "./Sidebar";
export function Header() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="h-16 bg-card border-b border-border px-6 flex items-center justify-between sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <MobileSidebar />
        <div>
          <h2 className="text-xl font-semibold text-foreground">Welcome back, Moses!</h2>
          <p className="text-sm text-muted-foreground">{currentDate}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            placeholder="Search courses, grades..."
            className="pl-10 w-64 bg-muted/50 border-border focus:bg-card"
          />
        </div>

        {/* Messages */}
        <Button variant="ghost" size="icon" className="relative">
          <MessageSquare size={20} className="text-muted-foreground" />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-accent text-accent-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
            3
          </span>
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell size={20} className="text-muted-foreground" />
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
            5
          </span>
        </Button>

        {/* Semester Badge */}
        <Badge variant="outline" className="hidden sm:flex bg-primary/5 text-primary border-primary/20 px-3 py-1">
          Fall 2024
        </Badge>
      </div>
    </header>
  );
}
