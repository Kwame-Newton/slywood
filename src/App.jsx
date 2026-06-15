import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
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
import Shop from './pages/shop'

// Helper to scroll to top on page change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function HomePage() {
  return (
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
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
