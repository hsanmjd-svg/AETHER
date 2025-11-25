import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Tag,
  Clock,
  TrendingDown,
  Flame,
  Zap,
  Star,
  Filter,
} from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

interface DealsPageProps {
  onBack: () => void;
  onNavigate: (view: string, data?: any) => void;
}

export function DealsPage({ onBack, onNavigate }: DealsPageProps) {
  const [activeFilter, setActiveFilter] = useState("all");

  const deals = [
    {
      id: "1",
      name: "Samsung Galaxy S23 Ultra",
      brand: "Samsung",
      price: 234999,
      originalPrice: 299999,
      discount: 22,
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=300&h=300&fit=crop",
      badge: "Flash Deal",
      badgeColor: "bg-red-500",
      endsIn: "2h 34m",
      category: "smartphones",
      featured: true,
    },
    {
      id: "2",
      name: "HP Pavilion Gaming Laptop",
      brand: "HP",
      price: 159999,
      originalPrice: 189999,
      discount: 16,
      image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&h=300&fit=crop",
      badge: "Limited Stock",
      badgeColor: "bg-orange-500",
      endsIn: "1 day",
      category: "laptops",
      featured: true,
    },
    {
      id: "3",
      name: "Infinix Note 30 Pro",
      brand: "Infinix",
      price: 49999,
      originalPrice: 59999,
      discount: 17,
      image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300&h=300&fit=crop",
      badge: "Best Seller",
      badgeColor: "bg-blue-500",
      endsIn: "3 days",
      category: "smartphones",
      featured: false,
    },
    {
      id: "4",
      name: "Dell XPS 13",
      brand: "Dell",
      price: 229999,
      originalPrice: 259999,
      discount: 12,
      image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=300&h=300&fit=crop",
      badge: "Premium Deal",
      badgeColor: "bg-purple-500",
      endsIn: "5 days",
      category: "laptops",
      featured: false,
    },
    {
      id: "5",
      name: "Tecno Spark 10 Pro",
      brand: "Tecno",
      price: 34999,
      originalPrice: 39999,
      discount: 13,
      image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=300&h=300&fit=crop",
      badge: "Hot Deal",
      badgeColor: "bg-orange-500",
      endsIn: "12h",
      category: "smartphones",
      featured: false,
    },
  ];

  const categories = ["All", "Smartphones", "Laptops", "Accessories"];

  const filteredDeals =
    activeFilter === "all"
      ? deals
      : deals.filter(
          (deal) => deal.category === activeFilter.toLowerCase()
        );

  const featuredDeals = deals.filter((deal) => deal.featured);

  return (
    <div className="pb-8">
      {/* Filter Section - Flush with header */}
      <div className="sticky top-[57px] z-10 bg-[#0A0A0A]/95 backdrop-blur-lg border-b border-border px-5 py-3">
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground text-sm">{deals.length} active deals</p>
          <button className="tap-target flex items-center justify-center text-foreground">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 px-5 pt-4 mb-4 overflow-x-auto scrollbar-hide pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveFilter(category.toLowerCase())}
            className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
              activeFilter === category.toLowerCase()
                ? "bg-blue-500 text-white"
                : "bg-gray-800/50 text-gray-400 border border-gray-700/50"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Featured Deals */}
      {activeFilter === "all" && featuredDeals.length > 0 && (
        <div className="mb-6 px-5">
          <div className="flex items-center gap-2 mb-3">
            <Flame className="w-5 h-5 text-orange-500" />
            <h2 className="text-white">Featured Deals</h2>
          </div>
          <div className="space-y-3">
            {featuredDeals.map((deal, index) => (
              <motion.button
                key={deal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => onNavigate("product-detail", deal)}
                className="w-full bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl border border-gray-700/50 overflow-hidden active:scale-[0.98] transition-transform"
              >
                <div className="flex gap-4 p-4">
                  {/* Image */}
                  <div className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-gray-900">
                    <img
                      src={deal.image}
                      alt={deal.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2">
                      <Badge className={`${deal.badgeColor} text-white border-0 text-xs`}>
                        -{deal.discount}%
                      </Badge>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 text-left">
                    <h3 className="text-white mb-1">{deal.name}</h3>
                    <p className="text-gray-400 text-sm mb-2">{deal.brand}</p>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-white text-xl font-bold">
                        ₨{deal.price.toLocaleString()}
                      </span>
                      <span className="text-gray-500 text-sm line-through">
                        ₨{deal.originalPrice.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${deal.badgeColor} text-white border-0 text-xs`}>
                        {deal.badge}
                      </Badge>
                      <span className="text-gray-400 text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {deal.endsIn}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* All Deals Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white">
            {activeFilter === "all" ? "All Deals" : `${activeFilter} Deals`}
          </h2>
          <span className="text-gray-400 text-sm">{filteredDeals.length} items</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {filteredDeals.map((deal, index) => (
            <motion.button
              key={deal.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onNavigate("product-detail", deal)}
              className="bg-gray-800/50 rounded-2xl border border-gray-700/50 overflow-hidden active:scale-95 transition-transform text-left"
            >
              {/* Image */}
              <div className="relative aspect-square bg-gray-900">
                <img
                  src={deal.image}
                  alt={deal.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2">
                  <Badge className="bg-red-500 text-white border-0 text-xs">
                    <TrendingDown className="w-3 h-3 mr-1" />
                    {deal.discount}%
                  </Badge>
                </div>
                <div className="absolute top-2 right-2">
                  <Badge className={`${deal.badgeColor} text-white border-0 text-xs`}>
                    {deal.badge}
                  </Badge>
                </div>
              </div>

              {/* Info */}
              <div className="p-3">
                <h4 className="text-white text-sm mb-1 line-clamp-2">{deal.name}</h4>
                <p className="text-gray-400 text-xs mb-2">{deal.brand}</p>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-white font-bold">
                    ₨{deal.price.toLocaleString()}
                  </span>
                  <span className="text-gray-500 text-xs line-through">
                    ₨{deal.originalPrice.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {deal.endsIn}
                  </span>
                  <Zap className="w-4 h-4 text-yellow-500" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Deal Alert CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-4 border border-blue-500/20"
      >
        <div className="flex items-start gap-3">
          <Tag className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-white text-sm mb-1">Never Miss a Deal</h4>
            <p className="text-gray-300 text-sm mb-3">
              Get notified when new deals are available
            </p>
            <Button
              size="sm"
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              Enable Deal Alerts
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}