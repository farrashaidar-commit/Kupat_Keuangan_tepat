import { 
  Plus, 
  Target, 
  TrendingUp, 
  Calendar,
  MoreVertical,
  ChevronRight,
  ShieldCheck,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/utils/cn";
import { Badge } from "@/components/ui/badge";

const goals = [
  { 
    id: 1, 
    name: "New Tesla Model 3", 
    saved: "$12,400.00", 
    target: "$45,000.00", 
    deadline: "Dec 30, 2025",
    color: "bg-primary",
    icon: Zap 
  },
  { 
    id: 2, 
    name: "Japan Vacation", 
    saved: "$4,500.00", 
    target: "$6,000.00", 
    deadline: "Sep 15, 2024",
    color: "bg-indigo-500",
    icon: ShieldCheck 
  },
  { 
    id: 3, 
    name: "Emergency Fund", 
    saved: "$15,000.00", 
    target: "$20,000.00", 
    deadline: "Ongoing",
    color: "bg-emerald-500",
    icon: TrendingUp 
  },
];

export function SavingsGoalsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Savings Goals</h1>
          <p className="text-muted-foreground">Track and manage your long-term financial milestones.</p>
        </div>
        <Button className="rounded-2xl h-12 px-6 gap-2 shadow-lg shadow-primary/20">
          <Plus className="w-5 h-5" />
          <span>New Goal</span>
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {goals.map((goal) => {
          const savedVal = parseFloat(goal.saved.replace(/[$,]/g, ""));
          const targetVal = parseFloat(goal.target.replace(/[$,]/g, ""));
          const percentage = (savedVal / targetVal) * 100;
          
          return (
            <Card key={goal.id} className="rounded-[40px] border-none shadow-sm overflow-hidden p-2">
              <CardContent className="p-6 space-y-8">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-14 h-14 rounded-[20px] flex items-center justify-center text-white shadow-lg shadow-primary/10", goal.color)}>
                      <goal.icon className="w-7 h-7" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{goal.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <Calendar className="w-4 h-4" />
                        <span>Deadline: {goal.deadline}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full h-10 w-10">
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div className="space-y-1">
                      <p className="text-3xl font-bold tracking-tight">{goal.saved}</p>
                      <p className="text-sm font-medium text-muted-foreground">Saved of {goal.target}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary">{percentage.toFixed(0)}%</p>
                      <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest leading-none">Complete</p>
                    </div>
                  </div>
                  <Progress value={percentage} className="h-4 rounded-full bg-muted/50" />
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-card bg-muted flex items-center justify-center text-[10px] font-bold">
                        FA
                      </div>
                    ))}
                    <div className="w-8 h-8 rounded-full border-2 border-card bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">
                      +2
                    </div>
                  </div>
                  <Button variant="outline" className="rounded-xl h-10 border-primary/20 text-primary hover:bg-primary/5 hover:text-primary gap-2">
                    <span>Deposit Funds</span>
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
        
        <Card className="rounded-[40px] border-2 border-dashed border-muted-foreground/20 bg-muted/5 flex items-center justify-center min-h-[300px] group cursor-pointer hover:bg-muted/10 transition-all">
          <div className="flex flex-col items-center gap-4 text-center p-8">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-muted-foreground group-hover:scale-110 transition-transform">
              <Plus className="w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-bold text-muted-foreground">Add New Goal</h3>
              <p className="text-sm text-muted-foreground max-w-[240px]">Plan your next big purchase or financial milestone.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
