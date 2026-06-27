import { Search, Bell, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface NavbarProps {
  onOpenMobileMenu?: () => void;
}

export function Navbar({ onOpenMobileMenu }: NavbarProps) {
  return (
    <header className="h-16 border-b bg-card/80 backdrop-blur-md sticky top-0 z-40 w-full">
      <div className="h-full px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onOpenMobileMenu}
          >
            <Menu className="w-5 h-5" />
          </Button>
          
          <div className="relative hidden md:flex items-center">
            <Search className="absolute left-3 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search anything..."
              className="pl-10 pr-4 py-2 bg-muted/50 border-none rounded-xl text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none w-64 lg:w-80"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="relative text-muted-foreground rounded-xl">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-destructive rounded-full border-2 border-card" />
          </Button>
          
          <div className="h-8 w-px bg-border mx-1" />
          
          <div className="flex items-center gap-3 pl-1">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold leading-none">Farid Aidar</p>
              <p className="text-xs text-muted-foreground mt-1">Premium Member</p>
            </div>
            <Avatar className="w-9 h-9 border-2 border-primary/10">
              <AvatarFallback className="bg-primary/10 text-primary font-bold">FA</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
}
