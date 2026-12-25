export function Logo({ className = 'h-10' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
      <img
        src="/assets/faviconlogo.jpeg"
        alt="NN BILL"
        className="h-full w-auto max-w-full object-contain"
      />
    </span>
  )
}
