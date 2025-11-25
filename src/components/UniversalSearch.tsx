import { Search, X, Clock, TrendingUp, Filter, Smartphone, Laptop, User, MessageSquare, Star } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { MobileBottomSheet } from "./MobileBottomSheet";

interface SearchResult {
  id: string;
  type: "product" | "post" | "user" | "comparison";
  title: string;
  subtitle: string;
  image?: string;
  category?: string;
  rating?: number;
  price?: string;
  metadata?: any;
}

interface UniversalSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

const mockSearchResults: SearchResult[] = [
  {
    id: "1",
    name: "Samsung Galaxy A54 5G",
    type: "product",
    category: "Smartphones",
    rating: 4.3,
    price: "₨75,000 - ₨82,000"
  },
  {
    id: "2",
    name: "Infinix Note 30 Pro",
    type: "product",
    category: "Smartphones",
    rating: 4.1,
    price: "₨52,000 - ₨57,000"
  },
  {
    id: "3",
    type: "post",
    title: "Samsung Galaxy A54 vs Infinix Note 30 Pro Complete Comparison",
    subtitle: "by TechTrust_Karachi • 2 hours ago",
    category: "Reviews",
    metadata: { likes: 89, comments: 32 }
  },
  {
    id: "4",
    type: "user",
    title: "TechReviewer_KHI",
    subtitle: "Level 6 • 127 followers",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=reviewer",
    category: "Users"
  },
  {
    id: "5",
    type: "comparison",
    title: "Samsung Galaxy A54 vs iPhone 14",
    subtitle: "Comparison • 3 products",
    category: "Comparisons",
    metadata: { products: 3, views: 245 }
  }
];

const recentSearches = [
  "Samsung Galaxy A54",
  "gaming laptop under 150000",
  "iPhone 15 vs Samsung S24",
  "best wireless earbuds Pakistan"
];

const trendingSearches = [
  "iPhone 15 Pro Max review",
  "Samsung Galaxy S24 Ultra",
  "OnePlus 12 Pakistan price",
  "Infinix Note 30 Pro vs Tecno Phantom",
  "Best gaming laptops 2024"
];

const searchCategories = [
  { id: "all", label: "All", icon: Search },
  { id: "products", label: "Products", icon: Smartphone },
  { id: "posts", label: "Posts", icon: MessageSquare },
  { id: "users", label: "Users", icon: User },
  { id: "comparisons", label: "Compares", icon: Star }
];

export function UniversalSearch({ isOpen, onClose }: UniversalSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Focus input when modal opens - simplified approach
      const timer = setTimeout(() => {
        try {
          searchInputRef.current?.focus();
        } catch {
          // Ignore focus errors - common on mobile
        }
      }, 500);
      
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (searchQuery.length > 2) {
      setIsSearching(true);
      
      // Simulate search delay
      const timeoutId = setTimeout(() => {
        try {
          const filtered = mockSearchResults.filter(result => {
            const matchesQuery = result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                result.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === "all" || 
                                   result.type === selectedCategory.slice(0, -1) || // Remove 's' from category
                                   (selectedCategory === "products" && result.type === "product");
            return matchesQuery && matchesCategory;
          });
          
          setSearchResults(filtered);
        } catch (error) {
          console.error('Search error:', error);
          setSearchResults([]);
        } finally {
          setIsSearching(false);
        }
      }, 300);

      return () => clearTimeout(timeoutId);
    } else {
      setSearchResults([]);
      setIsSearching(false);
    }
  }, [searchQuery, selectedCategory]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchResults([]);
  };

  const getResultIcon = (type: string) => {
    switch (type) {
      case "product": return Smartphone;
      case "post": return MessageSquare;
      case "user": return User;
      case "comparison": return Star;
      default: return Search;
    }
  };

  const getResultTypeColor = (type: string) => {
    switch (type) {
      case "product": return "bg-blue-500/20 text-blue-400";
      case "post": return "bg-green-500/20 text-green-400";
      case "user": return "bg-purple-500/20 text-purple-400";
      case "comparison": return "bg-orange-500/20 text-orange-400";
      default: return "bg-accent text-accent-foreground";
    }
  };

  return (
    <MobileBottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Search TechTrust"
    >
      <div className="space-y-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={18} />
          <Input
            ref={searchInputRef}
            value={searchQuery}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search products, posts, users..."
            className="pl-10 pr-12 py-3 text-base border-2 border-border focus:border-primary"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {searchCategories.map((category) => {
            const Icon = category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={`whitespace-nowrap tap-target ${
                  selectedCategory === category.id
                    ? "bg-foreground text-background"
                    : "border-border text-muted-foreground"
                }`}
              >
                <Icon size={14} className="mr-2" />
                {category.label}
              </Button>
            );
          })}
        </div>

        {/* Search Results */}
        {searchQuery.length > 2 && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">
                {isSearching ? "Searching..." : `${searchResults.length} results found`}
              </h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowFilters(true)}
              >
                <Filter size={14} className="mr-1" />
                Filters
              </Button>
            </div>

            <AnimatePresence>
              {isSearching ? (
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="p-3 border border-border rounded-lg animate-pulse"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-accent rounded-lg"></div>
                        <div className="flex-1 space-y-2">
                          <div className="h-4 bg-accent rounded w-3/4"></div>
                          <div className="h-3 bg-accent rounded w-1/2"></div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 max-h-80 overflow-y-auto">
                  {searchResults.map((result, index) => {
                    const Icon = getResultIcon(result.type);
                    return (
                      <motion.div
                        key={result.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="p-3 border border-border rounded-lg hover:border-primary/50 cursor-pointer transition-all"
                      >
                        <div className="flex items-center gap-3">
                          {/* Image or Icon */}
                          <div className="w-12 h-12 flex-shrink-0">
                            {result.image ? (
                              <img 
                                src={result.image} 
                                alt={result.title}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <div className="w-full h-full bg-accent rounded-lg flex items-center justify-center">
                                <Icon size={20} className="text-muted-foreground" />
                              </div>
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-sm text-foreground truncate">
                                  {result.title}
                                </h4>
                                <p className="text-xs text-muted-foreground truncate">
                                  {result.subtitle}
                                </p>
                                
                                {/* Metadata */}
                                <div className="flex items-center gap-2 mt-1">
                                  <Badge 
                                    variant="outline" 
                                    className={`text-xs ${getResultTypeColor(result.type)}`}
                                  >
                                    {result.type}
                                  </Badge>
                                  
                                  {result.rating && (
                                    <div className="flex items-center gap-1">
                                      <Star size={10} className="text-yellow-500 fill-current" />
                                      <span className="text-xs text-muted-foreground">{result.rating}</span>
                                    </div>
                                  )}
                                  
                                  {result.price && (
                                    <span className="text-xs font-medium text-foreground">
                                      {result.price}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                  
                  {searchResults.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8"
                    >
                      <Search size={48} className="mx-auto text-muted-foreground mb-4" />
                      <h3 className="font-medium text-foreground mb-2">No results found</h3>
                      <p className="text-sm text-muted-foreground">
                        Try different keywords or check out trending searches below
                      </p>
                    </motion.div>
                  )}
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Recent & Trending Searches */}
        {!searchQuery && (
          <div className="space-y-4">
            {/* Recent Searches */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock size={16} className="text-muted-foreground" />
                <h3 className="font-medium">Recent Searches</h3>
              </div>
              <div className="space-y-2">
                {recentSearches.map((search, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleSearch(search)}
                    className="flex items-center gap-3 w-full p-2 text-left hover:bg-accent rounded-lg transition-colors"
                  >
                    <Clock size={14} className="text-muted-foreground" />
                    <span className="text-sm text-card-foreground">{search}</span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Trending Searches */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={16} className="text-muted-foreground" />
                <h3 className="font-medium">Trending in Pakistan</h3>
              </div>
              <div className="space-y-2">
                {trendingSearches.map((search, index) => (
                  <motion.button
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleSearch(search)}
                    className="flex items-center gap-3 w-full p-2 text-left hover:bg-accent rounded-lg transition-colors"
                  >
                    <TrendingUp size={14} className="text-red-500" />
                    <span className="text-sm text-card-foreground">{search}</span>
                    <Badge variant="outline" className="ml-auto text-xs">
                      #{index + 1}
                    </Badge>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </MobileBottomSheet>
  );
}