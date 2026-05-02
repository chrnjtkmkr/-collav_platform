import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router";
import {
  Send, Search, MoreVertical, Pin, ChevronDown, Paperclip,
  Smile, Phone, Video, Info, X, Users, DollarSign, Calendar,
  FileText, Check, Briefcase, TrendingUp, ArrowLeft, Settings,
  HelpCircle, LogOut, Globe, Lock, User as UserIcon, Bell as BellIcon
} from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const defaultConversations = [
  {
    id: 1,
    name: "FreshBrews Co.",
    type: "Brand",
    avatar: "https://images.unsplash.com/photo-1603219950587-b4f3f7ee87e7?w=100&h=100&fit=crop",
    lastMessage: "When can you start the campaign?",
    timestamp: "2m",
    unread: 2,
    isPinned: true,
    status: "typing...",
    campaign: "Summer Lifestyle Campaign",
    budget: "$800-1200",
    campaignStatus: "In Progress",
  },
  {
    id: 2,
    name: "Sneha M.",
    type: "Creator",
    avatar: "https://images.unsplash.com/photo-1655249481446-25d575f1c054?w=100&h=100&fit=crop",
    lastMessage: "I've sent the first draft!",
    timestamp: "15m",
    unread: 0,
    isPinned: true,
    campaign: "Tech Product Review",
    budget: "$1500",
    campaignStatus: "Pending Review",
  },
  {
    id: 3,
    name: "TechGear Pro",
    type: "Brand",
    avatar: "https://images.unsplash.com/photo-1641430034785-47f6f91ab6cf?w=100&h=100&fit=crop",
    lastMessage: "Product samples shipped today",
    timestamp: "1h",
    unread: 0,
    isPinned: false,
    campaign: "Product Launch Review",
    budget: "$1200",
    campaignStatus: "Active",
  },
  {
    id: 4,
    name: "BeautyBloom",
    type: "Brand",
    avatar: "https://images.unsplash.com/photo-1597295687204-630fb56da551?w=100&h=100&fit=crop",
    lastMessage: "Payment processed successfully!",
    timestamp: "3h",
    unread: 1,
    isPinned: false,
    campaign: "Skincare Tutorial Series",
    budget: "$950",
    campaignStatus: "Completed",
  },
  {
    id: 5,
    name: "Alex Chen",
    type: "Creator",
    avatar: "https://images.unsplash.com/photo-1584940121819-1883a5d3b0bd?w=100&h=100&fit=crop",
    lastMessage: "Sure, I can do that!",
    timestamp: "5h",
    unread: 0,
    isPinned: false,
    campaign: "Gaming Setup Showcase",
    budget: "$600",
    campaignStatus: "Active",
  },
];

const defaultMessages: Record<number, Array<{ id: number; sender: string; text: string; timestamp: string; isMe: boolean; type?: string; data?: any }>> = {
  1: [
    {
      id: 1,
      sender: "FreshBrews Co.",
      text: "Hi! We loved your portfolio and think you'd be perfect for our Summer Lifestyle Campaign. Are you available to discuss this opportunity?",
      timestamp: "10:30 AM",
      isMe: false,
    },
    {
      id: 2,
      sender: "You",
      text: "Thank you so much! Yes, I'm definitely interested. Can you share more details about the campaign?",
      timestamp: "10:35 AM",
      isMe: true,
    },
    {
      id: 3,
      sender: "FreshBrews Co.",
      text: "Great! We're launching a new line of organic coffee blends and need authentic lifestyle content. Budget is $800-1200 depending on deliverables.",
      timestamp: "10:40 AM",
      isMe: false,
    },
    {
      id: 4,
      sender: "FreshBrews Co.",
      type: "campaign-details",
      text: "",
      timestamp: "10:40 AM",
      isMe: false,
      data: {
        campaign: "Summer Lifestyle Campaign",
        deliverables: ["3 Instagram Posts", "2 Instagram Stories", "1 Reel"],
        deadline: "June 30, 2026",
        budget: "$1,200",
        bonus: "$300 for reaching 50K impressions",
      }
    },
    {
      id: 5,
      sender: "You",
      text: "This looks perfect! I love the concept and the deliverables align well with my content style. I'm in!",
      timestamp: "10:45 AM",
      isMe: true,
    },
    {
      id: 6,
      sender: "FreshBrews Co.",
      text: "Fantastic! I'll send over the contract and we can schedule a kickoff call. When can you start the campaign?",
      timestamp: "10:50 AM",
      isMe: false,
    },
  ],
  2: [
    {
      id: 1,
      sender: "Sneha M.",
      text: "Hi! I've completed the first draft of the product review video. Should I send it for your review?",
      timestamp: "09:15 AM",
      isMe: false,
    },
    {
      id: 2,
      sender: "You",
      text: "Yes please! Upload it to the shared drive and I'll review it today.",
      timestamp: "09:20 AM",
      isMe: true,
    },
    {
      id: 3,
      sender: "Sneha M.",
      text: "I've sent the first draft!",
      timestamp: "09:30 AM",
      isMe: false,
    },
  ],
  3: [],
  4: [],
  5: [],
};

export default function MessagesPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [conversations, setConversations] = useState(defaultConversations);
  const [allMessages, setAllMessages] = useState<Record<number, Array<{ id: number; sender: string; text: string; timestamp: string; isMe: boolean; type?: string; data?: any }>>>(defaultMessages);
  const [selectedChat, setSelectedChat] = useState(defaultConversations[0]);
  const [messageText, setMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCampaignInfo, setShowCampaignInfo] = useState(true);
  const [showVideoCall, setShowVideoCall] = useState(false);
  const [showScheduleMeeting, setShowScheduleMeeting] = useState(false);
  const [showPaymentDetails, setShowPaymentDetails] = useState(false);
  const [showContract, setShowContract] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showAttachment, setShowAttachment] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [profileVisibility, setProfileVisibility] = useState("Public");
  const [displayName, setDisplayName] = useState("You");

  useEffect(() => {
    const storedConversations = localStorage.getItem("collav_conversations");
    if (storedConversations) {
      const parsed = JSON.parse(storedConversations);
      setConversations(parsed);
      if (parsed.length > 0) {
        setSelectedChat(parsed[0]);
      }
    }

    const storedMessages = localStorage.getItem("collav_messages");
    if (storedMessages) {
      setAllMessages(JSON.parse(storedMessages));
    }

    // Load settings from localStorage
    const savedDisplayName = localStorage.getItem("collav_display_name");
    const savedVisibility = localStorage.getItem("collav_profile_visibility");
    const savedNotifications = localStorage.getItem("collav_email_notifications");

    if (savedDisplayName) setDisplayName(savedDisplayName);
    if (savedVisibility) setProfileVisibility(savedVisibility);
    if (savedNotifications) setEmailNotifications(savedNotifications === "true");

    if (location.state?.newConversation) {
      const newConv = location.state.newConversation;
      const updatedConvs = [newConv, ...conversations.filter(c => c.id !== newConv.id)];
      setConversations(updatedConvs);
      setSelectedChat(newConv);
      localStorage.setItem("collav_conversations", JSON.stringify(updatedConvs));

      if (location.state.initialMessage) {
        const newMessage = {
          id: Date.now(),
          sender: "Me",
          text: location.state.initialMessage,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isMe: true,
        };
        const updatedMessages = {
          ...allMessages,
          [newConv.id]: [newMessage],
        };
        setAllMessages(updatedMessages);
        localStorage.setItem("collav_messages", JSON.stringify(updatedMessages));
      }
    }
  }, []);

  const handleSendMessage = () => {
    if (messageText.trim() && selectedChat) {
      const newMessage = {
        id: Date.now(),
        sender: "Me",
        text: messageText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isMe: true,
      };

      const updatedMessages = {
        ...allMessages,
        [selectedChat.id]: [...(allMessages[selectedChat.id] || []), newMessage],
      };

      setAllMessages(updatedMessages);
      localStorage.setItem("collav_messages", JSON.stringify(updatedMessages));

      const updatedConversations = conversations.map(conv =>
        conv.id === selectedChat.id
          ? { ...conv, lastMessage: messageText, timestamp: "Just now", unread: 0 }
          : conv
      );
      setConversations(updatedConversations);
      localStorage.setItem("collav_conversations", JSON.stringify(updatedConversations));

      setMessageText("");
    }
  };

  const filteredConversations = conversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conv.campaign?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentMessages = allMessages[selectedChat?.id] || [];
  const pinnedConversations = filteredConversations.filter(c => c.isPinned);
  const regularConversations = filteredConversations.filter(c => !c.isPinned);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
      case "In Progress":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "Pending Review":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
      case "Completed":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      default:
        return "bg-gray-500/20 text-gray-400 border-gray-500/30";
    }
  };

  return (
    <div className="h-screen bg-[#0a1628] flex overflow-hidden">
      {/* Background blobs */}
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl top-0 right-0" />
      <div className="absolute w-96 h-96 bg-[#f5f0e6]/5 rounded-full blur-3xl bottom-0 left-0" />

      {/* Left Sidebar - Icon Navigation */}
      <div className="w-20 bg-[#0d1b2e] border-r border-white/5 flex flex-col items-center py-6 gap-6 relative z-10">
        <div className="w-12 h-12 bg-[#f5f0e6] rounded-xl flex items-center justify-center cursor-pointer" onClick={() => navigate(-1)}>
          <span className="text-[#0a1628] font-bold text-xl">C</span>
        </div>
        <div className="flex-1 flex flex-col gap-4">
          <button className="w-12 h-12 rounded-xl bg-[#f5f0e6]/10 hover:bg-[#f5f0e6]/20 flex items-center justify-center transition-colors">
            <Users className="w-5 h-5 text-[#f5f0e6]" />
          </button>
          <button
            onClick={() => setShowSettings(true)}
            className="w-12 h-12 rounded-xl hover:bg-[#f5f0e6]/10 flex items-center justify-center transition-colors"
            title="Settings"
          >
            <Settings className="w-5 h-5 text-gray-400" />
          </button>
          <button
            onClick={() => setShowHelp(true)}
            className="w-12 h-12 rounded-xl hover:bg-[#f5f0e6]/10 flex items-center justify-center transition-colors"
            title="Help"
          >
            <HelpCircle className="w-5 h-5 text-gray-400" />
          </button>
        </div>
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="w-12 h-12 rounded-xl hover:bg-red-500/10 flex items-center justify-center transition-colors"
          title="Logout"
        >
          <LogOut className="w-5 h-5 text-red-400" />
        </button>
      </div>

      <div className="flex-1 flex relative z-10">
        <div className="flex-1 grid grid-cols-12 gap-0 h-full">
          {/* Conversations List */}
          <div className="col-span-3 bg-[#0d1b2e] border-r border-white/5 overflow-hidden flex flex-col">
            {/* Header */}
            <div className="p-6 border-b border-white/5">
              <h1 className="text-2xl font-bold text-[#f5f0e6] mb-4">Messages</h1>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search collaborations"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#0a1628] border border-white/10 text-[#f5f0e6] text-sm placeholder-gray-500 focus:outline-none focus:border-[#f5f0e6]/30"
                />
              </div>
            </div>

            {/* Pinned */}
            {pinnedConversations.length > 0 && (
              <div className="border-b border-white/5">
                <div className="px-6 py-3 flex items-center justify-between">
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Pinned</span>
                  <Pin className="w-3 h-3 text-gray-400" />
                </div>
                {pinnedConversations.map((conv) => (
                  <div
                    key={conv.id}
                    onClick={() => setSelectedChat(conv)}
                    className={`px-6 py-3 cursor-pointer transition-colors hover:bg-[#0a1628] ${
                      selectedChat.id === conv.id ? "bg-[#0a1628]" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <img src={conv.avatar} alt={conv.name} className="w-11 h-11 rounded-full object-cover" />
                        {conv.unread > 0 && (
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#f5f0e6] text-[#0a1628] text-xs rounded-full flex items-center justify-center font-bold">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-0.5">
                          <h3 className="font-semibold text-[#f5f0e6] text-sm">{conv.name}</h3>
                          <span className="text-xs text-gray-500">{conv.timestamp}</span>
                        </div>
                        <p className="text-xs text-gray-400 truncate">{conv.status || conv.lastMessage}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* All Conversations */}
            <div className="flex-1 overflow-y-auto">
              <div className="px-6 py-3 flex items-center justify-between cursor-pointer hover:bg-[#0a1628]">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">All Conversations</span>
                <ChevronDown className="w-3 h-3 text-gray-400" />
              </div>
              {regularConversations.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelectedChat(conv)}
                  className={`px-6 py-3 cursor-pointer transition-colors hover:bg-[#0a1628] ${
                    selectedChat.id === conv.id ? "bg-[#0a1628]" : ""
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <img src={conv.avatar} alt={conv.name} className="w-11 h-11 rounded-full object-cover" />
                      {conv.unread > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#f5f0e6] text-[#0a1628] text-xs rounded-full flex items-center justify-center font-bold">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-0.5">
                        <h3 className="font-semibold text-[#f5f0e6] text-sm">{conv.name}</h3>
                        <span className="text-xs text-gray-500">{conv.timestamp}</span>
                      </div>
                      <p className="text-xs text-gray-400 truncate">{conv.lastMessage}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className={`${showCampaignInfo ? "col-span-6" : "col-span-9"} bg-[#0a1628] flex flex-col overflow-hidden`}>
            {/* Chat Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={selectedChat.avatar} alt={selectedChat.name} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <h2 className="font-semibold text-[#f5f0e6]">{selectedChat.name}</h2>
                  <p className="text-xs text-gray-400">{selectedChat.campaign}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowVideoCall(true)}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <Video className="w-5 h-5 text-gray-400" />
                </button>
                <button
                  onClick={() => alert(`Calling ${selectedChat.name}...`)}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <Phone className="w-5 h-5 text-gray-400" />
                </button>
                <button
                  onClick={() => setShowCampaignInfo(!showCampaignInfo)}
                  className={`p-2 rounded-lg transition-colors ${showCampaignInfo ? "bg-[#f5f0e6]/10 text-[#f5f0e6]" : "hover:bg-white/5 text-gray-400"}`}
                >
                  <Info className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-4">
                <div className="flex justify-center my-4">
                  <span className="text-xs text-gray-500 bg-white/5 px-3 py-1 rounded-full">Today</span>
                </div>
                {currentMessages.map((message) => (
                  <div key={message.id}>
                    {message.type === "campaign-details" ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-[#f5f0e6]/10 border border-[#f5f0e6]/20 rounded-xl p-4 space-y-3"
                      >
                        <div className="flex items-center gap-2 mb-3">
                          <Briefcase className="w-5 h-5 text-[#f5f0e6]" />
                          <h4 className="font-semibold text-[#f5f0e6]">{message.data.campaign}</h4>
                        </div>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                          <div>
                            <p className="text-gray-400 text-xs mb-1">Budget</p>
                            <p className="text-[#f5f0e6] font-semibold">{message.data.budget}</p>
                          </div>
                          <div>
                            <p className="text-gray-400 text-xs mb-1">Deadline</p>
                            <p className="text-[#f5f0e6] font-semibold">{message.data.deadline}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-gray-400 text-xs mb-2">Deliverables</p>
                          <div className="flex flex-wrap gap-2">
                            {message.data.deliverables.map((item: string, i: number) => (
                              <span key={i} className="bg-[#f5f0e6]/20 text-[#f5f0e6] px-2 py-1 rounded text-xs">
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                        {message.data.bonus && (
                          <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-2">
                            <p className="text-xs text-green-400">💰 Bonus: {message.data.bonus}</p>
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <div className={`flex ${message.isMe ? "justify-end" : "justify-start"} gap-3`}>
                        {!message.isMe && (
                          <img src={selectedChat.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
                        )}
                        <div className={`max-w-md ${message.isMe ? "" : "space-y-1"}`}>
                          {!message.isMe && <p className="text-xs font-semibold text-[#f5f0e6] px-1">{message.sender}</p>}
                          <div className={`px-4 py-3 rounded-2xl ${
                            message.isMe ? "bg-[#f5f0e6] text-[#0b1a2b]" : "bg-white/10 text-[#f5f0e6]"
                          }`}>
                            <p className="text-sm leading-relaxed">{message.text}</p>
                          </div>
                          <p className={`text-xs px-1 flex items-center gap-1 ${
                            message.isMe ? "text-gray-500 justify-end" : "text-gray-500"
                          }`}>
                            {message.timestamp}
                            {message.isMe && <Check className="w-3 h-3" />}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Message Input */}
            <div className="p-4 border-t border-white/10">
              <div className="flex items-center gap-3">
                <label className="p-2 hover:bg-white/5 rounded-lg transition-colors cursor-pointer">
                  <Paperclip className="w-5 h-5 text-gray-400" />
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        alert(`File selected: ${e.target.files[0].name}`);
                      }
                    }}
                  />
                </label>
                <input
                  type="text"
                  placeholder="Type a message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1 px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-[#f5f0e6] text-sm placeholder-gray-500 focus:outline-none focus:border-[#f5f0e6]/30"
                />
                <button
                  onClick={() => setMessageText(messageText + " 😊")}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <Smile className="w-5 h-5 text-gray-400" />
                </button>
                <button
                  onClick={handleSendMessage}
                  className="px-5 py-2.5 bg-[#f5f0e6] text-[#0b1a2b] rounded-lg font-semibold hover:opacity-90 transition-colors flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send
                </button>
              </div>
            </div>
          </div>

          {/* Campaign Info Sidebar */}
          {showCampaignInfo && (
            <div className="col-span-3 bg-[#0d1b2e] border-l border-white/5 flex flex-col overflow-hidden">
              <div className="p-4 border-b border-white/10 flex items-center justify-between">
                <h2 className="font-semibold text-[#f5f0e6]">Campaign Details</h2>
                <button onClick={() => setShowCampaignInfo(false)} className="p-1 hover:bg-white/5 rounded-lg transition-colors">
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* Campaign Status */}
                <div>
                  <div className={`px-3 py-2 rounded-lg border text-center ${getStatusColor(selectedChat.campaignStatus || "")}`}>
                    <p className="text-sm font-semibold">{selectedChat.campaignStatus}</p>
                  </div>
                </div>

                {/* Profile */}
                <div className="flex flex-col items-center text-center">
                  <img src={selectedChat.avatar} alt={selectedChat.name} className="w-20 h-20 rounded-full object-cover mb-3" />
                  <h3 className="font-semibold text-[#f5f0e6]">{selectedChat.name}</h3>
                  <p className="text-xs text-gray-400">{selectedChat.type}</p>
                </div>

                {/* Campaign Info */}
                <div className="bg-white/5 rounded-lg p-4 space-y-3">
                  <div>
                    <h4 className="text-xs text-gray-400 mb-1">Campaign</h4>
                    <p className="text-sm font-semibold text-[#f5f0e6]">{selectedChat.campaign}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <h4 className="text-xs text-gray-400 mb-1">Budget</h4>
                      <p className="text-sm font-semibold text-[#f5f0e6]">{selectedChat.budget}</p>
                    </div>
                    <div>
                      <h4 className="text-xs text-gray-400 mb-1">Deadline</h4>
                      <p className="text-sm font-semibold text-[#f5f0e6]">June 30</p>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Quick Actions</h4>
                  <button
                    onClick={() => setShowContract(true)}
                    className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 flex items-center gap-3 transition-colors"
                  >
                    <FileText className="w-5 h-5 text-[#f5f0e6]" />
                    <span className="text-sm text-[#f5f0e6]">View Contract</span>
                  </button>
                  <button
                    onClick={() => setShowScheduleMeeting(true)}
                    className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 flex items-center gap-3 transition-colors"
                  >
                    <Calendar className="w-5 h-5 text-[#f5f0e6]" />
                    <span className="text-sm text-[#f5f0e6]">Schedule Meeting</span>
                  </button>
                  <button
                    onClick={() => setShowPaymentDetails(true)}
                    className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 flex items-center gap-3 transition-colors"
                  >
                    <DollarSign className="w-5 h-5 text-[#f5f0e6]" />
                    <span className="text-sm text-[#f5f0e6]">Payment Details</span>
                  </button>
                  <button
                    onClick={() => setShowAnalytics(true)}
                    className="w-full bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg p-3 flex items-center gap-3 transition-colors"
                  >
                    <TrendingUp className="w-5 h-5 text-[#f5f0e6]" />
                    <span className="text-sm text-[#f5f0e6]">View Analytics</span>
                  </button>
                </div>

                {/* Deliverables */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Deliverables</h4>
                  <div className="space-y-2">
                    {["3 Instagram Posts", "2 Instagram Stories", "1 Instagram Reel"].map((item, i) => (
                      <div key={i} className="flex items-center gap-2 bg-white/5 rounded-lg p-2">
                        <Check className="w-4 h-4 text-green-400" />
                        <span className="text-sm text-[#f5f0e6]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Files Shared */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-3">Shared Files</h4>
                  <div className="space-y-2">
                    <div className="bg-white/5 rounded-lg p-3 flex items-center gap-3">
                      <FileText className="w-5 h-5 text-[#f5f0e6]" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-[#f5f0e6] truncate">Campaign_Brief.pdf</p>
                        <p className="text-xs text-gray-400">2.4 MB</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Video Call Modal */}
      {showVideoCall && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6" onClick={() => setShowVideoCall(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-2xl w-full border border-white/10"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-6">Video Call</h2>
            <div className="aspect-video bg-white/5 rounded-xl mb-6 flex items-center justify-center">
              <div className="text-center">
                <Video className="w-16 h-16 text-[#f5f0e6] mx-auto mb-4" />
                <p className="text-[#f5f0e6]">Calling {selectedChat.name}...</p>
                <p className="text-sm text-gray-400 mt-2">Video call feature coming soon</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowVideoCall(false)}
                className="flex-1 bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
              >
                End Call
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Schedule Meeting Modal */}
      {showScheduleMeeting && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6" onClick={() => setShowScheduleMeeting(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-md w-full border border-white/10"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-6">Schedule Meeting</h2>
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Meeting Title</label>
                <input
                  type="text"
                  defaultValue="Campaign Kickoff"
                  className="w-full px-4 py-2 rounded-lg border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] focus:border-[#f5f0e6] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Date & Time</label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-2 rounded-lg border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] focus:border-[#f5f0e6] outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Duration</label>
                <select className="w-full px-4 py-2 rounded-lg border-2 border-white/10 bg-[#0b1a2b] text-[#f5f0e6] focus:border-[#f5f0e6] outline-none">
                  <option>30 minutes</option>
                  <option>1 hour</option>
                  <option>2 hours</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowScheduleMeeting(false)}
                className="flex-1 bg-white/10 text-[#f5f0e6] py-3 rounded-lg font-semibold hover:bg-white/20 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert("Meeting scheduled successfully!");
                  setShowScheduleMeeting(false);
                }}
                className="flex-1 bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Schedule →
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Payment Details Modal */}
      {showPaymentDetails && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6" onClick={() => setShowPaymentDetails(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-md w-full border border-white/10"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-6">Payment Details</h2>
            <div className="space-y-4 mb-6">
              <div className="bg-white/5 rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-400">Campaign Budget</span>
                  <span className="text-[#f5f0e6] font-bold">{selectedChat.budget}</span>
                </div>
                <div className="flex justify-between items-center mb-3">
                  <span className="text-gray-400">Amount Paid</span>
                  <span className="text-green-400 font-bold">$0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Remaining</span>
                  <span className="text-yellow-400 font-bold">{selectedChat.budget}</span>
                </div>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                <p className="text-sm text-blue-400">Payment will be processed upon campaign completion and approval of deliverables.</p>
              </div>
            </div>
            <button
              onClick={() => setShowPaymentDetails(false)}
              className="w-full bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Close →
            </button>
          </motion.div>
        </div>
      )}

      {/* Contract Modal */}
      {showContract && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6" onClick={() => setShowContract(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-2xl w-full border border-white/10 max-h-[80vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-6">Campaign Contract</h2>
            <div className="space-y-4 mb-6 text-gray-300">
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">Agreement Overview</h3>
                <p className="text-sm">This contract is between {selectedChat.name} and you for the campaign "{selectedChat.campaign}".</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">Deliverables</h3>
                <ul className="text-sm list-disc list-inside space-y-1">
                  <li>3 Instagram Posts</li>
                  <li>2 Instagram Stories</li>
                  <li>1 Instagram Reel</li>
                </ul>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">Payment Terms</h3>
                <p className="text-sm">Total budget: {selectedChat.budget}</p>
                <p className="text-sm mt-1">Payment upon completion and approval of all deliverables.</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">Timeline</h3>
                <p className="text-sm">Campaign deadline: June 30, 2026</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowContract(false)}
                className="flex-1 bg-white/10 text-[#f5f0e6] py-3 rounded-lg font-semibold hover:bg-white/20 transition"
              >
                Close
              </button>
              <button
                onClick={() => alert("Contract downloaded!")}
                className="flex-1 bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Download PDF →
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Analytics Modal */}
      {showAnalytics && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6" onClick={() => setShowAnalytics(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-2xl w-full border border-white/10"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-6">Campaign Analytics</h2>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-white/5 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-400 mb-1">Total Reach</p>
                <p className="text-2xl font-bold text-[#f5f0e6]">45.2K</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-400 mb-1">Engagement</p>
                <p className="text-2xl font-bold text-[#f5f0e6]">6.8%</p>
              </div>
              <div className="bg-white/5 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-400 mb-1">Conversions</p>
                <p className="text-2xl font-bold text-[#f5f0e6]">324</p>
              </div>
            </div>
            <div className="bg-white/5 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-[#f5f0e6] mb-3">Performance Breakdown</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Instagram Posts</span>
                  <span className="text-[#f5f0e6]">28.5K reach</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Instagram Stories</span>
                  <span className="text-[#f5f0e6]">12.1K reach</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Instagram Reel</span>
                  <span className="text-[#f5f0e6]">4.6K reach</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowAnalytics(false)}
              className="w-full bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Close →
            </button>
          </motion.div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6" onClick={() => setShowSettings(false)}>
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
                      <UserIcon className="w-5 h-5 text-blue-400" />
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
                <label className="block text-sm font-medium text-gray-300 mb-2">Display Name</label>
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
                <p className="text-xs text-gray-500 mt-1">Receive updates about new collaborations</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">Profile Visibility</label>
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
                    <UserIcon className="w-5 h-5 text-blue-400" />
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
                onClick={() => {
                  localStorage.setItem("collav_display_name", displayName);
                  localStorage.setItem("collav_profile_visibility", profileVisibility);
                  localStorage.setItem("collav_email_notifications", emailNotifications.toString());
                  alert("Settings saved successfully!");
                  setShowSettings(false);
                }}
                className="flex-1 bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Save Changes →
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6" onClick={() => setShowHelp(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-lg w-full border border-white/10 max-h-[80vh] overflow-y-auto"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-6">Help & Support</h2>
            <div className="space-y-4 mb-6">
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">💬 Messaging</h3>
                <p className="text-sm text-gray-400">Send messages, share files, and schedule meetings with your collaborators directly in the chat.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">📋 Campaign Details</h3>
                <p className="text-sm text-gray-400">View budget, deliverables, and deadlines in the Campaign Details sidebar on the right.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">📞 Video & Phone Calls</h3>
                <p className="text-sm text-gray-400">Click the video or phone icons to start calls with your collaborators.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">💰 Payment Tracking</h3>
                <p className="text-sm text-gray-400">Track payments, view contract details, and monitor campaign analytics from Quick Actions.</p>
              </div>
              <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                <h3 className="font-semibold text-[#f5f0e6] mb-2">📧 Contact Support</h3>
                <p className="text-sm text-gray-400">Email us at <span className="text-[#f5f0e6]">support@collav.com</span> for assistance with your collaborations.</p>
              </div>
            </div>
            <button
              onClick={() => setShowHelp(false)}
              className="w-full bg-[#f5f0e6] text-[#0b1a2b] py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Close →
            </button>
          </motion.div>
        </div>
      )}

      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-6" onClick={() => setShowLogoutConfirm(false)}>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#0b1a2b] rounded-2xl p-8 max-w-md w-full border border-white/10"
          >
            <h2 className="text-2xl font-bold text-[#f5f0e6] mb-4">Confirm Logout</h2>
            <p className="text-gray-400 mb-6">
              Are you sure you want to log out? You'll need to sign in again to access your collaborations.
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
                  localStorage.clear();
                  navigate("/");
                }}
                className="flex-1 bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
              >
                Logout →
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
