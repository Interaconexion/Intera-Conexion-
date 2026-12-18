import Header from "./components/Header";
import Hero from "./components/Hero";
import DistributionLines from "./components/DistributionLines";
import SupplyModels from "./components/SupplyModels";
import WhyIntera from "./components/WhyIntera";
import ClosingBanner from "./components/ClosingBanner";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FA] text-[#1A2B2E] selection:bg-[#2E9E8F]/20 selection:text-[#0E3B43]">
      <Header />
      <main className="flex-1">
        <Hero />
        <DistributionLines />
        <SupplyModels />
        <WhyIntera />
        <ClosingBanner />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
