import { Search, Plus, X, Star, TrendingUp, Eye, Shield, Zap, Smartphone, Laptop, Headphones, MonitorSpeaker, Filter, BarChart3, Share2, Bookmark, Cpu, Battery, Camera, Monitor, Sparkles, Bot, Check, ChevronDown, ArrowUpCircle, ArrowDownCircle } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Switch } from "./ui/switch";
import { MobileBottomSheet } from "./MobileBottomSheet";
import { useToast } from "./MobileToast";

interface Product {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: string; // Now displays as range: "₨445,000 - ₨460,000"
  priceRange: {
    min: number;
    max: number;
  };
  priceNumeric: number; // Average for sorting
  originalPrice?: string;
  rating: number;
  reviews: number;
  category: "smartphone" | "laptop" | "accessories" | "audio";
  highlights: string[];
  pros: string[];
  cons: string[];
  marketShare: number;
  availability: {
    name: string;
    price: string;
    url: string;
    verified: boolean;
  }[];
  specs: {
    [category: string]: {
      [key: string]: string | number;
    };
  };
  performanceScores?: {
    overall: number;
    gaming: number;
    productivity: number;
    battery: number;
    camera?: number;
  };
}

const pakistaniProducts: Product[] = [
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    brand: "Apple",
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200&h=200&fit=crop",
    price: "PKR 445,000 - PKR 460,000",
    priceRange: {
      min: 445000,
      max: 460000
    },
    priceNumeric: 452500,
    originalPrice: "PKR 479,999",
    rating: 4.8,
    reviews: 3421,
    category: "smartphone",
    highlights: ["A17 Pro chip", "Titanium design", "Action button"],
    pros: ["Best-in-class performance", "Premium build quality", "Excellent cameras", "5-year software support"],
    cons: ["Very expensive", "No USB-C fast charging brick", "Small battery vs competition"],
    marketShare: 12,
    availability: [
      { name: "iSolutions", price: "PKR 445,000", url: "https://isolutions.pk", verified: true },
      { name: "Redex", price: "PKR 448,000", url: "https://redex.pk", verified: true },
      { name: "MacMechanic", price: "PKR 450,000", url: "https://macmechanic.pk", verified: true },
      { name: "Telemart", price: "PKR 455,000", url: "https://telemart.pk", verified: false },
      { name: "Daraz", price: "PKR 460,000", url: "https://daraz.pk", verified: false }
    ],
    specs: {
      Display: {
        "Screen Size": "6.1\"",
        "Resolution": "2556×1179",
        "Technology": "LTPO OLED",
        "Refresh Rate": "120Hz",
        "Peak Brightness": "2000 nits",
        "Protection": "Ceramic Shield"
      },
      Performance: {
        "Processor": "Apple A17 Pro (3nm)",
        "CPU Cores": "6-core",
        "GPU": "6-core Apple GPU",
        "RAM": "8GB",
        "Storage": "256GB",
        "Benchmark Score": "1,640,000"
      },
      Camera: {
        "Main Camera": "48MP, f/1.78, OIS",
        "Ultrawide": "12MP, f/2.2",
        "Telephoto": "12MP, 3x optical",
        "Front Camera": "12MP TrueDepth",
        "Video Recording": "4K@60fps ProRes",
        "Night Mode": "Yes (all cameras)"
      },
      Battery: {
        "Capacity": "3274mAh",
        "Charging Speed": "27W",
        "Wireless Charging": "15W MagSafe",
        "Video Playback": "23 hours",
        "Gaming Time": "9-11 hours"
      }
    },
    performanceScores: {
      overall: 96,
      gaming: 98,
      productivity: 95,
      battery: 82,
      camera: 94
    }
  },
  {
    id: "samsung-s24-ultra",
    name: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=200&h=200&fit=crop",
    price: "PKR 395,000 - PKR 415,000",
    priceRange: {
      min: 395000,
      max: 415000
    },
    priceNumeric: 405000,
    originalPrice: "PKR 429,999",
    rating: 4.7,
    reviews: 4132,
    category: "smartphone",
    highlights: ["S Pen included", "200MP camera", "AI features"],
    pros: ["Incredible camera system", "S Pen productivity", "Large vibrant display", "7 years updates"],
    cons: ["Heavy device", "Expensive", "Aggressive throttling"],
    marketShare: 18.7,
    availability: [
      { name: "iSolutions", price: "PKR 395,000", url: "https://isolutions.pk", verified: true },
      { name: "Redex", price: "PKR 398,000", url: "https://redex.pk", verified: true },
      { name: "MacMechanic", price: "PKR 400,000", url: "https://macmechanic.pk", verified: true },
      { name: "Telemart", price: "PKR 405,000", url: "https://telemart.pk", verified: false },
      { name: "Daraz", price: "PKR 415,000", url: "https://daraz.pk", verified: false }
    ],
    specs: {
      Display: {
        "Screen Size": "6.8\"",
        "Resolution": "3120×1440",
        "Technology": "Dynamic AMOLED 2X",
        "Refresh Rate": "120Hz",
        "Peak Brightness": "2600 nits",
        "Protection": "Gorilla Armor"
      },
      Performance: {
        "Processor": "Snapdragon 8 Gen 3 (4nm)",
        "CPU Cores": "8-core",
        "GPU": "Adreno 750",
        "RAM": "12GB",
        "Storage": "512GB",
        "Benchmark Score": "1,520,000"
      },
      Camera: {
        "Main Camera": "200MP, f/1.7, OIS",
        "Ultrawide": "12MP, f/2.2",
        "Telephoto": "50MP, 5x optical, OIS",
        "Front Camera": "12MP, f/2.2",
        "Video Recording": "8K@30fps, 4K@120fps",
        "Night Mode": "Nightography"
      },
      Battery: {
        "Capacity": "5000mAh",
        "Charging Speed": "45W",
        "Wireless Charging": "15W",
        "Video Playback": "26 hours",
        "Gaming Time": "11-13 hours"
      }
    },
    performanceScores: {
      overall: 94,
      gaming: 96,
      productivity: 97,
      battery: 92,
      camera: 98
    }
  },
  {
    id: "xiaomi-14-ultra",
    name: "Xiaomi 14 Ultra",
    brand: "Xiaomi",
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=200&h=200&fit=crop",
    price: "PKR 275,000 - PKR 285,000",
    priceRange: {
      min: 275000,
      max: 285000
    },
    priceNumeric: 280000,
    originalPrice: "PKR 299,999",
    rating: 4.6,
    reviews: 2847,
    category: "smartphone",
    highlights: ["Leica cameras", "120W charging", "2K display"],
    pros: ["Exceptional camera versatility", "Ultra-fast charging", "Premium design", "Great value"],
    cons: ["MIUI bloatware", "Average software updates", "Heavy device"],
    marketShare: 24.8,
    availability: [
      { name: "iSolutions", price: "PKR 275,000", url: "https://isolutions.pk", verified: true },
      { name: "Redex", price: "PKR 278,000", url: "https://redex.pk", verified: true },
      { name: "MacMechanic", price: "PKR 280,000", url: "https://macmechanic.pk", verified: true },
      { name: "Telemart", price: "PKR 285,000", url: "https://telemart.pk", verified: false },
      { name: "Daraz", price: "PKR 285,000", url: "https://daraz.pk", verified: false }
    ],
    specs: {
      Display: {
        "Screen Size": "6.73\"",
        "Resolution": "3200×1440",
        "Technology": "LTPO AMOLED",
        "Refresh Rate": "120Hz",
        "Peak Brightness": "3000 nits",
        "Protection": "Xiaomi Shield Glass"
      },
      Performance: {
        "Processor": "Snapdragon 8 Gen 3 (4nm)",
        "CPU Cores": "8-core",
        "GPU": "Adreno 750",
        "RAM": "16GB",
        "Storage": "512GB",
        "Benchmark Score": "1,580,000"
      },
      Camera: {
        "Main Camera": "50MP Leica, f/1.6, OIS",
        "Ultrawide": "50MP, f/1.8",
        "Telephoto": "50MP, 3.2x + 50MP, 5x",
        "Front Camera": "32MP, f/2.0",
        "Video Recording": "8K@24fps, 4K@60fps",
        "Night Mode": "Leica Night Mode"
      },
      Battery: {
        "Capacity": "5300mAh",
        "Charging Speed": "120W",
        "Wireless Charging": "80W",
        "Video Playback": "24 hours",
        "Gaming Time": "12-14 hours"
      }
    },
    performanceScores: {
      overall: 93,
      gaming: 95,
      productivity: 92,
      battery: 95,
      camera: 96
    }
  },
  {
    id: "macbook-air-m3",
    name: "MacBook Air M3",
    brand: "Apple",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=200&h=200&fit=crop",
    price: "PKR 320,000 - PKR 330,000",
    priceRange: {
      min: 320000,
      max: 330000
    },
    priceNumeric: 325000,
    originalPrice: "PKR 349,999",
    rating: 4.9,
    reviews: 1923,
    category: "laptop",
    highlights: ["M3 chip", "15hr battery", "Fanless design"],
    pros: ["Incredible performance", "All-day battery", "Silent operation", "Beautiful display"],
    cons: ["Only 8GB base RAM", "Limited ports", "No SD card slot"],
    marketShare: 28.4,
    availability: [
      { name: "iSolutions", price: "PKR 320,000", url: "https://isolutions.pk", verified: true },
      { name: "Redex", price: "PKR 323,000", url: "https://redex.pk", verified: true },
      { name: "MacMechanic", price: "PKR 325,000", url: "https://macmechanic.pk", verified: true },
      { name: "Telemart", price: "PKR 330,000", url: "https://telemart.pk", verified: false },
      { name: "Daraz", price: "PKR 330,000", url: "https://daraz.pk", verified: false }
    ],
    specs: {
      Display: {
        "Screen Size": "13.6\"",
        "Resolution": "2560×1664",
        "Technology": "IPS LCD",
        "Refresh Rate": "60Hz",
        "Color Gamut": "P3 wide color",
        "Brightness": "500 nits"
      },
      Performance: {
        "Processor": "Apple M3 (3nm)",
        "CPU Cores": "8-core",
        "GPU": "10-core",
        "RAM": "16GB",
        "Storage": "512GB",
        "Benchmark Score": "11,500 / 14,200"
      },
      Battery: {
        "Capacity": "52.6Wh",
        "Charging": "30W USB-C",
        "Battery Life": "15-18 hours",
        "Video Playback": "18 hours",
        "Fast Charging": "50% in 30 minutes"
      }
    },
    performanceScores: {
      overall: 95,
      gaming: 78,
      productivity: 98,
      battery: 98
    }
  },
  {
    id: "lenovo-legion-5-pro",
    name: "Lenovo Legion 5 Pro",
    brand: "Lenovo",
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=200&h=200&fit=crop",
    price: "PKR 285,000 - PKR 295,000",
    priceRange: {
      min: 285000,
      max: 295000
    },
    priceNumeric: 290000,
    originalPrice: "PKR 319,999",
    rating: 4.5,
    reviews: 1432,
    category: "laptop",
    highlights: ["RTX 4060", "165Hz display", "RGB keyboard"],
    pros: ["Excellent gaming performance", "High refresh display", "Good cooling", "Competitive price"],
    cons: ["Heavy and bulky", "Average battery", "Loud fans under load"],
    marketShare: 19.2,
    availability: [
      { name: "iSolutions", price: "PKR 285,000", url: "https://isolutions.pk", verified: true },
      { name: "Redex", price: "PKR 288,000", url: "https://redex.pk", verified: true },
      { name: "MacMechanic", price: "PKR 290,000", url: "https://macmechanic.pk", verified: true },
      { name: "Telemart", price: "PKR 295,000", url: "https://telemart.pk", verified: false },
      { name: "Daraz", price: "PKR 295,000", url: "https://daraz.pk", verified: false }
    ],
    specs: {
      Display: {
        "Screen Size": "16\"",
        "Resolution": "2560×1600",
        "Technology": "IPS",
        "Refresh Rate": "165Hz",
        "Color Gamut": "100% sRGB",
        "Brightness": "500 nits"
      },
      Performance: {
        "Processor": "AMD Ryzen 7 7745HX",
        "CPU Cores": "8-core, 16-thread",
        "GPU": "NVIDIA RTX 4060 8GB",
        "RAM": "16GB",
        "Storage": "1TB",
        "Benchmark Score": "12,800"
      },
      Battery: {
        "Capacity": "80Wh",
        "Charging": "300W adapter",
        "Battery Life": "6-7 hours",
        "Gaming Time": "2-3 hours",
        "Fast Charging": "80% in 1 hour"
      }
    },
    performanceScores: {
      overall: 88,
      gaming: 92,
      productivity: 86,
      battery: 70
    }
  },
  {
    id: "dell-xps-15",
    name: "Dell XPS 15 9530",
    brand: "Dell",
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=200&h=200&fit=crop",
    price: "PKR 415,000 - PKR 425,000",
    priceRange: {
      min: 415000,
      max: 425000
    },
    priceNumeric: 420000,
    originalPrice: "PKR 449,999",
    rating: 4.7,
    reviews: 987,
    category: "laptop",
    highlights: ["OLED display", "RTX 4050", "Premium build"],
    pros: ["Stunning OLED screen", "Premium design", "Good performance", "Excellent trackpad"],
    cons: ["Expensive", "Webcam placement", "Limited ports"],
    marketShare: 11.6,
    availability: [
      { name: "iSolutions", price: "PKR 415,000", url: "https://isolutions.pk", verified: true },
      { name: "Redex", price: "PKR 418,000", url: "https://redex.pk", verified: true },
      { name: "MacMechanic", price: "PKR 420,000", url: "https://macmechanic.pk", verified: true },
      { name: "Telemart", price: "PKR 425,000", url: "https://telemart.pk", verified: false },
      { name: "Daraz", price: "PKR 425,000", url: "https://daraz.pk", verified: false }
    ],
    specs: {
      Display: {
        "Screen Size": "15.6\"",
        "Resolution": "3456×2160",
        "Technology": "OLED",
        "Refresh Rate": "60Hz",
        "Color Gamut": "100% DCI-P3",
        "Brightness": "400 nits"
      },
      Performance: {
        "Processor": "Intel Core i7-13700H",
        "CPU Cores": "14-core",
        "GPU": "NVIDIA RTX 4050 6GB",
        "RAM": "32GB",
        "Storage": "1TB",
        "Benchmark Score": "16,200"
      },
      Battery: {
        "Capacity": "86Wh",
        "Charging": "130W USB-C",
        "Battery Life": "8-10 hours",
        "Video Playback": "12 hours",
        "Fast Charging": "80% in 1 hour"
      }
    },
    performanceScores: {
      overall: 92,
      gaming: 85,
      productivity: 94,
      battery: 88
    }
  }
];

const categories = [
  { id: "all", label: "All", icon: BarChart3 },
  { id: "smartphone", label: "Phones", icon: Smartphone },
  { id: "laptop", label: "Laptops", icon: Laptop },
  { id: "accessories", label: "Accessories", icon: Headphones },
  { id: "audio", label: "Audio", icon: MonitorSpeaker }
];

// Layman translations for spec names
const laymanTranslations: { [key: string]: { simple: string; tooltip: string } } = {
  "Screen Size": { simple: "Display Size", tooltip: "How big the screen is" },
  "Resolution": { simple: "Picture Sharpness", tooltip: "Higher numbers = sharper display" },
  "Technology": { simple: "Screen Type", tooltip: "The display technology used" },
  "Refresh Rate": { simple: "Smoothness", tooltip: "Higher Hz = smoother scrolling & gaming" },
  "Peak Brightness": { simple: "Outdoor Visibility", tooltip: "How bright the screen gets in sunlight" },
  "Protection": { simple: "Scratch Protection", tooltip: "Protection against drops & scratches" },
  "Processor": { simple: "Brain/Speed", tooltip: "The main chip that powers the device" },
  "CPU Cores": { simple: "Processing Power", tooltip: "More cores = better multitasking" },
  "GPU": { simple: "Graphics Chip", tooltip: "Handles games and visual tasks" },
  "RAM": { simple: "Multitasking Memory", tooltip: "More RAM = run more apps smoothly" },
  "Storage": { simple: "Storage Space", tooltip: "How much you can store (apps, photos, videos)" },
  "Benchmark Score": { simple: "Speed Score", tooltip: "Overall performance rating (higher is better)" },
  "Main Camera": { simple: "Primary Camera", tooltip: "Main back camera for photos" },
  "Ultrawide": { simple: "Wide Angle Camera", tooltip: "Captures wider scenes" },
  "Telephoto": { simple: "Zoom Camera", tooltip: "For zooming in on distant subjects" },
  "Front Camera": { simple: "Selfie Camera", tooltip: "Front-facing camera for selfies & video calls" },
  "Video Recording": { simple: "Video Quality", tooltip: "Maximum video quality you can record" },
  "Night Mode": { simple: "Low Light Photos", tooltip: "Takes better photos in dark conditions" },
  "Capacity": { simple: "Battery Size", tooltip: "Bigger battery = longer usage time" },
  "Charging Speed": { simple: "Fast Charging", tooltip: "How quickly the battery charges" },
  "Wireless Charging": { simple: "Wireless Power", tooltip: "Charge without cables" },
  "Video Playback": { simple: "Video Hours", tooltip: "Hours of continuous video watching" },
  "Gaming Time": { simple: "Gaming Hours", tooltip: "Hours of continuous gaming" },
  "Battery Life": { simple: "Usage Time", tooltip: "How long it lasts on a single charge" }
};

interface EnhancedSpecsheetProps {
  onNavigate?: (view: string, data?: any) => void;
}

export function EnhancedSpecsheet({ onNavigate }: EnhancedSpecsheetProps = {}) {
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([pakistaniProducts[0], pakistaniProducts[1]]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showProductPicker, setShowProductPicker] = useState(false);
  const [easyLanguage, setEasyLanguage] = useState(false);
  const [showStickyHeader, setShowStickyHeader] = useState(false);
  const { addToast } = useToast();
  const productCardsRef = useRef<HTMLDivElement>(null);

  // Scroll detection for sticky header
  useEffect(() => {
    const handleScroll = () => {
      if (productCardsRef.current) {
        const rect = productCardsRef.current.getBoundingClientRect();
        // Show sticky header when product cards scroll past the top
        setShowStickyHeader(rect.bottom < 60);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const removeProduct = (productId: string) => {
    if (selectedProducts.length <= 1) {
      addToast({
        type: "error",
        title: "Cannot remove",
        description: "At least one product must be selected"
      });
      return;
    }
    
    setSelectedProducts(prev => prev.filter(p => p.id !== productId));
    
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
    
    addToast({
      type: "success",
      title: "Product removed",
      description: "Removed from comparison"
    });
  };

  const addProduct = (product: Product) => {
    if (selectedProducts.length < 3 && !selectedProducts.find(p => p.id === product.id)) {
      setSelectedProducts(prev => [...prev, product]);
      setShowProductPicker(false);
      setSearchTerm("");
      
      if (navigator.vibrate) {
        navigator.vibrate(15);
      }
      
      addToast({
        type: "success",
        title: "Product added",
        description: `${product.name} added to comparison`
      });
    } else if (selectedProducts.length >= 3) {
      addToast({
        type: "error",
        title: "Comparison limit",
        description: "Maximum 3 products can be compared"
      });
    }
  };

  const replaceProduct = (oldId: string, newProduct: Product) => {
    setSelectedProducts(prev => prev.map(p => p.id === oldId ? newProduct : p));
    setShowProductPicker(false);
    setSearchTerm("");
    
    addToast({
      type: "success",
      title: "Product replaced",
      description: `Switched to ${newProduct.name}`
    });
  };

  const shareComparison = () => {
    addToast({
      type: "success",
      title: "Comparison shared",
      description: "Link copied to clipboard"
    });
  };

  const filteredProducts = pakistaniProducts.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    const notSelected = !selectedProducts.find(sp => sp.id === p.id);
    
    return matchesSearch && matchesCategory && notSelected;
  });

  // Helper to get the winning product for a spec
  const getWinner = (category: string, spec: string): string | null => {
    if (selectedProducts.length < 2) return null;
    
    const values = selectedProducts.map(p => {
      const value = p.specs[category]?.[spec];
      if (typeof value === "string") {
        const numMatch = value.match(/(\d+(?:\.\d+)?)/);
        return numMatch ? parseFloat(numMatch[1]) : 0;
      }
      return typeof value === "number" ? value : 0;
    });
    
    const maxValue = Math.max(...values);
    const maxIndex = values.indexOf(maxValue);
    
    // Only mark as winner if there's a clear difference
    if (maxValue === 0 || values.filter(v => v === maxValue).length > 1) return null;
    
    return maxIndex >= 0 ? selectedProducts[maxIndex].id : null;
  };

  // Get AI summary based on comparison
  const getAISummary = () => {
    if (selectedProducts.length < 2) return "";
    
    const p1 = selectedProducts[0];
    const p2 = selectedProducts[1];
    
    let summary = "";
    
    if (p1.performanceScores && p2.performanceScores) {
      if (p1.performanceScores.battery > p2.performanceScores.battery) {
        summary += `${p1.name} has better battery life. `;
      } else if (p2.performanceScores.battery > p1.performanceScores.battery) {
        summary += `${p2.name} has better battery life. `;
      }
      
      if (p1.performanceScores.camera && p2.performanceScores.camera) {
        if (p1.performanceScores.camera > p2.performanceScores.camera) {
          summary += `${p1.name} has a superior camera system. `;
        } else if (p2.performanceScores.camera > p1.performanceScores.camera) {
          summary += `${p2.name} has a superior camera system. `;
        }
      }
      
      if (p1.performanceScores.gaming > p2.performanceScores.gaming) {
        summary += `${p1.name} is better for gaming. `;
      } else if (p2.performanceScores.gaming > p1.performanceScores.gaming) {
        summary += `${p2.name} is better for gaming. `;
      }
    }
    
    if (p1.priceNumeric < p2.priceNumeric) {
      summary += `${p1.name} is more affordable at ${p1.price}.`;
    } else if (p2.priceNumeric < p1.priceNumeric) {
      summary += `${p2.name} is more affordable at ${p2.price}.`;
    }
    
    return summary || "Both products are very similar in specs. Choose based on brand preference and price.";
  };

  const getSpecLabel = (spec: string) => {
    if (!easyLanguage) return spec;
    return laymanTranslations[spec]?.simple || spec;
  };

  const getSpecTooltip = (spec: string) => {
    if (!easyLanguage) return "";
    return laymanTranslations[spec]?.tooltip || "";
  };

  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 pt-4 space-y-4">
        {/* Spec Translator Toggle */}
        <div className="flex items-center justify-between gap-3 p-3 rounded-xl glass-card border border-border">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className={easyLanguage ? "text-primary" : "text-gray-400"} />
            <div>
              <span className={`text-sm font-medium block transition-all ${easyLanguage ? 'text-foreground' : 'text-gray-300'}`}>
                Spec Translator
              </span>
              <span className={`text-xs transition-all ${easyLanguage ? 'text-primary' : 'text-gray-500'}`}>
                {easyLanguage ? '"RAM" → "Multitasking Memory"' : 'Technical terms'}
              </span>
            </div>
          </div>
          <Switch 
            checked={easyLanguage} 
            onCheckedChange={(checked) => {
              setEasyLanguage(checked);
              addToast({
                type: "success",
                title: checked ? "Spec Translator enabled" : "Spec Translator disabled",
                description: checked ? "Technical terms translated to plain English" : "Showing technical specifications"
              });
            }}
          />
        </div>

        {/* Product Comparison Cards - Full Width Stacked */}
        <div className="space-y-4 mb-6" ref={productCardsRef}>
          {selectedProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onNavigate?.('device-detail', { product })}
              className="cursor-pointer"
            >
              <Card className="glass-card border border-border p-4 relative overflow-hidden hover:border-primary/30 transition-colors">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeProduct(product.id);
                  }}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center text-foreground-tertiary hover:text-foreground hover:bg-muted transition-colors z-10"
                >
                  <X size={16} />
                </button>

                <div className="flex items-start justify-between gap-4">
                  {/* Left side - Product info */}
                  <div className="flex-1 min-w-0">
                    {/* Brand with logo */}
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-5 h-5 rounded bg-muted flex items-center justify-center text-xs font-bold text-foreground-secondary">
                        {product.brand.charAt(0)}
                      </div>
                      <span className="text-xs font-medium text-foreground-secondary uppercase tracking-wide">
                        {product.brand}
                      </span>
                    </div>

                    {/* Product name */}
                    <h3 className="font-medium text-foreground mb-3">{product.name}</h3>
                    
                    {/* Price */}
                    <div className="mb-3">
                      <span className="font-bold text-foreground text-lg">{product.price}</span>
                      {product.originalPrice && (
                        <span className="text-sm text-foreground-tertiary line-through ml-2">
                          {product.originalPrice}
                        </span>
                      )}
                    </div>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-1">
                      <Star size={14} className="fill-yellow-500 text-yellow-500" />
                      <span className="text-sm font-medium text-foreground">{product.rating}</span>
                      <span className="text-xs text-foreground-tertiary ml-1">({product.reviews} reviews)</span>
                    </div>
                  </div>

                  {/* Right side - Product image */}
                  <div className="relative shrink-0">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-32 h-32 object-cover rounded-lg" 
                    />
                    <Badge 
                      className="absolute bottom-2 left-2 bg-background/90 backdrop-blur-sm text-foreground text-xs border border-border"
                    >
                      {product.category}
                    </Badge>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          {/* Add Device Card - Full Width */}
          {selectedProducts.length < 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card 
                className="glass-card border-2 border-dashed border-border hover:border-primary/50 p-6 cursor-pointer transition-colors"
                onClick={() => setShowProductPicker(true)}
              >
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Plus size={24} className="text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground mb-1">Add Another Device</p>
                    <p className="text-sm text-foreground-tertiary">Compare up to 3 products side-by-side</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </div>

        {/* AI Summary Section */}
        {selectedProducts.length >= 2 && (
          <Card className="glass-card border border-primary/20 p-4 mb-6 bg-gradient-to-br from-primary/5 to-purple-500/5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Sparkles size={18} className="text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-foreground mb-2">
                  {easyLanguage ? "Which One Should You Buy?" : "AI Comparison Summary"}
                </h3>
                <p className="text-sm text-foreground-secondary leading-relaxed">
                  {getAISummary()}
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Easy Language Indicator - Floating */}
        <AnimatePresence>
          {easyLanguage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-4 p-3 rounded-xl bg-primary/10 border border-primary/30 flex items-center gap-2"
            >
              <Sparkles size={14} className="text-primary" />
              <span className="text-xs font-medium text-primary">Spec Translator Active - Technical terms translated to plain English</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sticky Product Names Header */}
        <AnimatePresence>
          {showStickyHeader && selectedProducts.length > 0 && (
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              className="fixed top-0 left-0 right-0 z-40 px-4 py-3 backdrop-blur-xl border-b border-border/50"
              style={{
                background: 'linear-gradient(-126deg, rgba(10, 10, 10, 0.95) 0%, rgba(20, 20, 20, 0.95) 100%)',
              }}
            >
              <div className={`grid gap-2 max-w-full ${selectedProducts.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
                {selectedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-white/10"
                    style={{
                      background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
                    }}
                  >
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-8 h-8 rounded object-cover shrink-0" 
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-foreground truncate">
                        {product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {product.brand}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Spec Comparison Table */}
        {selectedProducts.length > 0 && (
          <div className="space-y-4">
            {Object.keys(selectedProducts[0].specs).map((category) => (
              <Card key={category} className="glass-card border border-border overflow-hidden">
                <div className="bg-muted/50 p-3 border-b border-border flex items-center gap-2">
                  {category === "Display" && <Monitor size={16} className="text-foreground-secondary" />}
                  {category === "Performance" && <Cpu size={16} className="text-foreground-secondary" />}
                  {category === "Camera" && <Camera size={16} className="text-foreground-secondary" />}
                  {category === "Battery" && <Battery size={16} className="text-foreground-secondary" />}
                  <h3 className="font-medium text-foreground">{category}</h3>
                </div>

                <div className="divide-y divide-border/50">
                  {Object.keys(selectedProducts[0].specs[category]).map((spec) => {
                    const winner = getWinner(category, spec);
                    const specLabel = getSpecLabel(spec);
                    const specTooltip = getSpecTooltip(spec);
                    
                    return (
                      <div key={spec} className="hover:bg-muted/20 transition-colors">
                        <div className="p-3 bg-muted/30">
                          <span className={`text-sm ${easyLanguage ? 'font-semibold' : 'font-medium'} text-foreground`}>
                            {specLabel}
                          </span>
                          {specTooltip && (
                            <p className="text-xs text-foreground-tertiary mt-1 italic">
                              {specTooltip}
                            </p>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3">
                          {selectedProducts.map((product, idx) => {
                            const isWinner = winner === product.id;
                            const value = product.specs[category][spec] || "N/A";
                            
                            return (
                              <div 
                                key={product.id}
                                className={`p-3 border-r last:border-r-0 border-border/50 transition-all ${
                                  isWinner 
                                    ? 'bg-green-50 dark:bg-green-900/20' 
                                    : ''
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span className={`text-sm ${isWinner ? 'font-bold text-foreground' : 'text-foreground-secondary'}`}>
                                    {value}
                                  </span>
                                  {isWinner && (
                                    <Badge className="bg-green-600 dark:bg-green-700 text-white text-xs ml-2 flex items-center gap-1">
                                      <Check size={10} />
                                      Best
                                    </Badge>
                                  )}
                                </div>
                                <p className="text-xs text-foreground-tertiary mt-1 md:hidden">
                                  {product.brand}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Performance Scores */}
        {selectedProducts.length > 0 && selectedProducts[0].performanceScores && (
          <Card className="glass-card border border-border p-4 mt-6">
            <h3 className="font-medium text-foreground mb-4">Performance Scores</h3>
            <div className="space-y-4">
              {Object.entries(selectedProducts[0].performanceScores).map(([metric, _]) => (
                <div key={metric}>
                  <p className="text-sm font-medium capitalize mb-2 text-foreground">{metric}</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {selectedProducts.map((product) => {
                      const score = product.performanceScores?.[metric as keyof typeof product.performanceScores] || 0;
                      const isHighest = selectedProducts.every(p => 
                        (p.performanceScores?.[metric as keyof typeof p.performanceScores] || 0) <= score
                      );
                      
                      return (
                        <div key={product.id} className="text-center">
                          <div className={`text-lg font-bold rounded-lg p-3 ${
                            score >= 90 
                              ? 'text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30' 
                              : score >= 80 
                              ? 'text-yellow-700 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30' 
                              : 'text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/30'
                          } ${isHighest ? 'ring-2 ring-green-500' : ''}`}>
                            {score}/100
                          </div>
                          <p className="text-xs text-foreground-tertiary mt-2">{product.brand}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Product Picker Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showProductPicker}
        onClose={() => {
          setShowProductPicker(false);
          setSearchTerm("");
        }}
        title="Add Product to Compare"
      >
        <div className="space-y-4 pb-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 border-border bg-input-background"
              autoFocus
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className={`whitespace-nowrap shrink-0 ${
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "border-border/50 text-muted-foreground"
                  }`}
                >
                  <Icon size={14} className="mr-2" />
                  {category.label}
                </Button>
              );
            })}
          </div>

          {/* Products List */}
          <div className="space-y-3 max-h-[400px] overflow-y-auto">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-8 text-foreground-tertiary">
                <p className="text-sm">No products found</p>
              </div>
            ) : (
              filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 p-3 rounded-lg glass-card border border-border hover:border-primary/30 cursor-pointer transition-all"
                  onClick={() => addProduct(product)}
                >
                  <img src={product.image} alt={product.name} className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground truncate">{product.name}</h4>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                      <span>{product.brand}</span>
                      <span>•</span>
                      <span className="font-medium text-foreground">{product.price}</span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <Star size={10} className="text-yellow-500 fill-current" />
                      <span className="text-xs text-foreground-secondary">{product.rating}</span>
                      <span className="text-xs text-foreground-tertiary">({product.reviews})</span>
                    </div>
                  </div>
                  <Plus size={18} className="text-primary shrink-0" />
                </motion.div>
              ))
            )}
          </div>
        </div>
      </MobileBottomSheet>
    </div>
  );
}