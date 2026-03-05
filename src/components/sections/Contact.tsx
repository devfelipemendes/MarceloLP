import { motion } from 'framer-motion'
import { Youtube, Instagram, Linkedin, MessageCircle } from 'lucide-react'
import AnimatedSection from '../ui/AnimatedSection'
import { WHATSAPP_LINKS, SOCIAL_LINKS } from '../../lib/constants'

export default function Contact() {
  return (
    <section id="contact" className="bg-primary-900 px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimatedSection direction="left">
            <span className="mb-4 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-semibold text-primary-light">
              Contato
            </span>
            <h2 className="font-heading text-3xl font-bold text-white lg:text-5xl">
              Fale com nosso{' '}
              <span className="text-primary-light">consultor</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/70">
              Bruno Queiroz — Engenheiro Mecânico especializado em Soluções Renováveis, Executivo em
              Expansão da iGreen Energy e CEO da Net Genius (Agência de Marketing Digital).
            </p>
            <p className="mt-4 text-lg text-white/70">
              Entre em contato para tirar suas dúvidas, conhecer a oportunidade de negócio ou
              começar a economizar na sua conta de energia.
            </p>

            <div className="mt-8 flex gap-4">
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
                  className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-primary hover:text-white"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection direction="right" delay={0.2}>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm lg:p-10">
              <h3 className="font-heading text-2xl font-bold text-white">
                Pronto para começar?
              </h3>
              <p className="mt-3 text-white/60">
                Clique no botão abaixo e fale diretamente com nosso consultor pelo WhatsApp. É rápido, fácil e sem compromisso.
              </p>

              <div className="mt-8 space-y-4">
                <motion.a
                  href={WHATSAPP_LINKS.client}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-primary-light"
                >
                  <MessageCircle className="h-5 w-5" />
                  Quero Economizar na Energia
                </motion.a>

                <motion.a
                  href={WHATSAPP_LINKS.licensee}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/20 px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircle className="h-5 w-5" />
                  Quero Ser Licenciado
                </motion.a>
              </div>

              <p className="mt-6 text-center text-sm text-white/40">
                Atendimento de segunda a sexta, das 8h às 18h
              </p>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
