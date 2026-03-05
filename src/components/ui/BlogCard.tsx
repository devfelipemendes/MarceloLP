import { motion } from 'framer-motion'
import { ArrowUpRight, Calendar } from 'lucide-react'

interface BlogCardProps {
  title: string
  excerpt: string
  date: string
  tag: string
  index: number
}

export default function BlogCard({ title, excerpt, date, tag, index }: BlogCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-primary/10 bg-white transition-all hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10"
    >
      {/* Colored top bar */}
      <div className="h-36 bg-gradient-to-br from-primary to-primary-dark p-4 transition-all group-hover:from-primary-dark group-hover:to-primary-900 sm:h-48 sm:p-6">
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          {tag}
        </span>
        <div className="mt-auto flex h-full items-end">
          <ArrowUpRight className="ml-auto h-6 w-6 text-white/40 transition-all group-hover:text-white" />
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="mb-3 flex items-center gap-2 text-sm text-gray-400">
          <Calendar className="h-4 w-4" />
          {date}
        </div>
        <h3 className="font-heading text-lg font-bold text-gray-900 transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-gray-600">{excerpt}</p>
      </div>
    </motion.article>
  )
}
