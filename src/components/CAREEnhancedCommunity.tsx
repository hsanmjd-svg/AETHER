import { Heart, MessageCircle, Share, Bookmark, Plus, Filter, RefreshCw, Bot, TrendingUp, Award, Search, ArrowRight, Sparkles, Eye, CheckCircle } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { MobileBottomSheet } from "./MobileBottomSheet";
import { useToast } from "./MobileToast";

interface Post {
  id: string;
  user: {
    name: string;
    avatar: string;
    verified: boolean;
    level: number;
  };
  title: string;
  content: string;
  tags: string[];
  likes: number;
  comments: number;
  timeAgo: string;
  category: string;
  liked?: boolean;
  bookmarked?: boolean;
  views?: number;
  aiSummary?: string;
}

const initialPosts: Post[] = [
  {
    id: "1",
    user: {
      name: "AhmedTech_KHI",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed",
      verified: true,
      level: 5
    },
    title: "Samsung A54 vs Infinix Note 30: ₨65,000 budget comparison in Karachi",
    content: "Bought both phones from Saddar Electronics. Here's my detailed review after 2 weeks of usage in Karachi heat...",
    tags: ["Samsung", "Infinix", "Budget", "Karachi"],
    likes: 89,
    comments: 23,
    views: 1240,
    timeAgo: "3h",
    category: "Phones",
    liked: false,
    bookmarked: false,
    aiSummary: "User prefers Samsung A54 for build quality, but Infinix Note 30 offers better value for money in Karachi's climate."
  },
  {
    id: "2",
    user: {
      name: "GamerBoy_ISB",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=gamer",
      verified: false,
      level: 3
    },
    title: "Gaming laptop under ₨1,50,000 - Available in Hafeez Center?",
    content: "Need a laptop for PUBG and Call of Duty. Visited Computer Plaza but prices seem high. Any recommendations for better deals?",
    tags: ["Gaming", "Laptop", "Budget", "Hafeez Center"],
    likes: 42,
    comments: 31,
    views: 890,
    timeAgo: "5h",
    category: "Laptops",
    liked: true,
    bookmarked: false
  },
  {
    id: "3",
    user: {
      name: "ZeeshanElectronics",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=zeeshan",
      verified: true,
      level: 4
    },
    title: "Dell vs HP business laptops: Best service centers in Karachi",
    content: "As a dealer, I've seen repair frequency. Here's my honest comparison of Dell and HP after-sales service in Karachi...",
    tags: ["Dell", "HP", "Business", "Service"],
    likes: 156,
    comments: 18,
    views: 2340,
    timeAgo: "8h",
    category: "Laptops",
    liked: false,
    bookmarked: true
  }
];

const categories = ["All", "Phones", "Laptops", "Accessories", "Gaming", "Local Deals"];

interface CAREEnhancedCommunityProps {
  onNavigate?: (view: string, data?: any) => void;
}

export function CAREEnhancedCommunity({ onNavigate }: CAREEnhancedCommunityProps) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [startY, setStartY] = useState(0);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [showAISummary, setShowAISummary] = useState<string | null>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const { addToast } = useToast();

  // CARE: Recognition - Show context breadcrumb
  const breadcrumbText = selectedCategory === "All" 
    ? "All Community Discussions" 
    : `${selectedCategory} Discussions`;

  // Pull to refresh functionality
  const handleTouchStart = (e: React.TouchEvent) => {
    if (containerRef.current && containerRef.current.scrollTop === 0) {
      setStartY(e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (containerRef.current && containerRef.current.scrollTop === 0 && startY > 0) {
      const currentY = e.touches[0].clientY;
      const distance = Math.max(0, currentY - startY);
      setPullDistance(Math.min(distance, 100));
    }
  };

  const handleTouchEnd = async () => {
    if (pullDistance > 60) {
      setIsRefreshing(true);
      
      // CARE: Efficiency - Quick refresh with feedback
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setIsRefreshing(false);
      setPullDistance(0);
      setStartY(0);
      
      if (navigator.vibrate) {
        navigator.vibrate(20);
      }

      // CARE: Recognition - Confirm action completion
      addToast({
        type: "success",
        title: "Feed refreshed",
        description: "Showing latest community posts"
      });
    } else {
      setPullDistance(0);
      setStartY(0);
    }
  };

  // CARE: Efficiency - Batch action handling
  const toggleLike = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    const wasLiked = post?.liked;
    
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            liked: !post.liked,
            likes: post.liked ? post.likes - 1 : post.likes + 1
          }
        : post
    ));
    
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }

    // CARE: Accessibility - Clear action feedback
    addToast({
      type: "success",
      title: wasLiked ? "Like removed" : "Post liked!",
      description: wasLiked ? "" : "Added to your activity"
    });
  };

  const toggleBookmark = (postId: string) => {
    const post = posts.find(p => p.id === postId);
    const wasBookmarked = post?.bookmarked;
    
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, bookmarked: !post.bookmarked }
        : post
    ));
    
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }

    // CARE: Accessibility - Supportive microcopy
    addToast({
      type: "success",
      title: wasBookmarked ? "Removed from saved" : "Saved successfully!",
      description: wasBookmarked ? "" : "Find it anytime in Saved Items"
    });
  };

  const handleShare = (post: Post) => {
    setSelectedPost(post);
    setShowShareSheet(true);
  };

  const sharePost = (method: string) => {
    addToast({
      type: "success",
      title: "Post shared!",
      description: `Shared via ${method}`
    });
    setShowShareSheet(false);
    setSelectedPost(null);
  };

  // CARE: Efficiency - Quick AI summary
  const showAISummarySheet = (post: Post) => {
    setSelectedPost(post);
    setShowAISummary(post.id);
  };

  // CARE: Efficiency - Quick comparison from post
  const compareFromPost = (post: Post) => {
    addToast({
      type: "info",
      title: "Opening Comparison",
      description: "Loading products mentioned in this post..."
    });
    
    setTimeout(() => {
      if (onNavigate) {
        onNavigate("specsheet", { fromPost: post });
      }
    }, 500);
  };

  return (
    <div 
      className="min-h-screen py-6 px-4"
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* CARE: Recognition - Context indicator with breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <MessageCircle size={14} />
            <span className="text-xs">{breadcrumbText}</span>
          </div>
          <Badge variant="outline" className="text-xs bg-primary/10 text-primary border-primary/30">
            {posts.length} active posts
          </Badge>
        </div>
      </motion.div>

      {/* Pull to refresh indicator */}
      <motion.div
        className="flex justify-center py-2 -mt-2 mb-2"
        animate={{ y: pullDistance > 0 ? 0 : -40, opacity: pullDistance > 0 ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <motion.div
          animate={{ 
            rotate: isRefreshing ? 360 : (pullDistance / 100) * 180,
            scale: pullDistance > 60 ? 1.2 : 1
          }}
          transition={{ 
            rotate: isRefreshing ? { repeat: Infinity, duration: 1, ease: "linear" } : { type: "spring" },
            scale: { type: "spring", stiffness: 400, damping: 25 }
          }}
          className={`p-2 rounded-full ${pullDistance > 60 ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
        >
          <RefreshCw size={16} />
        </motion.div>
      </motion.div>

      {/* CARE: Efficiency - Quick search with contextual hints */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <Input
            placeholder="Search discussions, users, or topics..."
            className="pl-11 h-12 bg-card border-border rounded-2xl"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchResults(e.target.value.length > 0);
            }}
          />
          {showSearchResults && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg p-3 z-10 space-y-2 shadow-lg"
            >
              <p className="text-xs text-muted-foreground mb-2">Suggested searches:</p>
              <div className="space-y-1">
                <div className="text-sm text-foreground p-2 hover:bg-accent rounded cursor-pointer">
                  <Search size={12} className="inline mr-2" />
                  "Best phone under ₨80,000"
                </div>
                <div className="text-sm text-foreground p-2 hover:bg-accent rounded cursor-pointer">
                  <Search size={12} className="inline mr-2" />
                  Gaming laptops in Karachi
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* CARE: Consistency - Primary CTA with clear label */}
      <div className="mb-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card
            className="overflow-hidden cursor-pointer hover:card-float transition-all touch-feedback rounded-xl border-2 border-primary/20 hover:border-primary/40 relative group p-0"
            onClick={() => setShowCreatePost(true)}
            style={{
              background: 'linear-gradient(135deg, rgba(0, 102, 178, 0.05) 0%, rgba(0, 102, 178, 0.02) 100%)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
            }}
          >
            {/* Frosted glass overlay */}
            <div 
              className="absolute inset-0 opacity-50 group-hover:opacity-70 transition-opacity"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.03) 0%, rgba(255, 255, 255, 0.01) 100%)',
              }}
            />
            
            <div className="p-4 flex items-center justify-center gap-2 relative z-10">
              <Plus size={18} className="text-primary" strokeWidth={2} />
              <span className="text-foreground font-medium">Ask the Community</span>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* CARE: Accessibility - Enhanced Filter with visual hierarchy */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-foreground">Browse by Category</h3>
          <Button variant="ghost" size="sm" className="text-foreground-secondary hover:text-primary">
            <Filter size={14} className="mr-1" />
            More Filters
          </Button>
        </div>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((category, index) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Badge 
                variant={category === selectedCategory ? "default" : "secondary"}
                className={`cursor-pointer whitespace-nowrap tap-target transition-all duration-200 border-0 ${
                  category === selectedCategory 
                    ? "text-white soft-glow shadow-md" 
                    : "glass-card text-muted-foreground hover:text-foreground hover:border-border active:scale-95"
                }`}
                style={category === selectedCategory ? {
                  background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
                } : undefined}
                onClick={() => {
                  setSelectedCategory(category);
                  // CARE: Recognition - Confirm filter change
                  addToast({
                    type: "info",
                    title: `Showing ${category}`,
                    description: category === "All" ? "All community posts" : `Filtered by ${category}`
                  });
                }}
              >
                {category}
              </Badge>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Posts - CARE Enhanced */}
      <div className="space-y-3">
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
          >
            <Card className="bg-card border border-border hover:border-primary/20 transition-all duration-200 p-4 soft-glow shadow-sm hover:shadow-md">
              {/* CARE: Recognition - User identity with trust indicators */}
              <div className="flex items-center gap-3 mb-3">
                <motion.img 
                  src={post.user.avatar} 
                  alt={post.user.name}
                  className="w-11 h-11 rounded-full border-2 border-border ring-2 ring-primary/10"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-foreground">{post.user.name}</span>
                    {post.user.verified && (
                      <motion.div 
                        className="flex items-center gap-1 bg-primary/10 px-2 py-0.5 rounded-full border border-primary/30"
                        whileHover={{ scale: 1.05 }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                      >
                        <CheckCircle size={12} className="text-primary" />
                        <span className="text-[10px] text-primary">Verified</span>
                      </motion.div>
                    )}
                    <Badge variant="outline" className="text-[10px] border-border text-muted-foreground">
                      Lv.{post.user.level}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{post.timeAgo}</span>
                    <span>•</span>
                    <span>{post.category}</span>
                    {post.views && (
                      <>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <Eye size={12} />
                          <span>{post.views}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Content */}
              <h3 className="font-medium text-foreground mb-2 leading-snug">{post.title}</h3>
              <p className="text-muted-foreground text-sm mb-3 leading-relaxed">{post.content}</p>

              {/* CARE: Recognition - AI Summary preview */}
              {post.aiSummary && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mb-3 p-3 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg border border-primary/20"
                >
                  <div className="flex items-start gap-2 mb-1">
                    <Sparkles size={14} className="text-primary mt-0.5" />
                    <span className="text-xs text-primary">AI Summary</span>
                  </div>
                  <p className="text-xs text-foreground leading-relaxed">{post.aiSummary}</p>
                </motion.div>
              )}

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {post.tags.map((tag, tagIndex) => (
                  <motion.div
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (index * 0.1) + (tagIndex * 0.05) }}
                  >
                    <Badge 
                      variant="secondary"
                      className="bg-secondary text-secondary-foreground text-xs border-0 cursor-pointer hover:bg-secondary/80 transition-colors"
                    >
                      {tag}
                    </Badge>
                  </motion.div>
                ))}
              </div>

              {/* CARE: Efficiency - Contextual quick actions */}
              <div className="space-y-3 pt-3 border-t border-border">
                {/* Primary Action Row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <motion.button 
                      className={`flex items-center gap-2 transition-colors tap-target ${
                        post.liked ? 'text-red-500' : 'text-muted-foreground hover:text-red-500'
                      }`}
                      onClick={() => toggleLike(post.id)}
                      whileTap={{ scale: 0.9 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <motion.div
                        animate={{ 
                          scale: post.liked ? [1, 1.3, 1] : 1,
                          rotate: post.liked ? [0, -10, 10, 0] : 0
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <Heart size={17} fill={post.liked ? 'currentColor' : 'none'} />
                      </motion.div>
                      <span className="text-sm font-medium">{post.likes}</span>
                    </motion.button>
                    
                    <motion.button 
                      className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors tap-target"
                      whileTap={{ scale: 0.9 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <MessageCircle size={17} />
                      <span className="text-sm font-medium">{post.comments}</span>
                    </motion.button>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <motion.button 
                      className={`transition-colors tap-target ${
                        post.bookmarked ? 'text-yellow-500' : 'text-muted-foreground hover:text-yellow-500'
                      }`}
                      onClick={() => toggleBookmark(post.id)}
                      whileTap={{ scale: 0.9 }}
                      whileHover={{ scale: 1.1 }}
                    >
                      <motion.div
                        animate={{ 
                          scale: post.bookmarked ? [1, 1.2, 1] : 1,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <Bookmark size={17} fill={post.bookmarked ? 'currentColor' : 'none'} />
                      </motion.div>
                    </motion.button>
                    
                    <motion.button 
                      className="text-muted-foreground hover:text-green-500 transition-colors tap-target"
                      whileTap={{ scale: 0.9 }}
                      whileHover={{ scale: 1.1 }}
                      onClick={() => handleShare(post)}
                    >
                      <Share size={17} />
                    </motion.button>
                  </div>
                </div>

                {/* CARE: Efficiency - Smart cross-module actions */}
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="flex-1 h-8 border-primary/30 text-primary hover:bg-primary/10"
                    onClick={() => {
                      if (onNavigate) {
                        onNavigate("ai", { question: post.title });
                      }
                    }}
                  >
                    <Bot size={14} className="mr-1" />
                    Ask AI
                  </Button>
                  {post.tags.some(tag => tag.toLowerCase().includes("vs") || tag.toLowerCase().includes("comparison")) && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 h-8 border-border hover:border-primary/30"
                      onClick={() => compareFromPost(post)}
                    >
                      <TrendingUp size={14} className="mr-1" />
                      Compare
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Create Post Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showCreatePost}
        onClose={() => setShowCreatePost(false)}
        title="Ask the Community"
      >
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">What's your tech question?</label>
            <textarea
              className="w-full p-3 border border-border bg-card text-foreground rounded-lg resize-none"
              rows={4}
              placeholder="e.g., Looking for the best gaming laptop under ₨1,50,000 in Karachi..."
            />
            <p className="text-xs text-muted-foreground mt-1">
              💡 Be specific about your budget, location, and needs for better answers
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">Category</label>
            <select className="w-full p-3 border border-border bg-card text-foreground rounded-lg">
              <option>Phones</option>
              <option>Laptops</option>
              <option>Gaming</option>
              <option>Accessories</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2 text-foreground">Tags</label>
            <input
              type="text"
              className="w-full p-3 border border-border bg-card text-foreground rounded-lg"
              placeholder="e.g., budget, karachi, gaming"
            />
          </div>
          <Button 
            className="w-full glass-card border-2 border-primary text-primary hover:bg-primary/10 hover:border-primary transition-all" 
            onClick={() => {
              setShowCreatePost(false);
              addToast({
                type: "success",
                title: "Post created!",
                description: "Your question has been posted to the community"
              });
            }}
          >
            Post Question
          </Button>
        </div>
      </MobileBottomSheet>

      {/* Share Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showShareSheet}
        onClose={() => setShowShareSheet(false)}
        title="Share Post"
      >
        <div className="space-y-3">
          {selectedPost && (
            <div className="p-3 bg-muted rounded-lg mb-4">
              <p className="font-medium text-sm text-foreground">{selectedPost.title}</p>
              <p className="text-xs text-muted-foreground mt-1">by {selectedPost.user.name}</p>
            </div>
          )}
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => sharePost("WhatsApp")}
          >
            Share via WhatsApp
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => sharePost("Telegram")}
          >
            Share via Telegram
          </Button>
          <Button
            variant="outline"
            className="w-full justify-start"
            onClick={() => sharePost("Copy Link")}
          >
            Copy Link
          </Button>
        </div>
      </MobileBottomSheet>
    </div>
  );
}