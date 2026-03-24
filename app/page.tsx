"use client";

import { useState } from "react";
import {
  Instagram,
  Youtube,
  Facebook,
  X,
  Mail,
  CheckCircle,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
  Shield,
  Award,
  Target,
} from "lucide-react";

interface FormData {
  name: string;
  phone: string;
  email: string;
  platform: string;
  serviceType: string;
  channelLink: string;
  profileLink: string;
  links: string;
  quantity: number;
}

const platforms = [
  {
    id: "instagram",
    name: "Instagram",
    icon: Instagram,
    color: "from-pink-500 to-purple-600",
    bgGradient: "from-pink-600 to-purple-700",
    description:
      "Boost your Instagram presence with real followers, likes, and views",
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: Facebook,
    color: "from-blue-600 to-blue-700",
    bgGradient: "from-blue-600 to-blue-800",
    description:
      "Grow your Facebook page with authentic engagement and followers",
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: Youtube,
    color: "from-red-600 to-red-700",
    bgGradient: "from-red-600 to-red-800",
    description:
      "Accelerate your YouTube growth with subscribers, views, and likes",
  },
];

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [selectedPlatform, setSelectedPlatform] = useState<string>(""); // Platform selection state

  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    platform: "",
    serviceType: "",
    channelLink: "",
    profileLink: "",
    links: "",
    quantity: 1,
  });

  const handlePlatformClick = (platformId: string) => {
    setSelectedPlatform(platformId);
    setFormData((prev) => ({ ...prev, platform: platformId, serviceType: "" }));
    setModalOpen(true);
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "quantity" ? parseInt(value) || 1 : value,
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.platform ||
      !formData.serviceType ||
      !formData.quantity
    ) {
      alert("Please fill all fields");
      return;
    }
    if (isSubscribers && !formData.channelLink) {
      alert("Please enter channel link");
      return;
    }
    if (!isSubscribers && (!formData.profileLink || !formData.links)) {
      alert("Please enter profile link and post links");
      return;
    }
    setModalOpen(false);
    setPaymentModalOpen(true);
  };

  const handlePaymentSubmit = () => {
    setPaymentModalOpen(false);
    setSuccessModalOpen(true);
  };

  const handleReset = () => {
    setModalOpen(false);
    setPaymentModalOpen(false);
    setSuccessModalOpen(false);
    setSelectedPlatform("");
    setFormData({
      name: "",
      phone: "",
      email: "",
      platform: "",
      serviceType: "",
      channelLink: "",
      profileLink: "",
      links: "",
      quantity: 1,
    });
  };

  const currentPlatform = platforms.find((p) => p.id === selectedPlatform);
  const pricePerUnit = 5;
  const totalPrice = formData.quantity * pricePerUnit;
  const isSubscribers =
    formData.serviceType === "Subscribers" ||
    formData.serviceType === "Followers";

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      {/* Header */}
      <header className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-40 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div
            className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition"
            onClick={handleReset}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">+</span>
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              baazwick
            </span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-7xl font-black mb-6 text-balance">
              Grow Your Social Media
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                {" "}
                Instantly
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Real followers, genuine engagement, and authentic growth. Choose
              your platform and start today.
            </p>
          </div>

          {/* Platform Cards - Only 3 with Buy Now button */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <div
                  key={platform.id}
                  className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 hover:border-white/30 transition-all duration-300 h-84"
                >
                  {/* Background gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${platform.bgGradient}`}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />

                  {/* Content */}
                  <div className="relative z-10 h-full flex flex-col justify-between p-8">
                    <div>
                      <Icon className="w-12 h-12 text-white mb-4 group-hover:scale-110 transition-transform" />
                      <h2 className="text-3xl font-black text-white mb-3">
                        {platform.name}
                      </h2>
                      <p className="text-gray-200 text-sm leading-relaxed">
                        {platform.description}
                      </p>
                    </div>

                    <button
                      onClick={() => handlePlatformClick(platform.id)}
                      className="w-full py-3 px-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-xl transition-all transform group-hover:scale-105"
                    >
                      Buy Now
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Section 1: Why Choose Section */}
          <div className="mt-32 bg-gradient-to-b from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-12 mb-20">
            <h2 className="text-3xl font-black text-white mb-12 text-center">
              Why Choose +baazwick?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="flex gap-4">
                <TrendingUp className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Real Growth
                  </h3>
                  <p className="text-gray-400">
                    Authentic followers and engagement from verified accounts
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <Sparkles className="w-8 h-8 text-purple-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    Instant Delivery
                  </h3>
                  <p className="text-gray-400">
                    See results within minutes of your purchase
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="w-8 h-8 text-green-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">
                    100% Safe
                  </h3>
                  <p className="text-gray-400">
                    Zero risk to your account with encrypted transactions
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Stats & Reach */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/30 rounded-3xl p-12 relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl" />
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-white mb-8">
                  Trusted by 50K+ Users
                </h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Orders Completed</span>
                      <span className="text-cyan-400 font-bold">125K+</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full"
                        style={{ width: "95%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Happy Customers</span>
                      <span className="text-cyan-400 font-bold">98%</span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full"
                        style={{ width: "98%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/30 rounded-3xl p-12 relative overflow-hidden">
              <div className="absolute -right-20 -top-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl" />
              <div className="relative z-10">
                <h3 className="text-2xl font-black text-white mb-8">
                  Platform Reach
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                    <span className="flex items-center gap-2">
                      <Instagram className="w-5 h-5 text-pink-500" />
                      <span className="font-semibold">Instagram Growth</span>
                    </span>
                    <span className="text-pink-400 font-bold">42M+</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                    <span className="flex items-center gap-2">
                      <Youtube className="w-5 h-5 text-red-500" />
                      <span className="font-semibold">YouTube Reach</span>
                    </span>
                    <span className="text-red-400 font-bold">28M+</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                    <span className="flex items-center gap-2">
                      <Facebook className="w-5 h-5 text-blue-500" />
                      <span className="font-semibold">Facebook Growth</span>
                    </span>
                    <span className="text-blue-400 font-bold">35M+</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Premium Features - Unique */}
          <div className="mt-32 bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-red-500/10 border border-amber-500/30 rounded-3xl p-12 mb-20">
            <h2 className="text-3xl font-black text-white mb-12 text-center">
              Premium Features & Benefits
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-500/50 transition">
                <Zap className="w-8 h-8 text-amber-400 mb-4" />
                <h3 className="font-bold text-white mb-2">Lightning Fast</h3>
                <p className="text-sm text-gray-400">
                  Results delivered in minutes, not hours
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-500/50 transition">
                <Shield className="w-8 h-8 text-amber-400 mb-4" />
                <h3 className="font-bold text-white mb-2">
                  Bank-Level Security
                </h3>
                <p className="text-sm text-gray-400">
                  Military encryption protects your data
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-500/50 transition">
                <Award className="w-8 h-8 text-amber-400 mb-4" />
                <h3 className="font-bold text-white mb-2">
                  Quality Guaranteed
                </h3>
                <p className="text-sm text-gray-400">
                  All followers are active, verified accounts
                </p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-amber-500/50 transition">
                <Target className="w-8 h-8 text-amber-400 mb-4" />
                <h3 className="font-bold text-white mb-2">Precise Targeting</h3>
                <p className="text-sm text-gray-400">
                  Target your exact audience demographic
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: How It Works - Unique */}
          <div className="mt-32 bg-gradient-to-b from-green-500/10 to-emerald-600/10 border border-green-500/30 rounded-3xl p-12">
            <h2 className="text-3xl font-black text-white mb-12 text-center">
              How It Works in 4 Easy Steps
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="relative">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg mb-4">
                  1
                </div>
                <h3 className="font-bold text-white mb-2">Choose Platform</h3>
                <p className="text-sm text-gray-400">
                  Select Instagram, Facebook, or YouTube to get started
                </p>
                {/* Connector line */}
                <div className="hidden md:block absolute top-6 left-12 w-full h-0.5 bg-gradient-to-r from-green-500 to-transparent" />
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg mb-4">
                  2
                </div>
                <h3 className="font-bold text-white mb-2">Fill Details</h3>
                <p className="text-sm text-gray-400">
                  Enter your profile link and other details
                </p>
                <div className="hidden md:block absolute top-6 left-12 w-full h-0.5 bg-gradient-to-r from-green-500 to-transparent" />
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg mb-4">
                  3
                </div>
                <h3 className="font-bold text-white mb-2">Make Payment</h3>
                <p className="text-sm text-gray-400">
                  Pay securely via our encrypted gateway
                </p>
                <div className="hidden md:block absolute top-6 left-12 w-full h-0.5 bg-gradient-to-r from-green-500 to-transparent" />
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-12 h-12 rounded-full flex items-center justify-center text-white font-black text-lg mb-4">
                  4
                </div>
                <h3 className="font-bold text-white mb-2">Watch Growth</h3>
                <p className="text-sm text-gray-400">
                  See results instantly on your account
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {modalOpen && currentPlatform && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/10 rounded-3xl max-w-2xl w-full max-h-[90vh] flex flex-col backdrop-blur-xl">
            {/* HEADER */}
            <div className="sticky top-0 z-50 flex items-center justify-between p-6 border-b border-white/10 bg-black/80 backdrop-blur-xl rounded-t-3xl">
              {/* LEFT SIDE (BACK + TITLE) */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-full hover:bg-white/10 transition"
                >
                  ←
                </button>

                <h2 className="text-xl font-black text-white">
                  Order {currentPlatform.name}
                </h2>
              </div>

              {/* CLOSE BUTTON */}
              <button
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* SCROLLABLE CONTENT */}
            <div className="overflow-y-auto p-8 space-y-6">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                {/* Personal Info */}
                <div>
                  <label className="block text-sm font-bold text-white mb-3">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white placeholder-gray-600"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="john@example.com"
                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="+91 98765 43210"
                    className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                  />
                </div>
  <div className="border-t border-white/10 pt-6">
                <label className="block text-sm font-bold text-white mb-3">Platform</label>
                <select
                  name="platform"
                  value={formData.platform}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 text-white transition-all appearance-none cursor-pointer"
                >
                  <option value="" className="bg-black">Select Platform</option>
                  <option value="instagram" className="bg-black">Instagram</option>
                  <option value="facebook" className="bg-black">Facebook</option>
                  <option value="youtube" className="bg-black">YouTube</option>
                </select>
              </div>


                {/* Service Type */}
                <div className="border-t border-white/10 pt-6">
                  <label className="block text-sm font-bold text-white mb-3">
                    What do you want?
                  </label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                  >
                    <option value="" className="bg-black">
                      Select Service Type
                    </option>
                    <option value="Subscribers" className="bg-black">
                      Subscribers
                    </option>
                    <option value="Followers" className="bg-black">
                      Followers
                    </option>
                    <option value="Views" className="bg-black">
                      Views
                    </option>
                    <option value="Likes" className="bg-black">
                      Likes
                    </option>
                  </select>
                </div>

                {/* Conditional */}
                {isSubscribers ? (
                  <div>
                    <label className="block text-sm font-bold text-white mb-3">
                      Channel Link
                    </label>
                    <input
                      type="url"
                      name="channelLink"
                      value={formData.channelLink}
                      onChange={handleInputChange}
                      required
                      placeholder="Channel Link"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                    />
                  </div>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-bold text-white mb-3">
                        Profile Link
                      </label>
                      <input
                        type="url"
                        name="profileLink"
                        value={formData.profileLink}
                        onChange={handleInputChange}
                        required
                        placeholder="Profile Link"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-white mb-3">
                        Post Links (Boost Links)
                      </label>
                      <textarea
                        name="links"
                        value={formData.links}
                        onChange={handleInputChange}
                        required
                        rows={4}
                        placeholder="Post links (one per line)"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                      />
                    </div>
                  </>
                )}

                {/* Quantity */}
                <div>
                  <label className="block text-sm font-bold text-white mb-3">
                    Quantity
                  </label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    min="1"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
                  />
                  <p className="text-xs text-gray-400 mt-2">
                    ₹{pricePerUnit} × {formData.quantity} = ₹{totalPrice}
                  </p>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-xl hover:scale-105 transition"
                >
                  Continue to Payment
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
      {/* Payment Modal */}
      {paymentModalOpen && currentPlatform && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/10 rounded-3xl max-w-md w-full backdrop-blur-xl p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-black text-white">Payment</h2>
              <button
                onClick={() => setPaymentModalOpen(false)}
                className="text-gray-400 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-400">Name</span>
                <span className="text-white font-semibold">
                  {formData.name}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Email</span>
                <span className="text-white font-semibold text-sm">
                  {formData.email}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Platform</span>
                <span className="text-white font-semibold">
                  {formData.platform.charAt(0).toUpperCase() +
                    formData.platform.slice(1)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Service</span>
                <span className="text-white font-semibold">
                  {formData.serviceType}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Quantity</span>
                <span className="text-white font-semibold">
                  {formData.quantity}
                </span>
              </div>
              <div className="border-t border-white/10 pt-4 flex justify-between">
                <span className="text-lg font-bold text-white">
                  Total Amount
                </span>
                <span className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  ₹{totalPrice}
                </span>
              </div>
            </div>

            <button
              onClick={handlePaymentSubmit}
              className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white font-bold rounded-xl transition-all transform hover:scale-105 mb-3"
            >
              Complete Payment
            </button>
            <button
              onClick={() => setPaymentModalOpen(false)}
              className="w-full py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-xl transition-all border border-white/20"
            >
              Back
            </button>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {successModalOpen && currentPlatform && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gradient-to-b from-white/10 to-white/[0.02] border border-white/10 rounded-3xl max-w-md w-full backdrop-blur-xl p-8 text-center">
            <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-6" />
            <h2 className="text-2xl font-black text-white mb-3">
              Payment Successful!
            </h2>
            <p className="text-gray-400 mb-8">
              Your order has been confirmed. Check your email for details.
            </p>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8 text-left">
              <h3 className="font-bold text-white mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm text-gray-400">
                <div className="flex justify-between">
                  <span>Service:</span>
                  <span className="text-white">
                    {currentPlatform.name} - {formData.serviceType}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Quantity:</span>
                  <span className="text-white">{formData.quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span>Amount:</span>
                  <span className="text-white font-bold">₹{totalPrice}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-xl transition-all transform hover:scale-105"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6 mt-32">
        <div className="max-w-7xl mx-auto text-center text-gray-500 text-sm">
          <p>© 2024 +baazwick. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
