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
    <main className="min-h-screen bg-background">
      <Header />
      <HeroBanner />
      <SearchCard />
      <FeaturesGrid />

      {/* Featured Projects and News */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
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
