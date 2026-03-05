import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'
import { WHATSAPP_LINKS } from '../../lib/constants'

export default function Hero() {
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      {/* Background gradient */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-dark to-primary"
      />

      {/* Animated decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Sun rays */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-32 -right-32 h-96 w-96 opacity-10"
        >
          <svg viewBox="0 0 200 200" className="h-full w-full text-white">
            <circle cx="100" cy="100" r="40" fill="currentColor" />
            {[...Array(12)].map((_, i) => (
              <rect
                key={i}
                x="96"
                y="10"
                width="8"
                height="30"
                rx="4"
                fill="currentColor"
                transform={`rotate(${i * 30} 100 100)`}
              />
            ))}
          </svg>
        </motion.div>

        {/* Floating circles */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 left-10 h-32 w-32 rounded-full bg-primary-light/10"
        />
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-40 left-1/4 h-20 w-20 rounded-full bg-white/5"
        />
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-1/4 bottom-1/3 h-16 w-16 rounded-full bg-primary-light/8"
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-4 text-center lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur-sm"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary-light" />
          <span className="text-sm font-medium text-white/90">
            +120 mil clientes satisfeitos
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-heading text-4xl leading-tight font-extrabold text-white md:text-5xl lg:text-7xl"
        >
          Economize até{' '}
          <span className="bg-gradient-to-r from-primary-light to-white bg-clip-text text-transparent">
            2 contas de energia
          </span>{' '}
          por ano
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 max-w-2xl text-lg text-white/80 md:text-xl"
        >
          Energia solar compartilhada sem precisar instalar painéis. Sem investimento inicial, sem
          fidelidade, sem burocracia.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <a
            href={WHATSAPP_LINKS.client}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-primary-900 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-primary/30"
          >
            Quero Economizar
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={WHATSAPP_LINKS.licensee}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2 rounded-full border-2 border-white/30 px-8 py-4 text-lg font-bold text-white backdrop-blur-sm transition-all hover:scale-105 hover:border-white/60 hover:bg-white/10"
          >
            <Play className="h-5 w-5" />
            Quero Ser Licenciado
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-xs text-white/50">Role para baixo</span>
            <div className="h-10 w-6 rounded-full border-2 border-white/30 p-1">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-white/60"
              />
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}
