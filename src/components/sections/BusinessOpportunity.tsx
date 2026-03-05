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
    <section id="business" className="bg-white px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection direction="left">
            <div className="relative">
              <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-primary-dark p-1">
                <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl bg-gradient-to-br from-primary-900 to-primary-dark p-8 text-center">
                  <motion.div
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    <TrendingUp className="mb-6 h-20 w-20 text-primary-light" />
                  </motion.div>
                  <h3 className="font-heading text-3xl font-bold text-white">
                    Negócio Lucrativo
                  </h3>
                  <p className="mt-3 text-white/70">
                    Construa uma renda recorrente com energia solar
                  </p>

                  <div className="mt-8 grid w-full grid-cols-2 gap-3">
                    {[
                      { value: 'R$5k+', label: 'Renda mensal' },
                      { value: '100%', label: 'Digital' },
                      { value: '24/7', label: 'Suporte' },
                      { value: '0', label: 'Investimento' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl bg-white/10 px-3 py-4 backdrop-blur-sm"
                      >
                        <div className="font-heading text-xl font-bold text-primary-light">
                          {item.value}
                        </div>
                        <div className="text-xs text-white/60">{item.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Decorative dots */}
              <div className="absolute -top-4 -left-4 h-20 w-20 rounded-2xl bg-primary/10" />
              <div className="absolute -right-4 -bottom-4 h-16 w-16 rounded-full bg-primary-light/20" />
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <span className="mb-4 inline-block rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary">
              Oportunidade de Negócio
            </span>
            <h2 className="font-heading text-3xl font-bold text-gray-900 lg:text-5xl">
              Torne-se um{' '}
              <span className="text-primary">Licenciado iGreen</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Além de economizar na sua conta de energia, você pode construir um negócio lucrativo
              como Licenciado iGreen Energy. Ganhe comissões recorrentes por cada cliente e tenha
              acesso a uma estrutura digital completa para escalar seus resultados.
            </p>

            <div className="mt-8 space-y-4">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <feature.icon className="h-5 w-5 text-primary" />
                  </div>
                  <span className="text-gray-700">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            <a
              href={WHATSAPP_LINKS.licensee}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-bold text-white transition-all hover:scale-105 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/30"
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
