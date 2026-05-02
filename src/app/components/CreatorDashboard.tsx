import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { User, ChevronDown, FileText, MessageCircle, Bell, Star, Lock, Globe } from "lucide-react";
import { useNavigate } from "react-router";
import ThemeToggle from "./ThemeToggle";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../../lib/supabase";

const filters = ["All", "Lifestyle", "Tech", "Food", "Fashion", "Beauty", "Travel"];

interface Project {
  id: string;
  brand: string;
  logo: string;
  title: string;
  budget: string;
  category: string;
  image: string;
  rating: number;
  reviewCount: number;
}

export default function CreatorDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [activeFilter, setActiveFilter] = useState("All");
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [appliedProjects, setAppliedProjects] = useState<string[]>([]);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [profileVisibility, setProfileVisibility] = useState("Public");
  const [displayName, setDisplayName] = useState(user?.fullName || "Creator");
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchProjects();
    fetchAppliedProjects();
  }, [activeFilter]);

  const fetchProjects = async () => {
    setLoading(true);
    let query = supabase
      .from('campaigns')
      .select(`
        *,
        brand:profiles!campaigns_brand_id_fkey(full_name, avatar_url, company_name)
      `);

    if (activeFilter !== "All") {
      query = query.eq('category', activeFilter);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching campaigns:', error);
    } else {
      const formattedProjects = data.map((p: any) => ({
        id: p.id,
        brand: p.brand?.company_name || p.brand?.full_name || 'Brand',
        logo: p.brand?.avatar_url || "https://images.unsplash.com/photo-1603219950587-b4f3f7ee87e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200",
        title: p.title,
        budget: p.budget,
        category: p.category,
        image: p.image_url || "https://images.unsplash.com/photo-1603219950587-b4f3f7ee87e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
        rating: 4.5, // Mocked for now
        reviewCount: 10, // Mocked for now
      }));
      setProjects(formattedProjects);
    }
    setLoading(false);
  };

  const fetchAppliedProjects = async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from('applications')
      .select('campaign_id')
      .eq('creator_id', user.id);

    if (error) {
      console.error('Error fetching applications:', error);
    } else {
      setAppliedProjects(data.map(a => a.campaign_id));
    }
  };

  const handleApply = async (projectId: string) => {
    if (!user) return;
    const { error } = await supabase
      .from('applications')
      .insert({
        campaign_id: projectId,
        creator_id: user.id,
      });

    if (error) {
      alert(error.message);
    } else {
      setAppliedProjects([...appliedProjects, projectId]);
      alert("Application submitted successfully!");
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    if (showProfileMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProfileMenu]);

  useEffect(() => {
    // Sync with auth user
    if (user) {
      setDisplayName(user.fullName || "Creator");
    }
  }, [user]);

  const saveSettings = async () => {
    if (!user) return;
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: displayName })
      .eq('id', user.id);

    if (error) {
      alert(error.message);
    } else {
      alert("Settings saved successfully!");
      setShowSettings(false);
    }
  };

  const filteredProjects = projects;


  return (
    <div className="min-h-screen bg-[#0b1a2b] relative overflow-hidden">
      {/* subtle background blobs */}
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl top-0 right-0" />
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl bottom-0 left-0" />

      {/* Navigation */}
      <nav className="bg-[#0b1a2b] border-b border-white/10 px-6 py-4 relative z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#f5f0e6]">Collav</h1>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            <button className="text-[#f5f0e6] font-semibold hover:opacity-80 transition-opacity">
              Projects
            </button>
            <button
              onClick={() => navigate("/creator-portfolio")}
              className="text-gray-400 hover:text-[#f5f0e6] transition-colors flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              My Portfolio
            </button>
            <button
              onClick={() => navigate("/messages")}
              className="text-gray-400 hover:text-[#f5f0e6] transition-colors flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Messages
            </button>
            <button
              onClick={() => navigate("/notifications")}
              className="text-gray-400 hover:text-[#f5f0e6] transition-colors relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#f5f0e6] rounded-full"></span>
            </button>
            <ThemeToggle />
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileMenuRef}>
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 hover:bg-white/5 rounded-lg px-3 py-2 transition-colors"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=80"
                alt="Profile"
                className="w-10 h-10 rounded-full object-cover border-2 border-[#f5f0e6]/20"
              />
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            {showProfileMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-48 bg-[#0b1a2b] rounded-xl shadow-2xl border border-white/10 py-2 z-50"
              >
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowProfileMenu(false);
                    setTimeout(() => setShowSettings(true), 100);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-white/5 text-[#f5f0e6] transition-colors"
                >
                  Settings
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowProfileMenu(false);
                    setTimeout(() => setShowHelp(true), 100);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-white/5 text-[#f5f0e6] transition-colors"
                >
                  Help
                </button>
                <div className="border-t border-white/10 my-2"></div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowProfileMenu(false);
                    setTimeout(() => setShowLogoutConfirm(true), 100);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-white/5 text-red-400 transition-colors"
                >
                  Log Out
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="inline-block px-3 py-1 text-xs tracking-wide bg-white/10 rounded-full mb-3 text-gray-400">
            Creator Dashboard
          </div>
          <h2 className="text-4xl font-bold text-[#f5f0e6] mb-2">
            Good morning, {displayName.split(' ')[0]}
          </h2>
          <p className="text-gray-400">
            You have {filteredProjects.length} projects available
          </p>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-2xl font-bold text-[#f5f0e6] mb-6"
        >
          Available Projects
        </motion.h3>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex gap-3 mb-8 overflow-x-auto pb-2 border-b border-white/10"
        >
          {filters.map((filter, index) => (
            <motion.button
              key={filter}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 whitespace-nowrap transition-all relative ${
                activeFilter === filter
                  ? "text-[#f5f0e6] font-semibold"
                  : "text-gray-400"
              }`}
            >
              {filter}
              {activeFilter === filter && (
                <motion.div
                  layoutId="activeFilterUnderline"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f5f0e6]"
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#0b1a2b] rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-white/10"
            >
              <div
                onClick={() => navigate(`/brand/${project.id}`)}
                className="cursor-pointer"
              >
              <div className="aspect-video w-full bg-black/20 relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={project.logo}
                    alt={project.brand}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#f5f0e6]/20"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-[#f5f0e6] text-lg">
                      {project.brand}
                    </h3>
                    <p className="text-gray-400 text-sm">{project.title}</p>
                  </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-[#f5f0e6] text-sm">
                    {project.rating}
                  </span>
                  <span className="text-gray-400 text-xs">
                    ({project.reviewCount} reviews)
                  </span>
                </div>

                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="bg-[#f5f0e6]/10 text-[#f5f0e6] px-3 py-1 rounded-full text-sm font-medium border border-[#f5f0e6]/20">
                    {project.budget}
                  </span>
                  <span className="bg-white/5 text-gray-300 px-3 py-1 rounded-full text-sm border border-white/10">
                    {project.category}
                  </span>
                </div>
              </div>

              </div>

              <div className="p-6 pt-0">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleApply(project.id)}
                  disabled={appliedProjects.includes(project.id)}
                  className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                    appliedProjects.includes(project.id)
                      ? "bg-green-600 text-white cursor-not-allowed"
                      : "bg-[#f5f0e6] text-[#0b1a2b] hover:opacity-90"
                  }`}
                >
                  {appliedProjects.includes(project.id) ? "Applied ✓" : (
                    <>
                      Apply Now
                      <span>→</span>
                    </>
                  )}
                </motion.button>
              </div>

            </motion.div>
          ))}
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6"
          onClick={() => setShowSettings(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-md w-full border border-white/10"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-6">Settings</h2>

            {/* Current Status Badge */}
            <div className="mb-6 bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-3">
                {profileVisibility === "Public" ? (
                  <>
                    <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-green-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#f5f0e6]">Public Profile</p>
                      <p className="text-xs text-gray-400">Your profile is visible to everyone</p>
                    </div>
                  </>
                ) : profileVisibility === "Private" ? (
                  <>
                    <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#f5f0e6]">Private Profile</p>
                      <p className="text-xs text-gray-400">Your profile is hidden from others</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <User className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#f5f0e6]">Connections Only</p>
                      <p className="text-xs text-gray-400">Only visible to your connections</p>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] focus:border-[#f5f0e6] outline-none"
                />
              </div>
              <div>
                <label className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-300">Email Notifications</span>
                  <input
                    type="checkbox"
                    checked={emailNotifications}
                    onChange={(e) => setEmailNotifications(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#f5f0e6]"
                  />
                </label>
                <p className="text-xs text-gray-500 mt-1">Receive updates about new projects</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Profile Visibility
                </label>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 rounded-lg border-2 border-white/10 cursor-pointer hover:bg-white/5 transition-colors">
                    <input
                      type="radio"
                      name="visibility"
                      value="Public"
                      checked={profileVisibility === "Public"}
                      onChange={(e) => setProfileVisibility(e.target.value)}
                      className="w-4 h-4 accent-[#f5f0e6]"
                    />
                    <Globe className="w-5 h-5 text-green-400" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#f5f0e6]">Public</p>
                      <p className="text-xs text-gray-400">Anyone can view your profile</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-lg border-2 border-white/10 cursor-pointer hover:bg-white/5 transition-colors">
                    <input
                      type="radio"
                      name="visibility"
                      value="Connections Only"
                      checked={profileVisibility === "Connections Only"}
                      onChange={(e) => setProfileVisibility(e.target.value)}
                      className="w-4 h-4 accent-[#f5f0e6]"
                    />
                    <User className="w-5 h-5 text-blue-400" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#f5f0e6]">Connections Only</p>
                      <p className="text-xs text-gray-400">Only your connections can see</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-lg border-2 border-white/10 cursor-pointer hover:bg-white/5 transition-colors">
                    <input
                      type="radio"
                      name="visibility"
                      value="Private"
                      checked={profileVisibility === "Private"}
                      onChange={(e) => setProfileVisibility(e.target.value)}
                      className="w-4 h-4 accent-[#f5f0e6]"
                    />
                    <Lock className="w-5 h-5 text-red-400" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#f5f0e6]">Private</p>
                      <p className="text-xs text-gray-400">Your profile is hidden</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 bg-white/10 text-[#f5f0e6] py-3 rounded-lg font-semibold hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                onClick={saveSettings}
                className="flex-1 bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
              >
                Save Changes
                <span>→</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Help Modal */}
      {showHelp && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6"
          onClick={() => setShowHelp(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-lg w-full border border-white/10 max-h-[80vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-6">Help & Support</h2>
            <div className="space-y-4 mb-6">
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">📋 How to Apply for Projects</h3>
                <p className="text-sm text-gray-400">Browse available projects, review requirements, and click "Apply Now" to submit your application.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">💼 Building Your Portfolio</h3>
                <p className="text-sm text-gray-400">Visit "My Portfolio" to add your best work, showcase your skills, and attract more brands.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">💰 Payment & Billing</h3>
                <p className="text-sm text-gray-400">Payments are processed within 3-5 business days after project completion and approval.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">📧 Contact Support</h3>
                <p className="text-sm text-gray-400">Email us at <span className="text-[#f5f0e6]">support@collav.com</span> or use the in-app chat for immediate assistance.</p>
              </div>
            </div>
            <button
              onClick={() => setShowHelp(false)}
              className="w-full bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
            >
              Close
              <span>→</span>
            </button>
          </motion.div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6"
          onClick={() => setShowLogoutConfirm(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-md w-full border border-white/10"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-4">Confirm Logout</h2>
            <p className="text-gray-400 mb-6">
              Are you sure you want to log out? You'll need to sign in again to access your account.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 bg-white/10 text-[#f5f0e6] py-3 rounded-lg font-semibold hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="flex-1 bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition flex items-center justify-center gap-2"
              >
                Logout
                <span>→</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
