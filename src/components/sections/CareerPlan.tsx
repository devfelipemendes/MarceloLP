import { motion } from 'framer-motion'
import { Star, Award, Trophy, Crown } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'

const steps = [
  {
    icon: Star,
    level: 'Iniciante',
    description: 'Comece indicando clientes e ganhe suas primeiras comissões recorrentes.',
    reward: 'Comissão base',
    color: 'from-primary/80 to-primary',
  },
  {
    icon: Award,
    level: 'Consultor',
    description: 'Escale seu negócio com automações e scripts de vendas profissionais.',
    reward: 'Bônus + comissão',
    color: 'from-primary to-primary-light',
  },
  {
    icon: Trophy,
    level: 'Executivo',
    description: 'Lidere uma equipe e multiplique seus ganhos com comissões de equipe.',
    reward: 'Prêmios + bônus',
    color: 'from-primary-light to-emerald-400',
  },
  {
    icon: Crown,
    level: 'Diamante',
    description: 'Alcance o topo com ganhos expressivos e reconhecimento nacional.',
    reward: 'Viagens + prêmios',
    color: 'from-emerald-400 to-yellow-400',
  },
]

export default function CareerPlan() {
  return (
    <section className="bg-primary-900 px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-primary-light">
            Plano de Carreira
          </span>
          <h2 className="font-heading text-3xl font-bold text-white lg:text-5xl">
            Cresça com a iGreen Energy
          </h2>
          <p className="mt-4 text-lg text-white/60">
            Um plano de carreira estruturado com premiações e comissões progressivas.
          </p>
        </AnimatedSection>

        <div className="relative">
          {/* Connecting line */}
          <div className="absolute top-0 bottom-0 left-1/2 hidden w-0.5 -translate-x-1/2 bg-white/10 lg:block" />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.level}
                initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex flex-col gap-6 lg:flex-row lg:items-center ${
                  i % 2 === 0 ? '' : 'lg:flex-row-reverse'
                } lg:py-8`}
              >
                {/* Content card */}
                <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div
                    className={`inline-block rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm ${
                      i % 2 === 0 ? 'lg:ml-auto' : ''
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`rounded-lg bg-gradient-to-r ${step.color} p-2`}
                      >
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

                {/* Center dot */}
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

                {/* Spacer for the other side */}
                <div className="hidden flex-1 lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
