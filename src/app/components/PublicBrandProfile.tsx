import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Star, MapPin, Building2, Globe } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const mockBrandData = {
  name: "FreshBrews Co.",
  industry: "Food & Beverage",
  logo: "https://images.unsplash.com/photo-1603219950587-b4f3f7ee87e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  rating: 4.8,
  reviewCount: 24,
  activeProjects: 3,
  completedCampaigns: 18,
  bio: "Premium coffee brand focused on sustainable sourcing and authentic connections. We partner with creators who share our values of quality, sustainability, and community building.",
  location: "Portland, OR",
  founded: "2018",
  website: "freshbrewsco.com",
};

const mockProjects = [
  {
    id: 1,
    title: "Summer Campaign",
    budget: "$500 - $1,000",
    category: "Lifestyle",
    description: "Looking for lifestyle creators to showcase our summer blend collection.",
  },
  {
    id: 2,
    title: "Sustainability Series",
    budget: "$800 - $1,500",
    category: "Lifestyle",
    description: "Multi-part campaign highlighting our eco-friendly practices and partnerships.",
  },
];

const mockCampaignGallery = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=700&fit=crop",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=600&h=500&fit=crop",
  "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=600&h=750&fit=crop",
  "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=650&fit=crop",
];

const mockReviews = [
  {
    id: 1,
    creator: "Sneha M.",
    rating: 5.0,
    text: "Great brand to work with! Professional, timely payments, and creative freedom.",
    date: "3 weeks ago",
  },
  {
    id: 2,
    creator: "Alex Chen",
    rating: 4.8,
    text: "Wonderful collaboration. The team was supportive and the brief was clear.",
    date: "1 month ago",
  },
  {
    id: 3,
    creator: "Maya Rodriguez",
    rating: 4.7,
    text: "Smooth process from start to finish. Would definitely work with them again!",
    date: "2 months ago",
  },
];

export default function PublicBrandProfile() {
  const navigate = useNavigate();
  const { id } = useParams();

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
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#f5f0e6]" />
            </button>
            <h1 className="text-xl font-bold text-[#f5f0e6]">Brand Profile</h1>
          </div>
          <ThemeToggle />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-12 relative z-10">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0b1a2b] rounded-2xl p-8 mb-8 shadow-md border border-white/10"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Logo */}
            <img
              src={mockBrandData.logo}
              alt={mockBrandData.name}
              className="w-32 h-32 rounded-2xl object-cover"
            />

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-[#f5f0e6] mb-2">
                    {mockBrandData.name}
                  </h2>
                  <p className="text-gray-400 text-lg mb-3">
                    {mockBrandData.industry}
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {mockBrandData.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Building2 className="w-4 h-4" />
                      Founded {mockBrandData.founded}
                    </div>
                    <div className="flex items-center gap-1">
                      <Globe className="w-4 h-4" />
                      {mockBrandData.website}
                    </div>
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-full">
                  <Star className="w-5 h-5 fill-white text-white" />
                  <span className="font-bold text-white text-lg">{mockBrandData.rating}</span>
                  <span className="text-white text-sm opacity-90">
                    ({mockBrandData.reviewCount})
                  </span>
                </div>
              </div>

              <p className="text-gray-400 mb-6 max-w-3xl">
                {mockBrandData.bio}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#f5f0e6]">
                    {mockBrandData.activeProjects}
                  </div>
                  <div className="text-sm text-gray-400">Active Projects</div>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#f5f0e6]">
                    {mockBrandData.completedCampaigns}
                  </div>
                  <div className="text-sm text-gray-400">
                    Completed Campaigns
                  </div>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#f5f0e6]">
                    {mockBrandData.rating}★
                  </div>
                  <div className="text-sm text-gray-400">Brand Rating</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Active Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold text-[#f5f0e6] mb-6">
            Active Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {mockProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                className="bg-[#0b1a2b] rounded-2xl p-6 shadow-md border border-white/10"
              >
                <h4 className="font-bold text-[#f5f0e6] text-lg mb-2">
                  {project.title}
                </h4>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex gap-2 flex-wrap">
                  <span className="bg-white/10 border border-white/10 text-[#f5f0e6] px-3 py-1 rounded-full text-sm font-medium tracking-wide">
                    {project.budget}
                  </span>
                  <span className="bg-white/10 border border-white/10 text-gray-400 px-3 py-1 rounded-full text-sm tracking-wide">
                    {project.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Campaign Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold text-[#f5f0e6] mb-6">
            Past Campaigns
          </h3>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {mockCampaignGallery.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="break-inside-avoid rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer border border-white/10"
              >
                <img
                  src={image}
                  alt={`Campaign ${index + 1}`}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Reviews Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-[#f5f0e6] mb-6">
            Creator Reviews
          </h3>
          <div className="space-y-4">
            {mockReviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
                className="bg-[#0b1a2b] rounded-2xl p-6 shadow-md border border-white/10"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-bold text-[#f5f0e6]">{review.creator}</h4>
                    <p className="text-sm text-gray-400">{review.date}</p>
                  </div>
                  <div className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-[#f5f0e6]">
                      {review.rating}
                    </span>
                  </div>
                </div>
                <p className="text-gray-400">{review.text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
