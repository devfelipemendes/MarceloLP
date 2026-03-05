import AnimatedSection from '../ui/AnimatedSection'
import BenefitCard from '../ui/BenefitCard'
import { benefits } from '../../data/benefits'

export default function Benefits() {
  return (
    <section id="benefits" className="bg-primary-50 px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mx-auto mb-16 max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
            Vantagens
          </span>
          <h2 className="font-heading text-3xl font-bold text-gray-900 lg:text-5xl">
            Por que escolher a{' '}
            <span className="text-primary">iGreen Energy</span>?
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Descubra os benefícios de fazer parte da maior comunidade de energia solar compartilhada
            do Brasil.
          </p>
        </AnimatedSection>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => (
            <BenefitCard
              key={benefit.title}
              icon={benefit.icon}
              title={benefit.title}
              description={benefit.description}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
