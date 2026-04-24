import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import ParallaxSection from '@/components/ParallaxSection'
import Stats from '@/components/Stats'
import HorizontalScroll from '@/components/HorizontalScroll'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <ParallaxSection />
        <HorizontalScroll />
        <Stats />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
