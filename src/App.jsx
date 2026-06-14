import Navbar from './components/Navbar'
import Hero from './components/Hero'
import MostPopular from './components/MostPopular'
import CollectionBanner from './components/CollectionBanner'
import NewArrivals from './components/NewArrivals'
import EditorialStrips from './components/EditorialStrips'
import CountdownBanner from './components/CountdownBanner'
import SmallGrid from './components/SmallGrid'
import Testimonial from './components/Testimonial'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MostPopular />
        <CollectionBanner />
        <NewArrivals />
        <EditorialStrips />
        <CountdownBanner />
        <SmallGrid />
        <Testimonial />
        <FAQ />
      </main>
      <Footer />
    </>
  )
}
