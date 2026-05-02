import { motion } from "motion/react";
import { useNavigate } from "react-router";
import ThemeToggle from "./ThemeToggle";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0b1a2b]">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-50">
        <ThemeToggle />
      </div>

      {/* subtle background blobs */}
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/10 rounded-full blur-3xl top-[-100px] left-[-100px]" />
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/10 rounded-full blur-3xl bottom-[-100px] right-[-100px]" />
      <div className="absolute w-72 h-72 bg-[#f5f0e6]/5 rounded-full blur-3xl top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h1 className="text-7xl md:text-8xl font-bold text-[#f5f0e6] mb-6 tracking-tight">
            Collav
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-2xl md:text-3xl text-gray-300 mb-4 font-light"
        >
          Where Creators Meet Brands
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto"
        >
          Connect with the perfect partners for authentic collaborations.
          Build meaningful relationships that drive results.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          whileHover={{
            scale: 1.05,
            y: -5,
          }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate("/role-selection")}
          className="bg-[#f5f0e6] text-[#0b1a2b] px-12 py-4 rounded-xl text-lg font-semibold shadow-xl transition-all inline-flex items-center gap-2 hover:opacity-90"
        >
          Get Started
          <span>→</span>
        </motion.button>
      </div>
    </div>
  );
}
