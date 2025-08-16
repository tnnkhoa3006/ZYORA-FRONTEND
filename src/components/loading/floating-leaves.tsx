export function FloatingLeaves() {
  const leaves = [
    { size: "w-3 h-3 sm:w-4 sm:h-4", position: "top-[15%] left-[8%]", delay: "0s", duration: "3s" },
    { size: "w-2 h-2 sm:w-3 sm:h-3", position: "top-[25%] right-[15%]", delay: "1s", duration: "4s" },
    { size: "w-4 h-4 sm:w-5 sm:h-5", position: "bottom-[35%] left-[12%]", delay: "2s", duration: "3.5s" },
    { size: "w-3 h-3 sm:w-4 sm:h-4", position: "bottom-[15%] right-[8%]", delay: "0.5s", duration: "4.5s" },
  ]

  return (
    <div className="absolute inset-0 pointer-events-none">
      {leaves.map((leaf, index) => (
        <div
          key={index}
          className={`absolute ${leaf.size} ${leaf.position} bg-primary/20 rounded-full animate-float-gentle gpu-optimized`}
          style={{
            animationDelay: leaf.delay,
            animationDuration: leaf.duration,
          }}
        />
      ))}
    </div>
  )
}
