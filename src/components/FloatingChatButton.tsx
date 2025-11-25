import { Bot, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { motion } from "motion/react";

interface FloatingChatButtonProps {
  onOpenChat: () => void;
  isActive: boolean;
}

export function FloatingChatButton({ onOpenChat, isActive }: FloatingChatButtonProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(true);

  // Simulate new message notification
  useEffect(() => {
    const timer = setTimeout(() => {
      setHasNewMessage(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    // Haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(15);
    }
    setHasNewMessage(false);
    onOpenChat();
  };

  if (isActive) return null;

  return (
    <motion.div
      className="fixed bottom-24 right-4 md:bottom-6 md:right-6 z-40"
      initial={{ scale: 0, rotate: -180, y: 100 }}
      animate={{ scale: 1, rotate: 0, y: 0 }}
      exit={{ scale: 0, rotate: 180, y: 100 }}
      whileHover={{ scale: 1.1, y: -5 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
    >
      <Button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-14 h-14 md:w-14 md:h-14 rounded-full text-white elevation-4 shadow-xl transition-all duration-300 tap-target relative overflow-hidden border-0"
        style={{
          background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
        }}
      >
        {/* Background glow effect */}
        <motion.div
          className="absolute inset-0 rounded-full opacity-70"
          style={{
            background: 'linear-gradient(135deg, #60A5FA 0%, #3B82F6 50%, #2563EB 100%)',
          }}
          animate={{ 
            scale: isHovered ? 1.2 : 1,
            opacity: isHovered ? 0.8 : 0
          }}
          transition={{ duration: 0.3 }}
        />
        
        <motion.div
          animate={{ 
            rotate: isHovered ? [0, -10, 10, 0] : 0,
            scale: isHovered ? 1.1 : 1
          }}
          transition={{ duration: 0.4, type: "spring" }}
          className="relative z-10"
        >
          <Bot size={24} strokeWidth={1.5} />
        </motion.div>

        {/* New message indicator */}
        {hasNewMessage && (
          <motion.div
            className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full border-2 border-white flex items-center justify-center"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
          >
            <motion.div
              animate={{ 
                scale: [1, 1.2, 1],
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </motion.div>
        )}
      </Button>
      
      {/* Mobile tooltip - appears on top */}
      <motion.div
        className="absolute bottom-16 right-0 px-3 py-2 bg-white text-foreground text-sm rounded-lg elevation-3 whitespace-nowrap md:hidden border border-border"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
        transition={{ duration: 0.2 }}
      >
        Ask AI Helper
        <div className="absolute top-full right-6 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white"></div>
      </motion.div>

      {/* Desktop tooltip - appears on left */}
      <motion.div
        className="absolute right-20 top-1/2 transform -translate-y-1/2 px-3 py-2 bg-white text-foreground text-sm rounded-lg elevation-3 whitespace-nowrap hidden md:block border border-border"
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : 10 }}
        transition={{ duration: 0.2 }}
      >
        Ask AI about tech
        <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-white rotate-45 border-r border-t border-border"></div>
      </motion.div>
      
      {/* Enhanced pulse animation */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-primary opacity-20"
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.2, 0, 0.2]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Secondary pulse for more dynamic effect */}
      <motion.div
        className="absolute inset-0 rounded-full border border-primary/40 opacity-10"
        animate={{ 
          scale: [1, 1.8, 1],
          opacity: [0.1, 0, 0.1]
        }}
        transition={{ 
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
      />
    </motion.div>
  );
}