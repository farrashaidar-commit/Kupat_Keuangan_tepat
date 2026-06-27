import { 
  FileText, 
  Download, 
  Calendar,
  ChevronRight,
  FileCheck,
  FileSearch,
  ArrowUpRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const reports = [
  { id: 1, name: "June 2024 Financial Statement", type: "Monthly", date: "Jul 01, 2024", size: "1.2 MB", status: "Generated" },
  { id: 2, name: "Q2 2024 Tax Summary", type: "Quarterly", date: "Jun 30, 2024", size: "2.4 MB", status: "Generated" },
  { id: 3, name: "Annual Spending Review 2023", type: "Annual", date: "Jan 05, 2024", size: "4.8 MB", status: "Archived" },
  { id: 4, name: "May 2024 Financial Statement", type: "Monthly", date: "Jun 01, 2024", size: "1.1 MB", status: "Generated" },
];

export function ReportsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">Download and manage your financial statements and tax documents.</p>
        </div>
        <Button className="rounded-2xl h-12 px-6 gap-2 shadow-lg shadow-primary/20">
          <FileCheck className="w-5 h-5" />
          <span>Generate New Report</span>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="rounded-[32px] border-none shadow-sm p-6 bg-primary text-white space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <FileSearch className="w-6 h-6" />
            </div>
            <h3 className="font-bold">Automated Reports</h3>
          </div>
          <p className="text-sm opacity-90 leading-relaxed">
            Your monthly statements are automatically generated on the 1st of every month.
          </p>
          <div className="pt-2">
            <Button className="w-full bg-white text-primary hover:bg-white/90 rounded-xl h-10">
              Settings
            </Button>
          </div>
        </Card>

        <Card className="rounded-[32px] border-none shadow-sm p-6 space-y-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">Next Report Generation</h3>
            <Badge variant="outline" className="rounded-lg border-primary/20 text-primary">In 3 Days</Badge>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex-1 space-y-2">
              <p className="text-sm text-muted-foreground">Current Period progress</p>
              <div className="w-full h-2 bg-muted rounded-full">
                <div className="h-full bg-primary w-[92%]" />
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">92%</p>
            </div>
          </div>
        </Card>
      </div>

      <Card className="rounded-[32px] border-none shadow-sm overflow-hidden bg-card">
        <CardContent className="p-0">
          <div className="divide-y divide-border">
            {reports.map((report) => (
              <div key={report.id} className="flex items-center gap-4 p-6 hover:bg-muted/30 transition-colors group">
                <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground group-hover:bg-card group-hover:text-primary transition-all">
                  <FileText className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-[15px]">{report.name}</h4>
                  <p className="text-sm text-muted-foreground">{report.type} • {report.date} • {report.size}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={report.status === "Generated" ? "default" : "secondary"} className="rounded-lg hidden sm:flex">
                    {report.status}
                  </Badge>
                  <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 text-muted-foreground hover:text-primary">
                    <Download className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 text-muted-foreground">
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
