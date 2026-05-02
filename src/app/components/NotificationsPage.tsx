import { motion } from "motion/react";
import { useNavigate } from "react-router";
import { ArrowLeft, Bell, CheckCircle, Star, MessageCircle, Briefcase, TrendingUp } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const mockNotifications = [
  {
    id: 1,
    type: "application",
    icon: CheckCircle,
    title: "Application Accepted",
    message: "FreshBrews Co. accepted your application for Summer Campaign",
    timestamp: "5 minutes ago",
    isRead: false,
  },
  {
    id: 2,
    type: "message",
    icon: MessageCircle,
    title: "New Message",
    message: "TechGear Pro sent you a message",
    timestamp: "1 hour ago",
    isRead: false,
  },
  {
    id: 3,
    type: "review",
    icon: Star,
    title: "New Review",
    message: "BeautyBloom left you a 5-star review!",
    timestamp: "2 hours ago",
    isRead: false,
  },
  {
    id: 4,
    type: "project",
    icon: Briefcase,
    title: "New Project Match",
    message: "3 new projects match your profile",
    timestamp: "3 hours ago",
    isRead: true,
  },
  {
    id: 5,
    type: "milestone",
    icon: TrendingUp,
    title: "Milestone Reached",
    message: "Congratulations! You've completed 35 projects",
    timestamp: "1 day ago",
    isRead: true,
  },
  {
    id: 6,
    type: "message",
    icon: MessageCircle,
    title: "New Message",
    message: "StyleHaus wants to discuss a new collaboration",
    timestamp: "2 days ago",
    isRead: true,
  },
  {
    id: 7,
    type: "application",
    icon: CheckCircle,
    title: "Payment Received",
    message: "You received $850 from GreenEats campaign",
    timestamp: "3 days ago",
    isRead: true,
  },
];

export default function NotificationsPage() {
  const navigate = useNavigate();

  const getIconColor = (type: string) => {
    switch (type) {
      case "application":
        return "text-green-400";
      case "message":
        return "text-blue-400";
      case "review":
        return "text-yellow-400";
      case "project":
        return "text-purple-400";
      case "milestone":
        return "text-orange-400";
      default:
        return "text-gray-400";
    }
  };

  return (
    <div className="min-h-screen bg-[#0b1a2b] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl top-0 right-0" />
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl bottom-0 left-0" />

      {/* Header */}
      <div className="bg-[#0b1a2b] border-b border-white/10 relative z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#f5f0e6]" />
            </button>
            <h1 className="text-xl font-bold text-[#f5f0e6]">Notifications</h1>
          </div>
          <ThemeToggle />
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8 relative z-10">
        {/* Header Actions */}
        <div className="flex items-center justify-between mb-6">
          <div className="inline-block px-3 py-1 text-xs tracking-wide bg-white/10 rounded-full text-gray-400">
            {mockNotifications.filter((n) => !n.isRead).length} unread
          </div>
          <button className="text-sm text-[#f5f0e6] hover:opacity-80 transition">
            Mark all as read
          </button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {mockNotifications.map((notification, index) => {
            const Icon = notification.icon;
            return (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.02 }}
                className={`bg-[#0b1a2b] rounded-2xl p-5 border cursor-pointer transition-all ${
                  notification.isRead
                    ? "border-white/10 hover:border-white/20"
                    : "border-[#f5f0e6]/30 hover:border-[#f5f0e6]/50"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`p-3 rounded-full bg-white/10 ${getIconColor(
                      notification.type
                    )}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-1">
                      <h3
                        className={`font-semibold ${
                          notification.isRead ? "text-gray-300" : "text-[#f5f0e6]"
                        }`}
                      >
                        {notification.title}
                      </h3>
                      {!notification.isRead && (
                        <span className="w-2 h-2 bg-[#f5f0e6] rounded-full"></span>
                      )}
                    </div>
                    <p className="text-sm text-gray-400 mb-2">{notification.message}</p>
                    <p className="text-xs text-gray-500">{notification.timestamp}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State (if needed) */}
        {mockNotifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <Bell className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-400 mb-2">No notifications</h3>
            <p className="text-gray-500">You're all caught up!</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
