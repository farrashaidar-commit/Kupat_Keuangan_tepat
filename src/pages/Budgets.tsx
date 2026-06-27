import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal,
  ChevronRight,
  TrendingDown,
  AlertTriangle,
  CheckCircle2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/utils/cn";
import { Badge } from "@/components/ui/badge";

const budgets = [
  { id: 1, name: "Entertainment", spent: "$150.99", limit: "$300.00", color: "bg-purple-500", status: "Healthy" },
  { id: 2, name: "Food & Drink", spent: "$1,250.50", limit: "$1,500.00", color: "bg-orange-500", status: "Warning" },
  { id: 3, name: "Technology", spent: "$3,420.00", limit: "$4,000.00", color: "bg-blue-500", status: "Healthy" },
  { id: 4, name: "Shopping", spent: "$980.20", limit: "$1,000.00", color: "bg-pink-500", status: "Critical" },
  { id: 5, name: "Transport", spent: "$420.50", limit: "$500.00", color: "bg-indigo-500", status: "Healthy" },
];

export function BudgetsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Budgets</h1>
          <p className="text-muted-foreground">Set and track monthly limits for your expense categories.</p>
        </div>
        <Button className="rounded-2xl h-12 px-6 gap-2 shadow-lg shadow-primary/20">
          <Plus className="w-5 h-5" />
          <span>Create Budget</span>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-1 rounded-[32px] border-none bg-primary text-white p-6 shadow-xl shadow-primary/20 flex flex-col justify-between h-64">
          <div className="space-y-4">
            <h3 className="text-lg font-medium opacity-80">Total Monthly Budget</h3>
            <h2 className="text-4xl font-bold">$7,300.00</h2>
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <p className="text-sm">Spent: $6,222.19</p>
              <p className="text-sm font-bold">85%</p>
            </div>
            <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
              <div className="h-full bg-white w-[85%]" />
            </div>
          </div>
        </Card>

        <Card className="md:col-span-2 rounded-[32px] border-none shadow-sm p-6 flex flex-col justify-between h-64 overflow-hidden relative">
          <div className="flex justify-between items-start relative z-10">
            <div className="space-y-1">
              <CardTitle>Budget Health</CardTitle>
              <CardDescription>Most of your budgets are currently healthy.</CardDescription>
            </div>
            <Badge className="rounded-xl px-3 py-1 bg-emerald-500/10 text-emerald-600 border-none">On Track</Badge>
          </div>
          
          <div className="flex gap-4 relative z-10">
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2 text-emerald-500">
                <CheckCircle2 className="w-4 h-4" />
                <span className="text-sm font-bold">3 Healthy</span>
              </div>
              <div className="flex items-center gap-2 text-orange-500">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm font-bold">1 Warning</span>
              </div>
              <div className="flex items-center gap-2 text-rose-500">
                <TrendingDown className="w-4 h-4" />
                <span className="text-sm font-bold">1 Over Limit</span>
              </div>
            </div>
            <div className="w-32 h-32 flex items-center justify-center p-4">
               {/* Circular Progress Placeholder */}
               <div className="w-full h-full rounded-full border-[10px] border-primary/10 border-t-primary rotate-45" />
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Performance</h2>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="rounded-xl"><Search className="w-5 h-5" /></Button>
            <Button variant="ghost" size="icon" className="rounded-xl"><Filter className="w-5 h-5" /></Button>
          </div>
        </div>

        <div className="grid gap-6">
          {budgets.map((budget) => {
            const spentVal = parseFloat(budget.spent.replace(/[$,]/g, ""));
            const limitVal = parseFloat(budget.limit.replace(/[$,]/g, ""));
            const percentage = (spentVal / limitVal) * 100;
            
            return (
              <Card key={budget.id} className="rounded-[28px] border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer overflow-hidden">
                <CardContent className="p-0">
                  <div className="p-6 flex flex-col md:flex-row md:items-center gap-6">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className={cn("w-3 h-10 rounded-full", budget.color)} />
                          <div>
                            <h3 className="text-lg font-bold">{budget.name}</h3>
                            <p className="text-sm text-muted-foreground">{percentage.toFixed(0)}% of limit used</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold">{budget.spent} <span className="text-sm font-medium text-muted-foreground">/ {budget.limit}</span></p>
                        </div>
                      </div>
                      <Progress 
                        value={percentage} 
                        className={cn(
                          "h-2.5 rounded-full", 
                          percentage > 90 ? "[&>div]:bg-rose-500" : percentage > 75 ? "[&>div]:bg-orange-500" : ""
                        )} 
                      />
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-px bg-border hidden md:block" />
                      <div className="flex flex-col items-center min-w-[80px]">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Status</p>
                        <Badge 
                          variant={budget.status === "Healthy" ? "default" : budget.status === "Warning" ? "secondary" : "destructive"}
                          className="rounded-lg"
                        >
                          {budget.status}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10">
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
