import { motion, AnimatePresence } from "motion/react";
import { CheckCircle, AlertCircle, X, Info } from "lucide-react";
import { useState, useEffect } from "react";

interface ToastProps {
  id: string;
  type: "success" | "error" | "info";
  title: string;
  description?: string;
  duration?: number;
  onDismiss: (id: string) => void;
}

interface ToastManager {
  toasts: ToastProps[];
  addToast: (toast: Omit<ToastProps, "id" | "onDismiss">) => void;
  removeToast: (id: string) => void;
}

export function MobileToast({ id, type, title, description, duration = 4000, onDismiss }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onDismiss(id), 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [id, duration, onDismiss]);

  const icons = {
    success: CheckCircle,
    error: AlertCircle,
    info: Info
  };

  const colors = {
    success: "bg-[#0A0A0A]/95 backdrop-blur-xl border-green-500/50 text-green-400",
    error: "bg-[#0A0A0A]/95 backdrop-blur-xl border-red-500/50 text-red-400",
    info: "bg-[#0A0A0A]/95 backdrop-blur-xl border-blue-500/50 text-blue-400"
  };

  const iconColors = {
    success: "text-green-500",
    error: "text-red-500",
    info: "text-blue-500"
  };

  const Icon = icons[type];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 300, opacity: 0 }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          className={`${colors[type]} border rounded-xl p-4 shadow-lg max-w-sm mx-4 backdrop-blur-sm`}
          drag="x"
          dragConstraints={{ left: 0, right: 200 }}
          onDragEnd={(event, info) => {
            if (info.offset.x > 100) {
              setIsVisible(false);
              setTimeout(() => onDismiss(id), 300);
            }
          }}
        >
          <div className="flex items-start gap-3">
            <Icon size={20} className={`${iconColors[type]} mt-0.5 flex-shrink-0`} />
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">{title}</p>
              {description && (
                <p className="text-xs opacity-80 mt-1">{description}</p>
              )}
            </div>
            <button
              onClick={() => {
                setIsVisible(false);
                setTimeout(() => onDismiss(id), 300);
              }}
              className="text-current opacity-60 hover:opacity-100 transition-opacity p-1"
            >
              <X size={16} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Toast Manager Hook
export function useToast(): ToastManager {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const addToast = (toast: Omit<ToastProps, "id" | "onDismiss">) => {
    const id = Math.random().toString(36).substr(2, 9);
    const newToast: ToastProps = {
      ...toast,
      id,
      onDismiss: removeToast
    };
    
    setToasts(prev => [...prev, newToast]);

    // Haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(toast.type === "success" ? [10] : [10, 5, 10]);
    }
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  return { toasts, addToast, removeToast };
}

// Toast Container Component
export function ToastContainer({ toasts }: { toasts: ToastProps[] }) {
  return (
    <div className="fixed top-20 right-0 z-50 space-y-2">
      {toasts.map(toast => (
        <MobileToast key={toast.id} {...toast} />
      ))}
    </div>
  );
}