import Navbar from './components/layout/Navbar'
import ScrollProgressBar from './components/layout/ScrollProgressBar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Benefits from './components/sections/Benefits'
import BusinessOpportunity from './components/sections/BusinessOpportunity'
import CareerPlan from './components/sections/CareerPlan'
import Testimonials from './components/sections/Testimonials'
import CtaSection from './components/sections/CtaSection'
import Legal from './components/sections/Legal'
import BlogPosts from './components/sections/BlogPosts'
import Faq from './components/sections/Faq'
import Contact from './components/sections/Contact'
import Footer from './components/layout/Footer'
import WhatsAppButton from './components/ui/WhatsAppButton'

export default function App() {
  return (
    <>
      <ScrollProgressBar />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Benefits />
        <BusinessOpportunity />
        <CareerPlan />
        <Testimonials />
        <CtaSection />
        <Legal />
        <BlogPosts />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
