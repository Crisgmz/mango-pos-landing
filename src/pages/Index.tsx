import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BenefitsSection from "@/components/BenefitsSection";
import FiscalSection from "@/components/FiscalSection";
import PartnersSection from "@/components/PartnersSection";
import PricingSection from "@/components/PricingSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import FeaturesSection from "@/components/FeaturesSection";
import PlatformHighlights from "@/components/PlatformHighlights";
import BusinessTypesSection from "@/components/BusinessTypesSection";
import WhatsNewSection from "@/components/WhatsNewSection";
import PageMeta from "@/components/PageMeta";
import SuiteStrip from "@/components/SuiteStrip";

const Index = () => {
  return (
    <div className="landing-page min-h-screen bg-background">
      <PageMeta
        title="MangoPOS | Sistema POS para restaurantes en RD"
        description="Punto de venta para restaurantes que sigue vendiendo sin internet, emite facturas electrónicas (e-CF) y conecta caja, cocina, inventario y contabilidad en un solo sistema."
        path="/"
      />
      <Navbar />
      <main id="contenido">
        <HeroSection />
        <SuiteStrip />
        <PartnersSection />
        <BusinessTypesSection />
        <PlatformHighlights />
        <WhatsNewSection />
        <BenefitsSection />
        <FeaturesSection />
        <FiscalSection />
        <PricingSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
