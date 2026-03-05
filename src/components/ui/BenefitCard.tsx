import { motion } from 'framer-motion'
import type { LucideIcon } from 'lucide-react'

interface BenefitCardProps {
  icon: LucideIcon
  title: string
  description: string
  index: number
}

export default function BenefitCard({ icon: Icon, title, description, index }: BenefitCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group rounded-xl border border-primary/10 bg-white p-5 transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 sm:rounded-2xl sm:p-8"
    >
      <motion.div
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: index * 0.5 }}
        className="mb-5 inline-flex rounded-xl bg-primary/10 p-3"
      >
        <Icon className="h-7 w-7 text-primary" />
      </motion.div>
      <h3 className="font-heading text-lg font-bold text-gray-900">{title}</h3>
      <p className="mt-3 text-gray-600 leading-relaxed">{description}</p>
    </motion.div>
  )
}
