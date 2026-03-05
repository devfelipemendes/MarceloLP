import AnimatedSection from '../ui/AnimatedSection'
import BenefitCard from '../ui/BenefitCard'
import { benefits } from '../../data/benefits'

export default function Benefits() {
  return (
    <section id="benefits" className="bg-primary-50 px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mx-auto mb-10 max-w-2xl text-center sm:mb-16">
          <span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary sm:mb-4">
            Vantagens
          </span>
          <h2 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl lg:text-5xl">
            Por que escolher a{' '}
            <span className="text-primary">iGreen Energy</span>?
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:mt-4 sm:text-lg">
            Descubra os benefícios de fazer parte da maior comunidade de energia solar compartilhada
            do Brasil.
          </p>
        </AnimatedSection>

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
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
