import SeoHead from "../../components/common/SeoHead";
import HeroSection from "../../components/home/HeroSection";
import StatsSection from "../../components/home/StatsSection";
import BusinessAISection from "../../components/home/BusinessAISection";
import SolutionsSection from "../../components/home/SolutionsSection";
import BusinessFunctionsSection from "../../components/home/BusinessFunctionsSection";
import DataIntelligenceSection from "../../components/home/DataIntelligenceSection";
import WhyChooseUsSection from "../../components/home/WhyChooseUsSection";
import HomeCTASection from "../../components/home/HomeCTASection";

function HomePage() {
  return (
    <>
      <SeoHead
        title="LogicoreOne | AI, Intelligent Automation & Modern Software"
        description="LogicoreOne builds practical Artificial Intelligence, Generative AI, AI Agents, RAG, intelligent automation, data analytics, and modern software solutions."
        path="/"
      />
      <HeroSection />
      <StatsSection />
      <BusinessAISection />
      <SolutionsSection />
      <BusinessFunctionsSection />
      <DataIntelligenceSection />
      <WhyChooseUsSection />
      <HomeCTASection />
    </>
  );
}

export default HomePage;
