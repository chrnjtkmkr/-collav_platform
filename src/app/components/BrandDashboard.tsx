import { motion } from "motion/react";
import { useState, useEffect, useRef } from "react";
import { Search, ChevronDown, MessageCircle, Bell, Briefcase, Star, Lock, Globe, Building } from "lucide-react";
import { useNavigate } from "react-router";
import ThemeToggle from "./ThemeToggle";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useAuth } from "../context/AuthContext";
import { supabase } from "../../lib/supabase";

interface Creator {
  id: string;
  name: string;
  niche: string;
  avatar: string;
  followers: string;
  engagement: string;
  rating: number;
  reviewCount: number;
  completedProjects: number;
}

export default function BrandDashboard() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [searchFocused, setSearchFocused] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [contactedCreators, setContactedCreators] = useState<string[]>([]);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(null);
  const [messageText, setMessageText] = useState("");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [companyName, setCompanyName] = useState(user?.companyName || user?.fullName || "Company");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [profileVisibility, setProfileVisibility] = useState("Public");
  const [creators, setCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilters, setSelectedFilters] = useState({
    niche: "All",
    followers: "All",
    engagement: "All",
  });
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchCreators();
  }, [selectedFilters]);

  const fetchCreators = async () => {
    setLoading(true);
    let query = supabase
      .from('profiles')
      .select('*')
      .eq('role', 'creator');

    if (selectedFilters.niche !== "All") {
      query = query.ilike('niche', `%${selectedFilters.niche}%`);
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching creators:', error);
    } else {
      const formattedCreators = data.map((c: any) => ({
        id: c.id,
        name: c.full_name || 'Creator',
        niche: c.niche || 'Lifestyle',
        avatar: c.avatar_url || `https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400`,
        followers: "10K+", // Mocked
        engagement: "4.5%", // Mocked
        rating: 4.8, // Mocked
        reviewCount: 15, // Mocked
        completedProjects: 12, // Mocked
      }));
      setCreators(formattedCreators);
    }
    setLoading(false);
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
    if (user) {
      setCompanyName(user.companyName || user.fullName || "Company");
    }
  }, [user]);

  const saveSettings = async () => {
    if (!user) return;
    const { error } = await supabase
      .from('profiles')
      .update({ 
        company_name: companyName,
        website: companyWebsite
      })
      .eq('id', user.id);

    if (error) {
      alert(error.message);
    } else {
      alert("Settings saved successfully!");
      setShowSettings(false);
    }
  };

  const filteredCreators = creators.filter((creator) => {
    const matchesSearch = creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         creator.niche.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });


  return (
    <div className="min-h-screen bg-[#0b1a2b] relative overflow-hidden">
      {/* Background blob effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl"></div>

      {/* Navigation */}
      <nav className="bg-[#0b1a2b] border-b border-white/10 px-6 py-4 relative z-10">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold text-[#f5f0e6]">Collav</h1>

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            <button className="text-[#f5f0e6] font-semibold hover:text-[#f5f0e6]/80 transition-colors">
              Discover
            </button>
            <button
              onClick={() => navigate("/my-campaigns")}
              className="text-gray-400 hover:text-[#f5f0e6] transition-colors flex items-center gap-2"
            >
              <Briefcase className="w-4 h-4" />
              My Campaigns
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
              <div className="w-10 h-10 bg-[#f5f0e6] rounded-full flex items-center justify-center text-[#0b1a2b] font-bold text-lg">
                {companyName.charAt(0).toUpperCase()}
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </button>
            {showProfileMenu && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute right-0 mt-2 w-48 bg-[#0b1a2b] rounded-xl shadow-lg border border-white/10 py-2 z-50"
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
          <h2 className="text-4xl font-bold text-[#f5f0e6] mb-2">
            Welcome back, {companyName}
          </h2>
          <p className="text-gray-400">
            Discover talented creators for your next campaign
          </p>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-2xl font-bold text-[#f5f0e6] mb-6"
        >
          Discover Creators
        </motion.h3>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <motion.div
            animate={{
              width: searchFocused ? "100%" : "400px",
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="relative max-w-2xl"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <motion.input
              type="text"
              placeholder="Search creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setSearchFocused(false)}
              animate={{
                borderColor: searchFocused ? "#f5f0e6" : "rgba(255, 255, 255, 0.1)",
              }}
              className="w-full bg-[#0b1a2b] text-[#f5f0e6] pl-12 pr-6 py-3 rounded-xl border-2 border-white/10 focus:border-[#f5f0e6] outline-none placeholder-gray-400 transition-all"
            />
          </motion.div>
        </motion.div>

        {/* Filter Chips */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap gap-3 mb-8"
        >
          <select
            value={selectedFilters.niche}
            onChange={(e) => setSelectedFilters({ ...selectedFilters, niche: e.target.value })}
            className="bg-[#0b1a2b] border-2 border-white/10 text-[#f5f0e6] px-4 py-2 rounded-xl text-sm outline-none focus:border-[#f5f0e6] transition-all"
          >
            <option value="All">All Niches</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Tech">Tech</option>
            <option value="Fashion">Fashion</option>
            <option value="Food">Food</option>
          </select>

          <select
            value={selectedFilters.followers}
            onChange={(e) =>
              setSelectedFilters({ ...selectedFilters, followers: e.target.value })
            }
            className="bg-[#0b1a2b] border-2 border-white/10 text-[#f5f0e6] px-4 py-2 rounded-xl text-sm outline-none focus:border-[#f5f0e6] transition-all"
          >
            <option value="All">All Followers</option>
            <option value="10k-50k">10K - 50K</option>
            <option value="50k-100k">50K - 100K</option>
            <option value="100k+">100K+</option>
          </select>

          <select
            value={selectedFilters.engagement}
            onChange={(e) =>
              setSelectedFilters({ ...selectedFilters, engagement: e.target.value })
            }
            className="bg-[#0b1a2b] border-2 border-white/10 text-[#f5f0e6] px-4 py-2 rounded-xl text-sm outline-none focus:border-[#f5f0e6] transition-all"
          >
            <option value="All">Engagement Rate</option>
            <option value="3-5">3% - 5%</option>
            <option value="5-7">5% - 7%</option>
            <option value="7+">7%+</option>
          </select>
        </motion.div>

        {/* Creator Cards */}
        {filteredCreators.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">
              No creators found matching your search.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCreators.map((creator, index) => (
            <motion.div
              key={creator.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -8 }}
              onClick={() => navigate(`/creator/${creator.id}`)}
              className="bg-[#0b1a2b] rounded-2xl p-6 shadow-md hover:shadow-2xl transition-all border border-white/10 cursor-pointer"
            >
              <div className="flex flex-col items-center text-center mb-4">
                <motion.div
                  whileHover={{
                    boxShadow: "0 0 0 4px rgba(245, 240, 230, 0.2)",
                  }}
                  className="mb-4 rounded-full overflow-hidden w-24 h-24 transition-all"
                >
                  <img
                    src={creator.avatar}
                    alt={creator.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <h3 className="font-bold text-[#f5f0e6] text-xl mb-1">
                  {creator.name}
                </h3>
                <p className="text-gray-400 mb-2">{creator.niche}</p>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-[#f5f0e6]">
                    {creator.rating}
                  </span>
                  <span className="text-gray-400 text-sm">
                    ({creator.reviewCount} reviews)
                  </span>
                </div>
              </div>

              <div className="flex gap-2 mb-2 justify-center flex-wrap">
                <span className="bg-white/10 border border-white/10 text-[#f5f0e6] px-3 py-1 rounded-full text-sm font-semibold tracking-wide">
                  {creator.followers}
                </span>
                <span className="bg-white/10 border border-white/10 text-gray-400 px-3 py-1 rounded-full text-sm tracking-wide">
                  {creator.engagement} engagement
                </span>
              </div>

              <p className="text-center text-xs text-gray-400 mb-4">
                {creator.completedProjects} completed projects
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (contactedCreators.includes(creator.id)) {
                    navigate("/messages");
                  } else {
                    setSelectedCreator(creator);
                    setShowMessageModal(true);
                  }
                }}
                className={`w-full py-3 rounded-xl font-semibold transition-all ${
                  contactedCreators.includes(creator.id)
                    ? "bg-green-600 text-white cursor-pointer"
                    : "bg-[#f5f0e6] text-[#0b1a2b] hover:bg-[#f5f0e6]/90"
                }`}
              >
                {contactedCreators.includes(creator.id) ? "View Messages →" : "Contact Creator →"}
              </motion.button>
            </motion.div>
          ))}
          </div>
        )}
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
                      <p className="text-xs text-gray-400">Your company profile is visible to everyone</p>
                    </div>
                  </>
                ) : profileVisibility === "Private" ? (
                  <>
                    <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                      <Lock className="w-5 h-5 text-red-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#f5f0e6]">Private Profile</p>
                      <p className="text-xs text-gray-400">Your company profile is hidden</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <Building className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#f5f0e6]">Verified Only</p>
                      <p className="text-xs text-gray-400">Only visible to verified creators</p>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-6 mb-6 max-h-[60vh] overflow-y-auto pr-2">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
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
                <p className="text-xs text-gray-500 mt-1">Receive updates about creator applications</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Company Website
                </label>
                <input
                  type="url"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                  placeholder="https://yourcompany.com"
                  className="w-full px-4 py-2 rounded-lg border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] placeholder-gray-500 focus:border-[#f5f0e6] outline-none"
                />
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
                      <p className="text-xs text-gray-400">All creators can view your profile</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 rounded-lg border-2 border-white/10 cursor-pointer hover:bg-white/5 transition-colors">
                    <input
                      type="radio"
                      name="visibility"
                      value="Verified Only"
                      checked={profileVisibility === "Verified Only"}
                      onChange={(e) => setProfileVisibility(e.target.value)}
                      className="w-4 h-4 accent-[#f5f0e6]"
                    />
                    <Building className="w-5 h-5 text-blue-400" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#f5f0e6]">Verified Only</p>
                      <p className="text-xs text-gray-400">Only verified creators can see</p>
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
                className="flex-1 bg-white/10 text-[#f5f0e6] py-3 rounded-xl font-semibold hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                onClick={saveSettings}
                className="flex-1 bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-xl font-semibold hover:bg-[#f5f0e6]/90 transition flex items-center justify-center gap-2"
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
                <h3 className="font-semibold text-[#f5f0e6] mb-2">🎯 Creating Campaigns</h3>
                <p className="text-sm text-gray-400">Click "My Campaigns" then "Create Campaign" to set up a new collaboration opportunity for creators.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">🔍 Finding Creators</h3>
                <p className="text-sm text-gray-400">Use filters and search to discover creators that match your brand. Review their portfolios and ratings.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">💬 Messaging Creators</h3>
                <p className="text-sm text-gray-400">Click "Contact Creator" to start a conversation. All messages are available in the Messages tab.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">💰 Payment & Billing</h3>
                <p className="text-sm text-gray-400">Payments are managed through our secure platform. Funds are released upon campaign milestone completion.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">📧 Contact Support</h3>
                <p className="text-sm text-gray-400">Email us at <span className="text-[#f5f0e6]">support@collav.com</span> for assistance with your campaigns.</p>
              </div>
            </div>
            <button
              onClick={() => setShowHelp(false)}
              className="w-full bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-xl font-semibold hover:bg-[#f5f0e6]/90 transition flex items-center justify-center gap-2"
            >
              Close
              <span>→</span>
            </button>
          </motion.div>
        </div>
      )}

      {/* Message Modal */}
      {showMessageModal && selectedCreator && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-lg w-full border border-white/10"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-2">
              Send Message to {selectedCreator.name}
            </h2>
            <p className="text-gray-400 text-sm mb-6">{selectedCreator.niche}</p>

            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Your Message
              </label>
              <textarea
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Hi! I'd love to collaborate with you on..."
                rows={6}
                className="w-full px-4 py-3 rounded-lg border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] placeholder-gray-500 focus:border-[#f5f0e6] outline-none resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowMessageModal(false);
                  setMessageText("");
                  setSelectedCreator(null);
                }}
                className="flex-1 bg-white/10 text-[#f5f0e6] py-3 rounded-xl font-semibold hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  if (messageText.trim() && selectedCreator) {
                    const newConversation = {
                      id: selectedCreator.id,
                      name: selectedCreator.name,
                      avatar: selectedCreator.avatar,
                      lastMessage: messageText,
                      timestamp: "Just now",
                      unread: 0,
                    };

                    setContactedCreators([...contactedCreators, selectedCreator.id]);
                    setShowMessageModal(false);
                    const messageCopy = messageText;
                    setMessageText("");
                    setSelectedCreator(null);

                    navigate("/messages", {
                      state: {
                        newConversation,
                        initialMessage: messageCopy,
                      },
                    });
                  }
                }}
                disabled={!messageText.trim()}
                className="flex-1 bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-xl font-semibold hover:bg-[#f5f0e6]/90 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                Send Message
                <span>→</span>
              </button>
            </div>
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
                className="flex-1 bg-white/10 text-[#f5f0e6] py-3 rounded-xl font-semibold hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="flex-1 bg-red-500 text-white py-3 rounded-xl font-semibold hover:bg-red-600 transition flex items-center justify-center gap-2"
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
