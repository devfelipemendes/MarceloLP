import { motion } from 'framer-motion'
import { TrendingUp, DollarSign, Headphones, Rocket } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import { WHATSAPP_LINKS } from '../../lib/constants'

const features = [
  { icon: DollarSign, text: 'Comissão recorrente por cliente' },
  { icon: Rocket, text: 'Automações e scripts de vendas' },
  { icon: Headphones, text: 'Mentorias e suporte especializado' },
  { icon: TrendingUp, text: 'Plano de carreira com progressão' },
]

export default function BusinessOpportunity() {
  return (
    <section id="business" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <AnimatedSection direction="left">
            <div className="relative mx-auto max-w-sm sm:max-w-none">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-primary-dark p-1 sm:aspect-square sm:rounded-3xl">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-primary-900 to-primary-dark p-6 text-center sm:rounded-3xl sm:p-8">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <TrendingUp className="mb-4 h-14 w-14 text-primary-light sm:mb-6 sm:h-20 sm:w-20" />
                  </motion.div>
                  <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                    Negócio Lucrativo
                  </h3>
                  <p className="mt-2 text-sm text-white/70 sm:mt-3 sm:text-base">
                    Construa uma renda recorrente com energia solar
                  </p>

                  <div className="mt-5 grid w-full grid-cols-2 gap-2 sm:mt-8 sm:gap-3">
                    {[
                      { value: 'R$5k+', label: 'Renda mensal' },
                      { value: '100%', label: 'Digital' },
                      { value: '24/7', label: 'Suporte' },
                      { value: '0', label: 'Investimento' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-lg bg-white/10 px-2 py-3 backdrop-blur-sm sm:rounded-xl sm:px-3 sm:py-4"
                      >
                        <div className="font-heading text-lg font-bold text-primary-light sm:text-xl">
                          {item.value}
                        </div>
                        <div className="text-[10px] text-white/60 sm:text-xs">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative dots - hidden on small mobile to prevent overflow */}
              <div className="absolute -top-4 -left-4 hidden h-20 w-20 rounded-2xl bg-primary/10 sm:block" />
              <div className="absolute -right-4 -bottom-4 hidden h-16 w-16 rounded-full bg-primary-light/20 sm:block" />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <span className="mb-3 inline-block rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary sm:mb-4">
              Oportunidade de Negócio
            </span>
            <h2 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl lg:text-5xl">
              Torne-se um{' '}
              <span className="text-primary">Licenciado iGreen</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gray-600 sm:mt-6 sm:text-lg">
              Além de economizar na sua conta de energia, você pode construir um negócio lucrativo
              como Licenciado iGreen Energy. Ganhe comissões recorrentes por cada cliente e tenha
              acesso a uma estrutura digital completa para escalar seus resultados.
            </p>

            <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 sm:gap-4"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 sm:h-10 sm:w-10">
                    <feature.icon className="h-4 w-4 text-primary sm:h-5 sm:w-5" />
                  </div>
                  <span className="text-sm text-gray-700 sm:text-base">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            <a
              href={WHATSAPP_LINKS.licensee}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-base font-bold text-white transition-all hover:scale-105 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30 sm:mt-10 sm:px-8 sm:py-4 sm:text-lg"
            >
              Quero Ser um Licenciado
              <Rocket className="h-5 w-5" />
            </a>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
