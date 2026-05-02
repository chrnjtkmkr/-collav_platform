import { useState } from "react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [role, setRole] = useState(null);
  const [mode, setMode] = useState("login"); // login or signup

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b1a2b]">
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-2xl overflow-hidden shadow-xl">
        {/* Left Section */}
        <div className="bg-[#0b1a2b] text-white p-10 flex flex-col justify-center">
          <h1 className="text-3xl font-semibold mb-4">Welcome</h1>
          <p className="text-sm text-gray-300 mb-6">
            Choose how you want to continue
          </p>

          <div className="space-y-4">
            <button
              onClick={() => {
                setRole("creator");
                setMode("login");
              }}
              className={`w-full py-3 rounded-xl border transition ${
                role === "creator"
                  ? "bg-[#f5f0e6] text-[#0b1a2b]"
                  : "border-gray-500 hover:border-white"
              }`}
            >
              Creator Login
            </button>

            <button
              onClick={() => {
                setRole("business");
                setMode("login");
              }}
              className={`w-full py-3 rounded-xl border transition ${
                role === "business"
                  ? "bg-[#f5f0e6] text-[#0b1a2b]"
                  : "border-gray-500 hover:border-white"
              }`}
            >
              Business Login
            </button>

            <div className="pt-4 border-t border-gray-600">
              <button
                onClick={() => {
                  setRole("creator");
                  setMode("signup");
                }}
                className="w-full py-2 text-sm text-gray-300 hover:text-white"
              >
                Create Creator Account
              </button>

              <button
                onClick={() => {
                  setRole("business");
                  setMode("signup");
                }}
                className="w-full py-2 text-sm text-gray-300 hover:text-white"
              >
                Create Business Account
              </button>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="bg-[#f5f0e6] p-10 flex flex-col justify-center">
          <motion.div
            key={role + mode}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-2xl font-semibold mb-6 text-[#0b1a2b]">
              {role
                ? `${role === "business" ? "Business" : "Creator"} ${
                    mode === "login" ? "Login" : "Sign Up"
                  }`
                : "Select a Role"}
            </h2>

            {role && (
              <form className="space-y-4">
                {mode === "signup" && (
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none"
                  />
                )}

                <input
                  type="email"
                  placeholder="Email"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none"
                />

                <input
                  type="password"
                  placeholder="Password"
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none"
                />

                {mode === "signup" && (
                  <input
                    type="password"
                    placeholder="Confirm Password"
                    className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none"
                  />
                )}

                <button className="w-full bg-[#0b1a2b] text-white py-3 rounded-lg hover:opacity-90">
                  {mode === "login" ? "Continue" : "Create Account"}
                </button>

                <p className="text-sm text-center text-gray-600">
                  {mode === "login" ? (
                    <span>
                      Don’t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => setMode("signup")}
                        className="underline"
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
                        className="underline"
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
