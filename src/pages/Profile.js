import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import TopRecommendation from "../components/TopRecommendation";
import MapView from "../components/MapView";
import CardGrid from "../components/CardGrid";

export default function Profile() {
  return (
    <div className="bg-gray-50">
      {/* Navbar (fixed) */}
      <Navbar />

      {/* Page content (offset by navbar height) */}
      <div className="pt-20">
        {" "}
        {/* 👈 adds space equal to navbar */}
        <HeroSection />
        <TopRecommendation />
        <section className="p-6">
          <h2 className="text-xl font-bold mb-4">Map</h2>
          <MapView />
        </section>
        <CardGrid />
        <footer className="p-6 text-center text-gray-500 text-sm">
          © 2025 Rexby Clone. All rights reserved.
        </footer>
      </div>
    </div>
  );
}
