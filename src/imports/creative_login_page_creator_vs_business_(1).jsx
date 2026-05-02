import { useState } from "react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [role, setRole] = useState(null);
  const [mode, setMode] = useState("login"); // login or signup

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1a2b] relative overflow-hidden">
      {/* subtle background blobs */}
      <div className="absolute w-72 h-72 bg-[#f5f0e6]/10 rounded-full blur-3xl top-[-60px] left-[-60px]" />
      <div className="absolute w-72 h-72 bg-[#f5f0e6]/10 rounded-full blur-3xl bottom-[-60px] right-[-60px]" />

      <div className="w-full max-w-5xl grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-2xl border border-white/10 backdrop-blur">
        {/* Left Section */}
        <div className="bg-[#0b1a2b] text-white p-10 flex flex-col justify-center relative">
          <div className="mb-8">
            <div className="inline-block px-3 py-1 text-xs tracking-wide bg-white/10 rounded-full mb-3">
              Creator OS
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
              <form className="space-y-4">
                {mode === "signup" && (
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0b1a2b]/30"
                  />
                )}

                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0b1a2b]/30"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0b1a2b]/30"
                />

                {mode === "signup" && (
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0b1a2b]/30"
                  />
                )}

                <button className="w-full bg-[#0b1a2b] text-white py-3 rounded-lg hover:opacity-90 transition-all duration-200 hover:scale-[1.01]">
                  {mode === "login" ? "Continue" : "Create Account"}
                </button>

                <p className="text-sm text-center text-gray-600">
                  {mode === "login" ? (
                    <span>
                      Don’t have an account?{" "}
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
