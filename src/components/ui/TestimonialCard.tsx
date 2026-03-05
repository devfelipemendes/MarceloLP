import { Quote } from 'lucide-react'

interface TestimonialCardProps {
  name: string
  role: string
  text: string
  avatar: string
}

export default function TestimonialCard({ name, role, text, avatar }: TestimonialCardProps) {
  return (
    <div className="rounded-2xl border border-primary/10 bg-white p-8 shadow-sm">
      <Quote className="mb-4 h-8 w-8 text-primary/30" />
      <p className="text-gray-600 leading-relaxed">{text}</p>
      <div className="mt-6 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
          {avatar}
        </div>
        <div>
          <p className="font-heading font-semibold text-gray-900">{name}</p>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>
    </div>
  )
}
