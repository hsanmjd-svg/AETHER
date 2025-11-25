interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl" | number;
  variant?: "full" | "icon" | "text";
  className?: string;
  showText?: boolean;
}

export function Logo({ size = "md", variant = "full", className = "", showText }: LogoProps) {
  const sizes = {
    sm: { height: 24, fontSize: "text-base", iconSize: 20 },
    md: { height: 32, fontSize: "text-xl", iconSize: 28 },
    lg: { height: 40, fontSize: "text-2xl", iconSize: 36 },
    xl: { height: 56, fontSize: "text-4xl", iconSize: 52 }
  };

  const currentSize = typeof size === "number" ? { height: size, fontSize: "text-xl", iconSize: size } : sizes[size];

  if (variant === "icon") {
    return (
      <svg
        width={currentSize.iconSize}
        height={currentSize.iconSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        {/* Outer hexagon with glass effect */}
        <path
          d="M50 5 L85 27.5 L85 72.5 L50 95 L15 72.5 L15 27.5 Z"
          stroke="url(#gradient1)"
          strokeWidth="2.5"
          fill="rgba(255, 255, 255, 0.03)"
          className="animate-pulse-subtle"
        />
        
        {/* Inner diamond representing the core */}
        <path
          d="M50 25 L70 50 L50 75 L30 50 Z"
          fill="url(#gradient2)"
          opacity="0.8"
        />
        
        {/* Center glow point */}
        <circle
          cx="50"
          cy="50"
          r="6"
          fill="white"
          opacity="0.9"
        />
        
        {/* Accent lines */}
        <line x1="50" y1="25" x2="50" y2="15" stroke="url(#gradient3)" strokeWidth="2" opacity="0.6" />
        <line x1="50" y1="75" x2="50" y2="85" stroke="url(#gradient3)" strokeWidth="2" opacity="0.6" />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="gradient3" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  if (variant === "text") {
    return (
      <span
        className={`${currentSize.fontSize} tracking-wider text-foreground ${className}`}
        style={{
          fontFamily: "'Neue Machina', sans-serif",
          fontWeight: 700,
          letterSpacing: "0.1em"
        }}
      >
        AETHER
      </span>
    );
  }

  // Full logo with icon and text
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={currentSize.iconSize}
        height={currentSize.iconSize}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer hexagon with glass effect */}
        <path
          d="M50 5 L85 27.5 L85 72.5 L50 95 L15 72.5 L15 27.5 Z"
          stroke="url(#gradient1-full)"
          strokeWidth="2.5"
          fill="rgba(255, 255, 255, 0.03)"
          className="animate-pulse-subtle"
        />
        
        {/* Inner diamond representing the core */}
        <path
          d="M50 25 L70 50 L50 75 L30 50 Z"
          fill="url(#gradient2-full)"
          opacity="0.8"
        />
        
        {/* Center glow point */}
        <circle
          cx="50"
          cy="50"
          r="6"
          fill="white"
          opacity="0.9"
        />
        
        {/* Accent lines */}
        <line x1="50" y1="25" x2="50" y2="15" stroke="url(#gradient3-full)" strokeWidth="2" opacity="0.6" />
        <line x1="50" y1="75" x2="50" y2="85" stroke="url(#gradient3-full)" strokeWidth="2" opacity="0.6" />
        
        {/* Gradients */}
        <defs>
          <linearGradient id="gradient1-full" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="gradient2-full" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="gradient3-full" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.2" />
          </linearGradient>
        </defs>
      </svg>
      <span
        className={`${currentSize.fontSize} tracking-wider text-foreground`}
        style={{
          fontFamily: "'Neue Machina', sans-serif",
          fontWeight: 700,
          letterSpacing: "0.1em"
        }}
      >
        AETHER
      </span>
    </div>
  );
}

// Animated logo for splash screen
export function AnimatedLogo({ onComplete }: { onComplete?: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="animate-scale-in">
        <Logo size="xl" variant="icon" />
      </div>
      <div className="mt-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
        <Logo size="xl" variant="text" />
      </div>
      <p
        className="mt-2 text-sm text-muted-foreground animate-fade-in"
        style={{ animationDelay: "0.6s", letterSpacing: "0.2em" }}
      >
        TECH WISDOM
      </p>
    </div>
  );
}