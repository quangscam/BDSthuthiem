import Header from '@/components/header';
import HeroBanner from '@/components/hero-banner';
import SearchCard from '@/components/search-card';
import FeaturesGrid from '@/components/features-grid';
import FeaturedProjects from '@/components/featured-projects';
import NewsSidebar from '@/components/news-sidebar';
import MapSection from '@/components/map-section';
import FloatingButtons from '@/components/floating-buttons';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f8f8]">
      <Header />
      <HeroBanner />
      <SearchCard />
      <FeaturesGrid />

      <section className="px-5 py-6 md:py-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px]">
            <div>
              <FeaturedProjects />
            </div>
            <div>
              <NewsSidebar />
            </div>
          </div>
        </div>
      </section>

      <MapSection />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
