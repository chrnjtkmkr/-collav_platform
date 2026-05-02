import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Plus, Users, DollarSign, Calendar, TrendingUp } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../context/AuthContext";

interface Campaign {
  id: string;
  title: string;
  status: string;
  budget: string;
  applicants: number;
  accepted: number;
  startDate: string;
  endDate: string;
  category: string;
  image: string;
}

const filters = ["All", "Active", "Completed", "Draft"];

export default function MyCampaignsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [activeFilter, setActiveFilter] = useState("All");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [newCampaign, setNewCampaign] = useState({
    title: "",
    description: "",
    budget: "",
    category: "Lifestyle",
  });

  useEffect(() => {
    if (user) {
      fetchMyCampaigns();
    }
  }, [user, activeFilter]);

  const fetchMyCampaigns = async () => {
    if (!user) return;
    setLoading(true);
    let query = supabase
      .from('campaigns')
      .select('*, applications(count)')
      .eq('brand_id', user.id);

    if (activeFilter !== "All") {
      query = query.eq('status', activeFilter.toLowerCase());
    }

    const { data, error } = await query;

    if (error) {
      console.error('Error fetching my campaigns:', error);
    } else {
      const formatted = data.map((c: any) => ({
        id: c.id,
        title: c.title,
        status: c.status,
        budget: c.budget,
        applicants: c.applications?.[0]?.count || 0,
        accepted: 0, // Mocked for now
        startDate: new Date(c.created_at).toLocaleDateString(),
        endDate: "TBD", // Mocked
        category: c.category,
        image: c.image_url || "https://images.unsplash.com/photo-1603219950587-b4f3f7ee87e7?w=600&h=400&fit=crop",
      }));
      setCampaigns(formatted);
    }
    setLoading(false);
  };

  const handleCreateCampaign = async () => {
    if (!user) return;
    const { error } = await supabase
      .from('campaigns')
      .insert({
        brand_id: user.id,
        title: newCampaign.title,
        description: newCampaign.description,
        budget: newCampaign.budget,
        category: newCampaign.category,
        status: 'active',
      });

    if (error) {
      alert(error.message);
    } else {
      alert("Campaign created successfully!");
      setShowCreateModal(false);
      fetchMyCampaigns();
      setNewCampaign({
        title: "",
        description: "",
        budget: "",
        category: "Lifestyle",
      });
    }
  };

  const filteredCampaigns = campaigns;


  return (
    <div className="min-h-screen bg-[#0b1a2b] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl top-0 right-0" />
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl bottom-0 left-0" />

      {/* Header */}
      <div className="bg-[#0b1a2b] border-b border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/brand-dashboard")}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#f5f0e6]" />
            </button>
            <h1 className="text-xl font-bold text-[#f5f0e6]">My Campaigns</h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        {/* Header Actions */}
        <div className="flex items-center justify-between mb-8">
          <div className="inline-block px-3 py-1 text-xs tracking-wide bg-white/10 rounded-full text-gray-400">
            {filteredCampaigns.length} campaigns
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCreateModal(true)}
            className="bg-[#f5f0e6] text-[#0b1a2b] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Campaign
          </motion.button>
        </div>

        {/* Filter Bar */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2 border-b border-white/10">
          {filters.map((filter) => (
            <motion.button
              key={filter}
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
                  layoutId="activeCampaignFilter"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#f5f0e6]"
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Campaigns Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCampaigns.map((campaign, index) => (
            <motion.div
              key={campaign.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-[#0b1a2b] rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all border border-white/10 cursor-pointer"
              onClick={() => alert(`Viewing campaign: ${campaign.title}`)}
            >
              <div className="aspect-video w-full bg-black/20 relative overflow-hidden">
                <img
                  src={campaign.image}
                  alt={campaign.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      campaign.status === "active"
                        ? "bg-green-500 text-white"
                        : campaign.status === "completed"
                        ? "bg-blue-500 text-white"
                        : "bg-gray-500 text-white"
                    }`}
                  >
                    {campaign.status}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#f5f0e6] mb-3">
                  {campaign.title}
                </h3>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <DollarSign className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300">Budget: {campaign.budget}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300">
                      {campaign.applicants} applicants, {campaign.accepted} accepted
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300">
                      {campaign.startDate} - {campaign.endDate}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <span className="bg-white/10 text-[#f5f0e6] px-3 py-1 rounded-full text-sm border border-white/10">
                    {campaign.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCampaigns.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <TrendingUp className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">
              No campaigns found
            </h3>
            <p className="text-gray-500 mb-6">
              Create your first campaign to start collaborating with creators
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowCreateModal(true)}
              className="bg-[#f5f0e6] text-[#0b1a2b] px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Your First Campaign
            </motion.button>
          </motion.div>
        )}
      </div>

      {/* Create Campaign Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-md w-full border border-white/10"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-6">
              Create New Campaign
            </h2>
            <div className="space-y-4 mb-6">
              <input
                type="text"
                placeholder="Campaign Title"
                value={newCampaign.title}
                onChange={(e) => setNewCampaign({ ...newCampaign, title: e.target.value })}
                className="w-full p-3 rounded-lg border border-white/10 bg-[#0b1a2b] text-[#f5f0e6] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
              />
              <textarea
                placeholder="Description"
                rows={4}
                value={newCampaign.description}
                onChange={(e) => setNewCampaign({ ...newCampaign, description: e.target.value })}
                className="w-full p-3 rounded-lg border border-white/10 bg-[#0b1a2b] text-[#f5f0e6] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
              />
              <input
                type="text"
                placeholder="Budget (e.g., $1000-2000)"
                value={newCampaign.budget}
                onChange={(e) => setNewCampaign({ ...newCampaign, budget: e.target.value })}
                className="w-full p-3 rounded-lg border border-white/10 bg-[#0b1a2b] text-[#f5f0e6] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
              />
              <select 
                value={newCampaign.category}
                onChange={(e) => setNewCampaign({ ...newCampaign, category: e.target.value })}
                className="w-full p-3 rounded-lg border border-white/10 bg-[#0b1a2b] text-[#f5f0e6] focus:outline-none focus:ring-2 focus:ring-[#f5f0e6]/30"
              >
                <option value="Lifestyle">Lifestyle</option>
                <option value="Tech">Tech</option>
                <option value="Fashion">Fashion</option>
                <option value="Food">Food</option>
                <option value="Beauty">Beauty</option>
                <option value="Travel">Travel</option>
              </select>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 bg-white/10 text-[#f5f0e6] py-3 rounded-lg font-semibold hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateCampaign}
                className="flex-1 bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition flex items-center justify-center gap-2"
              >
                Create
                <span>→</span>
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </div>
  );
}
