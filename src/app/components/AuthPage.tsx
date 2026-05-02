import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { useAuth, Role } from "../context/AuthContext";
import { supabase } from "../../lib/supabase";

export default function AuthPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = (searchParams.get("role") as Role) || "creator";
  const initialMode = searchParams.get("mode") || "signup";

  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"login" | "signup">(initialMode as "login" | "signup");
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    niche: "",
    industry: "",
    companyName: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      alert("Please enter email and password");
      return;
    }
    if (mode === "signup" && formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      if (mode === "signup") {
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email: formData.email,
          password: formData.password,
        });

        if (signUpError) throw signUpError;

        if (signUpData.user) {
          // Create profile
          const { error: profileError } = await supabase.from('profiles').insert({
            id: signUpData.user.id,
            full_name: formData.fullName || formData.email.split('@')[0],
            role: role === 'brand' ? 'business' : 'creator',
            company_name: formData.companyName,
            niche: formData.niche,
            industry: formData.industry,
          });

          if (profileError) throw profileError;
          
          alert("Registration successful! Please check your email for confirmation.");
          setMode("login");
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: formData.email,
          password: formData.password,
        });

        if (signInError) throw signInError;
        
        // Navigation will be handled by the session listener in AuthContext
        // but we can add a fallback here if needed
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
           // Fetch profile to get role
           const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
           if (profile) {
             navigate(profile.role === 'creator' ? '/creator-dashboard' : '/brand-dashboard');
           }
        }
      }
    } catch (error: any) {
      alert(error.message || "An error occurred during authentication");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1a2b] relative overflow-hidden px-6 py-12">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* subtle background blobs */}
      <div className="absolute w-72 h-72 bg-[#f5f0e6]/10 rounded-full blur-3xl top-[-60px] right-[-60px]" />
      <div className="absolute w-72 h-72 bg-[#f5f0e6]/10 rounded-full blur-3xl bottom-[-60px] left-[-60px]" />

      <div className="max-w-md w-full relative z-10">
        {/* Role Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center mb-6"
        >
          <span className="bg-white/10 text-white px-4 py-2 rounded-full text-xs font-medium tracking-wide">
            {role === "creator" ? "Creator" : "Business"}
          </span>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-semibold text-[#f5f0e6] mb-2">
            {mode === "login" ? "Welcome back" : "Get started"}
          </h1>
          <p className="text-sm text-gray-400">
            {mode === "login" ? "Log in to your account" : "Create your account"}
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          key={mode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              className="w-full p-3 rounded-lg border border-gray-600 bg-[#0b1a2b] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full p-3 rounded-lg border border-gray-600 bg-[#0b1a2b] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
          />

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="w-full p-3 rounded-lg border border-gray-600 bg-[#0b1a2b] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
            >
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>

          {mode === "signup" && (
            <input
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              className="w-full p-3 rounded-lg border border-gray-600 bg-[#0b1a2b] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
            />
          )}


          {mode === "signup" && role === "creator" && (
            <select
              value={formData.niche}
              onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
              className="w-full p-3 rounded-lg border border-gray-600 bg-[#0b1a2b] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
            >
              <option value="">Select Your Niche</option>
              <option value="lifestyle">Lifestyle</option>
              <option value="tech">Tech</option>
              <option value="fashion">Fashion</option>
              <option value="food">Food</option>
              <option value="beauty">Beauty</option>
              <option value="travel">Travel</option>
              <option value="fitness">Fitness</option>
            </select>
          )}

          {mode === "signup" && role === "brand" && (
            <>
              <input
                type="text"
                placeholder="Company Name"
                value={formData.companyName}
                onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                className="w-full p-3 rounded-lg border border-gray-600 bg-[#0b1a2b] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
              />
              <select
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                className="w-full p-3 rounded-lg border border-gray-600 bg-[#0b1a2b] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
              >
                <option value="">Select Industry</option>
                <option value="fashion">Fashion & Apparel</option>
                <option value="beauty">Beauty & Cosmetics</option>
                <option value="tech">Technology</option>
                <option value="food">Food & Beverage</option>
                <option value="fitness">Health & Fitness</option>
                <option value="travel">Travel & Tourism</option>
              </select>
            </>
          )}

          {mode === "login" && (
            <div className="text-right">
              <button
                type="button"
                className="text-sm text-gray-400 hover:text-white transition"
              >
                Forgot Password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition-all duration-200 hover:scale-[1.01] mt-6 flex items-center justify-center gap-2"
          >
            {mode === "login" ? "Continue" : "Create Account"}
            <span>→</span>
          </button>

          <p className="text-sm text-center text-gray-400 mt-6">
            {mode === "login" ? (
              <span>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => setMode("signup")}
                  className="text-[#f5f0e6] underline hover:opacity-70"
                >
                  Sign up
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => setMode("login")}
                  className="text-[#f5f0e6] underline hover:opacity-70"
                >
                  Login
                </button>
              </span>
            )}
          </p>
        </motion.form>
      </div>
    </div>
  );
}
