import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LayoutDashboard, ArrowLeft } from "lucide-react";

export function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate password reset request
    setTimeout(() => {
      setIsLoading(false);
      setIsSent(true);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-[440px] space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center shadow-lg shadow-primary/20">
            <LayoutDashboard className="text-white w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Reset Password</h1>
          <p className="text-muted-foreground text-lg">We'll help you get back into your account</p>
        </div>

        <Card className="rounded-[32px] border-none shadow-xl shadow-slate-200/50 p-4">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl">Reset request</CardTitle>
            <CardDescription>
              {isSent 
                ? "Check your email for a reset link" 
                : "Enter your email address and we'll send you a link to reset your password"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isSent ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    className="rounded-xl h-12 bg-muted/30 border-none px-4"
                    required
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full rounded-xl h-12 text-lg font-semibold shadow-lg shadow-primary/20 mt-2"
                  disabled={isLoading}
                >
                  {isLoading ? "Sending link..." : "Send Reset Link"}
                </Button>
              </form>
            ) : (
              <div className="py-4 text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <LayoutDashboard className="text-primary w-8 h-8" />
                </div>
                <p className="text-muted-foreground">If an account exists for that email, you will receive a password reset link shortly.</p>
                <Button variant="outline" className="w-full rounded-xl h-12" onClick={() => setIsSent(false)}>
                  Resend Link
                </Button>
              </div>
            )}
          </CardContent>
          <CardFooter>
            <Link
              to="/login"
              className="flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Sign In
            </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
