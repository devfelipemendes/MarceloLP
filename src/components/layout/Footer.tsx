import { Sun, ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark px-4 py-8 text-white/60 sm:py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 sm:gap-6 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <Sun className="h-6 w-6 text-primary" />
          <span className="font-heading text-lg font-bold text-white">iGreen Energy</span>
        </div>

        <p className="text-center text-xs sm:text-sm">
          &copy; {new Date().getFullYear()} Site Desenvolvido por um Licenciado Independente da
          iGreen Energy.
        </p>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-primary"
        >
          <ArrowUp className="h-4 w-4" />
          Topo
        </button>
      </div>
    </footer>
  )
}
