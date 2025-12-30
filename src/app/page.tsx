import Hero from '@/components/sections/home/Hero'
import About from '@/components/sections/home/About'
import Features from '@/components/sections/home/Features'
import Gallery from '@/components/sections/home/Gallery'
import Download from '@/components/sections/home/Download'
import Testimonials from '@/components/sections/home/Testimonials'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="features">
        <Features />
      </section>
      <section id="gallery">
        <Gallery />
      </section>
      <section id="download">
        <Download />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
    </>
  )
}