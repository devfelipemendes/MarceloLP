import { motion } from 'framer-motion'
import { Star, Award, Trophy, Crown, Gem } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'

const steps = [
  {
    icon: Star,
    level: 'Senior',
    description: 'Alcance 10.000 kWh e comece a construir sua renda recorrente.',
    reward: 'R$ 500/mês',
    color: 'from-primary/80 to-primary',
  },
  {
    icon: Award,
    level: 'Gestor',
    description: 'Atinja 50.000 kWh e desbloqueie a iGreen Experience.',
    reward: 'R$ 2.000/mês',
    color: 'from-primary to-primary-light',
  },
  {
    icon: Trophy,
    level: 'Executivo',
    description: 'Conquiste 150.000 kWh e garanta o Cruzeiro iGreen.',
    reward: 'R$ 5.000/mês',
    color: 'from-primary-light to-emerald-400',
  },
  {
    icon: Crown,
    level: 'Diretor',
    description: 'Alcance 500.000 kWh e ganhe uma viagem internacional.',
    reward: 'R$ 25.000/mês',
    color: 'from-emerald-400 to-amber-400',
  },
  {
    icon: Gem,
    level: 'Acionista',
    description: 'Atinja 1.000.000 kWh e conquiste viagem internacional e ganhos máximos.',
    reward: 'R$ 50.000/mês',
    color: 'from-amber-400 to-yellow-300',
  },
]

export default function CareerPlan() {
  return (
    <section className="bg-primary-900 px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mx-auto mb-10 max-w-2xl text-center sm:mb-16">
          <span className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-primary-light sm:mb-4">
            Plano de Carreira
          </span>
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl lg:text-5xl">
            Cresça com a iGreen Energy
          </h2>
          <p className="mt-3 text-base text-white/60 sm:mt-4 sm:text-lg">
            Um plano de carreira estruturado com premiações e comissões progressivas.
          </p>
        </AnimatedSection>

        <div className="relative">
          {/* Connecting line - desktop only */}
          <div className="absolute top-0 bottom-0 left-1/2 hidden w-0.5 -translate-x-1/2 bg-white/10 lg:block" />

          {/* Mobile: vertical left line */}
          <div className="absolute top-0 bottom-0 left-5 block w-0.5 bg-white/10 sm:left-6 lg:hidden" />

          <div className="space-y-6 lg:space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.level}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative lg:flex lg:items-center ${
                  i % 2 === 0 ? '' : 'lg:flex-row-reverse'
                } lg:py-8`}
              >
                {/* Mobile: step number on left line */}
                <div className="absolute left-5 top-0 z-10 flex sm:left-6 lg:hidden">
                  <div
                    className={`flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-r ${step.color} text-sm font-bold text-white shadow-lg sm:h-12 sm:w-12 sm:text-base`}
                  >
                    {i + 1}
                  </div>
                </div>

                {/* Mobile: content card pushed right */}
                <div className="pl-12 sm:pl-16 lg:hidden">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm sm:rounded-2xl sm:p-6">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-lg bg-gradient-to-r ${step.color} p-2`}>
                        <step.icon className="h-4 w-4 text-white sm:h-5 sm:w-5" />
                      </div>
                      <div>
                        <h3 className="font-heading text-lg font-bold text-white sm:text-xl">
                          {step.level}
                        </h3>
                        <span className="text-xs font-semibold text-primary-light">
                          {step.reward}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-white/60 sm:mt-3 sm:text-base">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Desktop: content card */}
                <div
                  className={`hidden flex-1 lg:block ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}
                >
                  <div
                    className={`inline-block rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm ${
                      i % 2 === 0 ? 'lg:ml-auto' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`rounded-lg bg-gradient-to-r ${step.color} p-2`}>
                        <step.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-heading text-xl font-bold text-white">{step.level}</h3>
                        <span className="text-xs font-semibold text-primary-light">
                          {step.reward}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 max-w-sm text-white/60">{step.description}</p>
                  </div>
                </div>

                {/* Desktop: center dot */}
                <div className="hidden lg:flex lg:shrink-0 lg:items-center lg:justify-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + 0.3, type: 'spring' }}
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r ${step.color} shadow-lg`}
                  >
                    <span className="font-heading text-lg font-bold text-white">{i + 1}</span>
                  </motion.div>
                </div>

                {/* Desktop: spacer */}
                <div className="hidden flex-1 lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
