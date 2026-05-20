import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabaseClient";
import { toast } from "sonner";
import { PhoneShell } from "@/components/PhoneShell";
import { StatusBar } from "@/components/StatusBar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!password || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: password,
      });

      if (error) {
        toast.error(error.message);
        return;
      }

      toast.success("Password updated successfully!");
      navigate("/home");
    } catch (err: any) {
      console.error("Password reset error:", err);
      toast.error(err.message || "Failed to update password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <PhoneShell>
      <div className="flex flex-col min-h-screen">
        <StatusBar />
        <div className="flex-1 px-6 pt-12 max-w-md mx-auto w-full flex flex-col justify-center">
          <div className="flex flex-col items-center gap-4 mb-8">
            <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center text-primary">
              <Lock size={32} />
            </div>
            <h1 className="text-3xl font-bold text-center">Reset Password</h1>
            <p className="text-center text-muted-foreground text-sm">
              Enter your new password below to update your account access.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground font-medium px-1">New Password</label>
              <Input
                type="password"
                placeholder="Minimum 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 bg-secondary/60 border-border/50 rounded-2xl px-5"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs text-muted-foreground font-medium px-1">Confirm New Password</label>
              <Input
                type="password"
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-14 bg-secondary/60 border-border/50 rounded-2xl px-5"
              />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full h-14 gradient-primary border-0 hover:opacity-90 rounded-2xl mt-4"
              disabled={isLoading}
            >
              {isLoading ? "Updating password..." : "Update Password"}
            </Button>
          </form>
        </div>
      </div>
    </PhoneShell>
  );
}
