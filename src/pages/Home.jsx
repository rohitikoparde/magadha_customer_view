import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import HeroCarousel from "../components/HeroCarousel";
import IntroSection from "../components/IntroSection";
import ServicesGrid from "../components/ServicesGrid";
import Footer from "../components/Footer";
import CategoryGallery from "../components/CategoryGallery";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      {/* Top bar / announcements */}
      <TopBar />

      {/* Navigation */}
      {/* <Navbar /> */}

      {/* Main content */}
      <main className="flex-1">
        {/* Hero */}
        <section aria-label="Hero" className="py-6">
          <div className="container mx-auto px-4">
            <HeroCarousel />
          </div>
        </section>

        {/* Category Gallery */}
        <section aria-label="Categories" className="py-6 bg-gray-50">
          <div className="container mx-auto px-4">
            <CategoryGallery />
          </div>
        </section>

        {/* Intro / About */}
        <section aria-label="Introduction" className="py-8">
          <div className="container mx-auto px-4">
            <IntroSection />
          </div>
        </section>

        {/* Services */}
        <section aria-label="Services" className="py-8 bg-gray-50">
          <div className="container mx-auto px-4">
            <ServicesGrid />
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

