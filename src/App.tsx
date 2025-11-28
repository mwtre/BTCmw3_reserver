import { useMemo } from "react";
import { useBTCPrice } from "./hooks/useBTCPrice";
import { useTheme } from "./contexts/ThemeContext";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { HeroSection } from "./components/HeroSection/HeroSection";
import { DashboardMetrics } from "./components/DashboardMetrics/DashboardMetrics";
import { BTCGrowthChart } from "./components/Charts/BTCGrowthChart";
import { PoolAllocationChart } from "./components/Charts/PoolAllocationChart";
import { AcquisitionTimeline } from "./components/AcquisitionTimeline/AcquisitionTimeline";
import { ProjectionSection } from "./components/ProjectionSection/ProjectionSection";
import { HowItWorks } from "./components/HowItWorks/HowItWorks";
import { GovernancePanel } from "./components/GovernancePanel/GovernancePanel";
import { DemoSimulator } from "./components/DemoSimulator/DemoSimulator";
import { DeveloperPanel } from "./components/DeveloperPanel/DeveloperPanel";
import {
  poolData,
  btcGrowthData,
  companyAllocation,
  acquisitionTimeline,
  governanceProposals,
  COLORS,
} from "./data/mockData";
import "./index.css";

function App() {
  const { btcPrice } = useBTCPrice(67420);
  const {
    darkMode,
    toggleDarkMode,
    bgClass,
    cardBg,
    textPrimary,
    textSecondary,
    borderColor,
  } = useTheme();

  const totalPoolValue = useMemo(
    () => poolData.totalBTC * btcPrice,
    [btcPrice],
  );

  const yourCompanyValue = useMemo(
    () => poolData.yourCompanyBTC * btcPrice,
    [btcPrice],
  );

  const yourProfit = useMemo(
    () => yourCompanyValue - poolData.yourInitialInvestment,
    [yourCompanyValue],
  );

  const yourMultiple = useMemo(
    () => yourCompanyValue / poolData.yourInitialInvestment,
    [yourCompanyValue],
  );

  return (
    <div
      className={`min-h-screen ${bgClass} ${textPrimary} font-inter transition-colors duration-300`}
    >
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        <HeroSection
          cardBg={cardBg}
          borderColor={borderColor}
          textSecondary={textSecondary}
        />

        <DashboardMetrics
          poolData={poolData}
          btcPrice={btcPrice}
          totalPoolValue={totalPoolValue}
          yourCompanyValue={yourCompanyValue}
          yourProfit={yourProfit}
          yourMultiple={yourMultiple}
          cardBg={cardBg}
          borderColor={borderColor}
          textSecondary={textSecondary}
        />

        <section>
          <h3 className="text-2xl font-bold mb-6">Reserve Analytics</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BTCGrowthChart
              data={btcGrowthData}
              darkMode={darkMode}
              cardBg={cardBg}
              borderColor={borderColor}
            />
            <PoolAllocationChart
              data={companyAllocation}
              colors={COLORS}
              darkMode={darkMode}
              cardBg={cardBg}
              borderColor={borderColor}
            />
          </div>
        </section>

        <AcquisitionTimeline
          data={acquisitionTimeline}
          cardBg={cardBg}
          borderColor={borderColor}
          textSecondary={textSecondary}
        />

        <ProjectionSection
          poolData={poolData}
          cardBg={cardBg}
          borderColor={borderColor}
          textSecondary={textSecondary}
        />

        <HowItWorks
          cardBg={cardBg}
          borderColor={borderColor}
          textSecondary={textSecondary}
        />

        <GovernancePanel
          proposals={governanceProposals}
          cardBg={cardBg}
          borderColor={borderColor}
          textSecondary={textSecondary}
        />

        <DemoSimulator
          poolData={poolData}
          btcPrice={btcPrice}
          totalPoolValue={totalPoolValue}
        />

        <DeveloperPanel
          cardBg={cardBg}
          borderColor={borderColor}
          textSecondary={textSecondary}
        />
      </main>

      <Footer
        cardBg={cardBg}
        borderColor={borderColor}
        textSecondary={textSecondary}
      />
    </div>
  );
}

export default App;

