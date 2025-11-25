import { useState } from "react";
import { motion } from "motion/react";
import { Eye, EyeOff, Lock, Mail, LogIn } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useAuth } from "../contexts/AuthContext";
import { Logo } from "./Logo";

interface LoginPageProps {
  onNavigate: (view: string) => void;
  onSuccess: () => void;
}

export function LoginPage({ onNavigate, onSuccess }: LoginPageProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login(email, password);
      onSuccess();
    } catch (err) {
      setError("Invalid email or password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Logo & Title - Editorial Style */}
        <div className="text-center mb-12">
          <motion.div
            className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center soft-shadow mx-auto mb-6"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <Logo size="lg" variant="icon" className="text-primary-foreground" />
          </motion.div>
          <h1 className="text-4xl font-bold tracking-tight text-foreground mb-3">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to continue your tech journey</p>
        </div>

        {/* Login Form - Minimal Design */}
        <motion.div
          className="bg-card rounded-2xl p-8 border border-border soft-shadow"
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-destructive/10 border border-destructive/20 rounded-xl p-4 text-destructive text-sm"
              >
                {error}
              </motion.div>
            )}

            <div>
              <label className="block text-sm text-card-foreground mb-3 font-medium">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="pl-12 bg-input-background text-card-foreground border-border placeholder:text-muted-foreground h-12 rounded-xl"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-card-foreground mb-3 font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-12 pr-12 bg-input-background text-card-foreground border-border placeholder:text-muted-foreground h-12 rounded-xl"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-card-foreground"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" strokeWidth={1.5} /> : <Eye className="w-5 h-5" strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center text-muted-foreground cursor-pointer">
                <input type="checkbox" className="mr-2 rounded accent-primary" />
                Remember me
              </label>
              <button
                type="button"
                onClick={() => onNavigate("forgot-password")}
                className="text-foreground hover:text-muted-foreground transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-12 rounded-xl font-semibold"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Signing in...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <LogIn className="w-5 h-5" />
                  Sign In
                </div>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-card px-3 text-muted-foreground">OR</span>
            </div>
          </div>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-muted-foreground">
              Don't have an account?{" "}
              <button
                onClick={() => onNavigate("signup")}
                className="text-foreground hover:text-muted-foreground font-semibold transition-colors"
              >
                Sign up
              </button>
            </p>
          </div>
        </motion.div>

        {/* Demo Account Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-primary/10 border border-primary/20 rounded-xl p-5 text-center"
        >
          <p className="text-foreground font-semibold mb-1">Demo Account</p>
          <p className="text-muted-foreground text-sm">
            Use any email and password to explore the app
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}