import { ShieldCheck, Scale, FileCheck } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'

export default function Legal() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <AnimatedSection direction="left">
            <span className="mb-4 inline-block rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary">
              Legalidade
            </span>
            <h2 className="font-heading text-2xl font-bold text-gray-900 sm:text-3xl lg:text-5xl">
              A iGreen Energy é{' '}
              <span className="text-primary">100% legalizada</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              Trabalhamos 100% dentro da lei, amparados pela{' '}
              <strong>Lei Nº 14.300 de 6 de Janeiro de 2022</strong>, que regulamenta a geração
              distribuída e compartilhada de energia no Brasil. Essa lei garante o direito do
              consumidor de escolher entre energia hídrica ou solar.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              Toda a nossa operação é transparente, segura e auditada, garantindo tranquilidade para
              nossos clientes e licenciados.
            </p>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                {
                  icon: Scale,
                  title: 'Lei 14.300/2022',
                  text: 'Marco legal da geração distribuída no Brasil',
                },
                {
                  icon: ShieldCheck,
                  title: 'Operação Segura',
                  text: 'Processos auditados e transparentes',
                },
                {
                  icon: FileCheck,
                  title: 'Contratos Claros',
                  text: 'Sem letras miúdas, sem surpresas',
                },
                {
                  icon: ShieldCheck,
                  title: 'Sem Fidelidade',
                  text: 'Cancele quando quiser, sem multas',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-gray-100 bg-gray-50 p-4 transition-all hover:-translate-y-1 hover:shadow-lg sm:rounded-2xl sm:p-6"
                >
                  <item.icon className="mb-3 h-8 w-8 text-primary" />
                  <h3 className="font-heading font-bold text-gray-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-600">{item.text}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
