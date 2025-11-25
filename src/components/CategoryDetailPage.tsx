import { Filter, Star, TrendingUp, Clock, ArrowUpDown } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";

interface CategoryDetailPageProps {
  onBack: () => void;
  onNavigate: (view: string, data?: any) => void;
  category?: any;
}

export function CategoryDetailPage({ onBack, onNavigate, category }: CategoryDetailPageProps) {
  const [sortBy, setSortBy] = useState("popular");
  const [priceRange, setPriceRange] = useState([0, 500000]);
  const [showFilters, setShowFilters] = useState(false);
  
  // Use passed category or default
  const categoryData = category || {
    name: "Smartphones",
    icon: "📱",
    description: "Latest smartphones and mobile devices",
    productsCount: 245
  };

  // Mock products for this category
  const products = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      brand: "Apple",
      price: 549999,
      rating: 4.8,
      reviews: 1234,
      image: "https://images.unsplash.com/photo-1696446702797-19e1f288ead4?w=400",
      specs: "A17 Pro • 256GB • 6.7\" Display",
      inStock: true,
      trending: true
    },
    {
      id: 2,
      name: "Samsung Galaxy S24 Ultra",
      brand: "Samsung",
      price: 449999,
      rating: 4.7,
      reviews: 892,
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400",
      specs: "Snapdragon 8 Gen 3 • 512GB • 6.8\" Display",
      inStock: true,
      trending: true
    },
    {
      id: 3,
      name: "Google Pixel 8 Pro",
      brand: "Google",
      price: 329999,
      rating: 4.6,
      reviews: 567,
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400",
      specs: "Tensor G3 • 256GB • 6.7\" Display",
      inStock: true,
      trending: false
    },
    {
      id: 4,
      name: "OnePlus 12",
      brand: "OnePlus",
      price: 249999,
      rating: 4.5,
      reviews: 423,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400",
      specs: "Snapdragon 8 Gen 3 • 256GB • 6.82\" Display",
      inStock: true,
      trending: false
    },
    {
      id: 5,
      name: "Xiaomi 14 Pro",
      brand: "Xiaomi",
      price: 189999,
      rating: 4.4,
      reviews: 356,
      image: "https://images.unsplash.com/photo-1592286927505-b0501e8651ca?w=400",
      specs: "Snapdragon 8 Gen 3 • 512GB • 6.73\" Display",
      inStock: true,
      trending: false
    },
    {
      id: 6,
      name: "Nothing Phone 2",
      brand: "Nothing",
      price: 159999,
      rating: 4.3,
      reviews: 289,
      image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=400",
      specs: "Snapdragon 8+ Gen 1 • 256GB • 6.7\" Display",
      inStock: false,
      trending: false
    }
  ];

  const sortOptions = [
    { id: "popular", label: "Most Popular", icon: TrendingUp },
    { id: "price-low", label: "Price: Low to High", icon: ArrowUpDown },
    { id: "price-high", label: "Price: High to Low", icon: ArrowUpDown },
    { id: "rating", label: "Highest Rated", icon: Star },
    { id: "newest", label: "Newest First", icon: Clock }
  ];

  const formatPrice = (price: number) => {
    return `Rs. ${(price / 1000).toFixed(0)}k`;
  };

  return (
    <div className="pb-8">
      {/* Category Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center text-3xl">
            {categoryData.icon}
          </div>
          <div className="flex-1">
            <h2 className="text-foreground mb-1">{categoryData.name}</h2>
            <p className="text-sm text-muted-foreground">{categoryData.description}</p>
            <p className="text-xs text-muted-foreground mt-1">{categoryData.productsCount} products</p>
          </div>
        </div>
      </div>

      {/* Filter & Sort Bar */}
      <div className="sticky top-0 z-10 bg-[#0A0A0A]/95 backdrop-blur-lg border-y border-border px-4 py-3 -mx-4 mb-4">
        <div className="flex items-center gap-2">
          <Button
            variant={showFilters ? "default" : "outline"}
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="flex-1"
          >
            <Filter size={14} className="mr-2" />
            Filters
          </Button>
          
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="flex-1 h-9 px-3 rounded-lg bg-card border border-border text-foreground text-sm"
          >
            {sortOptions.map(option => (
              <option key={option.id} value={option.id}>{option.label}</option>
            ))}
          </select>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="mt-4 pt-4 border-t border-border"
          >
            <div className="space-y-4">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">
                  Price Range: {formatPrice(priceRange[0])} - {formatPrice(priceRange[1])}
                </label>
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  min={0}
                  max={500000}
                  step={10000}
                  className="w-full"
                />
              </div>
              
              <div className="flex gap-2">
                <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-white">
                  In Stock
                </Badge>
                <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-white">
                  On Sale
                </Badge>
                <Badge variant="secondary" className="cursor-pointer hover:bg-primary hover:text-white">
                  Free Shipping
                </Badge>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 gap-3">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card
              className="overflow-hidden cursor-pointer hover:card-float transition-all border-border bg-card"
              onClick={() => onNavigate("product-detail", { product })}
            >
              {/* Image */}
              <div className="relative aspect-square bg-muted overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.trending && (
                  <Badge className="absolute top-2 left-2 bg-primary text-white text-xs">
                    🔥 Trending
                  </Badge>
                )}
                {!product.inStock && (
                  <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                    <Badge variant="secondary" className="bg-destructive text-white">
                      Out of Stock
                    </Badge>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-3">
                <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
                <h4 className="text-foreground text-sm mb-2 line-clamp-2 min-h-[2.5rem]">
                  {product.name}
                </h4>
                
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                  <span className="text-xs text-foreground">{product.rating}</span>
                  <span className="text-xs text-muted-foreground">({product.reviews})</span>
                </div>

                <p className="text-xs text-muted-foreground mb-2 line-clamp-1">{product.specs}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-primary">{formatPrice(product.price)}</span>
                  {product.inStock && (
                    <Badge variant="secondary" className="bg-green-500/20 text-green-500 text-xs">
                      In Stock
                    </Badge>
                  )}
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-6 text-center">
        <Button variant="outline" className="w-full border-border text-foreground">
          Load More Products
        </Button>
      </div>
    </div>
  );
}
