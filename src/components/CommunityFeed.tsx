import { Heart, MessageCircle, Share, Bookmark, Plus, Filter, RefreshCw, Bot, Repeat2, BarChart2, MoreHorizontal, CheckCircle, X, Send, Image, Smile } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { MobileBottomSheet } from "./MobileBottomSheet";
import { useToast } from "./MobileToast";
import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Textarea } from "./ui/textarea";

interface Post {
  id: string;
  user: {
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  content: string;
  images?: string[];
  timeAgo: string;
  likes: number;
  retweets: number;
  replies: number;
  views: number;
  liked?: boolean;
  retweeted?: boolean;
  bookmarked?: boolean;
}

interface Comment {
  id: string;
  user: {
    name: string;
    username: string;
    avatar: string;
    verified: boolean;
  };
  content: string;
  timeAgo: string;
  likes: number;
  replies: number;
  liked?: boolean;
}

const initialPosts: Post[] = [
  {
    id: "1",
    user: {
      name: "Tech Guru Karachi",
      username: "techguru_khi",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=1",
      verified: true,
    },
    content: "Just got the new Samsung S24 Ultra from Dolmen Mall. The camera is absolutely insane! 200MP sensor is game-changing. Best purchase this year 🔥📱",
    images: ["https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&h=600&fit=crop"],
    timeAgo: "2h",
    likes: 1247,
    retweets: 89,
    replies: 156,
    views: 12400,
  },
  {
    id: "2",
    user: {
      name: "Tech Insights PK",
      username: "techinsights_pk",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=2",
      verified: true,
    },
    content: "📊 PRICE TRACKING UPDATE 📊\n\niPhone 15 Pro pricing ranges in Karachi:\n• Current range: ₨4,40,000 - ₨4,65,000\n• Last month: ₨4,60,000 - ₨4,80,000\n\nPrices dropping steadily. Good time to research if you're planning to buy! 📉",
    timeAgo: "4h",
    likes: 2891,
    retweets: 567,
    replies: 234,
    views: 28900,
  },
  {
    id: "3",
    user: {
      name: "Ahmed Tech",
      username: "ahmed_tech92",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=3",
      verified: false,
    },
    content: "Should I get MacBook Air M3 or wait for M4? Budget is around ₨3,50,000. Need it for video editing and design work. What do you guys think?",
    timeAgo: "6h",
    likes: 445,
    retweets: 23,
    replies: 78,
    views: 5600,
  },
  {
    id: "4",
    user: {
      name: "Karachi Deals Hub",
      username: "khi_deals",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=4",
      verified: true,
    },
    content: "🎮 GAMING ALERT 🎮\n\nLenovo Legion 5 Pro\n₨289,999 (₨30k OFF)\n\n✅ RTX 4060 8GB\n✅ Ryzen 7 7745HX\n✅ 165Hz Display\n✅ 16GB RAM\n\nAvailable at Hall Road & Computer Plaza",
    images: ["https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&h=600&fit=crop"],
    timeAgo: "8h",
    likes: 892,
    retweets: 234,
    replies: 67,
    views: 15600,
  },
  {
    id: "5",
    user: {
      name: "Sarah Khan",
      username: "sarahkhan_khi",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=5",
      verified: false,
    },
    content: "Finally upgraded from my old laptop to the Dell XPS 15. The OLED display is absolutely stunning! Worth every rupee 😍💻",
    timeAgo: "12h",
    likes: 567,
    retweets: 45,
    replies: 89,
    views: 8900,
  },
  {
    id: "6",
    user: {
      name: "Tech Reviews PK",
      username: "techreviewspk",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=6",
      verified: true,
    },
    content: "Just tested the Xiaomi 14 Ultra's camera system. Leica partnership really shows! Low light performance is exceptional. Full review coming soon 📸✨",
    images: ["https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&h=600&fit=crop"],
    timeAgo: "14h",
    likes: 1823,
    retweets: 312,
    replies: 178,
    views: 23400,
  },
  {
    id: "7",
    user: {
      name: "Budget Tech Finder",
      username: "budgettech_pk",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=7",
      verified: false,
    },
    content: "Best phones under ₨60,000 in Karachi right now:\n\n1. Infinix Note 30 Pro - ₨54,999\n2. Realme 11 Pro+ - ₨57,999\n3. Samsung A54 5G - ₨59,999\n\nWhich one would you pick? 🤔",
    timeAgo: "16h",
    likes: 734,
    retweets: 156,
    replies: 234,
    views: 12300,
  },
  {
    id: "8",
    user: {
      name: "Gaming Station KHI",
      username: "gamingstation",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=8",
      verified: true,
    },
    content: "PS5 back in stock! ₨124,999\n\nBoth disc and digital editions available. Also got Spider-Man 2 bundle deals 🎮🕷️\n\nDM for reservations!",
    timeAgo: "18h",
    likes: 2134,
    retweets: 456,
    replies: 312,
    views: 34500,
  },
];

interface CommunityFeedProps {
  onNavigate?: (view: string, data?: any) => void;
}

export function CommunityFeed({ onNavigate }: CommunityFeedProps = {}) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [activeTab, setActiveTab] = useState("foryou");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [showPostDetail, setShowPostDetail] = useState(false);
  const [showCommentSheet, setShowCommentSheet] = useState(false);
  const [commentText, setCommentText] = useState("");
  const [comments, setComments] = useState<Record<string, Comment[]>>({
    "1": [
      {
        id: "c1",
        user: {
          name: "Ali Raza",
          username: "aliraza_tech",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=c1",
          verified: false,
        },
        content: "Agree! The zoom quality is incredible. How's the battery life?",
        timeAgo: "1h",
        likes: 45,
        replies: 3,
      },
      {
        id: "c2",
        user: {
          name: "Tech Enthusiast",
          username: "tech_enth",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=c2",
          verified: true,
        },
        content: "Best camera phone in Pakistan right now. Worth the price!",
        timeAgo: "45m",
        likes: 67,
        replies: 1,
      },
    ],
    "3": [
      {
        id: "c3",
        user: {
          name: "Usman Khan",
          username: "usman_designer",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=c3",
          verified: false,
        },
        content: "M3 is solid enough. M4 won't be a huge upgrade for your use case. Go for M3!",
        timeAgo: "4h",
        likes: 89,
        replies: 5,
      },
    ],
  });
  const { addToast } = useToast();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [pullDistance, setPullDistance] = useState(0);
  const [isPulling, setIsPulling] = useState(false);
  const startY = useRef(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
    
    if (navigator.vibrate) {
      navigator.vibrate(5);
    }
  };

  const handleRetweet = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, retweeted: !post.retweeted, retweets: post.retweeted ? post.retweets - 1 : post.retweets + 1 }
        : post
    ));
    
    if (navigator.vibrate) {
      navigator.vibrate(5);
    }
    
    addToast({
      type: "success",
      title: "Post shared",
      description: "Shared to your followers"
    });
  };

  const handleBookmark = (postId: string) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, bookmarked: !post.bookmarked }
        : post
    ));
    
    const post = posts.find(p => p.id === postId);
    addToast({
      type: "success",
      title: post?.bookmarked ? "Removed from bookmarks" : "Bookmarked",
      description: post?.bookmarked ? "Post removed from saved items" : "Post saved to your bookmarks"
    });
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      addToast({
        type: "success",
        title: "Feed refreshed",
        description: "Showing latest posts"
      });
    }, 1000);
  };

  // Pull to refresh handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    if (scrollRef.current && scrollRef.current.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
      setIsPulling(true);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isPulling) return;
    
    const currentY = e.touches[0].clientY;
    const distance = currentY - startY.current;
    
    if (distance > 0 && distance < 100) {
      setPullDistance(distance);
    }
  };

  const handleTouchEnd = () => {
    if (pullDistance > 60) {
      handleRefresh();
    }
    setIsPulling(false);
    setPullDistance(0);
  };

  const handlePostClick = (post: Post) => {
    setSelectedPost(post);
    setShowPostDetail(true);
  };

  const handleCommentClick = () => {
    setShowCommentSheet(true);
  };

  const handleCommentSubmit = () => {
    if (selectedPost && commentText.trim()) {
      const newComment: Comment = {
        id: `c${Date.now()}`,
        user: {
          name: "Your Name",
          username: "your_username",
          avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=your_seed",
          verified: false,
        },
        content: commentText,
        timeAgo: "just now",
        likes: 0,
        replies: 0,
      };

      setComments(prevComments => ({
        ...prevComments,
        [selectedPost.id]: [...(prevComments[selectedPost.id] || []), newComment],
      }));

      setCommentText("");
      textareaRef.current?.focus();
    }
  };

  return (
    <div 
      ref={scrollRef}
      className="min-h-screen pb-4"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Pull to refresh indicator */}
      {isPulling && pullDistance > 0 && (
        <motion.div
          className="flex justify-center py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: pullDistance / 60 }}
        >
          <RefreshCw
            size={20}
            className={`text-primary ${pullDistance > 60 ? 'animate-spin' : ''}`}
          />
        </motion.div>
      )}

      {/* Tabs */}
      <div className="sticky top-0 z-10 bg-background/95 backdrop-blur-xl border-b border-border/50">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full grid grid-cols-2 h-12 bg-transparent rounded-none border-0 p-0">
            <TabsTrigger 
              value="foryou" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none h-12 data-[state=active]:text-foreground text-muted-foreground"
            >
              For you
            </TabsTrigger>
            <TabsTrigger 
              value="following" 
              className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none h-12 data-[state=active]:text-foreground text-muted-foreground"
            >
              Following
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Feed */}
      <div className="divide-y divide-border/50">
        {posts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="px-4 py-3 hover:bg-muted/30 transition-colors cursor-pointer"
            onClick={() => handlePostClick(post)}
          >
            {/* Post Header */}
            <div className="flex gap-3">
              {/* Avatar */}
              <img 
                src={post.user.avatar} 
                alt={post.user.name}
                className="w-10 h-10 rounded-full shrink-0"
              />

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* User Info */}
                <div className="flex items-center gap-1 flex-wrap">
                  <span className="font-bold text-foreground hover:underline">
                    {post.user.name}
                  </span>
                  {post.user.verified && (
                    <CheckCircle size={16} className="text-primary fill-primary shrink-0" />
                  )}
                  <span className="text-muted-foreground">
                    @{post.user.username}
                  </span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">
                    {post.timeAgo}
                  </span>
                  <button className="ml-auto text-muted-foreground hover:text-primary tap-target -mt-1">
                    <MoreHorizontal size={18} />
                  </button>
                </div>

                {/* Post Content */}
                <div className="mt-1">
                  <p className="text-foreground whitespace-pre-line leading-normal">
                    {post.content}
                  </p>

                  {/* Images */}
                  {post.images && post.images.length > 0 && (
                    <div className="mt-3 rounded-2xl overflow-hidden border border-border/50">
                      <img 
                        src={post.images[0]} 
                        alt="Post image"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* Engagement Stats */}
                <div className="flex items-center justify-between mt-3 max-w-md">
                  {/* Reply */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handlePostClick(post);
                    }}
                    className="flex items-center gap-1 text-muted-foreground hover:text-primary group tap-target -ml-2 px-2 py-1 rounded-full hover:bg-primary/10 transition-colors"
                  >
                    <MessageCircle size={18} className="group-hover:fill-primary/20" />
                    <span className="text-sm">{formatNumber(post.replies)}</span>
                  </button>

                  {/* Retweet */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRetweet(post.id);
                    }}
                    className={`flex items-center gap-1 group tap-target px-2 py-1 rounded-full hover:bg-green-500/10 transition-colors ${
                      post.retweeted 
                        ? 'text-green-500' 
                        : 'text-muted-foreground hover:text-green-500'
                    }`}
                  >
                    <Repeat2 size={18} className={post.retweeted ? "fill-green-500/20" : "group-hover:fill-green-500/20"} />
                    <span className="text-sm">{formatNumber(post.retweets)}</span>
                  </button>

                  {/* Like */}
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLike(post.id);
                    }}
                    className={`flex items-center gap-1 group tap-target px-2 py-1 rounded-full hover:bg-pink-500/10 transition-colors ${
                      post.liked 
                        ? 'text-pink-500' 
                        : 'text-muted-foreground hover:text-pink-500'
                    }`}
                  >
                    <Heart 
                      size={18} 
                      className={post.liked ? "fill-pink-500" : "group-hover:fill-pink-500/20"} 
                    />
                    <span className="text-sm">{formatNumber(post.likes)}</span>
                  </button>

                  {/* Views */}
                  <button 
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1 text-muted-foreground hover:text-primary group tap-target px-2 py-1 rounded-full hover:bg-primary/10 transition-colors"
                  >
                    <BarChart2 size={18} />
                    <span className="text-sm">{formatNumber(post.views)}</span>
                  </button>

                  {/* Bookmark & Share */}
                  <div className="flex items-center gap-0">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBookmark(post.id);
                      }}
                      className={`tap-target px-2 py-1 rounded-full hover:bg-primary/10 transition-colors ${
                        post.bookmarked 
                          ? 'text-primary' 
                          : 'text-muted-foreground hover:text-primary'
                      }`}
                    >
                      <Bookmark 
                        size={18} 
                        className={post.bookmarked ? "fill-primary" : ""} 
                      />
                    </button>
                    <button 
                      onClick={(e) => e.stopPropagation()}
                      className="text-muted-foreground hover:text-primary tap-target px-2 py-1 rounded-full hover:bg-primary/10 transition-colors"
                    >
                      <Share size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Floating Compose Button */}
      <motion.button
        className="fixed bottom-24 right-5 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-2xl flex items-center justify-center z-30 tap-target"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.5, type: "spring", stiffness: 260, damping: 20 }}
      >
        <Plus size={24} strokeWidth={2.5} />
      </motion.button>

      {/* Post Detail Sheet */}
      {showPostDetail && selectedPost && (
        <MobileBottomSheet
          open={showPostDetail}
          onClose={() => setShowPostDetail(false)}
          className="bg-background/95 backdrop-blur-xl"
        >
          <div className="p-4">
            {/* Post Header */}
            <div className="flex gap-3">
              {/* Avatar */}
              <img 
                src={selectedPost.user.avatar} 
                alt={selectedPost.user.name}
                className="w-10 h-10 rounded-full shrink-0"
              />

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* User Info */}
                <div className="flex items-center gap-1 flex-wrap">
                  <span className="font-bold text-foreground hover:underline">
                    {selectedPost.user.name}
                  </span>
                  {selectedPost.user.verified && (
                    <CheckCircle size={16} className="text-primary fill-primary shrink-0" />
                  )}
                  <span className="text-muted-foreground">
                    @{selectedPost.user.username}
                  </span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">
                    {selectedPost.timeAgo}
                  </span>
                  <button className="ml-auto text-muted-foreground hover:text-primary tap-target -mt-1">
                    <MoreHorizontal size={18} />
                  </button>
                </div>

                {/* Post Content */}
                <div className="mt-1">
                  <p className="text-foreground whitespace-pre-line leading-normal">
                    {selectedPost.content}
                  </p>

                  {/* Images */}
                  {selectedPost.images && selectedPost.images.length > 0 && (
                    <div className="mt-3 rounded-2xl overflow-hidden border border-border/50">
                      <img 
                        src={selectedPost.images[0]} 
                        alt="Post image"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* Engagement Stats */}
                <div className="flex items-center justify-between mt-3 max-w-md">
                  {/* Reply */}
                  <button 
                    className="flex items-center gap-1 text-muted-foreground hover:text-primary group tap-target -ml-2 px-2 py-1 rounded-full hover:bg-primary/10 transition-colors"
                    onClick={handleCommentClick}
                  >
                    <MessageCircle size={18} className="group-hover:fill-primary/20" />
                    <span className="text-sm">{formatNumber(selectedPost.replies)}</span>
                  </button>

                  {/* Retweet */}
                  <button 
                    onClick={() => handleRetweet(selectedPost.id)}
                    className={`flex items-center gap-1 group tap-target px-2 py-1 rounded-full hover:bg-green-500/10 transition-colors ${
                      selectedPost.retweeted 
                        ? 'text-green-500' 
                        : 'text-muted-foreground hover:text-green-500'
                    }`}
                  >
                    <Repeat2 size={18} className={selectedPost.retweeted ? "fill-green-500/20" : "group-hover:fill-green-500/20"} />
                    <span className="text-sm">{formatNumber(selectedPost.retweets)}</span>
                  </button>

                  {/* Like */}
                  <button 
                    onClick={() => handleLike(selectedPost.id)}
                    className={`flex items-center gap-1 group tap-target px-2 py-1 rounded-full hover:bg-pink-500/10 transition-colors ${
                      selectedPost.liked 
                        ? 'text-pink-500' 
                        : 'text-muted-foreground hover:text-pink-500'
                    }`}
                  >
                    <Heart 
                      size={18} 
                      className={selectedPost.liked ? "fill-pink-500" : "group-hover:fill-pink-500/20"} 
                    />
                    <span className="text-sm">{formatNumber(selectedPost.likes)}</span>
                  </button>

                  {/* Views */}
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-primary group tap-target px-2 py-1 rounded-full hover:bg-primary/10 transition-colors">
                    <BarChart2 size={18} />
                    <span className="text-sm">{formatNumber(selectedPost.views)}</span>
                  </button>

                  {/* Bookmark & Share */}
                  <div className="flex items-center gap-0">
                    <button 
                      onClick={() => handleBookmark(selectedPost.id)}
                      className={`tap-target px-2 py-1 rounded-full hover:bg-primary/10 transition-colors ${
                        selectedPost.bookmarked 
                          ? 'text-primary' 
                          : 'text-muted-foreground hover:text-primary'
                      }`}
                    >
                      <Bookmark 
                        size={18} 
                        className={selectedPost.bookmarked ? "fill-primary" : ""} 
                      />
                    </button>
                    <button className="text-muted-foreground hover:text-primary tap-target px-2 py-1 rounded-full hover:bg-primary/10 transition-colors">
                      <Share size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="mt-4">
              {comments[selectedPost.id]?.map(comment => (
                <div key={comment.id} className="flex gap-3">
                  {/* Avatar */}
                  <img 
                    src={comment.user.avatar} 
                    alt={comment.user.name}
                    className="w-10 h-10 rounded-full shrink-0"
                  />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    {/* User Info */}
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="font-bold text-foreground hover:underline">
                        {comment.user.name}
                      </span>
                      {comment.user.verified && (
                        <CheckCircle size={16} className="text-primary fill-primary shrink-0" />
                      )}
                      <span className="text-muted-foreground">
                        @{comment.user.username}
                      </span>
                      <span className="text-muted-foreground">·</span>
                      <span className="text-muted-foreground">
                        {comment.timeAgo}
                      </span>
                      <button className="ml-auto text-muted-foreground hover:text-primary tap-target -mt-1">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>

                    {/* Comment Content */}
                    <div className="mt-1">
                      <p className="text-foreground whitespace-pre-line leading-normal">
                        {comment.content}
                      </p>
                    </div>

                    {/* Engagement Stats */}
                    <div className="flex items-center justify-between mt-3 max-w-md">
                      {/* Reply */}
                      <button 
                        className="flex items-center gap-1 text-muted-foreground hover:text-primary group tap-target -ml-2 px-2 py-1 rounded-full hover:bg-primary/10 transition-colors"
                      >
                        <MessageCircle size={18} className="group-hover:fill-primary/20" />
                        <span className="text-sm">{formatNumber(comment.replies)}</span>
                      </button>

                      {/* Like */}
                      <button 
                        className={`flex items-center gap-1 group tap-target px-2 py-1 rounded-full hover:bg-pink-500/10 transition-colors ${
                          comment.liked 
                            ? 'text-pink-500' 
                            : 'text-muted-foreground hover:text-pink-500'
                        }`}
                      >
                        <Heart 
                          size={18} 
                          className={comment.liked ? "fill-pink-500" : "group-hover:fill-pink-500/20"} 
                        />
                        <span className="text-sm">{formatNumber(comment.likes)}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Comment */}
            <div className="mt-4">
              <Textarea
                ref={textareaRef}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="w-full h-10 px-3 py-2 border border-border/50 rounded-full focus:outline-none focus:border-primary"
              />
              <Button
                className="mt-2"
                onClick={handleCommentSubmit}
                disabled={!commentText.trim()}
              >
                Comment
              </Button>
            </div>
          </div>
        </MobileBottomSheet>
      )}

      {/* Comment Sheet */}
      {showCommentSheet && selectedPost && (
        <MobileBottomSheet
          open={showCommentSheet}
          onClose={() => setShowCommentSheet(false)}
          className="bg-background/95 backdrop-blur-xl"
        >
          <div className="p-4">
            {/* Post Header */}
            <div className="flex gap-3">
              {/* Avatar */}
              <img 
                src={selectedPost.user.avatar} 
                alt={selectedPost.user.name}
                className="w-10 h-10 rounded-full shrink-0"
              />

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* User Info */}
                <div className="flex items-center gap-1 flex-wrap">
                  <span className="font-bold text-foreground hover:underline">
                    {selectedPost.user.name}
                  </span>
                  {selectedPost.user.verified && (
                    <CheckCircle size={16} className="text-primary fill-primary shrink-0" />
                  )}
                  <span className="text-muted-foreground">
                    @{selectedPost.user.username}
                  </span>
                  <span className="text-muted-foreground">·</span>
                  <span className="text-muted-foreground">
                    {selectedPost.timeAgo}
                  </span>
                  <button className="ml-auto text-muted-foreground hover:text-primary tap-target -mt-1">
                    <MoreHorizontal size={18} />
                  </button>
                </div>

                {/* Post Content */}
                <div className="mt-1">
                  <p className="text-foreground whitespace-pre-line leading-normal">
                    {selectedPost.content}
                  </p>

                  {/* Images */}
                  {selectedPost.images && selectedPost.images.length > 0 && (
                    <div className="mt-3 rounded-2xl overflow-hidden border border-border/50">
                      <img 
                        src={selectedPost.images[0]} 
                        alt="Post image"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  )}
                </div>

                {/* Engagement Stats */}
                <div className="flex items-center justify-between mt-3 max-w-md">
                  {/* Reply */}
                  <button 
                    className="flex items-center gap-1 text-muted-foreground hover:text-primary group tap-target -ml-2 px-2 py-1 rounded-full hover:bg-primary/10 transition-colors"
                    onClick={handleCommentClick}
                  >
                    <MessageCircle size={18} className="group-hover:fill-primary/20" />
                    <span className="text-sm">{formatNumber(selectedPost.replies)}</span>
                  </button>

                  {/* Retweet */}
                  <button 
                    onClick={() => handleRetweet(selectedPost.id)}
                    className={`flex items-center gap-1 group tap-target px-2 py-1 rounded-full hover:bg-green-500/10 transition-colors ${
                      selectedPost.retweeted 
                        ? 'text-green-500' 
                        : 'text-muted-foreground hover:text-green-500'
                    }`}
                  >
                    <Repeat2 size={18} className={selectedPost.retweeted ? "fill-green-500/20" : "group-hover:fill-green-500/20"} />
                    <span className="text-sm">{formatNumber(selectedPost.retweets)}</span>
                  </button>

                  {/* Like */}
                  <button 
                    onClick={() => handleLike(selectedPost.id)}
                    className={`flex items-center gap-1 group tap-target px-2 py-1 rounded-full hover:bg-pink-500/10 transition-colors ${
                      selectedPost.liked 
                        ? 'text-pink-500' 
                        : 'text-muted-foreground hover:text-pink-500'
                    }`}
                  >
                    <Heart 
                      size={18} 
                      className={selectedPost.liked ? "fill-pink-500" : "group-hover:fill-pink-500/20"} 
                    />
                    <span className="text-sm">{formatNumber(selectedPost.likes)}</span>
                  </button>

                  {/* Views */}
                  <button className="flex items-center gap-1 text-muted-foreground hover:text-primary group tap-target px-2 py-1 rounded-full hover:bg-primary/10 transition-colors">
                    <BarChart2 size={18} />
                    <span className="text-sm">{formatNumber(selectedPost.views)}</span>
                  </button>

                  {/* Bookmark & Share */}
                  <div className="flex items-center gap-0">
                    <button 
                      onClick={() => handleBookmark(selectedPost.id)}
                      className={`tap-target px-2 py-1 rounded-full hover:bg-primary/10 transition-colors ${
                        selectedPost.bookmarked 
                          ? 'text-primary' 
                          : 'text-muted-foreground hover:text-primary'
                      }`}
                    >
                      <Bookmark 
                        size={18} 
                        className={selectedPost.bookmarked ? "fill-primary" : ""} 
                      />
                    </button>
                    <button className="text-muted-foreground hover:text-primary tap-target px-2 py-1 rounded-full hover:bg-primary/10 transition-colors">
                      <Share size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Comments */}
            <div className="mt-4">
              {comments[selectedPost.id]?.map(comment => (
                <div key={comment.id} className="flex gap-3">
                  {/* Avatar */}
                  <img 
                    src={comment.user.avatar} 
                    alt={comment.user.name}
                    className="w-10 h-10 rounded-full shrink-0"
                  />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    {/* User Info */}
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="font-bold text-foreground hover:underline">
                        {comment.user.name}
                      </span>
                      {comment.user.verified && (
                        <CheckCircle size={16} className="text-primary fill-primary shrink-0" />
                      )}
                      <span className="text-muted-foreground">
                        @{comment.user.username}
                      </span>
                      <span className="text-muted-foreground">·</span>
                      <span className="text-muted-foreground">
                        {comment.timeAgo}
                      </span>
                      <button className="ml-auto text-muted-foreground hover:text-primary tap-target -mt-1">
                        <MoreHorizontal size={18} />
                      </button>
                    </div>

                    {/* Comment Content */}
                    <div className="mt-1">
                      <p className="text-foreground whitespace-pre-line leading-normal">
                        {comment.content}
                      </p>
                    </div>

                    {/* Engagement Stats */}
                    <div className="flex items-center justify-between mt-3 max-w-md">
                      {/* Reply */}
                      <button 
                        className="flex items-center gap-1 text-muted-foreground hover:text-primary group tap-target -ml-2 px-2 py-1 rounded-full hover:bg-primary/10 transition-colors"
                      >
                        <MessageCircle size={18} className="group-hover:fill-primary/20" />
                        <span className="text-sm">{formatNumber(comment.replies)}</span>
                      </button>

                      {/* Like */}
                      <button 
                        className={`flex items-center gap-1 group tap-target px-2 py-1 rounded-full hover:bg-pink-500/10 transition-colors ${
                          comment.liked 
                            ? 'text-pink-500' 
                            : 'text-muted-foreground hover:text-pink-500'
                        }`}
                      >
                        <Heart 
                          size={18} 
                          className={comment.liked ? "fill-pink-500" : "group-hover:fill-pink-500/20"} 
                        />
                        <span className="text-sm">{formatNumber(comment.likes)}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Comment */}
            <div className="mt-4">
              <Textarea
                ref={textareaRef}
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="w-full h-10 px-3 py-2 border border-border/50 rounded-full focus:outline-none focus:border-primary"
              />
              <Button
                className="mt-2"
                onClick={handleCommentSubmit}
                disabled={!commentText.trim()}
              >
                Comment
              </Button>
            </div>
          </div>
        </MobileBottomSheet>
      )}
    </div>
  );
}