import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  TrendingUp,
  MessageCircle,
  Bookmark,
  Search,
  Bell,
  Zap,
  DollarSign,
  MapPin,
  Star,
  ArrowRight,
  Flame,
  Award,
  Users,
  X,
  Send,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import geminiLogo from "figma:asset/f99f8276e6315073204aff1fa020274ba089e731.png";
import PoweredByGemini from "../imports/Group1";

interface DashboardProps {
  onNavigate: (view: string, data?: any) => void;
}

const trendingProducts = [
  {
    id: "1",
    name: "Samsung Galaxy A54 5G",
    price: "₨75,000 - ₨82,000",
    originalPrice: "₨89,999",
    discount: "Price tracked",
    rating: 4.3,
    reviews: 1240,
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop",
    badge: "Trending",
    category: "Phones",
  },
  {
    id: "2",
    name: "ASUS TUF Gaming A15",
    price: "₨1,35,000 - ₨1,45,000",
    originalPrice: null,
    discount: null,
    rating: 4.4,
    reviews: 876,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
    badge: "Hot Deal",
    category: "Laptops",
  },
  {
    id: "3",
    name: "Infinix Note 30 Pro",
    price: "₨52,000 - ₨57,000",
    originalPrice: null,
    discount: null,
    rating: 4.1,
    reviews: 2100,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    badge: "Best Value",
    category: "Phones",
  },
];

const topDiscussions = [
  {
    id: "1",
    title: "Samsung A54 vs Infinix Note 30: Real user review",
    author: "AhmedTech_KHI",
    verified: true,
    comments: 89,
    likes: 234,
    timeAgo: "2h",
    category: "Phones",
  },
  {
    id: "2",
    title: "Gaming laptops under ₨1,50,000 - Karachi market guide",
    author: "GamerBoy_ISB",
    verified: false,
    comments: 56,
    likes: 178,
    timeAgo: "5h",
    category: "Laptops",
  },
  {
    id: "3",
    title: "Best time to buy tech during Ramadan sales?",
    author: "DealHunter_LHR",
    verified: true,
    comments: 124,
    likes: 445,
    timeAgo: "1d",
    category: "Deals",
  },
];

const quickActions = [
  {
    icon: Sparkles,
    label: "Ask AETHER",
    description: "Quick question",
    action: "quick-ask",
  },
  {
    icon: TrendingUp,
    label: "Quick Compare",
    description: "Quick Compare",
    action: "quick-compare",
  },
  {
    icon: Flame,
    label: "Trending Now",
    description: "Popular",
    action: "trending",
  },
];

export function Dashboard({ onNavigate }: DashboardProps) {
  const [searchFocused, setSearchFocused] = useState(false);
  const [showQuickAskModal, setShowQuickAskModal] = useState(false);
  const [showQuickCompareModal, setShowQuickCompareModal] = useState(false);
  const [showTrendingModal, setShowTrendingModal] = useState(false);
  const [quickQuestion, setQuickQuestion] = useState("");
  const [compareSelection, setCompareSelection] = useState<string[]>([]);

  const popularProducts = [
    "iPhone 15 Pro",
    "Samsung Galaxy S24",
    "Google Pixel 8",
    "OnePlus 12",
    "Xiaomi 14 Pro",
    "Nothing Phone 2",
  ];

  const handleQuickAsk = () => {
    if (quickQuestion.trim()) {
      // Navigate to AI chat with the question
      onNavigate('ai', { initialMessage: quickQuestion });
      setQuickQuestion("");
      setShowQuickAskModal(false);
    }
  };

  const handleQuickCompare = () => {
    if (compareSelection.length >= 2) {
      // Navigate to specsheet with selected products
      onNavigate('specsheet', { products: compareSelection });
      setCompareSelection([]);
      setShowQuickCompareModal(false);
    }
  };

  const toggleProductSelection = (product: string) => {
    setCompareSelection((prev) => {
      if (prev.includes(product)) {
        return prev.filter((p) => p !== product);
      } else if (prev.length < 2) {
        return [...prev, product];
      }
      return prev;
    });
  };

  return (
    <div className="min-h-screen py-4 px-4">
      {/* Hero Text */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-8 pb-6"
      >
        <h1 className="text-[2.5rem] leading-[1.1] tracking-tight text-foreground mb-3 font-extrabold">
          Tech,
          <br />
          <span className="italic">Made Easy</span>
        </h1>
        <p className="text-muted-foreground">Verified insights from Karachi's tech community</p>
      </motion.div>

      {/* Search Bar - Blue & White Gradient Glow AI Style */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <div className="relative">
          {/* Blue & white gradient glow - contained */}
          <div 
            className="absolute inset-0 rounded-full opacity-50 blur-xl"
            style={{
              background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 15%, #ffffff 30%, #e0f2fe 45%, #60a5fa 60%, #3b82f6 75%, #8b5cf6 85%, #ffffff 100%)',
            }}
          />
          
          {/* Main search bar with glass effect */}
          <div 
            className="relative rounded-full overflow-hidden"
            style={{
              border: '3px solid transparent',
              background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%)',
              backgroundOrigin: 'border-box',
              backdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
              WebkitBackdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
            }}
          >
            {/* Gradient border overlay */}
            <div 
              className="absolute inset-0 rounded-full pointer-events-none"
              style={{
                border: '3px solid transparent',
                backgroundImage: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 15%, #ffffff 30%, #e0f2fe 45%, #60a5fa 60%, #3b82f6 75%, #8b5cf6 85%, #ffffff 100%)',
                WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
              }}
            />

            {/* Glass depth layer */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 50%, transparent 100%)',
                mixBlendMode: 'overlay',
              }}
            />
            
            {/* Frost texture overlay */}
            <div 
              className="absolute inset-0 opacity-40 pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='4.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E")`,
                backgroundSize: '100px 100px',
              }}
            />

            <div className="flex items-center gap-3 px-5 py-3.5 relative z-10">
              {/* Search Icon */}
              <Search size={20} className="text-white shrink-0" />
              
              {/* Input */}
              <input
                type="text"
                placeholder="Search anything..."
                className="flex-1 bg-transparent text-white placeholder:text-white/40 outline-none text-sm"
                onClick={() => onNavigate('ai')}
              />
              
              {/* Right side - Sparkles icon only */}
              <button 
                className="text-white hover:text-white/80 transition-colors shrink-0"
                onClick={() => onNavigate('ai')}
              >
                <Sparkles size={20} />
              </button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Powered by Gemini */}
      <motion.div 
        className="h-[20px] w-[100px] mx-auto mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        <PoweredByGemini />
      </motion.div>

      {/* Feature Cards Grid - Compact Single Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-10"
      >
        <h2 className="text-foreground mb-4 font-extrabold px-1">Quick Actions</h2>
        <div className="grid grid-cols-3 gap-2.5">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <Card
                  className="overflow-hidden cursor-pointer hover:card-float transition-all touch-feedback rounded-xl soft-shadow h-[100px] border border-white/10 hover:border-white/20 relative group"
                  onClick={() => {
                    if (action.action === 'quick-ask') {
                      setShowQuickAskModal(true);
                    } else if (action.action === 'quick-compare') {
                      setShowQuickCompareModal(true);
                    } else if (action.action === 'trending') {
                      setShowTrendingModal(true);
                    }
                  }}
                  style={{
                    background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%)',
                    backdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
                    WebkitBackdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
                  }}
                >
                  {/* Glass depth layer */}
                  <div 
                    className="absolute inset-0 opacity-30 group-hover:opacity-40 transition-opacity"
                    style={{
                      background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 50%, transparent 100%)',
                      mixBlendMode: 'overlay',
                    }}
                  />
                  
                  {/* Frost texture overlay */}
                  <div 
                    className="absolute inset-0 opacity-60 group-hover:opacity-70 transition-opacity pointer-events-none"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='4.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.15'/%3E%3C/svg%3E")`,
                      backgroundSize: '100px 100px',
                    }}
                  />
                  
                  {/* Dispersion effect - subtle color fringing */}
                  <div 
                    className="absolute inset-0 opacity-20 group-hover:opacity-25 transition-opacity pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle at 30% 30%, rgba(220, 38, 38, 0.1) 0%, transparent 50%)',
                    }}
                  />
                  
                  <div className="h-full flex flex-col items-center justify-center relative z-10 gap-2">
                    <div 
                      className="w-12 h-12 rounded-lg border border-white/10 flex items-center justify-center backdrop-blur-sm"
                      style={{
                        background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                      }}
                    >
                      <Icon 
                        size={22} 
                        className="text-white" 
                        strokeWidth={2}
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground text-center px-2">
                      {action.description}
                    </span>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Top Community Discussions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="mb-8"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Community</h2>
          <Button
            variant="ghost"
            size="sm"
            className="text-muted-foreground hover:text-foreground rounded-lg"
            onClick={() => onNavigate("home")}
          >
            View All
            <ArrowRight size={16} className="ml-1" />
          </Button>
        </div>

        <div className="space-y-4">
          {topDiscussions.map((discussion, index) => (
            <motion.div
              key={discussion.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + index * 0.1 }}
            >
              <Card
                className="p-4 cursor-pointer hover:card-float transition-all border border-border bg-card rounded-2xl soft-shadow"
                onClick={() => onNavigate("home")}
              >
                <div className="flex items-start justify-between mb-3">
                  <Badge variant="secondary" className="bg-muted text-card-foreground border-0 rounded-lg text-xs">
                    {discussion.category}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{discussion.timeAgo}</span>
                </div>

                <h3 className="text-card-foreground font-semibold mb-3 leading-snug tracking-tight">
                  {discussion.title}
                </h3>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{discussion.author}</span>
                    {discussion.verified && (
                      <Award size={14} className="text-primary" />
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <MessageCircle size={14} />
                      <span>{discussion.comments}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground text-sm">
                      <Star size={14} />
                      <span>{discussion.likes}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Quick Ask Modal */}
      <AnimatePresence>
        {showQuickAskModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setShowQuickAskModal(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <Card 
                className="p-6 border border-white/10 rounded-3xl"
                style={{
                  background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%)',
                  backdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
                  WebkitBackdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center backdrop-blur-sm"
                      style={{
                        background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                      }}
                    >
                      <Sparkles size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-bold">Ask AETHER</h3>
                      <p className="text-xs text-muted-foreground">Get instant AI help</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowQuickAskModal(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-4">
                  <textarea
                    value={quickQuestion}
                    onChange={(e) => setQuickQuestion(e.target.value)}
                    placeholder="What would you like to know about tech in Pakistan?"
                    className="w-full bg-black/30 border border-white/10 rounded-xl p-4 text-foreground placeholder:text-muted-foreground outline-none focus:border-primary transition-colors resize-none"
                    rows={4}
                    autoFocus
                  />
                  <Button
                    onClick={handleQuickAsk}
                    disabled={!quickQuestion.trim()}
                    className="w-full rounded-xl py-6"
                    style={{
                      background: quickQuestion.trim() 
                        ? 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)' 
                        : 'rgba(255, 255, 255, 0.05)',
                    }}
                  >
                    <Send size={18} className="mr-2" />
                    Ask Question
                  </Button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Compare Modal */}
      <AnimatePresence>
        {showQuickCompareModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setShowQuickCompareModal(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <Card 
                className="p-6 border border-white/10 rounded-3xl"
                style={{
                  background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%)',
                  backdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
                  WebkitBackdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center backdrop-blur-sm"
                      style={{
                        background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                      }}
                    >
                      <TrendingUp size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-bold">Quick Compare</h3>
                      <p className="text-xs text-muted-foreground">Select 2 devices to compare</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowQuickCompareModal(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-3 mb-4">
                  {popularProducts.map((product) => (
                    <button
                      key={product}
                      onClick={() => toggleProductSelection(product)}
                      className={`w-full p-4 rounded-xl border transition-all text-left ${
                        compareSelection.includes(product)
                          ? 'border-primary bg-primary/10'
                          : 'border-white/10 bg-black/30 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-foreground">{product}</span>
                        {compareSelection.includes(product) && (
                          <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                <Button
                  onClick={handleQuickCompare}
                  disabled={compareSelection.length < 2}
                  className="w-full rounded-xl py-6"
                  style={{
                    background: compareSelection.length >= 2
                      ? 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)' 
                      : 'rgba(255, 255, 255, 0.05)',
                  }}
                >
                  <TrendingUp size={18} className="mr-2" />
                  Compare {compareSelection.length === 2 ? '2 Devices' : `(${compareSelection.length}/2)`}
                </Button>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trending Modal */}
      <AnimatePresence>
        {showTrendingModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4"
            onClick={() => setShowTrendingModal(false)}
          >
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 100, opacity: 0 }}
              className="w-full max-w-lg max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <Card 
                className="p-6 border border-white/10 rounded-3xl"
                style={{
                  background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 100%)',
                  backdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
                  WebkitBackdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
                }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-lg border border-white/10 flex items-center justify-center backdrop-blur-sm"
                      style={{
                        background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                      }}
                    >
                      <Flame size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-foreground font-bold">Trending Now</h3>
                      <p className="text-xs text-muted-foreground">Hot discussions today</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowTrendingModal(false)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="space-y-3">
                  {topDiscussions.map((discussion) => (
                    <div
                      key={discussion.id}
                      onClick={() => {
                        setShowTrendingModal(false);
                        onNavigate("home");
                      }}
                      className="p-4 rounded-xl border border-white/10 bg-black/30 hover:border-white/20 transition-all cursor-pointer"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="secondary" className="bg-muted text-card-foreground border-0 rounded-lg text-xs">
                          {discussion.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{discussion.timeAgo}</span>
                      </div>
                      
                      <h4 className="text-foreground font-semibold mb-3 text-sm leading-snug">
                        {discussion.title}
                      </h4>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">{discussion.author}</span>
                          {discussion.verified && (
                            <Award size={12} className="text-primary" />
                          )}
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1 text-muted-foreground text-xs">
                            <MessageCircle size={12} />
                            <span>{discussion.comments}</span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground text-xs">
                            <Star size={12} />
                            <span>{discussion.likes}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => {
                    setShowTrendingModal(false);
                    onNavigate("home");
                  }}
                  variant="outline"
                  className="w-full rounded-xl py-6 mt-4 border-white/10 hover:bg-white/5"
                >
                  View All Discussions
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              </Card>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}