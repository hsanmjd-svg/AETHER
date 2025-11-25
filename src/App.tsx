import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Navigation } from "./components/Navigation";
import { CommunityFeed } from "./components/CommunityFeed";
import { EnhancedSpecsheet } from "./components/EnhancedSpecsheet";
import { EnhancedAIChat } from "./components/EnhancedAIChat";
import { EnhancedProfile } from "./components/EnhancedProfile";
import { MobileAppHeader } from "./components/MobileAppHeader";
import { Dashboard } from "./components/Dashboard";
import { SavedItemsPage } from "./components/SavedItemsPage";
import { SplashScreen } from "./components/SplashScreen";
import { SwipeGestureHandler } from "./components/SwipeGestureHandler";
import { ToastContainer, useToast } from "./components/MobileToast";
import { OnboardingTour, useOnboarding } from "./components/OnboardingTour";
import { LoginPage } from "./components/LoginPage";
import { SignupPage } from "./components/SignupPage";
import { ForgotPasswordPage } from "./components/ForgotPasswordPage";
import { ProductDetailPage } from "./components/ProductDetailPage";
import { WishlistPage } from "./components/WishlistPage";
import { DealsPage } from "./components/DealsPage";
import { SettingsPage } from "./components/SettingsPage";
import { CategoriesPage } from "./components/CategoriesPage";
import { HelpPage } from "./components/HelpPage";
import { NotificationsPage } from "./components/NotificationsPage";
import { EditProfilePage } from "./components/EditProfilePage";
import { CategoryDetailPage } from "./components/CategoryDetailPage";
import { BrandDetailPage } from "./components/BrandDetailPage";
import CARESystemMap from "./components/CARESystemMap";
import { CAREEnhancedCommunity } from "./components/CAREEnhancedCommunity";
import { CAREEnhancedSavedItems } from "./components/CAREEnhancedSavedItems";
import { CAREFrameworkDashboard } from "./components/CAREFrameworkDashboard";
import { DeviceDetail } from "./components/DeviceDetail";
import { CommunitySearchResults } from "./components/CommunitySearchResults";
import { ChatPage } from "./components/ChatPage";

function AppContent() {
  const [activeView, setActiveView] = useState("dashboard");
  const [viewStack, setViewStack] = useState<string[]>(["dashboard"]);
  const [viewData, setViewData] = useState<any>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [previousView, setPreviousView] = useState("dashboard");
  const [showSplash, setShowSplash] = useState(false); // Changed to false
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const mainRef = useRef<HTMLElement>(null);
  const { toasts, addToast } = useToast();
  const { showOnboarding, completeOnboarding } = useOnboarding();
  const { isAuthenticated, isLoading } = useAuth();

  const viewOrder = ["dashboard", "home", "specsheet", "ai", "profile"];

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    
    // Online/offline detection
    const handleOnline = () => {
      setIsOnline(true);
      addToast({
        type: "success",
        title: "Back online",
        description: "Your connection has been restored"
      });
    };
    
    const handleOffline = () => {
      setIsOnline(false);
      addToast({
        type: "error",
        title: "Connection lost",
        description: "You're currently offline"
      });
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    
    return () => {
      window.removeEventListener("resize", checkIfMobile);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [addToast]);

  // Enhanced view change with navigation stack
  const handleViewChange = (newView: string, data?: any) => {
    if (newView === activeView) return;
    
    setPreviousView(activeView);
    setIsTransitioning(true);
    
    // Store data for the new view
    if (data) {
      setViewData(data);
    }
    
    // Simulate haptic feedback
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
    
    // Update navigation stack
    setViewStack((prev) => [...prev, newView]);
    
    // Smooth transition
    setTimeout(() => {
      setActiveView(newView);
      setIsTransitioning(false);
      
      // Scroll to top on view change
      if (mainRef.current) {
        mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 150);
  };

  // Handle back navigation
  const handleBack = () => {
    if (viewStack.length > 1) {
      const newStack = [...viewStack];
      newStack.pop();
      const previousView = newStack[newStack.length - 1];
      
      setViewStack(newStack);
      setPreviousView(activeView);
      setActiveView(previousView);
      
      if (mainRef.current) {
        mainRef.current.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  // Swipe navigation (only for main tabs)
  const handleSwipeLeft = () => {
    if (!viewOrder.includes(activeView)) return;
    const currentIndex = viewOrder.indexOf(activeView);
    const nextIndex = (currentIndex + 1) % viewOrder.length;
    handleViewChange(viewOrder[nextIndex]);
  };

  const handleSwipeRight = () => {
    if (!viewOrder.includes(activeView)) return;
    const currentIndex = viewOrder.indexOf(activeView);
    const prevIndex = currentIndex === 0 ? viewOrder.length - 1 : currentIndex - 1;
    handleViewChange(viewOrder[prevIndex]);
  };

  // Handle splash screen completion
  const handleSplashComplete = () => {
    setShowSplash(false);
    if (isAuthenticated) {
      addToast({
        type: "success",
        title: "Welcome to AETHER!",
        description: "Your trusted tech companion in Pakistan"
      });
    }
  };

  // Handle login success
  const handleLoginSuccess = () => {
    handleViewChange("dashboard");
    addToast({
      type: "success",
      title: "Welcome to AETHER!",
      description: "You're now logged in"
    });
  };

  const renderActiveView = () => {
    // Auth screens
    if (!isAuthenticated && !isLoading) {
      switch (activeView) {
        case "login":
          return <LoginPage onNavigate={handleViewChange} onSuccess={handleLoginSuccess} />;
        case "signup":
          return <SignupPage onNavigate={handleViewChange} onSuccess={handleLoginSuccess} />;
        case "forgot-password":
          return <ForgotPasswordPage onBack={() => handleViewChange("login")} />;
        default:
          return <LoginPage onNavigate={handleViewChange} onSuccess={handleLoginSuccess} />;
      }
    }

    // Main app screens
    switch (activeView) {
      case "dashboard":
        return <Dashboard key="dashboard" onNavigate={handleViewChange} />;
      case "home":
        return <CommunityFeed key="community" onNavigate={handleViewChange} />;
      case "specsheet":
        return <EnhancedSpecsheet key="specsheet" onNavigate={handleViewChange} />;
      case "ai":
        return <EnhancedAIChat key="ai" />;
      case "profile":
        return <EnhancedProfile key="profile" onNavigate={handleViewChange} />;
      
      // Additional pages
      case "product-detail":
        return <ProductDetailPage onBack={handleBack} onNavigate={handleViewChange} />;
      case "wishlist":
        return <WishlistPage onBack={handleBack} onNavigate={handleViewChange} />;
      case "deals":
        return <DealsPage onBack={handleBack} onNavigate={handleViewChange} />;
      case "settings":
        return <SettingsPage onBack={handleBack} onNavigate={handleViewChange} />;
      case "categories":
        return <CategoriesPage onBack={handleBack} onNavigate={handleViewChange} />;
      case "help":
        return <HelpPage onBack={handleBack} onNavigate={handleViewChange} />;
      case "notifications":
        return <NotificationsPage onBack={handleBack} />;
      case "edit-profile":
        return <EditProfilePage onBack={handleBack} onNavigate={handleViewChange} />;
      case "system-map":
        return <CARESystemMap />;
      case "care-framework":
        return <CAREFrameworkDashboard onBack={handleBack} onNavigate={handleViewChange} />;
      case "care-community":
        return <CAREEnhancedCommunity onNavigate={handleViewChange} />;
      case "care-saved":
        return <CAREEnhancedSavedItems onBack={handleBack} onNavigate={handleViewChange} />;
      case "category-detail":
        return <CategoryDetailPage onBack={handleBack} onNavigate={handleViewChange} />;
      case "brand-detail":
        return <BrandDetailPage onBack={handleBack} onNavigate={handleViewChange} />;
      case "device-detail":
        return viewData?.product ? <DeviceDetail product={viewData.product} onNavigate={handleViewChange} /> : <Dashboard key="dashboard" onNavigate={handleViewChange} />; 
      case "community-search":
        return viewData?.product ? <CommunitySearchResults product={viewData.product} onNavigate={handleViewChange} /> : <Dashboard key="dashboard" onNavigate={handleViewChange} />; 
      case "chat":
        return <ChatPage onBack={handleBack} chatData={viewData} />; 
      
      default:
        return <Dashboard key="dashboard" onNavigate={handleViewChange} />;
    }
  };

  const getViewTitle = (view: string) => {
    const titles: Record<string, string> = {
      dashboard: "AETHER",
      home: "Community",
      specsheet: "Compare",
      ai: "AI Assistant",
      profile: "Profile",
      login: "Login",
      signup: "Sign Up",
      "product-detail": "Product Details",
      wishlist: "My Wishlist",
      deals: "Price Tracking",
      settings: "Settings",
      categories: "Categories",
      help: "Help & Support",
      notifications: "Notifications",
      "edit-profile": "Edit Profile",
      "system-map": "System Map",
      "care-framework": "C.A.R.E. Framework",
      "care-community": "Enhanced Community",
      "care-saved": "Enhanced Saved Items",
      "category-detail": "Category Details",
      "brand-detail": "Brand Details",
      "device-detail": "Device Details",
      "community-search": "Search Results",
      "chat": "Chat",
    };
    return titles[view] || "AETHER";
  };

  // Show splash screen first
  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Show auth loading
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const showNavigation = isAuthenticated;
  const showHeader = isAuthenticated && isMobile;

  return (
    <div 
      className="min-h-screen bg-background"
      style={{
        background: '#000000',
        backgroundImage: 'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(59, 130, 246, 0.4) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(59, 130, 246, 0.3) 0%, transparent 70%), radial-gradient(ellipse 70% 50% at 20% 80%, rgba(59, 130, 246, 0.35) 0%, transparent 65%), radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.2) 0%, transparent 80%)',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Mobile Status Bar Spacer */}
      {isMobile && isAuthenticated && (
        <div className="h-6 bg-background border-b border-border" style={{ paddingTop: 'env(safe-area-inset-top)' }} />
      )}

      {/* Offline Banner */}
      {!isOnline && isAuthenticated && (
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="bg-destructive text-destructive-foreground text-center py-2 text-sm"
        >
          You're offline. Some features may be limited.
        </motion.div>
      )}

      {/* Mobile App Header */}
      {showHeader && (
        <MobileAppHeader 
          title={getViewTitle(activeView)}
          activeView={activeView}
          onViewChange={handleViewChange}
          onBack={handleBack}
        />
      )}

      {/* Navigation - Mobile first with bottom nav */}
      {showNavigation && (
        <Navigation 
          activeView={activeView} 
          onViewChange={handleViewChange}
          isMobile={isMobile}
        />
      )}

      {/* Main Content - Mobile app optimized with swipe gestures */}
      <main 
        ref={mainRef}
        className={`${
          showNavigation && isMobile ? 'pb-20 pt-0' : showNavigation ? 'pb-0 md:ml-64' : 'pb-0'
        } transition-all duration-300 overflow-y-auto overflow-x-hidden`}
        style={{ 
          height: isMobile && isAuthenticated
            ? `calc(100vh - ${!isOnline ? '172px' : '140px'})` 
            : '100vh',
          WebkitOverflowScrolling: 'touch',
          overscrollBehavior: 'contain'
        }}
      >
        <SwipeGestureHandler
          onSwipeLeft={isMobile && isAuthenticated ? handleSwipeLeft : undefined}
          onSwipeRight={isMobile && isAuthenticated ? handleSwipeRight : undefined}
        >
          <div className="min-h-full">
            {renderActiveView()}
          </div>
        </SwipeGestureHandler>
      </main>

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} />

      {/* Subtle background gradient - dark mode */}
      {isAuthenticated && (
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-1/3 left-1/3 w-48 h-48 bg-white/[0.02] rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-white/[0.02] rounded-full blur-3xl"></div>
        </div>
      )}

      {/* Loading Overlay */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/50 backdrop-blur-sm z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>

      {/* App State Indicator */}
      {isAuthenticated && (
        <motion.div
          className="fixed bottom-4 left-4 text-xs text-muted-foreground pointer-events-none z-30"
          initial={{ opacity: 0 }}
          animate={{ opacity: isMobile && viewOrder.includes(activeView) ? 0.5 : 0 }}
          transition={{ delay: 2, duration: 1 }}
        >
          Swipe to navigate
        </motion.div>
      )}

      {/* Onboarding Tour */}
      {isAuthenticated && (
        <OnboardingTour
          isOpen={showOnboarding}
          onComplete={completeOnboarding}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}