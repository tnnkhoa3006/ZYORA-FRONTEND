export function BackgroundSilhouettes() {
  return (
    <div className="absolute inset-0 pointer-events-none opacity-5">
      {/* Cat silhouette - responsive positioning */}
      <div
        className="absolute top-[15%] right-[10%] sm:top-[20%] sm:right-[15%] w-24 h-24 sm:w-32 sm:h-32 animate-pulse gpu-optimized"
        style={{ animationDelay: "1s", animationDuration: "4s" }}
      >
        <svg viewBox="0 0 100 100" className="w-full h-full fill-foreground">
          <path d="M20 30L25 20L35 25L30 35C25 32 20 30 20 30ZM70 25L80 20L85 30C85 30 80 32 75 35L70 25ZM50 35C65 35 75 45 75 60C75 75 65 85 50 85C35 85 25 75 25 60C25 45 35 35 50 35ZM40 55C43 55 45 57 45 60C45 63 43 65 40 65C37 65 35 63 35 60C35 57 37 55 40 55ZM60 55C63 55 65 57 65 60C65 63 63 65 60 65C57 65 55 63 55 60C55 57 57 55 60 55Z" />
        </svg>
      </div>

      {/* Dog silhouette - responsive positioning */}
      <div
        className="absolute bottom-[15%] left-[10%] sm:bottom-[20%] sm:left-[15%] w-32 h-24 sm:w-40 sm:h-32 animate-pulse gpu-optimized"
        style={{ animationDelay: "2s", animationDuration: "5s" }}
      >
        <svg viewBox="0 0 120 100" className="w-full h-full fill-foreground">
          <path d="M30 40C25 35 20 40 20 45L25 50C30 45 30 40 30 40ZM90 40C95 35 100 40 100 45L95 50C90 45 90 40 90 40ZM60 30C75 30 85 40 85 55C85 70 75 80 60 80C45 80 35 70 35 55C35 40 45 30 60 30ZM50 50C53 50 55 52 55 55C55 58 53 60 50 60C47 60 45 58 45 55C45 52 47 50 50 50ZM70 50C73 50 75 52 75 55C75 58 73 60 70 60C67 60 65 58 65 55C65 52 67 50 70 50ZM60 65C65 65 68 62 68 58H52C52 62 55 65 60 65Z" />
        </svg>
      </div>
    </div>
  )
}
