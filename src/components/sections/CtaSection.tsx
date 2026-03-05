import { motion } from 'framer-motion'
import { ArrowRight, Zap } from 'lucide-react'
import { WHATSAPP_LINKS } from '../../lib/constants'

export default function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary via-primary-dark to-primary-900 px-4 py-20 lg:py-28">
      {/* Animated background shapes */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-20 -left-20 h-60 w-60 rounded-full bg-white/5"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-20 -bottom-20 h-80 w-80 rounded-full bg-white/5"
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm"
        >
          <Zap className="h-8 w-8 text-white" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-heading text-3xl font-bold text-white lg:text-5xl"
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
          className="mx-auto mt-6 max-w-2xl text-lg text-white/80"
        >
          Não perca mais tempo pagando caro na sua conta de energia. Faça parte da revolução da
          energia solar compartilhada e comece a economizar agora mesmo.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <motion.a
            href={WHATSAPP_LINKS.client}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center gap-2 rounded-full bg-white px-10 py-4 text-lg font-bold text-primary-900 shadow-2xl shadow-black/20 transition-colors"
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
            className="flex items-center gap-2 rounded-full border-2 border-white/30 px-10 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10"
          >
            Quero Ser Licenciado
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
