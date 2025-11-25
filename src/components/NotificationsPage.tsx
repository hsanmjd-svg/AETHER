import { Bell, Heart, MessageSquare, Star, Trophy, Users, TrendingUp, Check, Clock, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useToast } from "./MobileToast";

interface Notification {
  id: string;
  type: "like" | "comment" | "follow" | "achievement" | "system" | "mention";
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  avatar?: string;
  actionUrl?: string;
  metadata?: {
    postId?: string;
    userId?: string;
    achievementId?: string;
  };
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "like",
    title: "New likes on your post",
    message: "Ahmed_Tech and 12 others liked your Samsung Galaxy A54 comparison",
    timestamp: "2m ago",
    isRead: false,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ahmed"
  },
  {
    id: "2", 
    type: "comment",
    title: "New comment",
    message: "TechReviewer_LHR commented: \"Great detailed review! Very helpful for my purchase decision.\"",
    timestamp: "15m ago",
    isRead: false,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=reviewer"
  },
  {
    id: "3",
    type: "achievement",
    title: "Achievement unlocked!",
    message: "You've earned the 'Community Helper' badge for reaching 300+ helpful votes",
    timestamp: "1h ago",
    isRead: false
  },
  {
    id: "4",
    type: "follow",
    title: "New follower",
    message: "GamingPro_KHI started following you",
    timestamp: "2h ago",
    isRead: true,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=gaming"
  },
  {
    id: "5",
    type: "mention",
    title: "You were mentioned",
    message: "MobileExpert mentioned you in a discussion about best budget phones",
    timestamp: "3h ago",
    isRead: true,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=mobile"
  },
  {
    id: "6",
    type: "system",
    title: "TechTrust Update",
    message: "New comparison features added! Compare up to 5 products at once.",
    timestamp: "1d ago",
    isRead: true
  }
];

interface NotificationsPageProps {
  onBack: () => void;
}

export function NotificationsPage({ onBack }: NotificationsPageProps) {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [filter, setFilter] = useState<string>("all");
  const { addToast } = useToast();

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => 
        n.id === notificationId 
          ? { ...n, isRead: true }
          : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, isRead: true }))
    );
    addToast({
      type: "success",
      title: "All notifications marked as read",
      description: "Your notification inbox is now clear"
    });
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
    addToast({
      type: "success",
      title: "Notification deleted",
      description: "Notification removed from your inbox"
    });
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "like": return Heart;
      case "comment": return MessageSquare;
      case "follow": return Users;
      case "achievement": return Trophy;
      case "mention": return Star;
      case "system": return TrendingUp;
      default: return Bell;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "like": return "text-red-500";
      case "comment": return "text-blue-500";
      case "follow": return "text-green-500";
      case "achievement": return "text-yellow-500";
      case "mention": return "text-purple-500";
      case "system": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (filter === "all") return true;
    if (filter === "unread") return !n.isRead;
    return n.type === filter;
  });

  const filters = [
    { id: "all", label: "All", count: notifications.length },
    { id: "unread", label: "Unread", count: unreadCount },
    { id: "like", label: "Likes", count: notifications.filter(n => n.type === "like").length },
    { id: "comment", label: "Comments", count: notifications.filter(n => n.type === "comment").length },
    { id: "follow", label: "Follows", count: notifications.filter(n => n.type === "follow").length }
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Notifications list */}
      <div className="px-5 pt-4 pb-4 space-y-3">
        <AnimatePresence>
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification, index) => {
              const Icon = getNotificationIcon(notification.type);
              const iconColor = getNotificationColor(notification.type);
              
              return (
                <motion.div
                  key={notification.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className={`
                    relative p-[17px] rounded-2xl transition-all
                    ${notification.isRead 
                      ? "bg-[#141414] border border-white/5" 
                      : "bg-[rgba(59,130,246,0.1)] border border-[rgba(59,130,246,0.3)]"
                    }
                  `}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start gap-3">
                    {/* Avatar or Icon */}
                    <div className="flex-shrink-0">
                      {notification.avatar ? (
                        <img 
                          src={notification.avatar} 
                          alt="Avatar" 
                          className="w-12 h-12 rounded-full"
                        />
                      ) : (
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${notification.type === 'achievement' ? 'bg-neutral-800' : 'bg-accent'}`}>
                          <Icon size={20} className={iconColor} />
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <p className="font-medium text-white mb-1">
                            {notification.title}
                          </p>
                          <p className="text-sm text-[#666666] leading-[1.625]">
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-1 text-xs text-[#666666]">
                              <Clock size={12} />
                              <span>{notification.timestamp}</span>
                            </div>
                            {!notification.isRead && (
                              <div className="w-2 h-2 rounded-full bg-blue-500" />
                            )}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-1">
                          {!notification.isRead && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                markAsRead(notification.id);
                              }}
                              className="p-2 hover:bg-white/5 rounded-full transition-colors"
                            >
                              <Check size={16} className="text-green-500" />
                            </button>
                          )}
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteNotification(notification.id);
                            }}
                            className="p-2 hover:bg-white/5 rounded-full transition-colors"
                          >
                            <X size={16} className="text-[#666666]" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <div className="w-20 h-20 rounded-full bg-accent/50 flex items-center justify-center mx-auto mb-4">
                <Bell size={32} className="text-muted-foreground" />
              </div>
              <h3 className="font-medium text-foreground mb-2">No notifications</h3>
              <p className="text-sm text-muted-foreground">
                {filter === "unread" 
                  ? "All notifications have been read" 
                  : "You're all caught up! Check back later for updates."
                }
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Settings Button */}
      <div className="px-5 pb-6">
      </div>
    </div>
  );
}