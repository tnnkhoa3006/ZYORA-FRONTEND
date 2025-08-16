"use client"

export function AnimalSpinner() {
    return (
        <div className="relative mb-6 sm:mb-8">
            <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 relative">
                <div className="absolute inset-0 gpu-optimized animate-spin-slow">
                    <svg
                        viewBox="0 0 100 100"
                        className="w-full h-full fill-primary drop-shadow-lg"
                        style={{ filter: "drop-shadow(0 3px 6px rgba(0,0,0,0.15))" }}
                    >
                        {/* Head */}
                        <circle cx="50" cy="50" r="28" className="fill-primary stroke-background" strokeWidth="2" />

                        {/* Ears */}
                        <circle cx="32" cy="28" r="9" className="fill-primary stroke-background" strokeWidth="2" />
                        <circle cx="68" cy="28" r="9" className="fill-primary stroke-background" strokeWidth="2" />

                        {/* Eyes */}
                        <circle cx="40" cy="45" r="4" className="fill-background" />
                        <circle cx="60" cy="45" r="4" className="fill-background" />

                        {/* Eye shine */}
                        <circle cx="39" cy="44" r="1.2" className="fill-primary" />
                        <circle cx="59" cy="44" r="1.2" className="fill-primary" />

                        {/* Nose */}
                        <polygon points="48,54 52,54 50,57" className="fill-background" />

                        {/* Mouth */}
                        <path
                            d="M46 58 Q50 62 54 58"
                            stroke="white"
                            strokeWidth="1.5"
                            fill="none"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>

                <div className="absolute inset-0 gpu-optimized animate-spin-fast">
                    <div className="absolute top-0 left-1/2 w-2 h-2 sm:w-3 sm:h-3 bg-accent rounded-full transform -translate-x-1/2 shadow-lg" />
                    <div className="absolute bottom-0 left-1/2 w-2 h-2 sm:w-3 sm:h-3 bg-accent rounded-full transform -translate-x-1/2 shadow-lg" />
                    <div className="absolute left-0 top-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full transform -translate-y-1/2 shadow-lg" />
                    <div className="absolute right-0 top-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-primary rounded-full transform -translate-y-1/2 shadow-lg" />
                </div>

                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
                </div>
            </div>
        </div>
    )
}
