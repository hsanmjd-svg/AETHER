import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowLeft,
  Smartphone,
  Laptop,
  Tablet,
  Headphones,
  Watch,
  Camera,
  Gamepad2,
  Monitor,
  Keyboard,
  Mouse,
  Speaker,
  HardDrive,
  Cpu,
  BatteryCharging,
  Wifi,
  Search,
  TrendingUp,
  ChevronRight,
} from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";

interface CategoriesPageProps {
  onBack: () => void;
  onNavigate: (view: string, data?: any) => void;
}

export function CategoriesPage({ onBack, onNavigate }: CategoriesPageProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    {
      id: "smartphones",
      name: "Smartphones",
      icon: Smartphone,
      count: 1247,
      color: "from-blue-500 to-cyan-500",
      trending: true,
    },
    {
      id: "laptops",
      name: "Laptops",
      icon: Laptop,
      count: 856,
      color: "from-purple-500 to-pink-500",
      trending: true,
    },
    {
      id: "tablets",
      name: "Tablets",
      icon: Tablet,
      count: 342,
      color: "from-green-500 to-emerald-500",
      trending: false,
    },
    {
      id: "smartwatches",
      name: "Smart Watches",
      icon: Watch,
      count: 189,
      color: "from-orange-500 to-red-500",
      trending: true,
    },
    {
      id: "headphones",
      name: "Headphones",
      icon: Headphones,
      count: 567,
      color: "from-indigo-500 to-blue-500",
      trending: false,
    },
    {
      id: "cameras",
      name: "Cameras",
      icon: Camera,
      count: 234,
      color: "from-yellow-500 to-orange-500",
      trending: false,
    },
    {
      id: "gaming",
      name: "Gaming",
      icon: Gamepad2,
      count: 423,
      color: "from-pink-500 to-rose-500",
      trending: true,
    },
    {
      id: "monitors",
      name: "Monitors",
      icon: Monitor,
      count: 312,
      color: "from-teal-500 to-cyan-500",
      trending: false,
    },
    {
      id: "keyboards",
      name: "Keyboards",
      icon: Keyboard,
      count: 198,
      color: "from-violet-500 to-purple-500",
      trending: false,
    },
    {
      id: "mice",
      name: "Mice",
      icon: Mouse,
      count: 167,
      color: "from-sky-500 to-blue-500",
      trending: false,
    },
    {
      id: "speakers",
      name: "Speakers",
      icon: Speaker,
      count: 289,
      color: "from-amber-500 to-orange-500",
      trending: false,
    },
    {
      id: "storage",
      name: "Storage",
      icon: HardDrive,
      count: 445,
      color: "from-lime-500 to-green-500",
      trending: false,
    },
    {
      id: "processors",
      name: "Processors",
      icon: Cpu,
      count: 156,
      color: "from-red-500 to-pink-500",
      trending: false,
    },
    {
      id: "chargers",
      name: "Chargers & Power",
      icon: BatteryCharging,
      count: 378,
      color: "from-emerald-500 to-teal-500",
      trending: false,
    },
    {
      id: "networking",
      name: "Networking",
      icon: Wifi,
      count: 267,
      color: "from-cyan-500 to-blue-500",
      trending: false,
    },
  ];

  const popularBrands = [
    { name: "Samsung", logo: "🔷", products: 345 },
    { name: "Apple", logo: "🍎", products: 289 },
    { name: "Infinix", logo: "📱", products: 234 },
    { name: "Tecno", logo: "⚡", products: 198 },
    { name: "HP", logo: "💻", products: 267 },
    { name: "Dell", logo: "🖥️", products: 245 },
    { name: "Xiaomi", logo: "🔶", products: 312 },
    { name: "Oppo", logo: "🟢", products: 189 },
  ];

  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="pb-8">
      {/* Search Bar - Keep for functionality */}
      <div className="sticky top-0 z-10 bg-[#0A0A0A]/95 backdrop-blur-lg border-b border-border px-4 py-3 -mx-4 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search categories..."
            className="pl-10 bg-card border-border text-foreground placeholder:text-muted-foreground"
          />
        </div>
      </div>

      {/* Trending Section */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-orange-400" />
          <h2 className="text-white">Trending Now</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {categories
            .filter((cat) => cat.trending)
            .map((category, index) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => onNavigate("category-detail", category)}
                className="bg-gray-800/50 rounded-2xl p-4 border border-gray-700/50 text-left active:scale-95 transition-transform"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-3`}
                >
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white mb-1">{category.name}</h3>
                <p className="text-gray-400 text-sm">{category.count} products</p>
                <Badge className="mt-2 bg-orange-500/20 text-orange-400 border-0 text-xs">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  Trending
                </Badge>
              </motion.button>
            ))}
        </div>
      </div>

      {/* All Categories */}
      <div className="mb-6">
        <h2 className="text-white mb-3">All Categories</h2>
        <div className="grid grid-cols-2 gap-3">
          {filteredCategories
            .filter((cat) => !cat.trending)
            .map((category, index) => (
              <motion.button
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => onNavigate("category-detail", category)}
                className="bg-gray-800/50 rounded-2xl p-4 border border-gray-700/50 text-left active:scale-95 transition-transform"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-3`}
                >
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-white mb-1">{category.name}</h3>
                <p className="text-gray-400 text-sm">{category.count} products</p>
              </motion.button>
            ))}
        </div>
      </div>

      {/* Popular Brands */}
      <div>
        <h2 className="text-white mb-3">Popular Brands</h2>
        <div className="space-y-2">
          {popularBrands.map((brand, index) => (
            <motion.button
              key={brand.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onNavigate("brand-detail", brand)}
              className="w-full bg-gray-800/50 rounded-xl p-4 border border-gray-700/50 flex items-center gap-3 active:bg-gray-800/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-lg bg-gray-700/50 flex items-center justify-center text-2xl">
                {brand.logo}
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-white">{brand.name}</h4>
                <p className="text-gray-400 text-sm">{brand.products} products</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-500" />
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}