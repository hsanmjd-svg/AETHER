import { Bell, X, Heart, MessageSquare, Star, Trophy, Users, TrendingUp, Check, Clock, AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { MobileBottomSheet } from "./MobileBottomSheet";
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

interface NotificationCenterProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NotificationCenter({ isOpen, onClose }: NotificationCenterProps) {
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
    <MobileBottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="Notifications"
    >
      <div className="space-y-4">
        {/* Header with actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell size={20} />
            <span className="font-medium">
              {unreadCount > 0 ? `${unreadCount} unread` : "All caught up!"}
            </span>
          </div>
          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllAsRead}
              className="text-xs"
            >
              <Check size={14} className="mr-1" />
              Mark all read
            </Button>
          )}
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
          {filters.map((filterOption) => (
            <Button
              key={filterOption.id}
              variant={filter === filterOption.id ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(filterOption.id)}
              className={`whitespace-nowrap ${
                filter === filterOption.id
                  ? "bg-foreground text-background"
                  : "border-border text-muted-foreground"
              }`}
            >
              {filterOption.label}
              {filterOption.count > 0 && (
                <Badge variant="secondary" className="ml-2 text-xs">
                  {filterOption.count}
                </Badge>
              )}
            </Button>
          ))}
        </div>

        {/* Notifications list */}
        <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-hide">
          <AnimatePresence>
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification, index) => {
                const Icon = getNotificationIcon(notification.type);
                const iconColor = getNotificationColor(notification.type);
                
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ delay: index * 0.05 }}
                    className={`p-4 rounded-lg border transition-all cursor-pointer ${
                      notification.isRead 
                        ? "bg-card border-border" 
                        : "bg-primary/5 border-primary/20"
                    }`}
                    onClick={() => markAsRead(notification.id)}
                  >
                    <div className="flex items-start gap-3">
                      {/* Avatar or Icon */}
                      <div className="flex-shrink-0">
                        {notification.avatar ? (
                          <img 
                            src={notification.avatar} 
                            alt="Avatar" 
                            className="w-10 h-10 rounded-full"
                          />
                        ) : (
                          <div className={`w-10 h-10 rounded-full bg-accent flex items-center justify-center`}>
                            <Icon size={18} className={iconColor} />
                          </div>
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="font-medium text-sm text-foreground">
                              {notification.title}
                            </p>
                            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                              {notification.message}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock size={10} />
                                <span>{notification.timestamp}</span>
                              </div>
                              {!notification.isRead && (
                                <Badge className="bg-primary text-primary-foreground text-xs">
                                  New
                                </Badge>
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
                                className="p-1 hover:bg-accent rounded-full transition-colors"
                              >
                                <Check size={14} className="text-green-600" />
                              </button>
                            )}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteNotification(notification.id);
                              }}
                              className="p-1 hover:bg-accent rounded-full transition-colors"
                            >
                              <X size={14} className="text-muted-foreground" />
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
                className="text-center py-8"
              >
                <Bell size={48} className="mx-auto text-muted-foreground mb-4" />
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

        {/* Settings */}
        <div className="pt-4 border-t border-border">
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => {
              addToast({
                type: "info",
                title: "Notification settings",
                description: "Opening notification preferences"
              });
            }}
          >
            <Bell size={16} className="mr-2" />
            Notification Settings
          </Button>
        </div>
      </div>
    </MobileBottomSheet>
  );
}

// Hook for managing notifications
export function useNotifications() {
  const [unreadCount, setUnreadCount] = useState(3);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);

  // Simulate receiving new notifications
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.8) { // 20% chance every 30 seconds
        setUnreadCount(prev => prev + 1);
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const openNotificationCenter = () => {
    setShowNotificationCenter(true);
  };

  const closeNotificationCenter = () => {
    setShowNotificationCenter(false);
  };

  return {
    unreadCount,
    showNotificationCenter,
    openNotificationCenter,
    closeNotificationCenter,
    setUnreadCount
  };
}
