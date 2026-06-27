import { 
  Search, 
  Filter, 
  Download, 
  ArrowUpRight, 
  ArrowDownLeft,
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Coffee,
  Globe,
  Smartphone,
  Car,
  Home
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/utils/cn";
import { Badge } from "@/components/ui/badge";

const transactions = [
  { id: 1, name: "Apple Store", category: "Technology", amount: "-$1,299.00", date: "Jun 24, 2024", status: "Completed", icon: Smartphone },
  { id: 2, name: "Starbucks Coffee", category: "Food & Drink", amount: "-$12.50", date: "Jun 24, 2024", status: "Completed", icon: Coffee },
  { id: 3, name: "Amazon.com", category: "Shopping", amount: "-$84.20", date: "Jun 23, 2024", status: "Completed", icon: ShoppingBag },
  { id: 4, name: "Rent July 2024", category: "Housing", amount: "-$2,400.00", date: "Jun 22, 2024", status: "Pending", icon: Home },
  { id: 5, name: "Salary Deposit", category: "Income", amount: "+$8,500.00", date: "Jun 15, 2024", status: "Completed", icon: Globe },
  { id: 6, name: "Uber Ride", category: "Transport", amount: "-$24.50", date: "Jun 14, 2024", status: "Completed", icon: Car },
  { id: 7, name: "Netflix Subscription", category: "Entertainment", amount: "-$15.99", date: "Jun 12, 2024", status: "Completed", icon: Smartphone },
  { id: 8, name: "Initial Deposit", category: "Income", amount: "+$5,000.00", date: "Jun 01, 2024", status: "Completed", icon: Globe },
];

export function TransactionsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Transactions</h1>
          <p className="text-muted-foreground">Detailed history of your financial activities.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-2xl h-12 gap-2 border-primary/20 text-primary hover:bg-primary/5">
            <Download className="w-5 h-5" />
            <span>Export CSV</span>
          </Button>
          <Button className="rounded-2xl h-12 px-6 gap-2 shadow-lg shadow-primary/20">
            <span>Add Transaction</span>
          </Button>
        </div>
      </div>

      <Card className="rounded-[32px] border-none shadow-sm overflow-hidden bg-card">
        <CardContent className="p-0">
          <div className="p-6 border-b flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search transactions..." 
                className="pl-10 h-11 rounded-xl bg-muted/50 border-none focus-visible:ring-primary/20"
              />
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" className="rounded-xl h-11 gap-2 border-none bg-muted/50">
                <Filter className="w-4 h-4" />
                <span>Filters</span>
              </Button>
              <select className="h-11 px-4 rounded-xl bg-muted/50 border-none text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20">
                <option>Last 30 Days</option>
                <option>Last 90 Days</option>
                <option>This Year</option>
                <option>All Time</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b bg-muted/20">
                  <th className="px-6 py-4 text-xs uppercase font-bold text-muted-foreground tracking-wider">Transaction</th>
                  <th className="px-6 py-4 text-xs uppercase font-bold text-muted-foreground tracking-wider">Category</th>
                  <th className="px-6 py-4 text-xs uppercase font-bold text-muted-foreground tracking-wider text-right">Amount</th>
                  <th className="px-6 py-4 text-xs uppercase font-bold text-muted-foreground tracking-wider">Date</th>
                  <th className="px-6 py-4 text-xs uppercase font-bold text-muted-foreground tracking-wider text-center">Status</th>
                  <th className="px-6 py-4 text-xs uppercase font-bold text-muted-foreground tracking-wider w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-muted/30 transition-colors group cursor-pointer">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-card">
                          <tx.icon className="w-5 h-5" />
                        </div>
                        <p className="font-semibold">{tx.name}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{tx.category}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className={cn(
                        "font-bold",
                        tx.amount.startsWith("+") ? "text-emerald-500" : "text-foreground"
                      )}>
                        {tx.amount}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-muted-foreground">{tx.date}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <Badge variant={tx.status === "Completed" ? "default" : "secondary"} className="rounded-lg px-2 py-0.5 text-[10px]">
                        {tx.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <Button variant="ghost" size="icon" className="rounded-xl h-8 w-8 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-6 border-t flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Showing 1-8 of 128 transactions</p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="rounded-xl h-10 w-10 border-none bg-muted/50 disabled:opacity-50" disabled>
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex items-center gap-1">
                {[1, 2, 3, "...", 16].map((p, i) => (
                  <Button 
                    key={i} 
                    variant={p === 1 ? "default" : "ghost"} 
                    className={cn("w-10 h-10 rounded-xl font-medium", p === 1 ? "shadow-md shadow-primary/20" : "text-muted-foreground")}
                  >
                    {p}
                  </Button>
                ))}
              </div>
              <Button variant="outline" size="icon" className="rounded-xl h-10 w-10 border-none bg-muted/50">
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
