import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Camera, 
  Shield, 
  CreditCard,
  Edit2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ProfilePage() {
  return (
    <div className="space-y-10 animate-in fade-in duration-500 text-foreground">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
        <Button className="rounded-2xl h-12 px-6 gap-2 shadow-lg shadow-primary/20">
          <Edit2 className="w-5 h-5" />
          <span>Edit Profile</span>
        </Button>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        <div className="lg:col-span-1 space-y-8">
          <Card className="rounded-[40px] border-none shadow-sm overflow-hidden p-8 text-center space-y-6">
            <div className="relative inline-block mx-auto">
              <Avatar className="w-32 h-32 border-4 border-primary/10 mx-auto">
                <AvatarFallback className="bg-primary/10 text-primary text-3xl font-bold">FA</AvatarFallback>
              </Avatar>
              <Button size="icon" className="absolute bottom-1 right-1 h-8 w-8 rounded-full border shadow-sm">
                <Camera className="w-4 h-4" />
              </Button>
            </div>
            <div className="space-y-1">
              <h2 className="text-2xl font-bold">Farid Aidar</h2>
              <p className="text-muted-foreground font-medium">@farrashaidar</p>
            </div>
            <div className="pt-4 flex flex-col gap-2">
              <Badge className="bg-primary/10 text-primary border-none rounded-xl h-8 justify-center">Premium Member</Badge>
              <p className="text-xs text-muted-foreground">Joined June 2024</p>
            </div>
          </Card>

          <Card className="rounded-[32px] border-none shadow-sm p-6 space-y-4">
            <h3 className="font-bold flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" />
              Account Verification
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-sm font-medium">Email Verified</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-sm font-medium">Identity Verified</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-slate-300" />
                <span className="text-sm font-medium text-muted-foreground">Phone Unverified</span>
              </div>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-3 space-y-8">
          <Card className="rounded-[40px] border-none shadow-sm p-8">
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-xl">Personal Information</CardTitle>
              <CardDescription>Update your personal details and account settings.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 grid gap-8 md:grid-cols-2">
              <div className="space-y-2">
                <Label>First Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input defaultValue="Farid" className="pl-10 h-12 rounded-xl bg-muted/50 border-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Last Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input defaultValue="Aidar" className="pl-10 h-12 rounded-xl bg-muted/50 border-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Email Address</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input defaultValue="farid@example.com" className="pl-10 h-12 rounded-xl bg-muted/50 border-none" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input defaultValue="+62 812-3456-7890" className="pl-10 h-12 rounded-xl bg-muted/50 border-none" />
                </div>
              </div>
              <div className="md:col-span-2 space-y-2">
                <Label>Address</Label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input defaultValue="Jakarta, Indonesia" className="pl-10 h-12 rounded-xl bg-muted/50 border-none" />
                </div>
              </div>
            </CardContent>
            <div className="mt-10 pt-6 border-t flex justify-end gap-3">
              <Button variant="ghost" className="rounded-xl h-11 px-6">Discard Changes</Button>
              <Button className="rounded-xl h-11 px-8 shadow-md shadow-primary/20">Save Profile</Button>
            </div>
          </Card>

          <Card className="rounded-[40px] border-none shadow-sm p-8">
            <CardHeader className="p-0 mb-8">
              <CardTitle className="text-xl">Linked Payment Methods</CardTitle>
              <CardDescription>Manage your connected bank accounts and cards.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 space-y-4">
              <div className="flex items-center justify-between p-4 border rounded-2xl hover:border-primary/40 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-slate-900 rounded-md flex items-center justify-center text-white text-[10px] font-bold">VISA</div>
                  <div>
                    <h4 className="font-bold">Main Debit Card</h4>
                    <p className="text-xs text-muted-foreground">**** 4291 • Exp: 05/26</p>
                  </div>
                </div>
                <Badge className="bg-emerald-500/10 text-emerald-600 border-none">Primary</Badge>
              </div>
              <Button variant="outline" className="w-full h-12 rounded-2xl border-dashed border-2 hover:bg-primary/5 hover:border-primary/40 hover:text-primary transition-all">
                <Plus className="w-4 h-4 mr-2" />
                Add Payment Method
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
