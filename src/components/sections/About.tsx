import AnimatedSection from '../ui/AnimatedSection'
import CounterStat from '../ui/CounterStat'

const stats = [
  { end: 120, suffix: 'k+', label: 'Clientes Satisfeitos' },
  { end: 100, suffix: '+', label: 'Usinas Solares' },
  { end: 9, suffix: '', label: 'Estados Atendidos' },
  { end: 30, suffix: 'k+', label: 'Parceiros no Clube' },
]

export default function About() {
  return (
    <section id="about" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <AnimatedSection direction="left">
            <span className="mb-3 inline-block rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary sm:mb-4">
              Sobre a iGreen Energy
            </span>
            <h2 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl lg:text-5xl">
              A maior empresa de{' '}
              <span className="text-primary">energia solar compartilhada</span> do Brasil
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600 sm:mt-6 sm:text-lg">
              Fundada com a missão de democratizar o acesso à energia solar, a iGreen Energy permite
              que qualquer pessoa economize na conta de energia sem precisar investir em painéis
              solares. Com mais de 100 usinas solares e presença em 9 estados, conectamos você a uma
              energia mais limpa e barata.
            </p>
            <p className="mt-3 text-base leading-relaxed text-gray-600 sm:mt-4 sm:text-lg">
              Além da economia, oferecemos um clube de benefícios exclusivo com descontos em mais de
              30 mil estabelecimentos e um programa de indicação que gera renda extra para nossos
              clientes.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="grid grid-cols-2 gap-3 sm:gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-6"
                >
                  <CounterStat end={stat.end} suffix={stat.suffix} label={stat.label} />
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
