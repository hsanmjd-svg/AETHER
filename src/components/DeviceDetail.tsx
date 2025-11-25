import { ArrowLeft, Star, Share2, Bookmark, Bot, MessageSquare, ExternalLink, ShieldCheck, Sparkles, Monitor, Cpu, Camera, Battery, Check, ChevronRight } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Switch } from "./ui/switch";
import { useToast } from "./MobileToast";

interface Product {
  id: string;
  name: string;
  brand: string;
  image: string;
  price: string;
  priceRange: {
    min: number;
    max: number;
  };
  priceNumeric: number;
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

interface DeviceDetailProps {
  product: Product;
  onNavigate?: (view: string, data?: any) => void;
}

export function DeviceDetail({ product, onNavigate }: DeviceDetailProps) {
  const [easyLanguage, setEasyLanguage] = useState(false);
  const [saved, setSaved] = useState(false);
  const { addToast } = useToast();

  const getSpecLabel = (spec: string) => {
    if (!easyLanguage) return spec;
    return laymanTranslations[spec]?.simple || spec;
  };

  const getSpecTooltip = (spec: string) => {
    if (!easyLanguage) return "";
    return laymanTranslations[spec]?.tooltip || "";
  };

  const handleSave = () => {
    setSaved(!saved);
    addToast({
      type: "success",
      title: saved ? "Removed from saved" : "Saved",
      description: saved ? `${product.name} removed` : `${product.name} saved`
    });
  };

  const handleAskAI = () => {
    addToast({
      type: "success",
      title: "Opening AI Chat",
      description: `Ask anything about ${product.name}`
    });
    onNavigate?.('ai', { product });
  };

  const handleSearchCommunity = () => {
    onNavigate?.('community-search', { product });
  };

  const handleShare = () => {
    addToast({
      type: "success",
      title: "Link copied",
      description: "Device link copied to clipboard"
    });
  };

  return (
    <div className="min-h-screen pb-24">
      <div className="px-4 pt-4 space-y-4">
        {/* Product Hero Card */}
        <Card className="glass-card border border-border p-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-6 h-6 rounded bg-muted flex items-center justify-center text-sm font-bold text-foreground-secondary">
              {product.brand.charAt(0)}
            </div>
            <span className="text-sm font-medium text-foreground-secondary uppercase tracking-wide">
              {product.brand}
            </span>
            <Badge className="ml-auto bg-primary/10 text-primary border-primary/20">
              {product.category}
            </Badge>
          </div>

          <div className="flex gap-6 mb-6">
            <div className="relative shrink-0">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-32 h-32 object-cover rounded-xl" 
              />
            </div>

            <div className="flex-1 min-w-0">
              <h2 className="font-medium text-foreground text-xl mb-3">{product.name}</h2>
              
              <div className="mb-3">
                <span className="font-bold text-foreground text-2xl">{product.price}</span>
                {product.originalPrice && (
                  <span className="text-sm text-foreground-tertiary line-through ml-2">
                    {product.originalPrice}
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star size={16} className="fill-yellow-500 text-yellow-500" />
                  <span className="font-medium text-foreground">{product.rating}</span>
                </div>
                <span className="text-sm text-foreground-tertiary">({product.reviews} reviews)</span>
              </div>
            </div>
          </div>

          {/* Highlights */}
          <div className="flex flex-wrap gap-2">
            {product.highlights.map((highlight, index) => (
              <Badge key={index} variant="outline" className="border-border text-foreground-secondary">
                {highlight}
              </Badge>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Card 
            className="glass-card border border-border p-4 cursor-pointer hover:border-primary/30 transition-colors"
            onClick={handleAskAI}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Bot size={18} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">Ask AI</p>
              </div>
              <ChevronRight size={16} className="text-foreground-tertiary" />
            </div>
          </Card>

          <Card 
            className="glass-card border border-border p-4 cursor-pointer hover:border-primary/30 transition-colors"
            onClick={handleSearchCommunity}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MessageSquare size={18} className="text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">Ask Community</p>
              </div>
              <ChevronRight size={16} className="text-foreground-tertiary" />
            </div>
          </Card>
        </div>

        {/* Where to Buy */}
        <Card className="glass-card border border-border p-4">
          <h3 className="font-medium text-foreground mb-3 flex items-center gap-2">
            <ExternalLink size={16} className="text-foreground-secondary" />
            Where to Buy
          </h3>
          <div className="space-y-2">
            {product.availability.map((store, index) => (
              <div 
                key={index} 
                className="flex items-center justify-between p-3 rounded-lg glass-card border border-border hover:border-primary/30 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-foreground">{store.name}</span>
                      {store.verified && (
                        <ShieldCheck size={14} className="text-primary" />
                      )}
                    </div>
                    <span className="text-xs text-foreground-tertiary">
                      {store.verified ? "Verified seller" : "Marketplace"}
                    </span>
                  </div>
                </div>
                <span className="font-bold text-foreground">{store.price}</span>
              </div>
            ))}
          </div>
        </Card>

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

        {/* Easy Language Indicator */}
        <AnimatePresence>
          {easyLanguage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-3 rounded-xl bg-primary/10 border border-primary/30 flex items-center gap-2"
            >
              <Sparkles size={14} className="text-primary" />
              <span className="text-xs font-medium text-primary">Spec Translator Active - Technical terms translated to plain English</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Performance Scores */}
        {product.performanceScores && (
          <Card className="glass-card border border-border p-4">
            <h3 className="font-medium text-foreground mb-4">Performance Scores</h3>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(product.performanceScores).map(([metric, score]) => (
                <div key={metric} className="text-center">
                  <div className={`text-2xl font-bold rounded-lg p-4 ${
                    score >= 90 
                      ? 'text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30' 
                      : score >= 80 
                      ? 'text-yellow-700 dark:text-yellow-400 bg-yellow-100 dark:bg-yellow-900/30' 
                      : 'text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-900/30'
                  }`}>
                    {score}/100
                  </div>
                  <p className="text-xs font-medium text-foreground capitalize mt-2">{metric}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Technical Specifications */}
        <div className="space-y-4">
          <h3 className="font-medium text-foreground">Technical Specifications</h3>
          {Object.keys(product.specs).map((category) => (
            <Card key={category} className="glass-card border border-border overflow-hidden">
              <div className="bg-muted/50 p-3 border-b border-border flex items-center gap-2">
                {category === "Display" && <Monitor size={16} className="text-foreground-secondary" />}
                {category === "Performance" && <Cpu size={16} className="text-foreground-secondary" />}
                {category === "Camera" && <Camera size={16} className="text-foreground-secondary" />}
                {category === "Battery" && <Battery size={16} className="text-foreground-secondary" />}
                <h4 className="font-medium text-foreground">{category}</h4>
              </div>

              <div className="divide-y divide-border/50">
                {Object.keys(product.specs[category]).map((spec) => {
                  const specLabel = getSpecLabel(spec);
                  const specTooltip = getSpecTooltip(spec);
                  const value = product.specs[category][spec];
                  
                  return (
                    <div key={spec} className="p-3 hover:bg-muted/20 transition-colors">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <span className={`text-sm ${easyLanguage ? 'font-semibold' : 'font-medium'} text-foreground block`}>
                            {specLabel}
                          </span>
                          {specTooltip && (
                            <p className="text-xs text-foreground-tertiary mt-1 italic">
                              {specTooltip}
                            </p>
                          )}
                        </div>
                        <span className="text-sm font-medium text-foreground-secondary text-right">
                          {value}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          ))}
        </div>

        {/* Pros & Cons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="glass-card border border-border p-4">
            <h4 className="font-medium text-green-600 dark:text-green-400 mb-3 flex items-center gap-2">
              <Check size={16} />
              Pros
            </h4>
            <ul className="space-y-2">
              {product.pros.map((pro, index) => (
                <li key={index} className="text-sm text-foreground-secondary flex items-start gap-2">
                  <span className="text-green-600 dark:text-green-400 mt-0.5">•</span>
                  <span>{pro}</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="glass-card border border-border p-4">
            <h4 className="font-medium text-red-600 dark:text-red-400 mb-3 flex items-center gap-2">
              <div className="w-4 h-4 flex items-center justify-center">×</div>
              Cons
            </h4>
            <ul className="space-y-2">
              {product.cons.map((con, index) => (
                <li key={index} className="text-sm text-foreground-secondary flex items-start gap-2">
                  <span className="text-red-600 dark:text-red-400 mt-0.5">•</span>
                  <span>{con}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </div>
  );
}