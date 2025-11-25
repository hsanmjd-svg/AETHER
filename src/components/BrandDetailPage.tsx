import { Star, TrendingUp, Package, Award, ExternalLink } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface BrandDetailPageProps {
  onBack: () => void;
  onNavigate: (view: string, data?: any) => void;
  brand?: any;
}

export function BrandDetailPage({ onBack, onNavigate, brand }: BrandDetailPageProps) {
  const [activeTab, setActiveTab] = useState("products");
  
  // Use passed brand or default
  const brandData = brand || {
    name: "Samsung",
    icon: "📱",
    description: "Innovative electronics and technology",
    rating: 4.6,
    productsCount: 89,
    established: "1938"
  };

  // Mock products for this brand
  const products = [
    {
      id: 1,
      name: "Galaxy S24 Ultra",
      category: "Smartphones",
      price: 449999,
      rating: 4.7,
      reviews: 892,
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
      inStock: true,
      trending: true
    },
    {
      id: 2,
      name: "Galaxy Z Fold 5",
      category: "Foldables",
      price: 599999,
      rating: 4.6,
      reviews: 456,
      image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400",
      inStock: true,
      trending: false
    },
    {
      id: 3,
      name: "Galaxy Watch 6",
      category: "Wearables",
      price: 89999,
      rating: 4.5,
      reviews: 234,
      image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400",
      inStock: true,
      trending: false
    },
    {
      id: 4,
      name: "Galaxy Buds 2 Pro",
      category: "Audio",
      price: 49999,
      rating: 4.4,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400",
      inStock: true,
      trending: true
    }
  ];

  const stats = [
    { label: "Products", value: brandData.productsCount, icon: Package },
    { label: "Avg Rating", value: brandData.rating, icon: Star },
    { label: "Categories", value: "8", icon: Award },
    { label: "Reviews", value: "2.4k", icon: TrendingUp }
  ];

  const formatPrice = (price: number) => {
    return `Rs. ${(price / 1000).toFixed(0)}k`;
  };

  return (
    <div className="pb-8">
      {/* Brand Header */}
      <div className="mb-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center text-4xl flex-shrink-0">
            {brandData.icon}
          </div>
          <div className="flex-1">
            <h2 className="text-foreground mb-2">{brandData.name}</h2>
            <p className="text-sm text-muted-foreground mb-2">{brandData.description}</p>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <span className="text-sm text-foreground">{brandData.rating}</span>
              </div>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">Est. {brandData.established}</span>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-2">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-3 text-center bg-card border-border">
                  <Icon className="w-4 h-4 text-primary mx-auto mb-1" />
                  <p className="text-foreground text-sm mb-0.5">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* About Brand */}
      <Card className="p-4 mb-6 bg-card border-border">
        <h3 className="text-foreground mb-2">About {brandData.name}</h3>
        <p className="text-sm text-muted-foreground mb-3">
          {brandData.name} is a leading manufacturer of innovative electronics and technology products. 
          Known for quality, reliability, and cutting-edge features, the brand offers a wide range of 
          products from smartphones to home appliances.
        </p>
        <Button variant="outline" size="sm" className="w-full border-border text-foreground">
          <ExternalLink size={14} className="mr-2" />
          Visit Official Website
        </Button>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="w-full bg-card border border-border mb-4">
          <TabsTrigger value="products" className="flex-1">Products</TabsTrigger>
          <TabsTrigger value="reviews" className="flex-1">Reviews</TabsTrigger>
          <TabsTrigger value="deals" className="flex-1">Deals</TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="space-y-3">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className="overflow-hidden cursor-pointer hover:card-float transition-all border-border bg-card"
                onClick={() => onNavigate("product-detail", { product })}
              >
                <div className="flex gap-4 p-4">
                  {/* Image */}
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-muted flex-shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                    {product.trending && (
                      <Badge className="absolute top-1 left-1 bg-primary text-white text-xs">
                        🔥
                      </Badge>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <Badge variant="secondary" className="mb-2 text-xs bg-muted text-foreground">
                      {product.category}
                    </Badge>
                    <h4 className="text-foreground text-sm mb-2 line-clamp-2">
                      {product.name}
                    </h4>
                    
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                        <span className="text-xs text-foreground">{product.rating}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">({product.reviews} reviews)</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="text-primary">{formatPrice(product.price)}</span>
                      {product.inStock && (
                        <Badge variant="secondary" className="bg-green-500/20 text-green-500 text-xs">
                          In Stock
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          <Button variant="outline" className="w-full mt-4 border-border text-foreground">
            View All {brandData.productsCount} Products
          </Button>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-3">
          <Card className="p-4 bg-card border-border">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-sm">AK</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-foreground">Ahmed Khan</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                    <span className="text-xs text-foreground">4.8</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-2">Verified Purchase • 2 weeks ago</p>
                <p className="text-sm text-foreground">
                  Excellent quality products with great customer service. Highly recommend!
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-4 bg-card border-border">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <span className="text-sm">SK</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm text-foreground">Sara Khan</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                    <span className="text-xs text-foreground">4.5</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mb-2">Verified Purchase • 1 month ago</p>
                <p className="text-sm text-foreground">
                  Great build quality and performance. Worth the price.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="deals" className="space-y-3">
          <Card className="p-4 bg-gradient-to-br from-primary/10 to-purple-500/10 border-primary/20">
            <div className="flex items-center justify-between mb-3">
              <Badge className="bg-primary text-white">20% OFF</Badge>
              <span className="text-xs text-muted-foreground">Ends in 2 days</span>
            </div>
            <h4 className="text-foreground mb-2">Galaxy S24 Series Sale</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Save up to Rs. 90,000 on select Galaxy S24 models
            </p>
            <Button size="sm" className="w-full bg-primary text-white">
              View Deal
            </Button>
          </Card>

          <Card className="p-4 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-500/20">
            <div className="flex items-center justify-between mb-3">
              <Badge className="bg-green-500 text-white">Bundle Offer</Badge>
              <span className="text-xs text-muted-foreground">Limited Time</span>
            </div>
            <h4 className="text-foreground mb-2">Watch + Buds Combo</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Buy Galaxy Watch 6 + Buds 2 Pro and save Rs. 20,000
            </p>
            <Button size="sm" variant="outline" className="w-full border-green-500 text-green-500">
              View Bundle
            </Button>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
