import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Instagram, Youtube, ArrowLeft, Edit, Plus, Upload, X, Star } from "lucide-react";
import Masonry from "react-responsive-masonry";
import ThemeToggle from "./ThemeToggle";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const mockPortfolio = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1620579998753-c8f2096030f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=1200",
    campaign: "Summer Fashion Editorial",
    brand: "StyleHaus",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1603219950587-b4f3f7ee87e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=600",
    campaign: "Modern Workspace",
    brand: "WorkFlow Co",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1775497950035-38677f62bb3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=1000",
    campaign: "Culinary Delights",
    brand: "TastyBites",
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1597295687204-630fb56da551?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=1200",
    campaign: "Urban Style",
    brand: "StreetWear",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1641430034785-47f6f91ab6cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=800",
    campaign: "Tech Minimal",
    brand: "GadgetPro",
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1625860633266-8707a63d6671?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=1000",
    campaign: "Gourmet Experience",
    brand: "FineEats",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1762341114881-669da93fef88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=600",
    campaign: "Digital Workspace",
    brand: "CreativeHub",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=1200",
    campaign: "Professional Portrait",
    brand: "BeautyBrand",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1770058428154-9eee8a6a1fbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=1000",
    campaign: "Natural Beauty",
    brand: "OrganicCo",
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1775513153018-0c7ac7899751?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=1200",
    campaign: "Chef's Table",
    brand: "GourmetKitchen",
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1758762641372-e3b52bf061d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=600",
    campaign: "Creative Office",
    brand: "DesignStudio",
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1584940121819-1883a5d3b0bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800&h=1000",
    campaign: "Business Professional",
    brand: "CorporateBrand",
  },
];

const mockReviews = [
  {
    id: 1,
    brand: "FreshBrews Co.",
    rating: 5.0,
    text: "Sneha delivered exceptional content that perfectly captured our brand's summer vibe. Her professionalism and creativity made the collaboration seamless. The engagement rates exceeded our expectations by 40%!",
    avatar: "https://images.unsplash.com/photo-1603219950587-b4f3f7ee87e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
    date: "2 weeks ago",
    project: "Summer Campaign",
  },
  {
    id: 2,
    brand: "TechGear Pro",
    rating: 5.0,
    text: "Working with Sneha was a pleasure. She understood our product immediately and created authentic content that resonated with her audience. Professional communication throughout.",
    avatar: "https://images.unsplash.com/photo-1641430034785-47f6f91ab6cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
    date: "1 month ago",
    project: "Product Launch Review",
  },
  {
    id: 3,
    brand: "BeautyBloom",
    rating: 4.8,
    text: "Incredibly talented creator with a keen eye for aesthetics. The content quality was outstanding and perfectly aligned with our skincare line's values.",
    avatar: "https://images.unsplash.com/photo-1597295687204-630fb56da551?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
    date: "1 month ago",
    project: "Skincare Tutorial",
  },
  {
    id: 4,
    brand: "StyleHaus",
    rating: 5.0,
    text: "Sneha's fashion sense and ability to style our pieces was remarkable. Her followers loved the content, and we saw a significant boost in sales during the campaign period.",
    avatar: "https://images.unsplash.com/photo-1620579998753-c8f2096030f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
    date: "2 months ago",
    project: "Spring Fashion",
  },
  {
    id: 5,
    brand: "GreenEats",
    rating: 4.9,
    text: "Great storytelling ability! Sneha made our healthy recipes look absolutely delicious. Her audience engagement was fantastic, with lots of saves and shares.",
    avatar: "https://images.unsplash.com/photo-1775497950035-38677f62bb3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100",
    date: "3 months ago",
    project: "Healthy Recipe Series",
  },
];

export default function CreatorPortfolioPage() {
  const navigate = useNavigate();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddWorkModal, setShowAddWorkModal] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [newWorkData, setNewWorkData] = useState({
    campaign: "",
    brand: "",
    description: "",
  });

  return (
    <div className="min-h-screen bg-[#0b1a2b] relative overflow-hidden">
      {/* Background blob effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl"></div>

      {/* Header */}
      <div className="bg-[#0b1a2b] border-b border-white/10 relative z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/creator-dashboard")}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#f5f0e6]" />
            </button>
            <h1 className="text-xl font-bold text-[#f5f0e6]">My Portfolio</h1>
          </div>
          <ThemeToggle />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0b1a2b] rounded-2xl p-8 mb-12 shadow-md border border-white/10"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300"
                alt="Profile"
                className="w-32 h-32 rounded-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-3">
                <h2 className="text-3xl font-bold text-[#f5f0e6]">Sneha M.</h2>

                {/* Rating Badge */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-full">
                  <Star className="w-5 h-5 fill-white text-white" />
                  <span className="font-bold text-white text-lg">4.9</span>
                  <span className="text-white text-sm opacity-90">(28)</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-white/10 border border-white/10 text-[#f5f0e6] px-3 py-1 rounded-full text-sm font-medium tracking-wide">
                  Lifestyle
                </span>
                <span className="bg-white/10 border border-white/10 text-[#f5f0e6] px-3 py-1 rounded-full text-sm font-medium tracking-wide">
                  Fashion
                </span>
                <span className="bg-white/10 border border-white/10 text-[#f5f0e6] px-3 py-1 rounded-full text-sm font-medium tracking-wide">
                  Beauty
                </span>
              </div>
              <p className="text-gray-400 mb-6 max-w-2xl">
                Content creator passionate about authentic storytelling and brand
                partnerships. Specializing in lifestyle, fashion, and beauty content with
                a focus on sustainable living and mindful consumption.
              </p>

              {/* Social Links */}
              <div className="flex gap-4 mb-6">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#f5f0e6] hover:text-[#f5f0e6]/80 px-4 py-2 rounded-lg border-2 border-white/10 hover:border-[#f5f0e6] transition-all"
                >
                  <Instagram className="w-4 h-4" />
                  <span className="text-sm font-medium">Instagram</span>
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#f5f0e6] hover:text-[#f5f0e6]/80 px-4 py-2 rounded-lg border-2 border-white/10 hover:border-[#f5f0e6] transition-all"
                >
                  <Youtube className="w-4 h-4" />
                  <span className="text-sm font-medium">YouTube</span>
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#f5f0e6]">25K</div>
                  <div className="text-sm text-gray-400">Followers</div>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#f5f0e6]">4.2%</div>
                  <div className="text-sm text-gray-400">Engagement</div>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#f5f0e6]">35</div>
                  <div className="text-sm text-gray-400">Campaigns</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-[#f5f0e6] mb-6">Portfolio</h3>

          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {/* Add New Work Card - Pinterest Style */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAddWorkModal(true)}
              className="break-inside-avoid bg-white/5 rounded-2xl p-12 cursor-pointer hover:bg-white/10 transition-all border-2 border-dashed border-white/10"
            >
              <div className="flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-[#f5f0e6] flex items-center justify-center mb-4">
                  <Plus className="w-8 h-8 text-[#0b1a2b]" strokeWidth={2.5} />
                </div>
                <p className="text-[#f5f0e6] font-semibold text-lg">
                  Create Pin
                </p>
              </div>
            </motion.div>

            {mockPortfolio.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (index + 1) * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="break-inside-avoid bg-[#0b1a2b] border border-white/10 rounded-2xl overflow-hidden cursor-pointer hover:shadow-xl transition-all group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.campaign}
                    className="w-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b1a2b]/90 via-[#0b1a2b]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end p-6">
                    <div>
                      <h4 className="font-bold text-[#f5f0e6] text-lg mb-1">
                        {item.campaign}
                      </h4>
                      <p className="text-sm text-gray-400">with {item.brand}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-[#f5f0e6]">
              Reviews & Ratings
            </h3>
            <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-full">
              <Star className="w-5 h-5 fill-white text-white" />
              <span className="font-bold text-white text-lg">4.9</span>
              <span className="text-white text-sm opacity-90">(28)</span>
            </div>
          </div>

          <div className="space-y-4">
            {(showAllReviews ? mockReviews : mockReviews.slice(0, 3)).map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-[#0b1a2b] rounded-2xl p-6 shadow-md border border-white/10 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  {/* Brand Avatar */}
                  <img
                    src={review.avatar}
                    alt={review.brand}
                    className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                  />

                  <div className="flex-1">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-bold text-[#f5f0e6] text-lg">
                          {review.brand}
                        </h4>
                        <p className="text-sm text-gray-400">
                          {review.project} • {review.date}
                        </p>
                      </div>
                      {/* Star Rating */}
                      <div className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold text-[#f5f0e6]">
                          {review.rating}
                        </span>
                      </div>
                    </div>

                    {/* Review Text */}
                    <p className="text-gray-400 leading-relaxed">
                      {review.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* View All Reviews Button */}
          {!showAllReviews && mockReviews.length > 3 && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAllReviews(true)}
              className="w-full mt-6 bg-white/10 hover:bg-white/20 border border-white/10 text-[#f5f0e6] py-4 rounded-xl font-semibold transition-all"
            >
              View All {mockReviews.length} Reviews →
            </motion.button>
          )}
          {showAllReviews && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAllReviews(false)}
              className="w-full mt-6 bg-white/10 hover:bg-white/20 border border-white/10 text-[#f5f0e6] py-4 rounded-xl font-semibold transition-all"
            >
              Show Less →
            </motion.button>
          )}
        </motion.div>
      </div>

      {/* Floating Edit Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setShowEditModal(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-[#f5f0e6] text-[#0b1a2b] rounded-full shadow-lg hover:shadow-xl flex items-center justify-center z-50"
      >
        <Edit className="w-5 h-5" />
      </motion.button>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-md w-full border border-white/10 max-h-[80vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-4">
              Edit Profile
            </h2>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Display Name
                </label>
                <input
                  type="text"
                  defaultValue="Sneha M."
                  className="w-full px-4 py-2 rounded-lg border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] focus:border-[#f5f0e6] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Bio
                </label>
                <textarea
                  rows={4}
                  defaultValue="Content creator passionate about authentic storytelling and brand partnerships."
                  className="w-full px-4 py-2 rounded-lg border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] focus:border-[#f5f0e6] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Instagram Handle
                </label>
                <input
                  type="text"
                  placeholder="@yourusername"
                  className="w-full px-4 py-2 rounded-lg border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] placeholder-gray-500 focus:border-[#f5f0e6] outline-none"
                />
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowEditModal(false);
                  alert("Profile updated successfully!");
                }}
                className="flex-1 bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-xl font-semibold hover:bg-[#f5f0e6]/90 transition-colors"
              >
                Save Changes →
              </button>
              <button
                onClick={() => setShowEditModal(false)}
                className="flex-1 bg-white/10 border border-white/10 text-[#f5f0e6] py-3 rounded-xl font-semibold hover:bg-white/20 transition-colors"
              >
                Cancel
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Add Work Modal */}
      {showAddWorkModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-6 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-[#0b1a2b] rounded-3xl p-8 max-w-2xl w-full border border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-[#f5f0e6]">
                Add New Project
              </h2>
              <button
                onClick={() => {
                  setShowAddWorkModal(false);
                  setImagePreview(null);
                  setNewWorkData({ campaign: "", brand: "", description: "" });
                }}
                className="p-2 hover:bg-white/5 rounded-full transition-colors"
              >
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-semibold text-[#f5f0e6] mb-3">
                  Project Image
                </label>
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragActive(true);
                  }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    const file = e.dataTransfer.files[0];
                    if (file && file.type.startsWith("image/")) {
                      const reader = new FileReader();
                      reader.onload = (e) => setImagePreview(e.target?.result as string);
                      reader.readAsDataURL(file);
                    }
                  }}
                  className={`relative border-2 border-dashed rounded-2xl p-8 transition-all ${
                    dragActive
                      ? "border-[#f5f0e6] bg-white/5"
                      : "border-white/10 hover:border-[#f5f0e6]/50"
                  }`}
                >
                  {imagePreview ? (
                    <div className="relative">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-64 object-cover rounded-xl"
                      />
                      <button
                        onClick={() => setImagePreview(null)}
                        className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <div className="text-center">
                      <div className="bg-[#f5f0e6] rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                        <Upload className="w-8 h-8 text-[#0b1a2b]" />
                      </div>
                      <p className="text-[#f5f0e6] font-medium mb-2">
                        Drag and drop your image here
                      </p>
                      <p className="text-gray-400 text-sm mb-4">
                        or click to browse
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onload = (e) =>
                              setImagePreview(e.target?.result as string);
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                      />
                      <p className="text-xs text-gray-500">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Campaign Name */}
              <div>
                <label className="block text-sm font-semibold text-[#f5f0e6] mb-2">
                  Campaign Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., Spring Collection 2026"
                  value={newWorkData.campaign}
                  onChange={(e) =>
                    setNewWorkData({ ...newWorkData, campaign: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] placeholder-gray-500 focus:border-[#f5f0e6] outline-none transition-colors"
                />
              </div>

              {/* Brand Name */}
              <div>
                <label className="block text-sm font-semibold text-[#f5f0e6] mb-2">
                  Brand Name
                </label>
                <input
                  type="text"
                  placeholder="e.g., FashionCo"
                  value={newWorkData.brand}
                  onChange={(e) =>
                    setNewWorkData({ ...newWorkData, brand: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] placeholder-gray-500 focus:border-[#f5f0e6] outline-none transition-colors"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-[#f5f0e6] mb-2">
                  Description (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about this project..."
                  value={newWorkData.description}
                  onChange={(e) =>
                    setNewWorkData({ ...newWorkData, description: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] placeholder-gray-500 focus:border-[#f5f0e6] outline-none transition-colors resize-none"
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mt-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  if (
                    !imagePreview ||
                    !newWorkData.campaign.trim() ||
                    !newWorkData.brand.trim()
                  ) {
                    alert("Please fill in all required fields and upload an image!");
                    return;
                  }
                  setShowAddWorkModal(false);
                  setImagePreview(null);
                  setNewWorkData({ campaign: "", brand: "", description: "" });
                  alert(
                    `Project "${newWorkData.campaign}" for ${newWorkData.brand} added to your portfolio!`
                  );
                }}
                className="flex-1 bg-[#f5f0e6] hover:bg-[#f5f0e6]/90 text-[#0b1a2b] py-4 rounded-xl font-semibold shadow-lg transition-all"
              >
                Add to Portfolio →
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setShowAddWorkModal(false);
                  setImagePreview(null);
                  setNewWorkData({ campaign: "", brand: "", description: "" });
                }}
                className="px-8 bg-white/10 border border-white/10 hover:bg-white/20 text-[#f5f0e6] py-4 rounded-xl font-semibold transition-all"
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
