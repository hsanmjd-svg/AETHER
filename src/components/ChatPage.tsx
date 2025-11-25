import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  Send,
  Phone,
  Video,
  MoreVertical,
  Image as ImageIcon,
  Paperclip,
  Smile,
  CheckCheck,
  Check,
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Avatar } from "./ui/avatar";

interface ChatPageProps {
  onBack: () => void;
  chatData?: {
    userName: string;
    userAvatar?: string;
    productName?: string;
    postTitle?: string;
  };
}

interface Message {
  id: string;
  text: string;
  sender: "me" | "other";
  timestamp: Date;
  status: "sending" | "sent" | "delivered" | "read";
}

export function ChatPage({ onBack, chatData }: ChatPageProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: `Hi! I saw your post about the ${chatData?.productName || "Samsung Galaxy A54"}. How's the battery life in real use?`,
      sender: "other",
      timestamp: new Date(Date.now() - 3600000),
      status: "read",
    },
    {
      id: "2",
      text: "Hey! Battery life is amazing tbh. I'm getting full day easily with heavy use.",
      sender: "me",
      timestamp: new Date(Date.now() - 3500000),
      status: "read",
    },
    {
      id: "3",
      text: "That's great to hear! How's the camera performance in low light?",
      sender: "other",
      timestamp: new Date(Date.now() - 3400000),
      status: "read",
    },
    {
      id: "4",
      text: "Camera is pretty solid. Night mode works well, much better than my old phone. I can share some sample shots if you want?",
      sender: "me",
      timestamp: new Date(Date.now() - 3300000),
      status: "read",
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: "me",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputText("");

    // Simulate message status updates
    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === newMessage.id ? { ...msg, status: "sent" } : msg
        )
      );
    }, 500);

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === newMessage.id ? { ...msg, status: "delivered" } : msg
        )
      );
    }, 1000);

    // Simulate other user typing
    setTimeout(() => {
      setIsTyping(true);
    }, 2000);

    setTimeout(() => {
      setIsTyping(false);
      const responseMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "That would be super helpful! Thanks 🙏",
        sender: "other",
        timestamp: new Date(),
        status: "sent",
      };
      setMessages((prev) => [...prev, responseMessage]);
    }, 4000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  const getStatusIcon = (status: Message["status"]) => {
    switch (status) {
      case "sent":
        return <Check size={14} className="text-muted-foreground" />;
      case "delivered":
      case "read":
        return <CheckCheck size={14} className="text-blue-500" />;
      default:
        return null;
    }
  };

  const userName = chatData?.userName || "AhmedTech_KHI";
  const productContext = chatData?.productName || "Samsung Galaxy A54 5G";

  return (
    <div className="h-full flex flex-col bg-[#0A0A0A]">
      {/* Chat Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="sticky top-0 z-40 border-b border-border/50"
        style={{
          background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
          backdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
          WebkitBackdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
        }}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={onBack}
              className="w-10 h-10 text-foreground hover:bg-white/10 rounded-full"
            >
              <ArrowLeft size={20} strokeWidth={1.5} />
            </Button>

            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10 border-2 border-blue-500/30">
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold">
                  {userName.charAt(0).toUpperCase()}
                </div>
              </Avatar>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-foreground font-bold tracking-tight text-sm">
                    {userName}
                  </h1>
                  <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-[10px] px-1.5 py-0">
                    Verified
                  </Badge>
                </div>
                <p className="text-[11px] text-muted-foreground leading-none">
                  Online
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full"
            >
              <Phone size={18} strokeWidth={1.5} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full"
            >
              <Video size={18} strokeWidth={1.5} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full"
            >
              <MoreVertical size={18} strokeWidth={1.5} />
            </Button>
          </div>
        </div>

        {/* Product Context Banner */}
        {productContext && (
          <div className="px-4 pb-3">
            <Card
              className="p-2.5 border border-blue-500/20 rounded-xl overflow-hidden"
              style={{
                background: 'linear-gradient(-126deg, rgba(59, 130, 246, 0.15) 0%, rgba(59, 130, 246, 0.05) 100%)',
                backdropFilter: 'blur(20px)',
              }}
            >
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                  <span className="text-lg">📱</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] text-blue-400 uppercase tracking-wide font-bold">
                    Discussing
                  </p>
                  <p className="text-xs text-foreground font-medium truncate">
                    {productContext}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        )}
      </motion.header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        <AnimatePresence initial={false}>
          {messages.map((message, index) => {
            const isMe = message.sender === "me";
            const showAvatar =
              !isMe &&
              (index === messages.length - 1 ||
                messages[index + 1]?.sender !== "other");

            return (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`flex gap-2 ${isMe ? "justify-end" : "justify-start"}`}
              >
                {!isMe && (
                  <Avatar
                    className={`w-8 h-8 shrink-0 ${
                      showAvatar ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                      {userName.charAt(0).toUpperCase()}
                    </div>
                  </Avatar>
                )}

                <div
                  className={`max-w-[75%] ${isMe ? "items-end" : "items-start"} flex flex-col gap-1`}
                >
                  <Card
                    className={`px-4 py-2.5 rounded-2xl border ${
                      isMe
                        ? "bg-blue-600 border-blue-500/30 text-white rounded-br-md"
                        : "border-white/10 rounded-bl-md"
                    }`}
                    style={
                      !isMe
                        ? {
                            background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
                            backdropFilter: 'blur(20px)',
                          }
                        : {}
                    }
                  >
                    <p
                      className={`text-sm leading-relaxed ${
                        isMe ? "text-white" : "text-foreground"
                      }`}
                    >
                      {message.text}
                    </p>
                  </Card>
                  <div className="flex items-center gap-1 px-1">
                    <span
                      className={`text-[10px] ${
                        isMe ? "text-muted-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {formatTime(message.timestamp)}
                    </span>
                    {isMe && getStatusIcon(message.status)}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Typing Indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="flex gap-2"
            >
              <Avatar className="w-8 h-8">
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xs font-bold">
                  {userName.charAt(0).toUpperCase()}
                </div>
              </Avatar>
              <Card
                className="px-4 py-3 rounded-2xl rounded-bl-md border border-white/10"
                style={{
                  background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
                  backdropFilter: 'blur(20px)',
                }}
              >
                <div className="flex gap-1">
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                    className="w-2 h-2 rounded-full bg-muted-foreground"
                  />
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                    className="w-2 h-2 rounded-full bg-muted-foreground"
                  />
                  <motion.div
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                    className="w-2 h-2 rounded-full bg-muted-foreground"
                  />
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-t border-border/50 p-4"
        style={{
          background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
          backdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
          WebkitBackdropFilter: 'blur(35px) saturate(180%) contrast(100%)',
        }}
      >
        <div className="flex items-end gap-2">
          {/* Attachment buttons */}
          <div className="flex gap-1 mb-2">
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full"
            >
              <ImageIcon size={20} strokeWidth={1.5} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full"
            >
              <Paperclip size={20} strokeWidth={1.5} />
            </Button>
          </div>

          {/* Message Input */}
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              placeholder="Type a message..."
              className="w-full px-4 py-3 pr-12 rounded-full text-sm text-foreground placeholder:text-muted-foreground outline-none border border-white/10 focus:border-blue-500/50 transition-colors"
              style={{
                background: 'linear-gradient(-126deg, rgba(255, 255, 255, 0.06) 0%, rgba(255, 255, 255, 0.02) 100%)',
                backdropFilter: 'blur(20px)',
              }}
            />
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground hover:text-foreground hover:bg-white/10 rounded-full"
            >
              <Smile size={18} strokeWidth={1.5} />
            </Button>
          </div>

          {/* Send Button */}
          <Button
            onClick={handleSendMessage}
            disabled={!inputText.trim()}
            className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed border-0 shadow-lg shadow-blue-500/25"
          >
            <Send size={20} className="text-white" strokeWidth={2} />
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
