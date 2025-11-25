import { Send, Bot, User, Sparkles, Zap, TrendingUp } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface Message {
  id: string;
  content: string;
  sender: "user" | "ai";
  timestamp: string;
  suggestions?: string[];
}

const quickActions = [
  { icon: Sparkles, label: "Best phone under ₨80,000", query: "What's the best smartphone under ₨80,000 in Karachi?" },
  { icon: Zap, label: "Gaming laptop advice", query: "Best gaming laptop under ₨1,50,000 in Pakistan" },
  { icon: TrendingUp, label: "Local deals", query: "Current tech deals in Karachi electronics markets" },
];

export function AIChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      content: "Assalam o Alaikum! I'm your AI tech advisor for Pakistan. I can help you find the best tech products available in Karachi, compare prices from local markets, and give advice based on Pakistani conditions. How can I help you today?",
      sender: "ai",
      timestamp: "now",
      suggestions: [
        "Samsung vs Infinix comparison",
        "Best laptop for students",
        "Gaming phone under ₨60,000"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content,
      sender: "user",
      timestamp: "now"
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: generateAIResponse(content),
        sender: "ai",
        timestamp: "now",
        suggestions: generateSuggestions(content)
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const generateAIResponse = (query: string): string => {
    if (query.toLowerCase().includes("samsung") && query.toLowerCase().includes("infinix")) {
      return "Excellent question! Samsung Galaxy A54 (₨89,999) vs Infinix Note 30 Pro (₨54,999). Samsung offers better build quality, longer software support, and better resale value. Infinix gives you faster charging (68W vs 25W), more RAM with extension, and better value for money. For Karachi's heat, both handle well but Samsung's optimization is slightly better. What's your priority - camera, gaming, or battery life?";
    }
    
    if (query.toLowerCase().includes("gaming laptop") && query.toLowerCase().includes("pakistan")) {
      return "For gaming laptops under ₨1,50,000 in Pakistan, I'd recommend: HP Pavilion Gaming with GTX 1650 (₨1,20,000), ASUS TUF Gaming A15 with RTX 3050 (₨1,40,000), or Lenovo IdeaPad Gaming 3. Visit Hafeez Center Lahore or Computer Plaza Karachi for best deals. Always check warranty and after-sales service. Which games do you mainly play?";
    }

    if (query.toLowerCase().includes("phone") && query.toLowerCase().includes("80000")) {
      return "Under ₨80,000 in Karachi, your best options are: Samsung Galaxy A54 5G (₨79,999) - excellent cameras and display, Infinix Note 30 Pro (₨54,999) - great performance and fast charging, or Tecno Camon 20 Pro (₨49,999) - good for photography. Visit Saddar Electronics or Mobile Mall for better prices. All handle Karachi's conditions well. Need specific features like gaming or photography?";
    }

    if (query.toLowerCase().includes("deals") && query.toLowerCase().includes("karachi")) {
      return "Current Karachi tech deals: Mobile phones have 10-15% discounts at Saddar Electronics this month. Hafeez Center has laptop deals on HP and Dell. Dolmen Mall's electronics stores offer 0% installments. Best time to shop is weekdays for better negotiation. Always compare prices between different shops. What specific product are you looking for?";
    }

    return "Great question! As your Pakistani tech advisor, I can help you find the best products available locally, compare prices from different markets, and suggest options that work well in our climate. Could you tell me more about your specific needs, budget in PKR, and which city you're shopping in?";
  };

  const generateSuggestions = (query: string): string[] => {
    const suggestions = [
      "Show me detailed specs",
      "Compare with alternatives",
      "What do users say about this?",
      "Check price trends",
      "Find similar products"
    ];
    return suggestions.slice(0, 3);
  };

  return (
    <div className="min-h-screen flex flex-col py-6">
      {/* Header */}
      <div className="mb-4">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center soft-glow">
            <Bot size={18} className="text-black" />
          </div>
          <div>
            <h1 className="font-bold text-xl text-black">AI Tech Advisor</h1>
            <p className="text-xs text-gray-500">Powered by Pakistani market data</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      {messages.length === 1 && (
        <div className="mb-6">
          <h3 className="mb-3 font-medium text-black">Quick Actions</h3>
          <div className="grid grid-cols-1 gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <Button
                  key={index}
                  variant="outline"
                  className="border-gray-200 hover:border-gray-300 p-4 h-auto justify-start tap-target"
                  onClick={() => sendMessage(action.query)}
                >
                  <Icon size={16} className="mr-3 text-gray-600" />
                  <div className="text-left">
                    <div className="font-medium text-black text-sm">{action.label}</div>
                  </div>
                </Button>
              );
            })}
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] ${message.sender === "user" ? "order-2" : "order-1"}`}>
              <div className={`flex items-start gap-3 ${message.sender === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === "user" 
                    ? "bg-black text-white" 
                    : "bg-gradient-to-br from-gray-100 to-gray-200 soft-glow"
                }`}>
                  {message.sender === "user" ? <User size={16} /> : <Bot size={16} className="text-black" />}
                </div>
                <Card className={`p-4 ${
                  message.sender === "user"
                    ? "bg-black text-white border-0"
                    : "bg-white border border-gray-200 soft-glow"
                }`}>
                  <p className="text-sm leading-relaxed">{message.content}</p>
                  {message.suggestions && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {message.suggestions.map((suggestion, index) => (
                        <Badge
                          key={index}
                          variant="outline"
                          className="cursor-pointer text-xs border-gray-300 hover:border-gray-400 tap-target bg-gray-50 text-gray-700"
                          onClick={() => sendMessage(suggestion)}
                        >
                          {suggestion}
                        </Badge>
                      ))}
                    </div>
                  )}
                </Card>
              </div>
            </div>
          </div>
        ))}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center soft-glow">
                <Bot size={16} className="text-black" />
              </div>
              <Card className="bg-white border border-gray-200 p-4 soft-glow">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-100"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse delay-200"></div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <Card className="bg-white border border-gray-200 p-4 soft-glow">
        <div className="flex gap-3">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about tech products in Pakistan..."
            onKeyPress={(e) => e.key === "Enter" && sendMessage(inputValue)}
            className="flex-1 border-gray-200 bg-gray-50 focus:border-gray-300"
          />
          <Button
            onClick={() => sendMessage(inputValue)}
            disabled={!inputValue.trim() || isTyping}
            className="bg-black hover:bg-gray-800 text-white soft-glow tap-target"
          >
            <Send size={16} />
          </Button>
        </div>
      </Card>
    </div>
  );
}