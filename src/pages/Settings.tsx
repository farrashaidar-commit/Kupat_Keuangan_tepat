import { 
  Bell, 
  Shield, 
  Lock, 
  Globe, 
  Eye, 
  Moon,
  Smartphone,
  ChevronRight,
  LogOut
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export function SettingsPage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <div className="space-y-1">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and application configuration.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <nav className="flex flex-col gap-2 sticky top-24">
            <Button variant="secondary" className="justify-start h-12 rounded-xl px-4 gap-3 bg-primary/10 text-primary hover:bg-primary/10">
              <Globe className="w-5 h-5" />
              <span className="font-bold">General</span>
            </Button>
            <Button variant="ghost" className="justify-start h-12 rounded-xl px-4 gap-3">
              <Shield className="w-5 h-5" />
              <span>Privacy & Security</span>
            </Button>
            <Button variant="ghost" className="justify-start h-12 rounded-xl px-4 gap-3">
              <Bell className="w-5 h-5" />
              <span>Notifications</span>
            </Button>
            <Button variant="ghost" className="justify-start h-12 rounded-xl px-4 gap-3 text-rose-500 hover:text-rose-500 hover:bg-rose-500/10">
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </Button>
          </nav>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <Card className="rounded-[40px] border-none shadow-sm p-8">
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-xl">Appearance</CardTitle>
              <CardDescription>Customize how Kupat looks on your device.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                    <Moon className="w-5 h-5" />
                  </div>
                  <div>
                    <Label className="text-base font-bold">Dark Mode</Label>
                    <p className="text-sm text-muted-foreground">Toggle between light and dark themes.</p>
                  </div>
                </div>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <Label className="text-base font-bold">Native Animations</Label>
                    <p className="text-sm text-muted-foreground">Use high-performance system transitions.</p>
                  </div>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-[40px] border-none shadow-sm p-8">
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-xl">Notification Preferences</CardTitle>
              <CardDescription>Choose which alerts you want to receive.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 space-y-6">
              {[
                { title: "Weekly Reports", desc: "Summary of your spending every Monday." },
                { title: "Budget Alerts", desc: "Notifications when budgets reach 80% and 100%." },
                { title: "Price Tracking", desc: "Alerts for price drops in your wishlist items." },
                { title: "Security Alerts", desc: "Important updates regarding your account security." },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div>
                    <Label className="text-base font-bold">{item.title}</Label>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                  <Switch defaultChecked={i % 2 === 0} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="rounded-[40px] border-none shadow-sm p-8 border-2 border-rose-500/10">
            <CardHeader className="p-0 mb-6">
              <CardTitle className="text-xl text-rose-500">Danger Zone</CardTitle>
              <CardDescription>Permanently delete your account and all associated data.</CardDescription>
            </CardHeader>
            <Button variant="outline" className="rounded-xl h-12 text-rose-500 border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all">
              Delete Account
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
