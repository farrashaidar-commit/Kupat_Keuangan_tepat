import { 
  Plus, 
  MoreVertical, 
  ShoppingBag, 
  Coffee, 
  Globe, 
  Smartphone, 
  Car, 
  Home,
  Music,
  Heart,
  Utensils,
  Plane
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/utils/cn";

const categories = [
  { id: 1, name: "Technology", icon: Smartphone, count: 24, spent: "$3,420.00", limit: "$4,000.00", color: "text-blue-500", bg: "bg-blue-500/10" },
  { id: 2, name: "Food & Drink", icon: Coffee, count: 56, spent: "$1,250.50", limit: "$1,500.00", color: "text-orange-500", bg: "bg-orange-500/10" },
  { id: 3, name: "Shopping", icon: ShoppingBag, count: 18, spent: "$840.20", limit: "$1,000.00", color: "text-pink-500", bg: "bg-pink-500/10" },
  { id: 4, name: "Housing", icon: Home, count: 4, spent: "$2,400.00", limit: "$2,500.00", color: "text-emerald-500", bg: "bg-emerald-500/10" },
  { id: 5, name: "Income", icon: Globe, count: 12, spent: "+$12,500.00", limit: null, color: "text-primary", bg: "bg-primary/10" },
  { id: 6, name: "Transport", icon: Car, count: 32, spent: "$420.50", limit: "$500.00", color: "text-indigo-500", bg: "bg-indigo-500/10" },
  { id: 7, name: "Entertainment", icon: Music, count: 15, spent: "$150.99", limit: "$300.00", color: "text-purple-500", bg: "bg-purple-500/10" },
  { id: 8, name: "Health", icon: Heart, count: 8, spent: "$240.00", limit: "$500.00", color: "text-rose-500", bg: "bg-rose-500/10" },
];

export function CategoriesPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
          <p className="text-muted-foreground">Manage and track your spending by category.</p>
        </div>
        <Button className="rounded-2xl h-12 px-6 gap-2 shadow-lg shadow-primary/20">
          <Plus className="w-5 h-5" />
          <span>New Category</span>
        </Button>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {categories.map((cat) => {
          const spentVal = parseFloat(cat.spent.replace(/[+$,]/g, ""));
          const limitVal = cat.limit ? parseFloat(cat.limit.replace(/[$,]/g, "")) : 0;
          const percentage = limitVal > 0 ? (spentVal / limitVal) * 100 : 0;
          
          return (
            <Card key={cat.id} className="rounded-[32px] border-none shadow-sm hover:shadow-md transition-all group cursor-pointer">
              <CardContent className="p-6 space-y-6">
                <div className="flex items-center justify-between">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center", cat.bg, cat.color)}>
                    <cat.icon className="w-6 h-6" />
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full h-10 w-10 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </div>
                
                <div className="space-y-1">
                  <h3 className="text-lg font-bold">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground">{cat.count} transactions</p>
                </div>

                <div className="space-y-2 pt-2">
                  <div className="flex justify-between items-end">
                    <p className="text-lg font-bold">{cat.spent}</p>
                    {cat.limit && <p className="text-xs text-muted-foreground">Limit: {cat.limit}</p>}
                  </div>
                  {cat.limit && (
                    <Progress value={percentage} className={cn("h-2 rounded-full", percentage > 90 ? "bg-rose-500/20" : "")} />
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
