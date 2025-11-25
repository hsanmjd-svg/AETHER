import { ArrowLeft, Search, TrendingUp, MessageSquare, ThumbsUp, Star, Eye, Filter } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface Product {
  id: string;
  name: string;
  brand: string;
}

interface CommunityPost {
  id: string;
  author: {
    name: string;
    avatar: string;
    reputation: number;
    verified: boolean;
  };
  title: string;
  content: string;
  category: string;
  tags: string[];
  upvotes: number;
  comments: number;
  views: number;
  timeAgo: string;
  hasUpvoted?: boolean;
}

// Mock community posts
const generatePostsForProduct = (product: Product): CommunityPost[] => [
  {
    id: "1",
    author: {
      name: "Ahmed Khan",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed",
      reputation: 2840,
      verified: true
    },
    title: `Just bought the ${product.name} - My honest review after 2 weeks`,
    content: `After using the ${product.name} for two weeks, I can confidently say it's worth every rupee. The performance is incredible, especially for gaming and multitasking. Battery life easily gets me through a full day...`,
    category: "Review",
    tags: [product.brand, product.name, "Review", "Karachi"],
    upvotes: 247,
    comments: 56,
    views: 3421,
    timeAgo: "2 days ago",
    hasUpvoted: false
  },
  {
    id: "2",
    author: {
      name: "Fatima Malik",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima",
      reputation: 1520,
      verified: true
    },
    title: `${product.name} vs competitors - Which one should you buy?`,
    content: `I've been researching for weeks and finally narrowed it down. Here's my detailed comparison of the ${product.name} against its main competitors in the Pakistan market...`,
    category: "Comparison",
    tags: [product.brand, "Comparison", "Advice"],
    upvotes: 189,
    comments: 42,
    views: 2856,
    timeAgo: "5 days ago",
    hasUpvoted: false
  },
  {
    id: "3",
    author: {
      name: "Usman Ali",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Usman",
      reputation: 945,
      verified: false
    },
    title: `Best deals on ${product.name} in Karachi right now!`,
    content: `Found some amazing deals on the ${product.name}. Sharing the best prices I've found across different retailers in Karachi. iSolutions has it for...`,
    category: "Deals",
    tags: [product.brand, "Deals", "Karachi", "Price"],
    upvotes: 312,
    comments: 87,
    views: 5234,
    timeAgo: "1 week ago",
    hasUpvoted: false
  },
  {
    id: "4",
    author: {
      name: "Sara Hussain",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sara",
      reputation: 3210,
      verified: true
    },
    title: `${product.name} - Common issues and how to fix them`,
    content: `After seeing many people asking about common problems with the ${product.name}, I decided to create this guide. Here are the most frequent issues and their solutions...`,
    category: "Guide",
    tags: [product.brand, "Guide", "Tips", "Troubleshooting"],
    upvotes: 156,
    comments: 34,
    views: 1923,
    timeAgo: "3 days ago",
    hasUpvoted: false
  },
  {
    id: "5",
    author: {
      name: "Hassan Raza",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Hassan",
      reputation: 678,
      verified: false
    },
    title: `Should I wait for the next version or buy ${product.name} now?`,
    content: `I'm planning to buy the ${product.name} but heard rumors about a new version coming soon. Does anyone know if it's worth waiting or should I just go for it?`,
    category: "Question",
    tags: [product.brand, "Question", "Advice"],
    upvotes: 45,
    comments: 28,
    views: 892,
    timeAgo: "1 day ago",
    hasUpvoted: false
  },
  {
    id: "6",
    author: {
      name: "Zainab Sheikh",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Zainab",
      reputation: 1845,
      verified: true
    },
    title: `${product.name} accessories you MUST buy!`,
    content: `After using my ${product.name} for 6 months, here are the essential accessories that have made my experience so much better. Trust me, you need these...`,
    category: "Accessories",
    tags: [product.brand, "Accessories", "Recommendations"],
    upvotes: 203,
    comments: 51,
    views: 2134,
    timeAgo: "4 days ago",
    hasUpvoted: false
  }
];

interface CommunitySearchResultsProps {
  product: Product;
  onNavigate?: (view: string, data?: any) => void;
}

export function CommunitySearchResults({ product, onNavigate }: CommunitySearchResultsProps) {
  const [posts, setPosts] = useState<CommunityPost[]>(generatePostsForProduct(product));
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Posts" },
    { id: "reviews", label: "Reviews" },
    { id: "questions", label: "Questions" },
    { id: "deals", label: "Deals" },
    { id: "guides", label: "Guides" }
  ];

  const handleUpvote = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          upvotes: post.hasUpvoted ? post.upvotes - 1 : post.upvotes + 1,
          hasUpvoted: !post.hasUpvoted
        };
      }
      return post;
    }));
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchTerm === "" || 
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesFilter = selectedFilter === "all" || 
      post.category.toLowerCase() === selectedFilter.replace("s", "").toLowerCase();

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 pt-4">
        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
          <Input
            placeholder="Search discussions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 border-border bg-input-background"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {filters.map((filter) => (
            <Button
              key={filter.id}
              variant={selectedFilter === filter.id ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter(filter.id)}
              className={`whitespace-nowrap shrink-0 ${
                selectedFilter === filter.id
                  ? "bg-primary text-primary-foreground"
                  : "border-border/50 text-muted-foreground"
              }`}
            >
              {filter.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="px-4 pt-4 pb-2">
        <p className="text-sm text-foreground-tertiary">
          {filteredPosts.length} {filteredPosts.length === 1 ? "discussion" : "discussions"} found
        </p>
      </div>

      {/* Posts Feed */}
      <div className="px-4 space-y-3 pb-4">
        {filteredPosts.length === 0 ? (
          <Card className="glass-card border border-border p-8 text-center">
            <MessageSquare size={48} className="mx-auto text-foreground-tertiary mb-4" />
            <h3 className="font-medium text-foreground mb-2">No discussions found</h3>
            <p className="text-sm text-foreground-tertiary">
              Try adjusting your search or filter
            </p>
          </Card>
        ) : (
          filteredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="glass-card border border-border p-4 hover:border-primary/30 transition-colors cursor-pointer">
                {/* Author Info */}
                <div className="flex items-center gap-3 mb-3">
                  <img 
                    src={post.author.avatar} 
                    alt={post.author.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{post.author.name}</span>
                      {post.author.verified && (
                        <Badge className="bg-primary/10 text-primary text-xs border-primary/20 px-1.5 py-0">
                          <Star size={10} className="fill-current" />
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-foreground-tertiary">
                      <span>{post.author.reputation} rep</span>
                      <span>•</span>
                      <span>{post.timeAgo}</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-xs border-border text-foreground-secondary">
                    {post.category}
                  </Badge>
                </div>

                {/* Post Content */}
                <h3 className="font-medium text-foreground mb-2">{post.title}</h3>
                <p className="text-sm text-foreground-secondary line-clamp-2 mb-3">
                  {post.content}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {post.tags.slice(0, 3).map((tag, tagIndex) => (
                    <Badge 
                      key={tagIndex} 
                      variant="outline" 
                      className="text-xs border-border/50 text-foreground-tertiary"
                    >
                      {tag}
                    </Badge>
                  ))}
                  {post.tags.length > 3 && (
                    <Badge 
                      variant="outline" 
                      className="text-xs border-border/50 text-foreground-tertiary"
                    >
                      +{post.tags.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Engagement Stats */}
                <div className="flex items-center gap-4 pt-3 border-t border-border/50">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpvote(post.id);
                    }}
                    className={`flex items-center gap-1.5 text-sm transition-colors ${
                      post.hasUpvoted 
                        ? "text-primary font-medium" 
                        : "text-foreground-tertiary hover:text-foreground"
                    }`}
                  >
                    <ThumbsUp size={14} className={post.hasUpvoted ? "fill-current" : ""} />
                    <span>{post.upvotes}</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onNavigate("chat", {
                        userName: post.author.name,
                        productName: product.name,
                        postTitle: post.title
                      });
                    }}
                    className="flex items-center gap-1.5 text-sm text-foreground-tertiary hover:text-foreground transition-colors"
                  >
                    <MessageSquare size={14} />
                    <span>{post.comments}</span>
                  </button>

                  <div className="flex items-center gap-1.5 text-sm text-foreground-tertiary">
                    <Eye size={14} />
                    <span>{post.views}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}