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
    <section id="about" className="bg-white px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection direction="left">
            <span className="mb-4 inline-block rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary">
              Sobre a iGreen Energy
            </span>
            <h2 className="font-heading text-3xl font-bold text-gray-900 lg:text-5xl">
              A maior empresa de{' '}
              <span className="text-primary">energia solar compartilhada</span> do Brasil
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Fundada com a missão de democratizar o acesso à energia solar, a iGreen Energy permite
              que qualquer pessoa economize na conta de energia sem precisar investir em painéis
              solares. Com mais de 100 usinas solares e presença em 9 estados, conectamos você a uma
              energia mais limpa e barata.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Além da economia, oferecemos um clube de benefícios exclusivo com descontos em mais de
              30 mil estabelecimentos e um programa de indicação que gera renda extra para nossos
              clientes.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-gray-100 bg-gray-50 p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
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
