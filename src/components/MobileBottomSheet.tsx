import { ReactNode, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";
import { Button } from "./ui/button";

interface MobileBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  snapPoints?: number[];
}

export function MobileBottomSheet({
  isOpen,
  onClose,
  title,
  children,
  snapPoints = [0.4, 0.75, 0.95]
}: MobileBottomSheetProps) {
  const [currentSnap, setCurrentSnap] = useState(1);

  const handleDragEnd = (event: any, info: any) => {
    const { offset, velocity } = info;
    const threshold = 50;
    
    if (offset.y > threshold || velocity.y > 500) {
      if (currentSnap === 0) {
        onClose();
      } else {
        setCurrentSnap(Math.max(0, currentSnap - 1));
      }
    } else if (offset.y < -threshold || velocity.y < -500) {
      setCurrentSnap(Math.min(snapPoints.length - 1, currentSnap + 1));
    }
  };

  // Better mobile height calculation with safe area support
  const currentHeight = Math.min(snapPoints[currentSnap] * 100, 95);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Bottom Sheet */}
          <motion.div
            className="fixed bottom-0 left-0 right-0 bg-[#0A0A0A]/95 backdrop-blur-xl rounded-t-3xl z-50 shadow-2xl flex flex-col border-t border-border"
            style={{ 
              height: `${currentHeight}vh`,
              maxHeight: `calc(100vh - env(safe-area-inset-top) - 20px)`,
              paddingBottom: `env(safe-area-inset-bottom, 0px)`
            }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 300 }}
            dragElastic={0.1}
            onDragEnd={handleDragEnd}
          >
            {/* Handle */}
            <div className="flex justify-center pt-4 pb-2 flex-shrink-0">
              <div className="w-12 h-1.5 bg-muted rounded-full" />
            </div>

            {/* Header */}
            {title && (
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-border flex-shrink-0">
                <h3 className="text-lg text-foreground">{title}</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="w-10 h-10 text-muted-foreground hover:text-foreground tap-target"
                >
                  <X size={20} />
                </Button>
              </div>
            )}

            {/* Content - Scrollable */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4 scrollbar-hide">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}