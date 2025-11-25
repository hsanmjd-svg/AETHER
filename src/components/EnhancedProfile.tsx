import { Settings, Star, Bookmark, BarChart3, Edit, Trophy, Users, MessageSquare, Camera, MapPin, Calendar, Award, TrendingUp, Heart, Share2, Eye, Clock, Bell, Moon, Shield, HelpCircle, LogOut, ChevronRight, Gift, Zap, Target, Crown, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";
import { Switch } from "./ui/switch";
import { MobileBottomSheet } from "./MobileBottomSheet";
import { useToast } from "./MobileToast";
import { QuickActionsMenu } from "./QuickActionsMenu";
import { AIPersonalizationSetup } from "./AIPersonalizationSetup";

interface UserStats {
  level: number;
  experience: number;
  maxExperience: number;
  posts: number;
  helpfulVotes: number;
  comparisons: number;
  following: number;
  followers: number;
  joinDate: string;
  location: string;
  totalViews: number;
  weeklyRank: number;
  streak: number;
}

interface Achievement {
  id: string;
  icon: any;
  name: string;
  description: string;
  color: string;
  progress?: number;
  maxProgress?: number;
  unlocked: boolean;
  rarity: "common" | "rare" | "epic" | "legendary";
}

interface Post {
  id: string;
  title: string;
  content: string;
  category: string;
  likes: number;
  comments: number;
  views: number;
  timeAgo: string;
  image?: string;
  isHelpful: boolean;
  isPinned: boolean;
}

const mockUserStats: UserStats = {
  level: 8,
  experience: 4250,
  maxExperience: 5000,
  posts: 47,
  helpfulVotes: 382,
  comparisons: 23,
  following: 89,
  followers: 234,
  joinDate: "March 2023",
  location: "Karachi, Pakistan",
  totalViews: 15420,
  weeklyRank: 12,
  streak: 15
};

const achievements: Achievement[] = [
  { 
    id: "expert", 
    icon: Trophy, 
    name: "Tech Expert", 
    description: "Reached Level 8", 
    color: "text-yellow-600 bg-yellow-100", 
    unlocked: true,
    rarity: "rare"
  },
  { 
    id: "helper", 
    icon: Users, 
    name: "Community Helper", 
    description: "300+ helpful votes", 
    color: "text-blue-600 bg-blue-100", 
    progress: 382,
    maxProgress: 500,
    unlocked: true,
    rarity: "epic"
  },
  { 
    id: "creator", 
    icon: MessageSquare, 
    name: "Content Creator", 
    description: "50 posts created", 
    color: "text-green-600 bg-green-100",
    progress: 47,
    maxProgress: 50,
    unlocked: false,
    rarity: "rare"
  },
  { 
    id: "streak", 
    icon: Zap, 
    name: "On Fire!", 
    description: "15 day streak", 
    color: "text-orange-600 bg-orange-100",
    progress: 15,
    maxProgress: 30,
    unlocked: false,
    rarity: "epic"
  },
  { 
    id: "influencer", 
    icon: Crown, 
    name: "Tech Influencer", 
    description: "500+ followers", 
    color: "text-purple-600 bg-purple-100",
    progress: 234,
    maxProgress: 500,
    unlocked: false,
    rarity: "legendary"
  },
  { 
    id: "reviewer", 
    icon: Star, 
    name: "Product Reviewer", 
    description: "100+ product reviews", 
    color: "text-red-600 bg-red-100",
    progress: 73,
    maxProgress: 100,
    unlocked: false,
    rarity: "epic"
  }
];

const mockPosts: Post[] = [
  {
    id: "1",
    title: "Samsung Galaxy A54 vs Infinix Note 30 Pro: Complete Comparison",
    content: "After using both phones for 2 weeks in Karachi's heat, here's my detailed comparison...",
    category: "Smartphones",
    likes: 89,
    comments: 32,
    views: 1240,
    timeAgo: "2h",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=200&fit=crop",
    isHelpful: true,
    isPinned: true
  },
  {
    id: "2",
    title: "Best Gaming Laptops Under ₨1,50,000 in Pakistan 2024",
    content: "Complete guide with real-world gaming tests and thermal performance in Pakistani conditions...",
    category: "Gaming",
    likes: 156,
    comments: 45,
    views: 2350,
    timeAgo: "1d",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=400&h=200&fit=crop",
    isHelpful: true,
    isPinned: false
  },
  {
    id: "3",
    title: "Where to Buy Authentic Tech Products in Karachi",
    content: "Trusted stores, price comparison, and how to avoid fake products...",
    category: "Shopping Guide",
    likes: 67,
    comments: 23,
    views: 890,
    timeAgo: "3d",
    isHelpful: true,
    isPinned: false
  }
];

const mockSavedPosts = [
  {
    id: "1",
    title: "Complete Guide to Building a Gaming PC in Pakistan",
    author: "BuildMaster_KHI",
    category: "PC Build",
    timeAgo: "3h",
    image: "https://images.unsplash.com/photo-1562976540-1502c2145186?w=400&h=200&fit=crop"
  },
  {
    id: "2", 
    title: "MacBook Pro M3 vs Dell XPS 15: Creative Professional Review",
    author: "CreativePro_LHR",
    category: "Laptops",
    timeAgo: "1d",
    image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=200&fit=crop"
  },
  {
    id: "3",
    title: "Best Camera Phones for Pakistani Weather Conditions",
    author: "PhotoTech_ISB",
    category: "Photography",
    timeAgo: "2d",
    image: "https://images.unsplash.com/photo-1596558450268-9c27524ba856?w=400&h=200&fit=crop"
  }
];

const mockComparisons = [
  {
    id: "1",
    name: "iPhone 15 vs Galaxy S24 vs Pixel 8",
    products: ["iPhone 15 Pro", "Galaxy S24 Ultra", "Pixel 8 Pro"],
    lastModified: "2d",
    isPublic: true,
    views: 245
  },
  {
    id: "2",
    name: "Gaming Laptops Under ₨2,00,000",
    products: ["ROG Strix G16", "Legion 5 Pro", "MSI Katana 15"],
    lastModified: "1w",
    isPublic: false,
    views: 89
  },
  {
    id: "3",
    name: "Budget Wireless Earbuds",
    products: ["Nothing Ear (a)", "Realme Buds Air 3", "OnePlus Buds N"],
    lastModified: "2w",
    isPublic: true,
    views: 156
  }
];

interface EnhancedProfileProps {
  onNavigate?: (view: string) => void;
}

export function EnhancedProfile({ onNavigate }: EnhancedProfileProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [showAchievements, setShowAchievements] = useState(false);
  const [showAIPersonalization, setShowAIPersonalization] = useState(false);
  const [activeTab, setActiveTab] = useState("posts");
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const { addToast } = useToast();

  const experiencePercent = (mockUserStats.experience / mockUserStats.maxExperience) * 100;
  const nextLevelXP = mockUserStats.maxExperience - mockUserStats.experience;

  const handleEditProfile = () => {
    setShowEditProfile(false);
    addToast({
      type: "success",
      title: "Profile updated",
      description: "Your changes have been saved"
    });
  };

  const handleShareProfile = () => {
    addToast({
      type: "success", 
      title: "Profile link copied",
      description: "Share your profile with others"
    });
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common": return "border-gray-300 bg-gray-50";
      case "rare": return "border-blue-300 bg-blue-50";
      case "epic": return "border-purple-300 bg-purple-50";
      case "legendary": return "border-yellow-300 bg-yellow-50";
      default: return "border-gray-300 bg-gray-50";
    }
  };

  return (
    <div className="min-h-screen pb-20 relative">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #60A5FA 0%, transparent 70%)',
            filter: 'blur(60px)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Sticky Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-10 bg-background/95 backdrop-blur-lg py-4 px-4 mb-6"
      >
        <div className="flex items-center justify-between">
          <h1 className="text-foreground font-extrabold tracking-tight">Profile</h1>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setShowSettings(true)}
            className="text-muted-foreground hover:text-foreground"
          >
            <Settings size={20} />
          </Button>
        </div>
      </motion.div>

      {/* Centered Profile Section - Like Reference */}
      <div className="flex flex-col items-center mb-8 px-4">
        <div className="relative mb-4">
          <motion.img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=techtrust_user" 
            alt="Profile"
            className="w-32 h-32 rounded-full ring-4 ring-primary/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          />
          <motion.div 
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center soft-glow"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-primary-foreground font-bold">{mockUserStats.level}</span>
          </motion.div>
          <button 
            className="absolute top-0 right-0 w-8 h-8 rounded-full glass-card border border-border flex items-center justify-center hover:bg-card-hover transition-colors"
            onClick={() => onNavigate?.("edit-profile")}
          >
            <Camera size={14} className="text-foreground-secondary" />
          </button>
        </div>

        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <h1 className="text-foreground text-2xl font-bold">TechTrust_Karachi</h1>
            <motion.div 
              className="w-5 h-5 rounded-full bg-primary flex items-center justify-center"
              whileHover={{ scale: 1.1 }}
            >
              <span className="text-primary-foreground text-xs">✓</span>
            </motion.div>
          </div>
          
          <p className="text-foreground-secondary text-sm mb-3 max-w-md">
            Tech enthusiast from Karachi 🇵🇰 | Helping community make informed tech decisions | 
            Specializing in mobile & gaming tech
          </p>
          
          <div className="flex items-center justify-center gap-4 text-xs text-foreground-tertiary mb-4">
            <div className="flex items-center gap-1">
              <MapPin size={12} />
              <span>{mockUserStats.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar size={12} />
              <span>Joined {mockUserStats.joinDate}</span>
            </div>
            <div className="flex items-center gap-1">
              <Zap size={12} className="text-primary" />
              <span>{mockUserStats.streak} day streak</span>
            </div>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate?.("edit-profile")}
            className="text-foreground-secondary hover:text-foreground"
          >
            <Edit size={14} className="mr-2" />
            Edit Profile
          </Button>
        </div>
      </div>

      {/* Level Progress */}
      <div className="px-4 mb-6">
        <Card className="glass-card border border-border p-4">
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-foreground">
                Level {mockUserStats.level} Progress
              </span>
              <span className="text-sm text-foreground-secondary">
                {nextLevelXP} XP to Level {mockUserStats.level + 1}
              </span>
            </div>
            <div className="relative">
              <Progress value={experiencePercent} className="h-3" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xs font-medium text-primary-foreground">
                  {mockUserStats.experience}/{mockUserStats.maxExperience}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 mb-6">
        <motion.div 
          className="text-center p-3 glass-card rounded-lg border border-border"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="text-foreground font-bold text-xl">{mockUserStats.posts}</div>
          <div className="text-xs text-foreground-tertiary">Posts Created</div>
        </motion.div>
        <motion.div 
          className="text-center p-3 glass-card rounded-lg border border-border"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="text-foreground font-bold text-xl">{mockUserStats.helpfulVotes}</div>
          <div className="text-xs text-foreground-tertiary">Helpful Votes</div>
        </motion.div>
        <motion.div 
          className="text-center p-3 glass-card rounded-lg border border-border"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="text-foreground font-bold text-xl">{mockUserStats.followers}</div>
          <div className="text-xs text-foreground-tertiary">Followers</div>
        </motion.div>
        <motion.div 
          className="text-center p-3 glass-card rounded-lg border border-border"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="text-foreground font-bold text-xl">{mockUserStats.totalViews.toLocaleString()}</div>
          <div className="text-xs text-foreground-tertiary">Total Views</div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3 px-4 mb-6">
        <motion.div
          className="flex-1"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card
            className="overflow-hidden cursor-pointer hover:card-float transition-all touch-feedback rounded-xl border-2 border-primary/20 hover:border-primary/40 relative group p-0"
            onClick={handleShareProfile}
            style={{
              background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.05) 0%, rgba(220, 38, 38, 0.02) 100%)',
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
              <Share2 size={16} className="text-primary" strokeWidth={2} />
              <span className="text-foreground font-medium">Share Profile</span>
            </div>
          </Card>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Card
            className="overflow-hidden cursor-pointer hover:card-float transition-all touch-feedback rounded-xl border border-border hover:border-primary/20 relative group p-0"
            onClick={() => setShowAchievements(true)}
            style={{
              background: 'rgba(255, 255, 255, 0.02)',
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
            }}
          >
            <div className="p-4 flex items-center gap-2 relative z-10">
              <Trophy size={16} className="text-foreground-secondary" strokeWidth={2} />
              <span className="text-foreground-secondary font-medium">Achievements</span>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Weekly Rank & Achievements Preview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-4 mb-4">
        <Card className="glass-card border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-foreground">Weekly Ranking</h3>
            <Badge className="bg-primary/10 text-primary border-primary/30">#{mockUserStats.weeklyRank}</Badge>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <TrendingUp size={20} className="text-primary" />
            </div>
            <div>
              <p className="text-sm text-foreground-secondary">You're in the top 5% this week!</p>
              <p className="text-xs text-foreground-tertiary">+12 positions from last week</p>
            </div>
          </div>
        </Card>

        <Card className="glass-card border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-medium text-foreground">Recent Achievements</h3>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setShowAchievements(true)}
              className="text-primary hover:text-primary/80"
            >
              View All
            </Button>
          </div>
          <div className="space-y-2">
            {achievements.filter(a => a.unlocked).slice(0, 2).map((achievement) => {
              const Icon = achievement.icon;
              return (
                <div key={achievement.id} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-lg ${achievement.color} flex items-center justify-center`}>
                    <Icon size={14} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{achievement.name}</p>
                    <p className="text-xs text-foreground-tertiary">{achievement.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Enhanced Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="mx-4 space-y-4">
        <TabsList className="glass-card border border-border grid grid-cols-4 w-full">
          <TabsTrigger value="posts" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            Posts ({mockPosts.length})
          </TabsTrigger>
          <TabsTrigger value="saved" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            Saved ({mockSavedPosts.length})
          </TabsTrigger>
          <TabsTrigger value="comparisons" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            Compares ({mockComparisons.length})
          </TabsTrigger>
          <TabsTrigger value="activity" className="data-[state=active]:bg-primary/10 data-[state=active]:text-primary">
            Activity
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts">
          <div className="space-y-4">
            {mockPosts.map(post => (
              <Card key={post.id} className="glass-card border border-border p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Shield size={20} className="text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{post.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart size={16} className="text-foreground-tertiary" />
                    <span className="text-foreground-secondary text-sm">{post.likes}</span>
                  </div>
                </div>
                <p className="text-foreground-tertiary text-sm mt-2">{post.content}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="comparisons">
          <div className="space-y-4">
            {mockComparisons.map(comparison => (
              <Card key={comparison.id} className="glass-card border border-border p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Shield size={20} className="text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{comparison.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Eye size={16} className="text-foreground-tertiary" />
                    <span className="text-foreground-secondary text-sm">{comparison.views}</span>
                  </div>
                </div>
                <p className="text-foreground-tertiary text-sm mt-2">Products: {comparison.products.join(', ')}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="saved">
          <div className="space-y-4">
            {mockSavedPosts.map(post => (
              <Card key={post.id} className="glass-card border border-border p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Shield size={20} className="text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{post.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart size={16} className="text-foreground-tertiary" />
                    <span className="text-foreground-secondary text-sm">{post.views}</span>
                  </div>
                </div>
                <p className="text-foreground-tertiary text-sm mt-2">Author: {post.author}</p>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity">
          <div className="space-y-4">
            <Card className="glass-card border border-border p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield size={20} className="text-primary" />
                  </div>
                  <span className="text-foreground font-medium">New Post: Samsung Galaxy A54 vs Infinix Note 30 Pro</span>
                </div>
                <div className="flex items-center gap-2">
                  <Heart size={16} className="text-foreground-tertiary" />
                  <span className="text-foreground-secondary text-sm">89</span>
                </div>
              </div>
              <p className="text-foreground-tertiary text-sm mt-2">After using both phones for 2 weeks in Karachi's heat, here's my detailed comparison...</p>
            </Card>
            <Card className="glass-card border border-border p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield size={20} className="text-primary" />
                  </div>
                  <span className="text-foreground font-medium">New Comparison: iPhone 15 vs Galaxy S24 vs Pixel 8</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye size={16} className="text-foreground-tertiary" />
                  <span className="text-foreground-secondary text-sm">245</span>
                </div>
              </div>
              <p className="text-foreground-tertiary text-sm mt-2">Products: iPhone 15 Pro, Galaxy S24 Ultra, Pixel 8 Pro</p>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Edit Profile Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showEditProfile}
        onClose={() => setShowEditProfile(false)}
        title="Edit Profile"
      >
        <div className="space-y-6 pb-4">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-3 text-foreground">Display Name</label>
              <input
                type="text"
                className="w-full p-4 border border-border rounded-xl glass-card focus:border-primary transition-colors text-foreground"
                defaultValue="TechTrust_Karachi"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-3 text-foreground">Email</label>
              <input
                type="email"
                className="w-full p-4 border border-border rounded-xl glass-card focus:border-primary transition-colors text-foreground"
                defaultValue="techtrust.khi@gmail.com"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-3 text-foreground">Bio</label>
              <textarea
                className="w-full p-4 border border-border rounded-xl resize-none glass-card focus:border-primary transition-colors text-foreground"
                rows={4}
                defaultValue="Tech enthusiast from Karachi 🇵🇰 | Helping community make informed tech decisions"
              />
            </div>
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button 
              variant="outline" 
              className="flex-1 h-12 tap-target" 
              onClick={() => setShowEditProfile(false)}
            >
              Cancel
            </Button>
            <Button 
              className="flex-1 bg-primary text-primary-foreground h-12 tap-target" 
              onClick={handleEditProfile}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </MobileBottomSheet>

      {/* Settings Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        title="Settings"
      >
        <div className="space-y-6 pb-4">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold mb-3 text-foreground">Notifications</label>
              <Switch 
                checked={notifications} 
                onCheckedChange={setNotifications}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-3 text-foreground">Dark Mode</label>
              <Switch 
                checked={darkMode} 
                onCheckedChange={setDarkMode}
              />
            </div>
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button 
              variant="outline" 
              className="flex-1 h-12 tap-target" 
              onClick={() => setShowSettings(false)}
            >
              Cancel
            </Button>
            <Button 
              className="flex-1 bg-primary text-primary-foreground h-12 tap-target" 
              onClick={() => setShowSettings(false)}
            >
              Save Changes
            </Button>
          </div>
        </div>
      </MobileBottomSheet>

      {/* Achievements Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showAchievements}
        onClose={() => setShowAchievements(false)}
        title="Achievements"
      >
        <div className="space-y-6 pb-4">
          <div className="space-y-4">
            {achievements.map(achievement => (
              <Card key={achievement.id} className="glass-card border border-border p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Shield size={20} className="text-primary" />
                    </div>
                    <span className="text-foreground font-medium">{achievement.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge 
                      className={`text-xs ${getRarityColor(achievement.rarity)}`}
                      variant="outline"
                    >
                      {achievement.rarity}
                    </Badge>
                  </div>
                </div>
                <p className="text-foreground-tertiary text-sm mt-2">{achievement.description}</p>
                {achievement.progress !== undefined && (
                  <Progress 
                    value={(achievement.progress / achievement.maxProgress!) * 100} 
                    className="h-3 mt-2"
                  />
                )}
              </Card>
            ))}
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button 
              variant="outline" 
              className="flex-1 h-12 tap-target" 
              onClick={() => setShowAchievements(false)}
            >
              Close
            </Button>
          </div>
        </div>
      </MobileBottomSheet>

      {/* AI Personalization Setup Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showAIPersonalization}
        onClose={() => setShowAIPersonalization(false)}
        title="AI Personalization Setup"
      >
        <AIPersonalizationSetup />
      </MobileBottomSheet>
    </div>
  );
}