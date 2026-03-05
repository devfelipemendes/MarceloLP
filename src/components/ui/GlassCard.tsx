interface GlassCardProps {
  children: React.ReactNode
  className?: string
}

export default function GlassCard({ children, className = '' }: GlassCardProps) {
  return (
    <div
      className={`rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl ${className}`}
    >
      {children}
    </div>
  )
}
