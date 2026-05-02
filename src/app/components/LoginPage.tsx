import { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import ThemeToggle from "./ThemeToggle";
import { useAuth, Role } from "../context/AuthContext";
import { supabase } from "../../lib/supabase";

export default function RoleSelectionPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState<Role | null>(null);
  const [mode, setMode] = useState("login");
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const fullName = formData.get("fullName") as string;
    const password = formData.get("password") as string;

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }


    setLoading(true);
    try {
      if (mode === "signup") {
        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });

        if (signUpError) throw signUpError;

        if (signUpData.user) {
          // Create profile
          const { error: profileError } = await supabase.from('profiles').insert({
            id: signUpData.user.id,
            full_name: fullName || email.split('@')[0],
            role: role || 'creator',
          });

          if (profileError) throw profileError;
          
          alert("Registration successful! Please check your email for confirmation.");
          setMode("login");
        }
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (signInError) throw signInError;
        
        // Navigation is handled by session listener in AuthContext, 
        // but we can add a manual check here too.
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
          if (profile) {
            navigate(profile.role === 'creator' ? '/creator-dashboard' : '/brand-dashboard');
          }
        }
      }
    } catch (error: any) {
      alert(error.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1a2b] relative overflow-hidden">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* subtle background blobs */}
      <div className="absolute w-72 h-72 bg-[#f5f0e6]/10 rounded-full blur-3xl top-[-60px] left-[-60px]" />
      <div className="absolute w-72 h-72 bg-[#f5f0e6]/10 rounded-full blur-3xl bottom-[-60px] right-[-60px]" />

      <div className="w-full max-w-5xl grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur mx-6">
        {/* Left Section */}
        <div className="bg-[#0b1a2b] text-white p-10 flex flex-col justify-center relative">
          <div className="mb-8">
            <div className="inline-block px-3 py-1 text-xs tracking-wide bg-white/10 rounded-full mb-3">
              Collav
            </div>
            <h1 className="text-4xl font-semibold leading-tight">
              Build. Connect. <br /> Monetize.
            </h1>
            <p className="text-sm text-gray-400 mt-3">
              A smarter way for creators & businesses to collaborate.
            </p>
          </div>

          <div className="space-y-4">
            <button
              onClick={() => {
                setRole("creator");
                setMode("login");
              }}
              className={`w-full py-3 rounded-xl border transition-all duration-300 flex items-center justify-between px-4 ${
                role === "creator"
                  ? "bg-[#f5f0e6] text-[#0b1a2b] scale-[1.02]"
                  : "border-gray-500 hover:border-white hover:bg-white/5"
              }`}
            >
              <span>Creator Login</span>
              <span>→</span>
            </button>

            <button
              onClick={() => {
                setRole("business");
                setMode("login");
              }}
              className={`w-full py-3 rounded-xl border transition-all duration-300 flex items-center justify-between px-4 ${
                role === "business"
                  ? "bg-[#f5f0e6] text-[#0b1a2b] scale-[1.02]"
                  : "border-gray-500 hover:border-white hover:bg-white/5"
              }`}
            >
              <span>Business Login</span>
              <span>→</span>
            </button>

            <div className="pt-5 border-t border-gray-700 text-sm">
              <button
                onClick={() => {
                  setRole("creator");
                  setMode("signup");
                }}
                className="w-full py-2 text-gray-400 hover:text-white transition"
              >
                New here? Create Creator Account
              </button>

              <button
                onClick={() => {
                  setRole("business");
                  setMode("signup");
                }}
                className="w-full py-2 text-gray-400 hover:text-white transition"
              >
                Register your Business
              </button>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="bg-[#f5f0e6] p-10 flex flex-col justify-center relative">
          <motion.div
            key={role + mode}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* role badge */}
            {role && (
              <div className="mb-4 text-xs inline-block px-3 py-1 bg-[#0b1a2b] text-white rounded-full">
                {role === "business" ? "Business" : "Creator"}
              </div>
            )}

            <h2 className="text-2xl font-semibold mb-6 text-[#0b1a2b]">
              {role
                ? `${mode === "login" ? "Welcome back" : "Get started"}`
                : "Select a Role"}
            </h2>

            {role && (
              <form className="space-y-4" onSubmit={handleSubmit}>
                {mode === "signup" && (
                  <input
                    type="text"
                    name="fullName"
                    placeholder="Full Name"
                    className="w-full p-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b1a2b]/30"
                  />
                )}

                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Email"
                  className="w-full p-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b1a2b]/30"
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className="w-full p-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b1a2b]/30"
                />


                {mode === "signup" && (
                  <input
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    className="w-full p-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0b1a2b]/30"
                  />
                )}


                <button
                  type="submit"
                  className="w-full bg-[#0b1a2b] text-white py-3 rounded-lg hover:opacity-90 transition-all duration-200 hover:scale-[1.01]"
                >
                  {mode === "login" ? "Continue" : "Create Account"}
                </button>

                <p className="text-sm text-center text-gray-600">
                  {mode === "login" ? (
                    <span>
                      Don't have an account?{" "}
                      <button
                        type="button"
                        onClick={() => setMode("signup")}
                        className="underline hover:opacity-70"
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
                        className="underline hover:opacity-70"
                      >
                        Login
                      </button>
                    </span>
                  )}
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
