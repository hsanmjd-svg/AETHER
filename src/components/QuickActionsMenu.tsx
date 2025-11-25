import { motion } from "motion/react";
import {
  Heart,
  Tag,
  MapPin,
  Grid3x3,
  HelpCircle,
  Settings,
  Bell,
  Bookmark,
  TrendingUp,
  Store,
  ChevronRight,
} from "lucide-react";

interface QuickActionsMenuProps {
  onNavigate: (view: string) => void;
}

export function QuickActionsMenu({ onNavigate }: QuickActionsMenuProps) {
  const actions = [
    {
      id: "wishlist",
      icon: Heart,
      label: "Wishlist",
      description: "Saved products",
      color: "from-red-500 to-pink-500",
      count: 12,
    },
    {
      id: "deals",
      icon: Tag,
      label: "Deals",
      description: "Active offers",
      color: "from-orange-500 to-red-500",
      count: 24,
      badge: "Hot",
    },
    {
      id: "categories",
      icon: Grid3x3,
      label: "Categories",
      description: "Browse products",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "store-finder",
      icon: MapPin,
      label: "Stores",
      description: "Find nearby",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "help",
      icon: HelpCircle,
      label: "Help",
      description: "Support & FAQ",
      color: "from-purple-500 to-pink-500",
    },
    {
      id: "settings",
      icon: Settings,
      label: "Settings",
      description: "App preferences",
      color: "from-gray-500 to-gray-600",
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white">Quick Actions</h3>
        <span className="text-gray-400 text-sm">{actions.length} shortcuts</span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onNavigate(action.id)}
              className="bg-gray-800/50 rounded-2xl p-4 border border-gray-700/50 text-left active:scale-95 transition-transform relative overflow-hidden group"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-active:opacity-10 transition-opacity`} />

              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 relative`}>
                <Icon className="w-6 h-6 text-white" />
                {action.count && (
                  <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-xs text-white font-medium">
                    {action.count}
                  </div>
                )}
                {action.badge && (
                  <div className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-orange-500 text-xs text-white font-medium">
                    {action.badge}
                  </div>
                )}
              </div>

              {/* Label */}
              <h4 className="text-white mb-0.5">{action.label}</h4>
              <p className="text-gray-400 text-sm">{action.description}</p>

              {/* Arrow indicator */}
              <ChevronRight className="absolute bottom-3 right-3 w-4 h-4 text-gray-600 group-active:text-gray-400 transition-colors" />
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
