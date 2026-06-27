import { 
  Bell, 
  Check, 
  Trash2, 
  Info, 
  AlertCircle,
  TrendingUp,
  Wallet,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/utils/cn";
import { Badge } from "@/components/ui/badge";

const notifications = [
  { id: 1, title: "Budget Warning", message: "You've spent 92% of your Food & Drink budget for June.", icon: AlertCircle, color: "text-orange-500", bg: "bg-orange-500/10", time: "2 hours ago", isRead: false },
  { id: 2, title: "New Deposit", message: "Successfully received a transfer of $8,500.00 from Upwork.", icon: Wallet, color: "text-emerald-500", bg: "bg-emerald-500/10", time: "5 hours ago", isRead: false },
  { id: 3, title: "Savings Goal Milestone", message: "Congratulations! You've reached 25% of your 'New Tesla' goal.", icon: TrendingUp, color: "text-primary", bg: "bg-primary/10", time: "Yesterday", isRead: true },
  { id: 4, title: "Subscription Renewal", message: "Your Netflix subscription will renew in 3 days ($15.99).", icon: Calendar, color: "text-blue-500", bg: "bg-blue-500/10", time: "2 days ago", isRead: true },
  { id: 5, title: "Security Alert", message: "A new login was detected from a Chrome browser on Windows.", icon: Info, color: "text-slate-500", bg: "bg-slate-500/10", time: "3 days ago", isRead: true },
];

export function NotificationsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground">Stay updated on your financial activities and alerts.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-2xl h-12 gap-2 border-primary/20 text-primary">
            <Check className="w-5 h-5" />
            <span>Mark all as read</span>
          </Button>
          <Button variant="ghost" className="rounded-2xl h-12 px-6 gap-2 text-rose-500 hover:bg-rose-500/10">
            <Trash2 className="w-5 h-5" />
            <span>Clear All</span>
          </Button>
        </div>
      </div>

      <Card className="rounded-[32px] border-none shadow-sm overflow-hidden bg-card">
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {notifications.map((note) => (
              <div key={note.id} className={cn(
                "flex items-start gap-4 p-6 transition-colors group relative",
                note.isRead ? "opacity-60" : "bg-primary/5"
              )}>
                {!note.isRead && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />
                )}
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0", note.bg, note.color)}>
                  <note.icon className="w-6 h-6" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-[15px]">{note.title}</h4>
                    <span className="text-xs text-muted-foreground">{note.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {note.message}
                  </p>
                </div>
                {!note.isRead && (
                  <Button variant="ghost" size="icon" className="rounded-xl h-8 w-8 text-primary opacity-0 group-hover:opacity-100">
                    <Check className="w-4 h-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-center">
        <Button variant="outline" className="rounded-2xl h-11 border-none bg-muted max-w-xs w-full text-muted-foreground">
          Load More Notifications
        </Button>
      </div>
    </div>
  );
}
