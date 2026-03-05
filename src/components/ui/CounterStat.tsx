import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

interface CounterStatProps {
  end: number
  suffix?: string
  label: string
}

export default function CounterStat({ end, suffix = '', label }: CounterStatProps) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <div ref={ref} className="text-center">
      <div className="font-heading text-2xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
        {inView ? <CountUp end={end} duration={2.5} separator="." /> : '0'}
        {suffix}
      </div>
      <p className="mt-2 text-sm text-gray-500">{label}</p>
    </div>
  )
}
