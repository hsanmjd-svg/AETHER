import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Heart,
  Share2,
  ShoppingCart,
  Star,
  MapPin,
  TrendingDown,
  Award,
  ChevronRight,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface ProductDetailPageProps {
  onBack: () => void;
  onNavigate: (view: string, data?: any) => void;
}

export function ProductDetailPage({ onBack, onNavigate }: ProductDetailPageProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock product data
  const product = {
    name: "Samsung Galaxy A54 5G",
    brand: "Samsung",
    price: 89999,
    originalPrice: 94999,
    rating: 4.5,
    reviews: 1247,
    images: [
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=600&fit=crop",
      "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=600&h=600&fit=crop",
    ],
    specs: {
      Display: "6.4\" Super AMOLED",
      Processor: "Exynos 1380",
      RAM: "8GB",
      Storage: "256GB",
      Camera: "50MP + 12MP + 5MP",
      Battery: "5000mAh",
      OS: "Android 13",
    },
    description:
      "The Samsung Galaxy A54 5G features a stunning Super AMOLED display, powerful Exynos processor, and an impressive 50MP triple camera system. With 5G connectivity and a long-lasting 5000mAh battery, it's perfect for your daily needs.",
    inStock: true,
    stores: [
      { name: "Saddar Electronics", price: 89999, distance: "2.3 km" },
      { name: "Metro Mobile", price: 91999, distance: "4.1 km" },
      { name: "Tech Hub Gulshan", price: 90499, distance: "5.8 km" },
    ],
  };

  const discount = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  return (
    <div className="pb-8 -mx-4">
      {/* Action Buttons in sticky header */}
      <div className="sticky top-0 z-10 bg-card/95 backdrop-blur-lg border-b border-border px-4 py-3 mb-0">
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className="tap-target flex items-center justify-center"
          >
            <Heart
              className={`w-6 h-6 ${
                isWishlisted ? "fill-red-500 text-red-500" : "text-foreground"
              }`}
            />
          </button>
          <button className="tap-target flex items-center justify-center text-foreground">
            <Share2 className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="mb-4">
        <div className="relative aspect-square bg-secondary">
          <img
            src={product.images[selectedImage]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {discount > 0 && (
            <div className="absolute top-4 left-4">
              <Badge className="bg-red-500 text-white border-0">
                <TrendingDown className="w-3 h-3 mr-1" />
                {discount}% OFF
              </Badge>
            </div>
          )}
        </div>
        <div className="flex gap-2 px-4 mt-2 overflow-x-auto scrollbar-hide">
          {product.images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedImage(index)}
              className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 ${
                selectedImage === index ? "border-primary" : "border-border"
              }`}
            >
              <img src={image} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 space-y-4">
        {/* Product Info */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="border-border text-muted-foreground">
              {product.brand}
            </Badge>
            <Badge className="bg-green-500/20 text-green-400 border-0">
              In Stock
            </Badge>
          </div>
          <h1 className="text-foreground mb-2">{product.name}</h1>
          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              <span className="text-foreground">{product.rating}</span>
              <span className="text-muted-foreground text-sm">
                ({product.reviews} reviews)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-foreground text-3xl">
              ₨{product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span className="text-muted-foreground text-xl line-through">
                ₨{product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="specs" className="w-full">
          <TabsList className="bg-accent border border-border grid grid-cols-3 w-full">
            <TabsTrigger
              value="specs"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Specs
            </TabsTrigger>
            <TabsTrigger
              value="description"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Details
            </TabsTrigger>
            <TabsTrigger
              value="stores"
              className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
            >
              Stores
            </TabsTrigger>
          </TabsList>

          <TabsContent value="specs" className="mt-4">
            <div className="bg-card rounded-2xl border border-border divide-y divide-border">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between p-4">
                  <span className="text-muted-foreground">{key}</span>
                  <span className="text-foreground">{value}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="description" className="mt-4">
            <div className="bg-card rounded-2xl border border-border p-4">
              <p className="text-card-foreground leading-relaxed">{product.description}</p>
            </div>
          </TabsContent>

          <TabsContent value="stores" className="mt-4 space-y-2">
            {product.stores.map((store, index) => (
              <button
                key={index}
                onClick={() => onNavigate("store-finder")}
                className="w-full bg-card rounded-2xl border border-border p-4 flex items-center justify-between active:bg-accent"
              >
                <div className="text-left">
                  <h4 className="text-foreground mb-1">{store.name}</h4>
                  <p className="text-muted-foreground text-sm flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {store.distance}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-foreground font-medium">
                    ₨{store.price.toLocaleString()}
                  </p>
                  <ChevronRight className="w-5 h-5 text-muted-foreground ml-auto" />
                </div>
              </button>
            ))}
          </TabsContent>
        </Tabs>

        {/* Similar Products */}
        <div>
          <h3 className="text-foreground mb-3">Similar Products</h3>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="bg-card rounded-2xl border border-border overflow-hidden"
              >
                <div className="aspect-square bg-secondary">
                  <img
                    src={`https://images.unsplash.com/photo-${
                      1610945415295 + i
                    }-d9bbf067e59c?w=300&h=300&fit=crop`}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-3">
                  <h4 className="text-foreground text-sm mb-1">Similar Product {i}</h4>
                  <p className="text-primary">₨{(89999 + i * 1000).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border p-4 safe-area-pb">
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-accent"
            onClick={() => onNavigate("wishlist")}
          >
            Add to Wishlist
          </Button>
          <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white">
            <ShoppingCart className="w-5 h-5 mr-2" />
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
}