import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { ArrowLeft, Instagram, Youtube, Star, MapPin, Briefcase } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const mockCreatorData = {
  name: "Sneha M.",
  niche: "Lifestyle & Fashion",
  avatar: "https://images.unsplash.com/photo-1655249481446-25d575f1c054?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
  followers: "25K",
  engagement: "4.2%",
  rating: 4.9,
  reviewCount: 28,
  completedProjects: 35,
  bio: "Content creator passionate about authentic storytelling and brand partnerships. Specializing in lifestyle, fashion, and beauty content with a focus on sustainable living and mindful consumption.",
  location: "Los Angeles, CA",
  languages: ["English", "Hindi"],
  rates: "$500 - $2,000",
};

const mockPortfolio = [
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=800&fit=crop",
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&h=700&fit=crop",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=500&fit=crop",
  "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&h=600&fit=crop",
  "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=750&fit=crop",
  "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=600&h=400&fit=crop",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&h=650&fit=crop",
];

const mockReviews = [
  {
    id: 1,
    brand: "FreshBrews Co.",
    rating: 5.0,
    text: "Exceptional content quality and professionalism. Highly recommended!",
    date: "2 weeks ago",
  },
  {
    id: 2,
    brand: "TechGear Pro.",
    rating: 5.0,
    text: "Great collaboration! Authentic content that resonated with the audience.",
    date: "1 month ago",
  },
  {
    id: 3,
    brand: "BeautyBloom",
    rating: 4.8,
    text: "Talented creator with excellent communication throughout the project.",
    date: "1 month ago",
  },
];

export default function PublicCreatorProfile() {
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
            <h1 className="text-xl font-bold text-[#f5f0e6]">Creator Profile</h1>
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
            {/* Avatar */}
            <img
              src={mockCreatorData.avatar}
              alt={mockCreatorData.name}
              className="w-32 h-32 rounded-full object-cover"
            />

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-[#f5f0e6] mb-2">
                    {mockCreatorData.name}
                  </h2>
                  <p className="text-gray-400 text-lg mb-3">
                    {mockCreatorData.niche}
                  </p>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {mockCreatorData.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Briefcase className="w-4 h-4" />
                      {mockCreatorData.completedProjects} projects
                    </div>
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-500 to-orange-500 px-4 py-2 rounded-full">
                  <Star className="w-5 h-5 fill-white text-white" />
                  <span className="font-bold text-white text-lg">{mockCreatorData.rating}</span>
                  <span className="text-white text-sm opacity-90">
                    ({mockCreatorData.reviewCount})
                  </span>
                </div>
              </div>

              <p className="text-gray-400 mb-6 max-w-3xl">
                {mockCreatorData.bio}
              </p>

              {/* Social & Stats */}
              <div className="flex flex-wrap gap-4 mb-6">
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

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#f5f0e6]">
                    {mockCreatorData.followers}
                  </div>
                  <div className="text-sm text-gray-400">Followers</div>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#f5f0e6]">
                    {mockCreatorData.engagement}
                  </div>
                  <div className="text-sm text-gray-400">Engagement</div>
                </div>
                <div className="bg-white/10 border border-white/10 rounded-xl p-4 text-center">
                  <div className="text-2xl font-bold text-[#f5f0e6]">
                    {mockCreatorData.rates}
                  </div>
                  <div className="text-sm text-gray-400">Rate Range</div>
                </div>
              </div>

              {/* Contact Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full md:w-auto bg-[#f5f0e6] text-[#0b1a2b] px-8 py-4 rounded-xl font-semibold hover:bg-[#f5f0e6]/90 transition-all"
              >
                Contact Creator →
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Portfolio Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold text-[#f5f0e6] mb-6">Portfolio</h3>
          <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
            {mockPortfolio.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 + index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className="break-inside-avoid rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer border border-white/10"
              >
                <img
                  src={image}
                  alt={`Portfolio ${index + 1}`}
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
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-[#f5f0e6] mb-6">
            Recent Reviews
          </h3>
          <div className="space-y-4">
            {mockReviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="bg-[#0b1a2b] rounded-2xl p-6 shadow-md border border-white/10"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-bold text-[#f5f0e6]">{review.brand}</h4>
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
