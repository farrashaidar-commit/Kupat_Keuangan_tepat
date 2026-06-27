import { Plus, MoreVertical, CreditCard, Wallet as WalletIcon, PiggyBank, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/utils/cn";

const wallets = [
  {
    id: 1,
    name: "Main Debit Card",
    type: "Debit",
    balance: "$24,530.00",
    number: "**** 4291",
    color: "bg-primary",
    textColor: "text-white",
  },
  {
    id: 2,
    name: "Savings Account",
    type: "Savings",
    balance: "$84,200.00",
    number: "**** 8821",
    color: "bg-slate-900",
    textColor: "text-white",
  },
  {
    id: 3,
    name: "Credit Card",
    type: "Credit",
    balance: "$12,400.00",
    number: "**** 1102",
    color: "bg-indigo-600",
    textColor: "text-white",
  },
];

export function WalletsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Wallets</h1>
          <p className="text-muted-foreground">Manage your cards and bank accounts in one place.</p>
        </div>
        <Button className="rounded-2xl h-12 px-6 gap-2 shadow-lg shadow-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]">
          <Plus className="w-5 h-5" />
          <span>Add New Wallet</span>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {wallets.map((wallet) => (
          <Card key={wallet.id} className={cn("rounded-[32px] border-none overflow-hidden h-64 relative group cursor-pointer shadow-xl transition-all duration-300 hover:-translate-y-1", wallet.color)}>
            <CardContent className="p-8 flex flex-col h-full justify-between relative z-10">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <p className={cn("text-sm font-medium opacity-80", wallet.textColor)}>{wallet.type}</p>
                  <h3 className={cn("text-xl font-bold", wallet.textColor)}>{wallet.name}</h3>
                </div>
                <Button variant="ghost" size="icon" className={cn("rounded-full h-10 w-10 hover:bg-white/10", wallet.textColor)}>
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </div>

              <div className="space-y-6">
                <div className="space-y-1">
                  <p className={cn("text-xs font-medium uppercase tracking-widest opacity-60", wallet.textColor)}>Balance</p>
                  <h2 className={cn("text-3xl font-bold tracking-tight", wallet.textColor)}>{wallet.balance}</h2>
                </div>
                
                <div className="flex justify-between items-end">
                  <p className={cn("font-mono text-lg tracking-wider opacity-90", wallet.textColor)}>{wallet.number}</p>
                  <div className="w-12 h-8 bg-white/20 rounded-md backdrop-blur-sm" />
                </div>
              </div>
            </CardContent>
            
            {/* Glossy overlay effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-none" />
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-xl font-bold">Transaction History</h2>
          <Card className="rounded-[32px] border-none shadow-sm overflow-hidden">
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {[
                  { id: 1, type: "out", name: "Starbucks Coffee", category: "Food & Drink", amount: "-$12.50", date: "Today, 10:45 AM", icon: ArrowUpRight },
                  { id: 2, type: "in", name: "Transfer from Savings", category: "Transfer", amount: "+$500.00", date: "Yesterday, 4:20 PM", icon: ArrowDownLeft },
                  { id: 3, type: "out", name: "Amazon.com", category: "Shopping", amount: "-$84.20", date: "Jun 25, 2024", icon: ArrowUpRight },
                  { id: 4, type: "out", name: "Netflix Subscription", category: "Entertainment", amount: "-$15.99", date: "Jun 24, 2024", icon: ArrowUpRight },
                ].map((item) => (
                  <div key={item.id} className="flex items-center gap-4 p-5 hover:bg-muted/50 transition-colors">
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center",
                      item.type === "in" ? "bg-emerald-500/10 text-emerald-600" : "bg-rose-500/10 text-rose-600"
                    )}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[15px] font-semibold">{item.name}</p>
                      <p className="text-xs text-muted-foreground">{item.category} • {item.date}</p>
                    </div>
                    <div className={cn(
                      "text-[15px] font-bold",
                      item.type === "in" ? "text-emerald-500" : "text-foreground"
                    )}>
                      {item.amount}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold">Wallet Analytics</h2>
          <Card className="rounded-[32px] border-none shadow-sm p-6 space-y-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Highest Spending</p>
              <div className="flex items-center justify-between">
                <h4 className="font-bold">Electronics</h4>
                <span className="text-sm font-semibold text-rose-500">$2,400.00</span>
              </div>
              <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-rose-500 w-[65%]" />
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Most Used Wallet</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold">Main Debit Card</p>
                  <p className="text-xs text-muted-foreground">72% of transactions</p>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full rounded-2xl h-12 border-primary/20 text-primary hover:bg-primary/5 hover:text-primary">
              View Detailed Analytics
            </Button>
          </Card>
          
          <Card className="rounded-[32px] border-none bg-primary text-white p-6 shadow-lg shadow-primary/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <PiggyBank className="w-6 h-6" />
              </div>
              <h3 className="font-bold">Optimization Tip</h3>
            </div>
            <p className="text-sm opacity-90 leading-relaxed">
              You could save up to $120/month by switching your savings to our High-Yield account.
            </p>
            <Button className="w-full mt-6 bg-white text-primary hover:bg-white/90 rounded-xl h-10">
              Upgrade Now
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
