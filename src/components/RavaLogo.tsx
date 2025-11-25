interface RavaLogoProps {
  size?: number;
  className?: string;
  showText?: boolean;
}

export function RavaLogo({ size = 32, className = "", showText = true }: RavaLogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Premium minimal tech logo - abstract circuit/chip inspired */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Outer frame - premium geometric border */}
        <rect 
          x="6" 
          y="6" 
          width="28" 
          height="28" 
          rx="4"
          stroke="currentColor" 
          strokeWidth="1.5"
          fill="none"
        />
        
        {/* Inner R letterform with tech aesthetic */}
        <path
          d="M14 28V12H21C22.6569 12 24 13.3431 24 15V16C24 17.1046 23.1046 18 22 18L25.5 28H22L19 18.5H17.5V28H14Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        
        {/* Tech accent - corner nodes */}
        <circle cx="10" cy="10" r="1.5" fill="currentColor" />
        <circle cx="30" cy="10" r="1.5" fill="currentColor" />
        <circle cx="10" cy="30" r="1.5" fill="currentColor" />
        <circle cx="30" cy="30" r="1.5" fill="currentColor" />
      </svg>
      
      {showText && (
        <span className="font-semibold tracking-tight" style={{ fontSize: size * 0.5 }}>
          Rava
        </span>
      )}
    </div>
  );
}