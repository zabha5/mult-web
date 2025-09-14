// src/app/page.jsx
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import DevPromotion from '@/components/DevPromotion';
import Programs from '@/components/Programs';
import Testimonials from '@/components/Testimonials';
import FAQ from '@/components/FAQ';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="bg-white text-gray-800 font-sans">
      <Header />
      
      <main className="pt-32 pb-8">  
          <Hero />
          <About />
        <DevPromotion />
        
        
          <Programs />
          <Testimonials />
        
          <FAQ />
          <CTA />
        
      </main>
      
      <Footer />
    </div>
  );
}