import { 
  BarChart3, 
  PieChart, 
  TrendingUp, 
  Calendar,
  Filter,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  CalendarDays
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/utils/cn";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AnalyticsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">Deep insights into your spending habits and financial growth.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-2xl h-12 gap-2 border-primary/20 text-primary">
            <CalendarDays className="w-5 h-5" />
            <span>June 2024</span>
          </Button>
          <Button className="rounded-2xl h-12 px-6 gap-2 shadow-lg shadow-primary/20">
            <Download className="w-5 h-5" />
            <span>Export Report</span>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="spending" className="space-y-8">
        <TabsList className="bg-muted/50 p-1 rounded-2xl h-14 w-full max-w-md">
          <TabsTrigger value="spending" className="rounded-xl h-12 data-[state=active]:shadow-sm">Spending</TabsTrigger>
          <TabsTrigger value="income" className="rounded-xl h-12 data-[state=active]:shadow-sm">Income</TabsTrigger>
          <TabsTrigger value="networth" className="rounded-xl h-12 data-[state=active]:shadow-sm">Net Worth</TabsTrigger>
        </TabsList>

        <TabsContent value="spending" className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="rounded-[32px] border-none shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <BarChart3 className="w-5 h-5" />
                <span className="text-sm font-medium">Daily Avg Spending</span>
              </div>
              <h3 className="text-3xl font-bold">$142.50</h3>
              <div className="flex items-center gap-2 text-emerald-500 text-sm font-bold">
                <TrendingUp className="w-4 h-4 rotate-180" />
                <span>-12% from last month</span>
              </div>
            </Card>
            
            <Card className="rounded-[32px] border-none shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <PieChart className="w-5 h-5" />
                <span className="text-sm font-medium">Largest Category</span>
              </div>
              <h3 className="text-3xl font-bold">Housing</h3>
              <p className="text-sm text-muted-foreground">32% of total expenses</p>
            </Card>

            <Card className="rounded-[32px] border-none shadow-sm p-6 space-y-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <TrendingUp className="w-5 h-5" />
                <span className="text-sm font-medium">Projected End Balance</span>
              </div>
              <h3 className="text-3xl font-bold">$132,450.00</h3>
              <Badge className="bg-emerald-500/10 text-emerald-600 border-none px-2 py-0.5">On Track</Badge>
            </Card>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="rounded-[40px] border-none shadow-sm p-8 h-[450px] flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-muted">
              <div className="space-y-4 text-center">
                <BarChart3 className="w-12 h-12 mx-auto opacity-20" />
                <p>Spending Over Time Chart (Recharts)</p>
              </div>
            </Card>
            <Card className="rounded-[40px] border-none shadow-sm p-8 h-[450px] flex flex-col items-center justify-center text-muted-foreground border-2 border-dashed border-muted">
              <div className="space-y-4 text-center">
                <PieChart className="w-12 h-12 mx-auto opacity-20" />
                <p>Category Distribution Chart (Recharts)</p>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
