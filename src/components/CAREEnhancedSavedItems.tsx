import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bookmark,
  MessageCircle,
  Star,
  Trash2,
  Filter,
  Grid3x3,
  List,
  Tag,
  ArrowLeft,
  Sparkles,
  TrendingUp,
  Package,
  Bot,
  Share2,
  Folder,
  Clock,
  CheckCircle2,
  Eye,
  Search,
  SortAsc,
  Layers,
  Archive,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Checkbox } from "./ui/checkbox";
import { MobileBottomSheet } from "./MobileBottomSheet";
import { useToast } from "./MobileToast";

interface SavedItemsPageProps {
  onBack: () => void;
  onNavigate: (view: string, data?: any) => void;
}

interface SavedProduct {
  id: string;
  name: string;
  price: string;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  savedDate: string;
  tags: string[];
  collection?: string;
}

interface SavedPost {
  id: string;
  title: string;
  author: string;
  comments: number;
  likes: number;
  category: string;
  savedDate: string;
  excerpt: string;
  collection?: string;
}

const savedProducts: SavedProduct[] = [
  {
    id: "1",
    name: "Samsung Galaxy A54 5G",
    price: "₨75,000 - ₨82,000",
    image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&h=400&fit=crop",
    rating: 4.3,
    reviews: 1240,
    category: "smartphone",
    savedDate: "2024-01-15",
    tags: ["5G", "AMOLED", "IP67"],
    collection: "Wishlist"
  },
  {
    id: "2",
    name: "ASUS TUF Gaming A15",
    price: "₨1,35,000 - ₨1,45,000",
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&h=400&fit=crop",
    rating: 4.4,
    reviews: 876,
    category: "laptop",
    savedDate: "2024-01-14",
    tags: ["RTX 4060", "165Hz", "Gaming"],
    collection: "Compare Later"
  },
  {
    id: "3",
    name: "Infinix Note 30 Pro",
    price: "₨52,000 - ₨57,000",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=400&fit=crop",
    rating: 4.1,
    reviews: 2100,
    category: "smartphone",
    savedDate: "2024-01-13",
    tags: ["68W Charge", "256GB", "Budget"],
    collection: "Wishlist"
  },
];

const savedPosts: SavedPost[] = [
  {
    id: "1",
    title: "Samsung A54 vs Infinix Note 30: Real user review",
    author: "AhmedTech_KHI",
    comments: 89,
    likes: 234,
    category: "Phones",
    savedDate: "3 days ago",
    excerpt: "Detailed comparison after 2 weeks of usage in Karachi heat...",
    collection: "Research"
  },
  {
    id: "2",
    title: "Gaming laptops under ₨1,50,000 - Karachi market guide",
    author: "GamerBoy_ISB",
    comments: 56,
    likes: 178,
    category: "Laptops",
    savedDate: "1 week ago",
    excerpt: "Best places to buy and what to look for when shopping...",
    collection: "Research"
  },
  {
    id: "3",
    title: "Best time to buy tech during Ramadan sales?",
    author: "DealHunter_LHR",
    comments: 124,
    likes: 445,
    category: "Deals",
    savedDate: "2 weeks ago",
    excerpt: "Historical price analysis and when to expect discounts...",
    collection: "Tips & Guides"
  },
];

export function CAREEnhancedSavedItems({ onBack, onNavigate }: SavedItemsPageProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [products, setProducts] = useState(savedProducts);
  const [posts, setPosts] = useState(savedPosts);
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [showBatchActions, setShowBatchActions] = useState(false);
  const [showCollections, setShowCollections] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [filterCategory, setFilterCategory] = useState("All");
  const { addToast } = useToast();

  const allItems = [
    ...products.map(p => ({ ...p, type: 'product' as const })),
    ...posts.map(p => ({ ...p, type: 'post' as const }))
  ];

  const totalItems = products.length + posts.length;

  // CARE: Efficiency - Batch operations
  const toggleItemSelection = (id: string) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  const removeProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
    // CARE: Recognition - Confirm deletion
    addToast({
      type: "success",
      title: "Removed from saved",
      description: "Product removed from your saved items"
    });
  };

  const removePost = (id: string) => {
    setPosts(posts.filter((p) => p.id !== id));
    addToast({
      type: "success",
      title: "Removed from saved",
      description: "Post removed from your saved items"
    });
  };

  // CARE: Efficiency - Batch delete
  const batchDelete = () => {
    setProducts(products.filter(p => !selectedItems.includes(p.id)));
    setPosts(posts.filter(p => !selectedItems.includes(p.id)));
    
    addToast({
      type: "success",
      title: `${selectedItems.length} items removed`,
      description: "Removed from your saved items"
    });
    
    setSelectedItems([]);
    setShowBatchActions(false);
  };

  // CARE: Efficiency - Quick compare from saved
  const compareSelected = () => {
    const selectedProducts = products.filter(p => selectedItems.includes(p.id));
    
    if (selectedProducts.length < 2) {
      addToast({
        type: "error",
        title: "Select at least 2 products",
        description: "Choose 2-4 products to compare"
      });
      return;
    }

    addToast({
      type: "info",
      title: "Opening comparison",
      description: `Comparing ${selectedProducts.length} products...`
    });

    setTimeout(() => {
      onNavigate("specsheet", { products: selectedProducts });
    }, 500);
  };

  // CARE: Efficiency - Quick AI assistance
  const askAIAboutSelected = () => {
    const selectedProducts = products.filter(p => selectedItems.includes(p.id));
    
    if (selectedProducts.length === 0) {
      addToast({
        type: "error",
        title: "No products selected",
        description: "Select products to get AI advice"
      });
      return;
    }

    const productNames = selectedProducts.map(p => p.name).join(", ");
    
    onNavigate("ai", { 
      question: `Tell me about these products: ${productNames}` 
    });
  };

  // Collections
  const collections = [
    { name: "Wishlist", count: 2, color: "text-red-500 bg-red-500/10" },
    { name: "Compare Later", count: 1, color: "text-blue-500 bg-blue-500/10" },
    { name: "Research", count: 2, color: "text-green-500 bg-green-500/10" },
    { name: "Tips & Guides", count: 1, color: "text-purple-500 bg-purple-500/10" },
  ];

  return (
    <div className="min-h-screen pb-6">
      {/* CARE: Recognition - Enhanced header with context */}
      <div className="mb-6 mt-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="text-foreground"
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-foreground">Saved Items</h1>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Bookmark size={12} />
                <span className="text-xs">
                  {totalItems} items • {products.length} products • {posts.length} posts
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            {/* CARE: Efficiency - Batch selection mode */}
            <Button
              variant={showBatchActions ? "default" : "outline"}
              size="icon"
              onClick={() => {
                setShowBatchActions(!showBatchActions);
                setSelectedItems([]);
              }}
            >
              <CheckCircle2 size={16} />
            </Button>
          </div>
        </div>

        {/* CARE: Recognition - Batch actions bar */}
        <AnimatePresence>
          {showBatchActions && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-3 p-3 bg-accent rounded-lg border border-border"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">
                  {selectedItems.length} selected
                </span>
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={compareSelected}
                    disabled={selectedItems.length < 2}
                  >
                    <TrendingUp size={14} className="mr-1" />
                    Compare
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={askAIAboutSelected}
                  >
                    <Bot size={14} className="mr-1" />
                    Ask AI
                  </Button>
                  <Button 
                    size="sm" 
                    variant="destructive"
                    onClick={batchDelete}
                  >
                    <Trash2 size={14} className="mr-1" />
                    Delete
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CARE: Accessibility - Clear search and filters */}
      <div className="space-y-3 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <Input
            placeholder="Search saved items..."
            className="pl-9 bg-card border-border"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="flex gap-2 items-center">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowCollections(true)}
            className="flex-1"
          >
            <Folder size={14} className="mr-1" />
            Collections ({collections.length})
          </Button>
          
          <select 
            className="flex-1 h-9 px-3 bg-card border border-border rounded-md text-sm"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recent">Most Recent</option>
            <option value="oldest">Oldest First</option>
            <option value="name">Name A-Z</option>
            <option value="price">Price: Low to High</option>
          </select>

          <div className="flex gap-1 border border-border rounded-md p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewMode("grid")}
            >
              <Grid3x3 size={14} />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => setViewMode("list")}
            >
              <List size={14} />
            </Button>
          </div>
        </div>
      </div>

      {/* CARE: Consistency - Unified tabs for content types */}
      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="all">
            All ({totalItems})
          </TabsTrigger>
          <TabsTrigger value="products">
            <Package size={14} className="mr-1" />
            Products ({products.length})
          </TabsTrigger>
          <TabsTrigger value="posts">
            <MessageCircle size={14} className="mr-1" />
            Posts ({posts.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3">
          {viewMode === "list" ? (
            <div className="space-y-3">
              {/* CARE: Accessibility - Mixed content with clear visual distinction */}
              {allItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-4 border-border hover:border-primary/30 transition-all">
                    <div className="flex gap-3">
                      {showBatchActions && (
                        <div className="flex items-start pt-1">
                          <Checkbox
                            checked={selectedItems.includes(item.id)}
                            onCheckedChange={() => toggleItemSelection(item.id)}
                          />
                        </div>
                      )}
                      
                      {item.type === 'product' && (
                        <>
                          <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                            <Badge className="absolute top-1 left-1 text-xs px-1.5 py-0.5 bg-primary/90">
                              Product
                            </Badge>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-1">
                              <h3 className="text-foreground truncate pr-2">{item.name}</h3>
                              <span className="text-foreground whitespace-nowrap">{item.price}</span>
                            </div>
                            
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                <Star size={14} className="text-yellow-500 fill-current" />
                                <span className="text-muted-foreground text-sm">{item.rating}</span>
                              </div>
                              <span className="text-muted-foreground text-sm">•</span>
                              <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Clock size={12} />
                                <span>Saved {item.savedDate}</span>
                                {item.collection && (
                                  <>
                                    <span>•</span>
                                    <Folder size={12} />
                                    <span>{item.collection}</span>
                                  </>
                                )}
                              </div>
                              
                              {!showBatchActions && (
                                <div className="flex gap-2">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => removeProduct(item.id)}
                                  >
                                    <Trash2 size={14} />
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                        </>
                      )}

                      {item.type === 'post' && (
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <Badge variant="secondary" className="mb-2 text-xs bg-blue-500/10 text-blue-400">
                                <MessageCircle size={10} className="mr-1" />
                                Post
                              </Badge>
                              <h3 className="text-foreground mb-1">{item.title}</h3>
                              <p className="text-muted-foreground text-sm mb-2">{item.excerpt}</p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3 text-xs text-muted-foreground">
                              <span>by {item.author}</span>
                              <div className="flex items-center gap-1">
                                <MessageCircle size={12} />
                                <span>{item.comments}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Star size={12} />
                                <span>{item.likes}</span>
                              </div>
                            </div>

                            {!showBatchActions && (
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => removePost(item.id)}
                              >
                                <Trash2 size={14} />
                              </Button>
                            )}
                          </div>

                          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                            <Clock size={12} />
                            <span>Saved {item.savedDate}</span>
                            {item.collection && (
                              <>
                                <span>•</span>
                                <Folder size={12} />
                                <span>{item.collection}</span>
                              </>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {/* Grid view for products */}
              {allItems.filter(i => i.type === 'product').map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="p-3 border-border hover:border-primary/30 transition-all">
                    {showBatchActions && (
                      <div className="mb-2">
                        <Checkbox
                          checked={selectedItems.includes(item.id)}
                          onCheckedChange={() => toggleItemSelection(item.id)}
                        />
                      </div>
                    )}
                    
                    <div className="aspect-square rounded-lg overflow-hidden bg-muted mb-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <h3 className="text-foreground text-sm mb-1 line-clamp-2">{item.name}</h3>
                    <p className="text-foreground mb-2">{item.price}</p>
                    
                    <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                      <Star size={12} className="text-yellow-500 fill-current" />
                      <span>{item.rating}</span>
                    </div>

                    {!showBatchActions && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full"
                        onClick={() => removeProduct(item.id)}
                      >
                        <Trash2 size={14} className="mr-1" />
                        Remove
                      </Button>
                    )}
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="products" className="space-y-3">
          <div className={viewMode === "grid" ? "grid grid-cols-2 gap-3" : "space-y-3"}>
            {/* Product-specific view */}
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-4 border-border hover:border-primary/30 transition-all">
                  {/* Similar product card structure */}
                  <p className="text-foreground">{product.name}</p>
                  <p className="text-muted-foreground text-sm">{product.price}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="posts" className="space-y-3">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="p-4 border-border hover:border-primary/30 transition-all">
                <h3 className="text-foreground mb-2">{post.title}</h3>
                <p className="text-muted-foreground text-sm mb-3">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>by {post.author}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removePost(post.id)}
                  >
                    <Trash2 size={14} />
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>

      {/* Collections Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showCollections}
        onClose={() => setShowCollections(false)}
        title="Collections"
      >
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground mb-4">
            Organize your saved items into collections
          </p>
          
          {collections.map((collection) => (
            <Card key={collection.name} className="p-4 border-border cursor-pointer hover:border-primary/30 transition-all">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg ${collection.color} flex items-center justify-center`}>
                    <Folder size={18} />
                  </div>
                  <div>
                    <h3 className="text-foreground">{collection.name}</h3>
                    <p className="text-muted-foreground text-sm">{collection.count} items</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <ArrowLeft size={16} className="rotate-180" />
                </Button>
              </div>
            </Card>
          ))}

          <Button variant="outline" className="w-full mt-4">
            <Plus size={16} className="mr-2" />
            Create New Collection
          </Button>
        </div>
      </MobileBottomSheet>

      {/* CARE: Recognition - Empty state with guidance */}
      {totalItems === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
            <Bookmark size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-foreground mb-2">No saved items yet</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Save products and posts to access them quickly later
          </p>
          <Button onClick={() => onNavigate("home")}>
            Browse Community
          </Button>
        </motion.div>
      )}
    </div>
  );
}