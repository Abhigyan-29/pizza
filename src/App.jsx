import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyDifferent from './components/WhyDifferent';
import NutritionComparison from './components/NutritionComparison';
import FeaturedMenu from './components/FeaturedMenu';
import IngredientShowcase from './components/IngredientShowcase';
import ProcessTimeline from './components/ProcessTimeline';
import Stats from './components/Stats';
import Reviews from './components/Reviews';
import StorySection from './components/StorySection';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-cream text-nearblack antialiased overflow-x-hidden">
      {/* Dynamic Blurred Sticky Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Why We Are Different Narrative */}
      <WhyDifferent />

      {/* Featured Menu Grid */}
      <FeaturedMenu />

      {/* Ingredient Showcase collage */}
      <IngredientShowcase />

      {/* Nutrition Comparison Table */}
      <NutritionComparison />

      {/* Process Timeline */}
      <ProcessTimeline />

      {/* Dynamic Animated Statistics */}
      <Stats />

      {/* Client Reviews Section */}
      <Reviews />

      {/* Founders & Ingredient Story */}
      <StorySection />

      {/* Frequently Asked Accordion FAQ */}
      <FAQ />

      {/* Full-Width Conversion CTA Banner */}
      <CTA />

      {/* Footer Details */}
      <Footer />
    </div>
  );
}

export default App;
