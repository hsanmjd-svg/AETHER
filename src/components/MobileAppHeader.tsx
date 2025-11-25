import { MessageCircle, Bell, Settings, ArrowLeft } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useNotifications } from "./NotificationCenter";
import { Logo } from "./Logo";

interface MobileAppHeaderProps {
  title: string;
  activeView: string;
  onViewChange: (view: string) => void;
  onBack?: () => void;
}

export function MobileAppHeader({ title, activeView, onViewChange, onBack }: MobileAppHeaderProps) {
  const { unreadCount } = useNotifications();

  // Define which views should show the back button instead of full header
  const secondaryViews = [
    'notifications', 'settings', 'edit-profile', 'product-detail', 'wishlist', 
    'deals', 'store-finder', 'categories', 'help', 'system-map', 'care-framework',
    'category-detail', 'brand-detail', 'care-saved', 'forgot-password', 'care-community',
    'saved-items', 'device-detail', 'community-search', 'chat'
  ];

  const isSecondaryView = secondaryViews.includes(activeView);

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-xl border-b border-border/50 elevation-1">
      <div className="flex items-center justify-between px-5 py-4">
        {isSecondaryView ? (
          /* Secondary view header with back button */
          <>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={onBack}
                className="w-10 h-10 text-foreground hover:bg-accent tap-target rounded-full"
              >
                <ArrowLeft size={20} strokeWidth={1.5} />
              </Button>
              <h1 className="text-foreground font-bold tracking-tight">{title}</h1>
            </div>
          </>
        ) : (
          /* Main view header with full controls */
          <>
            {/* Left: Logo/Title */}
            <div className="flex items-center gap-3">
              {title === "AETHER" ? (
                <Logo size="md" variant="full" />
              ) : (
                <>
                  <Logo size="sm" variant="icon" />
                  <div>
                    <h1 className="text-foreground leading-none tracking-tight">{title}</h1>
                    {activeView === "home" && (
                      <p className="text-[10px] text-muted-foreground leading-none mt-0.5">Karachi, Pakistan</p>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Right: Action buttons */}
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 text-muted-foreground hover:text-foreground tap-target rounded-full"
                onClick={() => onViewChange("chat")}
              >
                <MessageCircle size={20} strokeWidth={1.5} />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 text-muted-foreground hover:text-foreground tap-target relative rounded-full"
                onClick={() => onViewChange("notifications")}
              >
                <Bell size={20} strokeWidth={1.5} />
                {unreadCount > 0 && (
                  <Badge 
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 text-[10px] bg-primary text-white border border-white flex items-center justify-center p-0"
                  >
                    {unreadCount > 9 ? '9' : unreadCount}
                  </Badge>
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="w-10 h-10 text-muted-foreground hover:text-foreground tap-target rounded-full"
                onClick={() => onViewChange("settings")}
              >
                <Settings size={20} strokeWidth={1.5} />
              </Button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}