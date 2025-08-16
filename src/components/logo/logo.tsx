export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Animal paw print icon */}
      <div className="relative">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-primary"
        >
          {/* Main paw pad */}
          <ellipse cx="16" cy="20" rx="6" ry="4" fill="currentColor" className="animate-pulse" />
          {/* Toe pads */}
          <circle cx="10" cy="12" r="2.5" fill="currentColor" />
          <circle cx="16" cy="10" r="2.5" fill="currentColor" />
          <circle cx="22" cy="12" r="2.5" fill="currentColor" />
          <circle cx="16" cy="14" r="2" fill="currentColor" />

          {/* Decorative leaves */}
          <path
            d="M26 8c0-2 1-3 3-3s3 1 3 3-1 3-3 3c-1 0-2-1-3-3z"
            fill="currentColor"
            className="text-accent opacity-60"
          />
          <path
            d="M2 6c0-1.5 0.5-2.5 2-2.5s2 1 2 2.5-0.5 2.5-2 2.5-2-1-2-2.5z"
            fill="currentColor"
            className="text-accent opacity-60"
          />
        </svg>
      </div>

      {/* Brand name */}
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-primary font-sans tracking-tight">zyora</span>
        <span className="text-xs text-muted-foreground font-medium -mt-1">animal discovery</span>
      </div>
    </div>
  )
}
