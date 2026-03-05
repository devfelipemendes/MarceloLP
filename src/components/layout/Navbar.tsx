import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun } from 'lucide-react'
import useScrollDirection from '../../hooks/useScrollDirection'
import { NAV_ITEMS } from '../../lib/constants'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollDirection, scrollY } = useScrollDirection()

  const isHidden = scrollDirection === 'down' && scrollY > 200
  const hasBg = scrollY > 50

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isHidden ? -100 : 0 }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
          hasBg ? 'bg-white/95 shadow-lg backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <a href="#hero" className="flex items-center gap-2">
            <Sun className={`h-8 w-8 ${hasBg ? 'text-primary' : 'text-white'}`} />
            <span
              className={`font-heading text-xl font-bold ${hasBg ? 'text-primary-900' : 'text-white'}`}
            >
              iGreen Energy
            </span>
          </a>

          <div className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full ${
                  hasBg ? 'text-gray-700 hover:text-primary' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <a
            href="#hero"
            className="hidden rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-all hover:scale-105 hover:bg-primary-dark lg:block"
          >
            Economize Agora
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden ${hasBg ? 'text-gray-700' : 'text-white'}`}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-6 bg-primary-900/95 backdrop-blur-md lg:hidden"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-heading text-2xl font-semibold text-white transition-colors hover:text-primary-light"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#hero"
              onClick={() => setMobileOpen(false)}
              className="mt-4 rounded-full bg-primary px-8 py-3 text-lg font-semibold text-white transition-all hover:bg-primary-light"
            >
              Economize Agora
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
