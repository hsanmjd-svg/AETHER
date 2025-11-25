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
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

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
  },
];

export function SavedItemsPage({ onBack, onNavigate }: SavedItemsPageProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [products, setProducts] = useState(savedProducts);
  const [posts, setPosts] = useState(savedPosts);

  const removeProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const removePost = (id: string) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen pb-28 px-4">
      {/* View Mode Toggle */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="pt-6 pb-6"
      >
        <h1 className="text-foreground mb-2 tracking-tight">
          Saved
        </h1>
        <p className="text-muted-foreground">
          {products.length + posts.length} items saved
        </p>
      </motion.div>

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
            className="text-muted-foreground"
          >
            {viewMode === "grid" ? <List size={20} /> : <Grid3x3 size={20} />}
          </Button>
          <Button variant="ghost" size="icon" className="text-muted-foreground">
            <Filter size={20} />
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="products" className="w-full">
        <TabsList className="w-full grid grid-cols-2 mb-6 bg-card">
          <TabsTrigger value="products" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <Package size={16} className="mr-2" />
            Products ({products.length})
          </TabsTrigger>
          <TabsTrigger value="posts" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
            <MessageCircle size={16} className="mr-2" />
            Posts ({posts.length})
          </TabsTrigger>
        </TabsList>

        {/* Products Tab */}
        <TabsContent value="products" className="space-y-4">
          {products.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <Bookmark className="text-muted-foreground" size={32} />
              </div>
              <h2 className="text-foreground mb-2">No saved products</h2>
              <p className="text-muted-foreground mb-6">
                Save products from AI chat or comparisons
              </p>
              <Button onClick={() => onNavigate("ai")} className="glass-card border-2 border-primary text-primary hover:bg-primary/10 hover:border-primary transition-all">
                <Sparkles size={16} className="mr-2" />
                Ask AI for Recommendations
              </Button>
            </motion.div>
          ) : viewMode === "grid" ? (
            <div className="grid grid-cols-2 gap-3">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card className="overflow-hidden cursor-pointer hover:border-primary/50 transition-all border-border bg-card">
                    <div className="relative aspect-square bg-muted">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                        onClick={() => onNavigate("product-detail", { product })}
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="absolute top-2 right-2 bg-card/80 backdrop-blur-sm hover:bg-destructive/80"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeProduct(product.id);
                        }}
                      >
                        <Trash2 size={14} className="text-destructive" />
                      </Button>
                      <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground">
                        {product.category}
                      </Badge>
                    </div>
                    <div className="p-3">
                      <h3 className="text-foreground mb-2 line-clamp-2">
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-1 mb-2">
                        <Star size={12} className="text-yellow-500 fill-current" />
                        <span className="text-muted-foreground">
                          {product.rating}
                        </span>
                      </div>
                      <p className="text-foreground mb-2">{product.price}</p>
                      <div className="flex flex-wrap gap-1">
                        {product.tags.slice(0, 2).map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs bg-muted text-muted-foreground"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Card
                    className="p-3 cursor-pointer hover:border-primary/50 transition-all border-border bg-card"
                    onClick={() => onNavigate("product-detail", { product })}
                  >
                    <div className="flex gap-3">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-1">
                          <h3 className="text-foreground line-clamp-2 flex-1">
                            {product.name}
                          </h3>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="flex-shrink-0 h-8 w-8 ml-2 hover:bg-destructive/20"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeProduct(product.id);
                            }}
                          >
                            <Trash2 size={14} className="text-destructive" />
                          </Button>
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="secondary" className="bg-accent text-accent-foreground">
                            {product.category}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Star size={12} className="text-yellow-500 fill-current" />
                            <span className="text-muted-foreground">
                              {product.rating}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-foreground">{product.price}</span>
                          <span className="text-muted-foreground">
                            Saved {product.savedDate}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {products.length > 0 && (
            <div className="pt-4">
              <Button
                variant="outline"
                className="w-full border-border text-foreground"
                onClick={() => onNavigate("ai")}
              >
                <Sparkles size={16} className="mr-2" />
                Ask AI About These Products
              </Button>
            </div>
          )}
        </TabsContent>

        {/* Posts Tab */}
        <TabsContent value="posts" className="space-y-3">
          {posts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                <MessageCircle className="text-muted-foreground" size={32} />
              </div>
              <h2 className="text-foreground mb-2">No saved posts</h2>
              <p className="text-muted-foreground mb-6">
                Save helpful discussions from the community
              </p>
              <Button onClick={() => onNavigate("home")} className="glass-card border-2 border-primary text-primary hover:bg-primary/10 hover:border-primary transition-all">
                <TrendingUp size={16} className="mr-2" />
                Explore Community
              </Button>
            </motion.div>
          ) : (
            posts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-4 cursor-pointer hover:border-primary/50 transition-all border-border bg-card">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="secondary" className="bg-accent text-accent-foreground">
                      {post.category}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 hover:bg-destructive/20"
                      onClick={(e) => {
                        e.stopPropagation();
                        removePost(post.id);
                      }}
                    >
                      <Trash2 size={14} className="text-destructive" />
                    </Button>
                  </div>

                  <h3 className="text-foreground mb-2">{post.title}</h3>
                  <p className="text-muted-foreground mb-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-foreground">{post.author}</span>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <MessageCircle size={14} />
                        <span>{post.comments}</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Star size={14} />
                        <span>{post.likes}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-2 pt-2 border-t border-border">
                    <span className="text-muted-foreground">
                      Saved {post.savedDate}
                    </span>
                  </div>
                </Card>
              </motion.div>
            ))
          )}

          {posts.length > 0 && (
            <div className="pt-4">
              <Button
                variant="outline"
                className="w-full border-border text-foreground"
                onClick={() => onNavigate("home")}
              >
                <MessageCircle size={16} className="mr-2" />
                View All Community Posts
              </Button>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}