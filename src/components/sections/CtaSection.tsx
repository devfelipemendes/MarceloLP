import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { WHATSAPP_LINKS } from '../../lib/constants'

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary-900 px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
      {/* Animated background shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-20 -left-20 h-40 w-40 rounded-full bg-white/5 sm:h-60 sm:w-60"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-20 -bottom-20 h-48 w-48 rounded-full bg-white/5 sm:h-80 sm:w-80"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm sm:mb-6 sm:h-16 sm:w-16"
        >
          <Zap className="h-6 w-6 text-white sm:h-8 sm:w-8" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading text-2xl font-bold text-white sm:text-3xl lg:text-5xl"
        >
          Chegou a hora de{' '}
          <span className="bg-gradient-to-r from-white to-primary-light bg-clip-text text-transparent">
            economizar
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mx-auto mt-4 max-w-2xl text-base text-white/80 sm:mt-6 sm:text-lg"
        >
          Não perca mais tempo pagando caro na sua conta de energia. Faça parte da revolução da
          energia solar compartilhada e comece a economizar agora mesmo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 flex w-full flex-col items-center justify-center gap-3 px-2 sm:mt-10 sm:flex-row sm:gap-4 sm:px-0"
        >
          <motion.a
            href={WHATSAPP_LINKS.client}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-base font-bold text-primary-900 shadow-2xl shadow-black/20 transition-colors sm:w-auto sm:px-10 sm:py-4 sm:text-lg"
          >
            Quero Economizar Agora
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </motion.a>

          <motion.a
            href={WHATSAPP_LINKS.licensee}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-white/30 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-white/10 sm:w-auto sm:px-10 sm:py-4 sm:text-lg"
          >
            Quero Ser Licenciado
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
