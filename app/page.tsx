import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IntroBlock from "@/components/IntroBlock";
import ExhibitionsSection from "@/components/ExhibitionsSection";
import ArtLabSection from "@/components/ArtLabSection";
import CollectionSection from "@/components/CollectionSection";
import StoriesSection from "@/components/StoriesSection";
import NewsletterStrip from "@/components/NewsletterStrip";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <IntroBlock />
      <ExhibitionsSection />
      <ArtLabSection />
      <CollectionSection />
      <StoriesSection />
      <NewsletterStrip />
      <Footer />
    </main>
  );
}
