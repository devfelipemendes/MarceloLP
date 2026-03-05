import { motion } from 'framer-motion'
import { Youtube, Instagram, Linkedin, MessageCircle } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import { WHATSAPP_LINKS, SOCIAL_LINKS } from '../../lib/constants'

export default function Contact() {
  return (
    <section id="contact" className="bg-primary-900 px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          <AnimatedSection direction="left">
            <span className="mb-3 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-primary-light sm:mb-4">
              Contato
            </span>
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl lg:text-5xl">
              Fale com nosso{' '}
              <span className="text-primary-light">consultor</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 sm:mt-6 sm:text-lg">
              Bruno Queiroz — Engenheiro Mecânico especializado em Soluções Renováveis, Executivo em
              Expansão da iGreen Energy e CEO da Net Genius (Agência de Marketing Digital).
            </p>
            <p className="mt-3 text-base text-white/70 sm:mt-4 sm:text-lg">
              Entre em contato para tirar suas dúvidas, conhecer a oportunidade de negócio ou
              começar a economizar na sua conta de energia.
            </p>

            <div className="mt-6 flex gap-3 sm:mt-8 sm:gap-4">
              {[
                { icon: Youtube, href: SOCIAL_LINKS.youtube, label: 'YouTube' },
                { icon: Instagram, href: SOCIAL_LINKS.instagram, label: 'Instagram' },
                { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-primary hover:text-white sm:h-12 sm:w-12"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:rounded-3xl sm:p-8 lg:p-10">
              <h3 className="font-heading text-xl font-bold text-white sm:text-2xl">
                Pronto para começar?
              </h3>
              <p className="mt-2 text-sm text-white/60 sm:mt-3 sm:text-base">
                Clique no botão abaixo e fale diretamente com nosso consultor pelo WhatsApp. É
                rápido, fácil e sem compromisso.
              </p>

              <div className="mt-6 space-y-3 sm:mt-8 sm:space-y-4">
                <motion.a
                  href={WHATSAPP_LINKS.client}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-base font-bold text-white transition-colors hover:bg-primary-light sm:gap-3 sm:px-6 sm:py-4 sm:text-lg"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" />
                  <span>Quero Economizar na Energia</span>
                </motion.a>

                <motion.a
                  href={WHATSAPP_LINKS.licensee}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/10 sm:gap-3 sm:px-6 sm:py-4 sm:text-lg"
                >
                  <MessageCircle className="h-5 w-5 shrink-0" />
                  <span>Quero Ser Licenciado</span>
                </motion.a>
              </div>

              <p className="mt-4 text-center text-xs text-white/40 sm:mt-6 sm:text-sm">
                Atendimento de segunda a sexta, das 8h às 18h
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
