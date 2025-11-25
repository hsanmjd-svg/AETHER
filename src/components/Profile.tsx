import { Settings, Star, Bookmark, BarChart3, Edit, Trophy, Users, MessageSquare } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Progress } from "./ui/progress";

interface UserStats {
  level: number;
  experience: number;
  maxExperience: number;
  posts: number;
  helpfulVotes: number;
  comparisons: number;
  following: number;
  followers: number;
}

const mockUserStats: UserStats = {
  level: 5,
  experience: 2480,
  maxExperience: 3000,
  posts: 23,
  helpfulVotes: 156,
  comparisons: 8,
  following: 45,
  followers: 127
};

const mockPosts = [
  {
    id: "1",
    title: "iPhone 15 vs Pixel 8: Real-world battery comparison",
    category: "Phones",
    likes: 42,
    comments: 18,
    timeAgo: "2h"
  },
  {
    id: "2",
    title: "Best budget wireless earbuds under $100",
    category: "Audio",
    likes: 28,
    comments: 12,
    timeAgo: "1d"
  }
];

const mockSavedPosts = [
  {
    id: "1",
    title: "Complete guide to building a gaming PC in 2024",
    author: "BuildMaster",
    category: "PC Build",
    timeAgo: "3h"
  },
  {
    id: "2",
    title: "MacBook Pro M3 vs Dell XPS 15: Creative professional review",
    author: "CreativePro",
    category: "Laptops",
    timeAgo: "1d"
  }
];

const mockComparisons = [
  {
    id: "1",
    name: "iPhone 15 vs Galaxy S24",
    products: ["iPhone 15 Pro", "Galaxy S24 Ultra"],
    lastModified: "2d"
  },
  {
    id: "2",
    name: "Gaming Laptops Comparison",
    products: ["ROG Strix G16", "Legion 5 Pro", "MSI Katana"],
    lastModified: "1w"
  }
];

const achievements = [
  { icon: Trophy, name: "Tech Expert", description: "Reached Level 5", color: "text-black" },
  { icon: Users, name: "Community Helper", description: "100+ helpful votes", color: "text-gray-600" },
  { icon: MessageSquare, name: "Discussion Starter", description: "20+ posts created", color: "text-gray-700" },
];

export function Profile() {
  const experiencePercent = (mockUserStats.experience / mockUserStats.maxExperience) * 100;

  return (
    <div className="max-w-4xl mx-auto p-4 pb-20 lg:pb-4">
      {/* Profile Header */}
      <Card className="bg-white border border-gray-200 soft-glow p-6 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="relative">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" 
              alt="Profile"
              className="w-20 h-20 rounded-full ring-4 ring-gray-200"
            />
            <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-black flex items-center justify-center soft-glow">
              <span className="text-white font-bold text-sm">{mockUserStats.level}</span>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-black font-bold">TechEnthusiast_KHI</h1>
              <div className="w-4 h-4 rounded-full bg-black flex items-center justify-center">
                <span className="text-white text-xs">✓</span>
              </div>
            </div>
            <p className="text-gray-600 mb-3">Tech advisor from Karachi • Helping fellow enthusiasts make informed decisions</p>
            
            {/* Level Progress */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-black font-medium">Level {mockUserStats.level}</span>
                <span className="text-sm text-gray-500">
                  {mockUserStats.experience}/{mockUserStats.maxExperience} XP
                </span>
              </div>
              <Progress value={experiencePercent} className="h-2" />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-black font-bold text-lg">{mockUserStats.posts}</div>
                <div className="text-xs text-gray-500">Posts</div>
              </div>
              <div className="text-center">
                <div className="text-black font-bold text-lg">{mockUserStats.helpfulVotes}</div>
                <div className="text-xs text-gray-500">Helpful Votes</div>
              </div>
              <div className="text-center">
                <div className="text-black font-bold text-lg">{mockUserStats.followers}</div>
                <div className="text-xs text-gray-500">Followers</div>
              </div>
              <div className="text-center">
                <div className="text-black font-bold text-lg">{mockUserStats.following}</div>
                <div className="text-xs text-gray-500">Following</div>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-gray-200 tap-target">
              <Edit size={16} className="mr-2" />
              Edit
            </Button>
            <Button variant="outline" size="sm" className="border-gray-200 tap-target">
              <Settings size={16} />
            </Button>
          </div>
        </div>
      </Card>

      {/* Achievements */}
      <Card className="bg-white border border-gray-200 soft-glow p-6 mb-6">
        <h3 className="text-black font-bold mb-4">Achievements</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100">
                <Icon size={20} className={achievement.color} />
                <div>
                  <div className="font-medium text-sm text-black">{achievement.name}</div>
                  <div className="text-xs text-gray-500">{achievement.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Content Tabs */}
      <Tabs defaultValue="posts" className="space-y-6">
        <TabsList className="bg-gray-100 border border-gray-200">
          <TabsTrigger value="posts" className="data-[state=active]:bg-black data-[state=active]:text-white">
            Posts
          </TabsTrigger>
          <TabsTrigger value="saved" className="data-[state=active]:bg-black data-[state=active]:text-white">
            Saved
          </TabsTrigger>
          <TabsTrigger value="comparisons" className="data-[state=active]:bg-black data-[state=active]:text-white">
            Comparisons
          </TabsTrigger>
        </TabsList>

        <TabsContent value="posts" className="space-y-4">
          {mockPosts.map((post) => (
            <Card key={post.id} className="bg-white border border-gray-200 soft-glow p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-black">{post.title}</h4>
                <Badge variant="outline" className="border-gray-300 text-gray-600">
                  {post.category}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1">
                  <Star size={14} />
                  {post.likes}
                </span>
                <span className="flex items-center gap-1">
                  <MessageSquare size={14} />
                  {post.comments}
                </span>
                <span>{post.timeAgo}</span>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="saved" className="space-y-4">
          {mockSavedPosts.map((post) => (
            <Card key={post.id} className="bg-white border border-gray-200 soft-glow p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-black">{post.title}</h4>
                <Badge variant="outline" className="border-gray-300 text-gray-600">
                  {post.category}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>by {post.author}</span>
                <span>{post.timeAgo}</span>
                <Button variant="ghost" size="sm" className="text-black hover:text-gray-600">
                  <Bookmark size={14} className="mr-1" />
                  Saved
                </Button>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="comparisons" className="space-y-4">
          {mockComparisons.map((comparison) => (
            <Card key={comparison.id} className="bg-white border border-gray-200 soft-glow p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-black">{comparison.name}</h4>
                <Button variant="ghost" size="sm" className="text-black hover:text-gray-600">
                  <BarChart3 size={14} className="mr-1" />
                  Open
                </Button>
              </div>
              <div className="mb-2">
                <div className="flex flex-wrap gap-2">
                  {comparison.products.map((product, index) => (
                    <Badge key={index} variant="secondary" className="bg-gray-100 text-gray-700 text-xs">
                      {product}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="text-sm text-gray-500">
                Last modified {comparison.lastModified}
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}