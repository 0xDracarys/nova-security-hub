import HeroSection from "@/components/HeroSection";
import BentoGrid from "@/components/BentoGrid";
import SecurityAuditor from "@/components/SecurityAuditor";
import Layout from "@/components/Layout";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <div id="features">
        <BentoGrid />
      </div>
      <div id="security">
        <SecurityAuditor />
      </div>
    </Layout>
  );
};

export default Index;
