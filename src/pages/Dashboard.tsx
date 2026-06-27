import { 
  Wallet, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  Target, 
  CreditCard,
  Plus
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import { motion } from "framer-motion";

export function Dashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Overview</h1>
          <p className="text-muted-foreground">Welcome back, Farid. Your financial health is looking great! 🚀</p>
        </div>
        <Button className="rounded-2xl h-12 px-6 gap-2 shadow-lg shadow-primary/20">
          <Plus className="w-5 h-5" />
          <span>New Transaction</span>
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          title="Total Balance" 
          value="$128,430.00" 
          description="Across 4 wallets"
          icon={Wallet}
          trend={{ value: "12.5", isPositive: true }}
        />
        <StatCard 
          title="Monthly Income" 
          value="$12,500.00" 
          description="Received this month"
          icon={TrendingUp}
          trend={{ value: "8.2", isPositive: true }}
        />
        <StatCard 
          title="Monthly Expenses" 
          value="$4,230.50" 
          description="Spent this month"
          icon={TrendingDown}
          trend={{ value: "2.4", isPositive: false }}
        />
        <StatCard 
          title="Net Cash Flow" 
          value="+$8,269.50" 
          description="Savings potential"
          icon={Zap}
          trend={{ value: "15.0", isPositive: true }}
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-7">
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Monthly Trend</h2>
            <Button variant="outline" size="sm" className="rounded-xl">Report</Button>
          </div>
          <div className="bg-card border rounded-[32px] shadow-sm h-[350px] flex items-center justify-center text-muted-foreground">
            Chart Implementation Coming Soon...
          </div>
        </div>
        
        <div className="lg:col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent Transactions</h2>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/10 rounded-xl">View All</Button>
          </div>
          <div className="bg-card border rounded-[32px] shadow-sm p-2">
            {[
              { id: 1, name: "Apple Store", category: "Technology", amount: "-$1,299.00", date: "Jun 24, 2024", icon: CreditCard },
              { id: 2, name: "Weekly Groceries", category: "Food & Drink", amount: "-$154.20", date: "Jun 23, 2024", icon: CreditCard },
              { id: 3, name: "Salary Deposit", category: "Income", amount: "+$8,500.00", date: "Jun 15, 2024", icon: CreditCard },
            ].map((tx) => (
              <div key={tx.id} className="flex items-center gap-4 p-4 hover:bg-muted/50 rounded-2xl transition-colors cursor-pointer group">
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-card">
                  <tx.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{tx.name}</p>
                  <p className="text-xs text-muted-foreground">{tx.category} • {tx.date}</p>
                </div>
                <div className={cn(
                  "text-sm font-bold",
                  tx.amount.startsWith("+") ? "text-emerald-500" : "text-foreground"
                )}>
                  {tx.amount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
