export function ProgressBar() {
  return (
    <div className="mt-6 sm:mt-8 w-48 sm:w-64 mx-auto">
      <div className="h-1.5 sm:h-2 bg-muted rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full animate-loading-progress gpu-optimized" />
      </div>
    </div>
  )
}
