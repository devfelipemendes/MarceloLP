import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import useScrollDirection from '../../hooks/useScrollDirection'
import { NAV_ITEMS } from '../../lib/constants'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollDirection, scrollY } = useScrollDirection()

  const isHidden = scrollDirection === 'down' && scrollY > 200
  const hasBg = scrollY > 50

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: isHidden && !mobileOpen ? -100 : 0 }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 right-0 left-0 z-50 transition-colors duration-300 ${
          hasBg || mobileOpen ? 'bg-white/95 shadow-lg backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:py-4 lg:px-8">
          <a href="#hero" className="flex items-center gap-2">
            <img
              src={hasBg || mobileOpen ? '/igreen-icon.png' : '/igreen-icon-white.png'}
              alt="iGreen Energy"
              className="h-8 w-8 sm:h-9 sm:w-9"
            />
            <span
              className={`font-heading text-lg font-bold sm:text-xl ${hasBg || mobileOpen ? 'text-primary-900' : 'text-white'}`}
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
            className={`relative z-50 p-1 lg:hidden ${hasBg || mobileOpen ? 'text-gray-700' : 'text-white'}`}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-5 bg-white/98 backdrop-blur-sm sm:gap-6 lg:hidden"
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="font-heading text-xl font-semibold text-gray-800 transition-colors hover:text-primary sm:text-2xl"
              >
                {item.label}
              </motion.a>
            ))}
            <a
              href="#hero"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-primary px-8 py-3 text-base font-semibold text-white transition-all hover:bg-primary-dark sm:text-lg"
            >
              Economize Agora
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
