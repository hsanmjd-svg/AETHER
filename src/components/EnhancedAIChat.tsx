import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Zap, 
  TrendingUp, 
  MapPin, 
  DollarSign, 
  Star, 
  Send, 
  Mic, 
  MicOff, 
  User, 
  Bot, 
  Clock 
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { MobileBottomSheet } from "./MobileBottomSheet";
import { useToast } from "./MobileToast";
import geminiLogo from "figma:asset/f99f8276e6315073204aff1fa020274ba089e731.png";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: string;
  suggestions?: string[];
  type?: "text" | "product" | "comparison" | "location";
  metadata?: {
    products?: Product[];
    location?: string;
    priceRange?: string;
  };
}

interface Product {
  id: string;
  name: string;
  price: string;
  rating: number;
  image: string;
  availability: "In Stock" | "Limited" | "Out of Stock";
  store: string;
}

const quickActions = [
  { icon: Sparkles, label: "Best phone under ₨80,000", query: "What's the best smartphone under ₨80,000 in Karachi?", category: "phones" },
  { icon: Zap, label: "Gaming laptop advice", query: "Best gaming laptop under ₨1,50,000 in Pakistan", category: "laptops" },
  { icon: TrendingUp, label: "Local deals", query: "Current tech deals in Karachi electronics markets", category: "deals" },
  { icon: MapPin, label: "Where to learn more", query: "Best places to research and learn about electronics in Karachi", category: "locations" },
  { icon: DollarSign, label: "Price comparison", query: "Compare iPhone 14 vs Samsung Galaxy S23 prices in Pakistan", category: "comparison" },
  { icon: Star, label: "User reviews", query: "What do Pakistani users say about Infinix Note 30 Pro?", category: "reviews" },
];

const conversationContext = {
  userPreferences: {
    budget: null as string | null,
    preferredBrands: [] as string[],
    location: "Karachi",
    previousQueries: [] as string[]
  },
  currentSession: {
    startTime: Date.now(),
    questionsAsked: 0,
    topicsDiscussed: [] as string[]
  }
};

export function EnhancedAIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      content: "السلام علیکم! I'm your AI tech advisor for Pakistan. I can help you find the best tech products available in Karachi, compare prices from local markets, give advice based on Pakistani conditions, and even help you find trusted sellers. I remember our conversation to give you better recommendations. How can I help you today?",
      sender: "ai",
      timestamp: "now",
      suggestions: [
        "Find best budget smartphone",
        "Compare gaming laptops", 
        "Local market prices",
        "Trusted sellers in my area"
      ]
    }
  ]);
  
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const [showProductSheet, setShowProductSheet] = useState(false);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { addToast } = useToast();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const sendMessage = async (content: string, quickAction?: any) => {
    if (!content.trim()) return;

    // Update conversation context
    conversationContext.userPreferences.previousQueries.push(content);
    conversationContext.currentSession.questionsAsked++;
    
    if (quickAction) {
      conversationContext.currentSession.topicsDiscussed.push(quickAction.category);
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: new Date().toLocaleTimeString("en-US", { 
        hour: "2-digit", 
        minute: "2-digit",
        hour12: true 
      })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);
    setShowQuickActions(false);

    // Haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }

    // Simulate AI response with realistic delay
    setTimeout(() => {
      const aiResponse = generateAdvancedAIResponse(content, quickAction);
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
      
      // Show products if response contains them
      if (aiResponse.metadata?.products && aiResponse.metadata.products.length > 0) {
        setSelectedProducts(aiResponse.metadata.products);
        setShowProductSheet(true);
      }
    }, 1500 + Math.random() * 1000);
  };

  const generateAdvancedAIResponse = (query: string, quickAction?: any): Message => {
    const lowerQuery = query.toLowerCase();
    let response = "";
    let type: Message["type"] = "text";
    let metadata: Message["metadata"] = {};
    let suggestions: string[] = [];

    // Context-aware responses based on conversation history
    const hasAskedAboutPhones = conversationContext.userPreferences.previousQueries.some(q => 
      q.toLowerCase().includes("phone") || q.toLowerCase().includes("mobile")
    );

    if (lowerQuery.includes("samsung") && lowerQuery.includes("infinix")) {
      type = "comparison";
      response = `Based on Pakistani market conditions and user feedback:\n\n**Samsung Galaxy A54 5G (₨85,000 - ₨92,000)**\n✅ Superior build quality & IP67 rating\n✅ 4 years OS updates guaranteed\n✅ Better camera consistency\n✅ Higher resale value (60-70% after 2 years)\n✅ Excellent after-sales service\n\n**Infinix Note 30 Pro (₨52,000 - ₨57,000)**\n✅ 68W fast charging vs Samsung's 25W\n✅ 256GB storage + 8GB RAM (13GB with extension)\n✅ Better price-to-performance ratio\n✅ Good for gaming with MediaTek Helio G99\n\n**For Karachi's climate:** Both handle heat well, but Samsung's thermal management is slightly better for heavy usage.\n\n**My recommendation:** Samsung if you prioritize longevity and resale, Infinix for immediate value and performance.`;
      
      metadata.products = [
        {
          id: "samsung-a54",
          name: "Samsung Galaxy A54 5G",
          price: "₨85,000 - ₨92,000",
          rating: 4.3,
          image: "phone1.jpg",
        },
        {
          id: "infinix-note30",
          name: "Infinix Note 30 Pro",
          price: "₨52,000 - ₨57,000", 
          rating: 4.1,
          image: "phone2.jpg",
        }
      ];
      
      suggestions = ["Show me detailed specs", "Where can I test these phones?", "What about warranty differences?", "Compare camera samples"];
    }
    
    else if (lowerQuery.includes("gaming laptop") && lowerQuery.includes("pakistan")) {
      type = "product";
      response = `Here are the best gaming laptops under ₨1,50,000 in Pakistan, tested for our climate:\n\n**🏆 ASUS TUF Gaming A15 (₨1,40,000)**\n• RTX 3050 4GB + Ryzen 5 5600H\n• Excellent cooling for Pakistan's heat\n• Available at: Computer Plaza, Hafeez Center\n\n**🥈 HP Pavilion Gaming (₨1,20,000)**\n• GTX 1650 4GB + Intel i5-11400H  \n• Good build quality, reliable after-sales\n• Available at: HP stores nationwide\n\n**🥉 Lenovo IdeaPad Gaming 3 (₨1,10,000)**\n• GTX 1650 + Ryzen 5 5600H\n• Best value for money\n• Available at: Lenovo authorized dealers\n\n**Pro Tips for Pakistan:**\n- Buy during Ramadan/Eid sales for 10-15% discounts\n- Always check warranty registration\n- Use laptop cooling pads in summer\n- Negotiate for free accessories`;
      
      metadata.products = [
        {
          id: "asus-tuf-a15",
          name: "ASUS TUF Gaming A15",
          price: "₨1,40,000",
          rating: 4.4,
          image: "laptop1.jpg", 
          availability: "Limited",
          store: "Computer Plaza"
        },
        {
          id: "hp-pavilion",
          name: "HP Pavilion Gaming",
          price: "₨1,20,000",
          rating: 4.2,
          image: "laptop2.jpg",
          availability: "In Stock", 
          store: "HP Store"
        },
        {
          id: "lenovo-ideapad",
          name: "Lenovo IdeaPad Gaming 3",
          price: "₨1,10,000",
          rating: 4.0,
          image: "laptop3.jpg",
          availability: "In Stock",
          store: "Lenovo Authorized Dealer"
        }
      ];
      
      suggestions = ["Check gaming performance", "Compare warranty options", "Find nearest store", "Financing options available?"];
    }
    
    else if (lowerQuery.includes("phone") && lowerQuery.includes("80000")) {
      type = "product";
      response = `Perfect budget range! Here are the top smartphones under ₨80,000 in Karachi:\n\n**🔥 Samsung Galaxy A54 5G (₨79,999)**\n• Best overall choice with 4 years updates\n• Excellent 50MP camera with OIS\n• IP67 water resistance\n• Available: All major stores\n\n**💪 Infinix Note 30 Pro (₨54,999)**\n• Best performance per rupee\n• 68W fast charging (0-100% in 45 mins)\n• 256GB storage + 13GB total RAM\n• Available: Mobile Mall, Saddar Electronics\n\n**📸 Tecno Camon 20 Pro (₨49,999)**\n• Excellent camera for social media\n• Good build quality for the price\n• Decent performance for daily use\n• Available: Tecno stores\n\n**Current market insights:**\n- Prices are stable this month\n- Best deals at Saddar Electronics\n- 0% installment plans available\n- All handle Karachi's heat well`;
      
      metadata.priceRange = "Under ₨80,000";
      metadata.location = "Karachi";
      
      suggestions = ["Show camera comparisons", "Which has better battery?", "Gaming performance test", "Where to get best price?"];
    }
    
    else if (lowerQuery.includes("deals") && lowerQuery.includes("karachi")) {
      type = "location";
      response = `🛍️ **Current Karachi Tech Deals (Updated Today)**\n\n**📱 Mobile Phones:**\n• 10-15% off at Saddar Electronics\n• Buy 2 get 1 accessory free at Mobile Mall\n• iPhone deals at iCenter (5% off)\n\n**💻 Laptops & Computers:**\n• Hafeez Center: HP & Dell 12% off\n• Computer Plaza: Gaming laptops special prices\n• Techno City: 0% markup installments\n\n**🎮 Gaming & Accessories:**\n• Electronics First: Gaming peripherals 20% off\n• Dolmen Mall: Console trade-in offers\n\n**💡 Pro Shopping Tips:**\n• Visit on weekdays for better negotiation\n• Compare at least 3 shops before buying\n• Always ask for official warranty\n• Payment via bank transfer = extra 2-3% discount`;
      
      metadata.location = "Karachi";
      
      suggestions = ["Show specific store locations", "Which area has best prices?", "Online vs offline deals", "Upcoming sale events"];
    }
    
    // Context-aware follow-up for repeat phone queries
    else if (hasAskedAboutPhones && (lowerQuery.includes("gaming") || lowerQuery.includes("performance"))) {
      response = `Since you're interested in phones for gaming, here are the best gaming phones in Pakistan:\n\n**Under ₨1,00,000:**\n• Poco F5 Pro (₨89,999) - Snapdragon 8+ Gen 1\n• OnePlus Nord 3 (₨94,999) - MediaTek 9000\n• Realme GT Neo 5 (₨85,999) - Snapdragon 8+ Gen 1\n\n**Gaming features to consider:**\n✅ High refresh rate display (90Hz+)\n✅ Good cooling system (important in Pakistani heat)\n✅ Large battery (5000mAh+)\n✅ Fast charging for gaming sessions\n\nBased on your previous questions, I'd recommend the Poco F5 Pro for best gaming performance in your budget range.`;
      
      suggestions = ["Compare gaming benchmarks", "Battery life during gaming", "Cooling performance test", "Best mobile games in Pakistan"];
    }
    
    else {
      // Default contextual response
      response = `I understand you're looking for tech advice! As your Pakistani tech advisor, I can help with:\n\n🔍 **Product Research & Comparison**\n📍 **Local Market Prices & Availability** \n🏪 **Trusted Seller Recommendations**\n️ **Pakistan Climate Considerations**\n💰 **Best Deals & Financing Options**\n⚡ **Performance Testing & Reviews**\n\nCould you tell me more about:\n• Your budget range in PKR?\n• Which city you're shopping in?\n• Specific product category?\n• Primary use case (work, gaming, photography)?`;
      
      suggestions = ["Find phones under ₨50,000", "Gaming laptop recommendations", "Best camera phones", "Local market deals"];
    }

    return {
      id: (Date.now() + 1).toString(),
      content: response,
      sender: "ai",
      timestamp: new Date().toLocaleTimeString("en-US", { 
        hour: "2-digit", 
        minute: "2-digit",
        hour12: true 
      }),
      suggestions,
      type,
      metadata
    };
  };

  const handleVoiceInput = () => {
    if (!isListening) {
      // Start voice recognition
      setIsListening(true);
      addToast({
        type: "info",
        title: "Listening...",
        description: "Speak your tech question in English or Urdu"
      });
      
      // Simulate voice input (in real app, integrate with Speech Recognition API)
      setTimeout(() => {
        setIsListening(false);
        setInputValue("Best gaming laptop under 150000 rupees");
        addToast({
          type: "success", 
          title: "Voice captured",
          description: "Tap send to get your answer"
        });
      }, 3000);
    } else {
      setIsListening(false);
      addToast({
        type: "info",
        title: "Voice input stopped",
        description: "You can try again anytime"
      });
    }
  };

  const clearConversation = () => {
    setMessages([messages[0]]); // Keep welcome message
    setShowQuickActions(true);
    conversationContext.userPreferences.previousQueries = [];
    conversationContext.currentSession.questionsAsked = 0;
    conversationContext.currentSession.topicsDiscussed = [];
    
    addToast({
      type: "success",
      title: "Conversation cleared",
      description: "Starting fresh conversation"
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20 px-4">
      {/* Enhanced Quick Actions */}
      <AnimatePresence>
        {showQuickActions && (
          <motion.div 
            className="px-5 py-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <h3 className="mb-4 text-foreground tracking-tight font-bold">Popular Questions</h3>
            <div className="flex flex-wrap gap-2">{quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <Badge
                      className="px-3 py-2 cursor-pointer hover:bg-primary/10 transition-all touch-feedback border border-border bg-card rounded-full elevation-1 flex items-center gap-2 text-xs"
                      onClick={() => sendMessage(action.query, action)}
                    >
                      <Icon size={14} className="text-primary" strokeWidth={2} />
                      <span className="text-card-foreground">{action.label}</span>
                    </Badge>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 scrollbar-hide">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-[85%] ${message.sender === "user" ? "order-2" : "order-1"}`}>
                <div className={`flex items-start gap-3 ${message.sender === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.sender === "user" 
                      ? "bg-primary text-primary-foreground" 
                      : "bg-gradient-to-br from-primary/20 to-primary/10 soft-glow"
                  }`}>
                    {message.sender === "user" ? <User size={16} /> : <Bot size={16} className="text-primary" />}
                  </div>
                  
                  <div className="space-y-2">
                    <Card className={`p-4 ${
                      message.sender === "user"
                        ? "bg-gradient-to-br from-card to-muted/50 border border-border soft-glow ml-8"
                        : "bg-gradient-to-br from-card to-muted/50 border border-border soft-glow"
                    }`}>
                      <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                      
                      {/* Product Quick View */}
                      {message.metadata?.products && message.metadata.products.length > 0 && (
                        <div className="mt-3 space-y-2">
                          {message.metadata.products.slice(0, 2).map((product) => (
                            <div key={product.id} className="bg-muted rounded-lg p-3 border border-border">
                              <div className="flex justify-between items-start">
                                <div>
                                  <p className="text-foreground">{product.name}</p>
                                  <p className="text-muted-foreground">{product.store}</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-foreground">{product.price}</p>
                                  <div className="flex items-center gap-1">
                                    <Star size={12} className="text-yellow-500 fill-current" />
                                    <span className="text-muted-foreground">{product.rating}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                          
                          {message.metadata.products.length > 2 && (
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => {
                                setSelectedProducts(message.metadata!.products!);
                                setShowProductSheet(true);
                              }}
                              className="w-full mt-2"
                            >
                              View All {message.metadata.products.length} Products
                            </Button>
                          )}
                        </div>
                      )}
                    </Card>
                    
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock size={12} />
                      <span>{message.timestamp}</span>
                      {message.sender === "ai" && (
                        <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30">
                          AI
                        </Badge>
                      )}
                    </div>
                    
                    {message.suggestions && (
                      <div className="flex flex-wrap gap-2">
                        {message.suggestions.map((suggestion, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                          >
                            <Badge
                              variant="outline"
                              className="cursor-pointer border-border hover:border-primary/50 tap-target bg-muted text-foreground hover:bg-accent"
                              onClick={() => sendMessage(suggestion)}
                            >
                              {suggestion}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Enhanced Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="flex justify-start"
            >
              <div className="flex items-start gap-3">
                <motion.div 
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center soft-glow"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Bot size={16} className="text-primary" />
                </motion.div>
                <Card className="bg-card border border-border p-4 soft-glow">
                  <div className="flex gap-1">
                    <motion.div 
                      className="w-2 h-2 bg-muted-foreground rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0 }}
                    />
                    <motion.div 
                      className="w-2 h-2 bg-muted-foreground rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.2 }}
                    />
                    <motion.div 
                      className="w-2 h-2 bg-muted-foreground rounded-full"
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 0.8, repeat: Infinity, delay: 0.4 }}
                    />
                  </div>
                  <p className="text-muted-foreground mt-2">Analyzing Pakistani market data...</p>
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div ref={messagesEndRef} />
      </div>

      {/* Prompt Helpers - Quick suggestions above input */}
      <motion.div 
        className="mb-3 flex flex-wrap gap-2"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Badge 
          variant="outline" 
          className="cursor-pointer border-primary/30 hover:border-primary/50 hover:bg-primary/10 tap-target bg-card text-foreground transition-all"
          onClick={() => setInputValue("Find budget phones under ₨50,000")}
        >
          <Sparkles size={12} className="mr-1" />
          Find budget phones
        </Badge>
        <Badge 
          variant="outline" 
          className="cursor-pointer border-primary/30 hover:border-primary/50 hover:bg-primary/10 tap-target bg-card text-foreground transition-all"
          onClick={() => setInputValue("Compare laptops for gaming")}
        >
          <Zap size={12} className="mr-1" />
          Compare laptops
        </Badge>
        <Badge 
          variant="outline" 
          className="cursor-pointer border-primary/30 hover:border-primary/50 hover:bg-primary/10 tap-target bg-card text-foreground transition-all"
          onClick={() => setInputValue("Explain specs in simple terms")}
        >
          <TrendingUp size={12} className="mr-1" />
          Explain specs
        </Badge>
      </motion.div>

      {/* Enhanced Input */}
      <Card className="bg-card border border-border p-4 soft-glow">
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about tech products in Pakistan..."
              onKeyPress={(e) => e.key === "Enter" && sendMessage(inputValue)}
              className="border-border bg-muted focus:border-primary/50"
              disabled={isTyping}
            />
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={handleVoiceInput}
              className={`tap-target ${isListening ? 'bg-red-500/20 border-red-500/30' : ''}`}
              disabled={isTyping}
            >
              {isListening ? <MicOff size={16} className="text-red-500" /> : <Mic size={16} />}
            </Button>
            
            <Button
              onClick={() => sendMessage(inputValue)}
              disabled={!inputValue.trim() || isTyping}
              className="bg-primary hover:bg-primary/90 text-primary-foreground soft-glow tap-target"
            >
              <Send size={16} />
            </Button>
          </div>
        </div>
        
        <div className="flex justify-between items-center mt-2 text-muted-foreground">
          <span>💬 You can speak in English or اردو</span>
          <span>{inputValue.length}/500</span>
        </div>
        
        {/* Powered by Gemini */}
        <motion.div 
          className="flex items-center justify-center gap-2 mt-4 pt-3 border-t border-border/50"
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-xs text-muted-foreground">Powered by</span>
          <img src={geminiLogo} alt="Gemini" className="h-4" />
        </motion.div>
      </Card>

      {/* Product Details Bottom Sheet */}
      <MobileBottomSheet
        isOpen={showProductSheet}
        onClose={() => setShowProductSheet(false)}
        title="Product Details"
      >
        <div className="space-y-4">
          {selectedProducts.map((product) => (
            <Card key={product.id} className="p-4 border border-border bg-card">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-foreground">{product.name}</h3>
                  <p className="text-muted-foreground">{product.store}</p>
                </div>
                <div className="text-right">
                  <p className="text-foreground">{product.price}</p>
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-500 fill-current" />
                    <span className="text-muted-foreground">{product.rating}/5</span>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center">
                <Badge 
                  variant={product.availability === "In Stock" ? "default" : "secondary"}
                  className={product.availability === "In Stock" ? "bg-green-500/20 text-green-400" : ""}
                >
                  {product.availability}
                </Badge>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <MapPin size={14} className="mr-1" />
                    Find Store
                  </Button>
                  <Button size="sm" className="bg-black text-white">
                    Contact Seller
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </MobileBottomSheet>
    </div>
  );
}