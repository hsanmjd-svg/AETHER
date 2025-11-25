import { Home, BarChart3, Bot, User, Menu, X, Sparkles, MessageCircle, Bookmark, Search, GitCompare } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Logo } from "./Logo";
import svgPaths from "../imports/svg-n2vvr900si";

interface NavigationProps {
  activeView: string;
  onViewChange: (view: string) => void;
  isMobile?: boolean;
}

export function Navigation({ activeView, onViewChange, isMobile = false }: NavigationProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navItems = [
    { id: "dashboard", label: "Home", icon: Logo },
    { id: "home", label: "Community", icon: MessageCircle },
    { id: "ai", label: "AI", icon: Sparkles },
    { id: "specsheet", label: "Compare", icon: GitCompare },
    { id: "profile", label: "Profile", icon: User },
  ];

  if (isMobile) {
    return (
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-[#0A0A0A]/95 backdrop-blur-xl border-t border-border soft-shadow" 
           style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
        <div className="flex justify-around items-center relative py-3 px-2">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            const activeIndex = navItems.findIndex(i => i.id === activeView);
            
            return (
              <motion.button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`flex-1 flex flex-col items-center px-2 py-2 transition-all duration-200 relative`}
                whileTap={{ scale: 0.92 }}
              >
                {/* Glow effect for active icon */}
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full" />
                  </motion.div>
                )}
                
                <motion.div
                  className="relative"
                  animate={{ 
                    y: isActive ? -4 : 0,
                    scale: isActive ? 1.15 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  {/* Icon container with background for active state */}
                  <div className="relative">
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/20 to-blue-600/20 blur-md"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1.2 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      />
                    )}
                    <div className={`transition-all duration-200 relative ${isActive ? 'text-[#3B82F6]' : 'text-muted-foreground'}`}>
                      {Icon === Logo ? (
                        <Icon 
                          size={22}
                          variant="icon"
                          className="transition-all duration-200"
                        />
                      ) : (
                        <Icon 
                          size={22} 
                          strokeWidth={1.5}
                          fill={isActive ? "rgba(59, 130, 246, 0.15)" : "none"}
                          stroke="currentColor"
                          className="transition-all duration-200"
                        />
                      )}
                    </div>
                  </div>
                </motion.div>
                <motion.span 
                  className={`text-[10px] mt-1.5 relative font-medium transition-all duration-200 ${isActive ? 'text-[#3B82F6]' : 'text-muted-foreground'}`}
                  animate={{ 
                    opacity: isActive ? 1 : 0.7,
                    y: isActive ? -2 : 0,
                    scale: isActive ? 1.05 : 1,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 25 }}
                >
                  {item.label}
                </motion.span>
              </motion.button>
            );
          })}
        </div>
      </nav>
    );
  }

  // Desktop/Tablet sidebar
  return (
    <>
      {/* Mobile menu button for tablet */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 md:hidden bg-card border border-border elevation-2 text-foreground"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </Button>

      {/* Figma-styled Sidebar */}
      <aside className={`fixed left-0 top-0 h-full w-64 bg-[#0A0A0A] border-r border-border z-40 transition-transform duration-300 flex flex-col ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}>
        {/* Header */}
        <div className="bg-[#0A0A0A] relative shrink-0 w-full border-b border-border">
          <div className="size-full">
            <div className="box-border content-stretch flex flex-col gap-[8px] items-start p-[8px] relative w-full">
              {/* Logo/Brand Button */}
              <div className="relative rounded-[8px] shrink-0 w-full hover:bg-white/5 transition-colors">
                <div className="flex flex-row items-center size-full">
                  <div className="box-border content-stretch flex gap-[8px] items-center p-[8px] relative w-full">
                    {/* Icon */}
                    <div className="bg-primary box-border content-stretch flex gap-[8px] items-center justify-center p-[10px] relative rounded-[10px] shrink-0 size-[32px]">
                      <div className="relative shrink-0 size-[16px]">
                        <Logo size={16} showText={false} className="text-white" />
                      </div>
                    </div>
                    {/* Text */}
                    <div className="basis-0 content-stretch flex flex-col gap-[2px] grow items-start justify-center leading-none min-h-px min-w-px relative shrink-0 text-nowrap text-white">
                      <p className="[white-space-collapse:collapse] font-['Inter:SemiBold',sans-serif] font-semibold overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] w-full">
                        Rava
                      </p>
                      <p className="[white-space-collapse:collapse] font-['Inter:Regular',sans-serif] font-normal overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] w-full text-foreground-secondary">
                        Tech Advice
                      </p>
                    </div>
                    {/* Chevron Icon */}
                    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[16px] opacity-50">
                      <div className="absolute left-0 size-[16px] top-0">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                          <path 
                            d={svgPaths.p15233480} 
                            stroke="white" 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth="1.5" 
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Search Input */}
              <div className="relative shrink-0 w-full">
                <div className="size-full">
                  <div className="box-border content-stretch flex items-start px-[8px] py-0 relative w-full">
                    <div className="basis-0 bg-white/5 border border-white/10 grow h-[36px] min-h-px min-w-px relative rounded-[8px] shrink-0 hover:border-white/20 focus-within:border-primary/50 transition-colors">
                      <div className="flex flex-row items-center size-full">
                        <div className="box-border content-stretch flex gap-[4px] h-[36px] items-center px-[12px] py-[4px] relative w-full">
                          <Search size={14} className="text-foreground-tertiary shrink-0" strokeWidth={1.5} />
                          <input
                            type="text"
                            placeholder="Search"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="[white-space-collapse:collapse] basis-0 font-['Inter:Regular',sans-serif] font-normal grow leading-[20px] min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-foreground placeholder:text-foreground-tertiary text-nowrap bg-transparent border-0 outline-none w-full"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Items - Scrollable */}
        <div className="flex-1 overflow-y-auto">
          <div className="relative shrink-0 w-full">
            <div className="size-full">
              <div className="box-border content-stretch flex flex-col items-start p-[8px] relative w-full">
                {/* Group Label */}
                <div className="h-[32px] relative rounded-[8px] shrink-0 w-full">
                  <div className="flex flex-row items-center size-full">
                    <div className="box-border content-stretch flex h-[32px] items-center justify-between px-[8px] py-0 relative w-full">
                      <p className="[white-space-collapse:collapse] basis-0 font-['Inter:Medium',sans-serif] font-medium grow leading-[16px] min-h-px min-w-px opacity-50 overflow-ellipsis overflow-hidden relative shrink-0 text-[12px] text-nowrap text-white text-left uppercase tracking-wider">
                        Navigation
                      </p>
                    </div>
                  </div>
                </div>

                {/* Menu Items */}
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full gap-[2px]">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeView === item.id;
                    return (
                      <motion.button
                        key={item.id}
                        onClick={() => {
                          onViewChange(item.id);
                          setSidebarOpen(false);
                        }}
                        className={`h-[32px] relative rounded-[8px] shrink-0 w-full ${
                          isActive ? 'bg-white/10' : 'hover:bg-white/5'
                        } transition-colors`}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex flex-row items-center size-full">
                          <div className="box-border content-stretch flex gap-[8px] h-[32px] items-center p-[8px] relative w-full">
                            {Icon === Logo ? (
                              <Icon size={16} variant="icon" className={isActive ? "text-primary" : "text-foreground-secondary"} />
                            ) : (
                              <Icon size={16} className={isActive ? "text-primary" : "text-foreground-secondary"} strokeWidth={1.5} />
                            )}
                            <p className={`[white-space-collapse:collapse] basis-0 font-['Inter:${isActive ? 'Medium' : 'Regular'}',sans-serif] ${isActive ? 'font-medium text-white' : 'font-normal text-foreground-secondary'} grow leading-none min-h-px min-w-px overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap text-left`}>
                              {item.label}
                            </p>
                          </div>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </>
  );
}