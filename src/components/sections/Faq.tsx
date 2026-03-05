import AnimatedSection from '../ui/AnimatedSection'
import AccordionItem from '../ui/AccordionItem'
import { faqItems } from '../../data/faq'

export default function Faq() {
  return (
    <section id="faq" className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <AnimatedSection className="mb-10 text-center sm:mb-16">
          <span className="mb-3 inline-block rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary sm:mb-4">
            Dúvidas Frequentes
          </span>
          <h2 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl lg:text-5xl">
            Perguntas <span className="text-primary">Frequentes</span>
          </h2>
          <p className="mt-3 text-base text-gray-600 sm:mt-4 sm:text-lg">
            Tire suas dúvidas sobre a iGreen Energy e a energia solar compartilhada.
          </p>
        </AnimatedSection>

        <AnimatedSection>
          <div className="rounded-2xl border border-gray-100 bg-white p-2 shadow-sm sm:p-6">
            {faqItems.map((item) => (
              <AccordionItem key={item.question} {...item} />
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
