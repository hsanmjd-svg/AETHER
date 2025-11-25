import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Heart,
  Trash2,
  Bell,
  TrendingDown,
  Share2,
  Filter,
  Grid3x3,
  List,
} from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";

interface WishlistPageProps {
  onBack: () => void;
  onNavigate: (view: string, data?: any) => void;
}

export function WishlistPage({ onBack, onNavigate }: WishlistPageProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [items, setItems] = useState([
    {
      id: "1",
      name: "Samsung Galaxy A54 5G",
      brand: "Samsung",
      price: 89999,
      originalPrice: 94999,
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&h=300&fit=crop",
      priceAlert: true,
      inStock: true,
      priceDropped: true,
      addedDate: "2 days ago",
    },
    {
      id: "2",
      name: "HP Pavilion Gaming",
      brand: "HP",
      price: 159999,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&h=300&fit=crop",
      priceAlert: false,
      inStock: true,
      priceDropped: false,
      addedDate: "1 week ago",
    },
    {
      id: "3",
      name: "Infinix Note 30 Pro",
      brand: "Infinix",
      price: 54999,
      originalPrice: 59999,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop",
      priceAlert: true,
      inStock: false,
      priceDropped: true,
      addedDate: "3 days ago",
    },
    {
      id: "4",
      name: "Dell XPS 13",
      brand: "Dell",
      price: 245999,
      originalPrice: null,
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=300&fit=crop",
      priceAlert: true,
      inStock: true,
      priceDropped: false,
      addedDate: "2 weeks ago",
    },
  ]);

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleTogglePriceAlert = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, priceAlert: !item.priceAlert } : item
      )
    );
  };

  const totalValue = items.reduce((sum, item) => sum + item.price, 0);
  const totalSavings = items.reduce(
    (sum, item) => sum + (item.originalPrice ? item.originalPrice - item.price : 0),
    0
  );

  return (
    <div className="pb-8">
      {/* Header Actions Bar */}
      <div className="sticky top-0 z-10 bg-[#0A0A0A]/95 backdrop-blur-lg border-b border-border px-4 py-3 -mx-4 mb-4">
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground text-sm">{items.length} items</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
              className="tap-target flex items-center justify-center text-white"
            >
              {viewMode === "grid" ? (
                <List className="w-5 h-5" />
              ) : (
                <Grid3x3 className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-4 border border-blue-500/30">
          <p className="text-gray-300 text-sm mb-1">Total Value</p>
          <p className="text-white text-xl">₨{totalValue.toLocaleString()}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-4 border border-green-500/30">
          <p className="text-gray-300 text-sm mb-1">Total Savings</p>
          <p className="text-white text-xl">₨{totalSavings.toLocaleString()}</p>
        </div>
      </div>

      {/* Items */}
      {items.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <div className="w-20 h-20 rounded-full bg-gray-800/50 flex items-center justify-center mx-auto mb-4">
            <Heart className="w-10 h-10 text-gray-600" />
          </div>
          <h3 className="text-white mb-2">Your wishlist is empty</h3>
          <p className="text-gray-400 mb-6">
            Start adding products you're interested in
          </p>
          <Button
            onClick={() => onNavigate("home")}
            className="bg-gradient-to-r from-blue-500 to-purple-600"
          >
            Browse Products
          </Button>
        </motion.div>
      ) : (
        <div
          className={
            viewMode === "grid"
              ? "grid grid-cols-2 gap-3"
              : "space-y-3"
          }
        >
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className={`bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700/50 ${
                  viewMode === "list" ? "flex gap-4" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative bg-gray-900 ${
                    viewMode === "grid" ? "aspect-square" : "w-24 h-24 flex-shrink-0"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  {item.priceDropped && (
                    <div className="absolute top-2 left-2">
                      <Badge className="bg-green-500 text-white border-0 text-xs">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        Price Drop
                      </Badge>
                    </div>
                  )}
                  {!item.inStock && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <Badge className="bg-red-500 text-white border-0">Out of Stock</Badge>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className={`p-3 ${viewMode === "list" ? "flex-1" : ""}`}>
                  <button
                    onClick={() => onNavigate("product-detail", item)}
                    className="text-left w-full"
                  >
                    <h4 className="text-white text-sm mb-1 line-clamp-2">{item.name}</h4>
                    <p className="text-gray-400 text-xs mb-2">{item.brand}</p>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="text-white font-medium">
                        ₨{item.price.toLocaleString()}
                      </span>
                      {item.originalPrice && (
                        <span className="text-gray-500 text-xs line-through">
                          ₨{item.originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </button>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-2 border-t border-gray-700/50">
                    <div className="flex items-center gap-1 flex-1">
                      <Bell
                        className={`w-3 h-3 ${
                          item.priceAlert ? "text-blue-400" : "text-gray-600"
                        }`}
                      />
                      <span className="text-xs text-gray-400">Alert</span>
                      <Switch
                        checked={item.priceAlert}
                        onCheckedChange={() => handleTogglePriceAlert(item.id)}
                        className="scale-75 ml-auto"
                      />
                    </div>
                    <button
                      onClick={() => handleRemove(item.id)}
                      className="text-red-400 hover:text-red-300 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Price Alert Info */}
      {items.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 bg-blue-500/10 rounded-2xl p-4 border border-blue-500/20"
        >
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-white text-sm mb-1">Price Alerts Active</h4>
              <p className="text-gray-300 text-sm">
                You'll be notified when prices drop on items with alerts enabled
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}