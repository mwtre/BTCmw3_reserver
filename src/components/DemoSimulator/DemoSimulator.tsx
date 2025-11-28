import { useState, useMemo } from "react";
import { Zap, TrendingUp, DollarSign, Bitcoin, ArrowUpRight } from "lucide-react";
import { formatCurrency, formatBTC } from "@/utils/formatters";
import { useTheme } from "../../contexts/ThemeContext";

interface DemoSimulatorProps {
  poolData: {
    totalBTC: number;
    totalCompanies: number;
    yourCompanyShare: number;
    yourCompanyBTC: number;
    yourInitialInvestment: number;
  };
  btcPrice: number;
  totalPoolValue: number;
}

export function DemoSimulator({
  poolData,
  btcPrice,
  totalPoolValue,
}: DemoSimulatorProps) {
  const { cardBg, borderColor, textSecondary } = useTheme();
  const [depositAmount, setDepositAmount] = useState(100000);

  // Calculate participation based on deposit
  const poolShare = useMemo(() => {
    const newTotalValue = totalPoolValue + depositAmount;
    return (depositAmount / newTotalValue) * 100;
  }, [depositAmount, totalPoolValue]);

  const btcExposure = useMemo(() => {
    const newTotalBTC = poolData.totalBTC + depositAmount / btcPrice;
    const newTotalValue = totalPoolValue + depositAmount;
    return (depositAmount / newTotalValue) * newTotalBTC;
  }, [depositAmount, btcPrice, totalPoolValue, poolData.totalBTC]);

  // Generate projections from $70k to $1M
  const projections = useMemo(() => {
    const pricePoints = [
      70000, 100000, 150000, 200000, 250000, 300000, 400000, 500000, 750000, 1000000
    ];
    
    return pricePoints.map((price) => {
      const valueAtPrice = btcExposure * price;
      const profit = valueAtPrice - depositAmount;
      const multiple = valueAtPrice / depositAmount;
      
      return {
        price,
        value: valueAtPrice,
        profit,
        multiple,
      };
    });
  }, [btcExposure, depositAmount]);

  return (
    <section>
      <div className="flex items-center gap-3 mb-6">
        <Zap className="w-6 h-6 text-blue-400" />
        <h3 className="text-2xl font-bold">Pool Participation Projection</h3>
      </div>

      <div className={`${cardBg} border ${borderColor} rounded-xl p-8`}>
        <div className="mb-8">
          <label className={`block text-sm font-medium ${textSecondary} mb-2`}>
            Your Deposit Amount (USD)
          </label>
          <div className="relative">
            <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="number"
              value={depositAmount}
              onChange={(e) => setDepositAmount(Number(e.target.value))}
              min="1000"
              max="10000000"
              step="1000"
              className={`w-full pl-12 pr-4 py-3 ${cardBg} border ${borderColor} rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none`}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className={`${cardBg} border ${borderColor} rounded-lg p-6`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${textSecondary}`}>Your Pool Share</span>
              <TrendingUp className="w-4 h-4 text-green-400" />
            </div>
            <p className="text-2xl font-bold">{poolShare.toFixed(2)}%</p>
          </div>

          <div className={`${cardBg} border ${borderColor} rounded-lg p-6`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${textSecondary}`}>BTC Exposure</span>
              <Bitcoin className="w-4 h-4 text-orange-400" />
            </div>
            <p className="text-2xl font-bold">{formatBTC(btcExposure)}</p>
          </div>

          <div className={`${cardBg} border ${borderColor} rounded-lg p-6`}>
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${textSecondary}`}>Current Value</span>
              <DollarSign className="w-4 h-4 text-blue-400" />
            </div>
            <p className="text-2xl font-bold">
              {formatCurrency(btcExposure * btcPrice)}
            </p>
          </div>
        </div>

        <div className="mb-8">
          <h4 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <ArrowUpRight className="w-5 h-5 text-blue-400" />
            Projected Returns Across BTC Price Scenarios
          </h4>
          <div className="space-y-3">
            {projections.map((projection) => (
              <div
                key={projection.price}
                className={`${cardBg} border ${borderColor} rounded-lg p-4 hover:border-blue-500 transition-all`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <Bitcoin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">
                        @ {formatCurrency(projection.price)}
                      </p>
                      <p className={`text-xs ${textSecondary}`}>
                        BTC Price
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold">
                      {formatCurrency(projection.value)}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className={`text-sm ${textSecondary}`}>
                        {projection.multiple.toFixed(1)}×
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          projection.profit > 0
                            ? "bg-green-500 bg-opacity-20 text-green-400"
                            : "bg-red-500 bg-opacity-20 text-red-400"
                        }`}
                      >
                        {projection.profit > 0 ? "+" : ""}
                        {formatCurrency(projection.profit)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary at $1M BTC */}
        <div className={`${cardBg} border-2 border-blue-500 rounded-xl p-6 bg-gradient-to-br from-blue-500 bg-opacity-10`}>
          <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Zap className="w-6 h-6 text-blue-400" />
            Projected Returns at $1M BTC
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <p className={`text-xs ${textSecondary} mb-1`}>Initial Deposit</p>
              <p className="text-lg font-bold">{formatCurrency(depositAmount)}</p>
            </div>
            <div>
              <p className={`text-xs ${textSecondary} mb-1`}>Value at $1M</p>
              <p className="text-lg font-bold text-green-400">
                {formatCurrency(projections[projections.length - 1].value)}
              </p>
            </div>
            <div>
              <p className={`text-xs ${textSecondary} mb-1`}>Profit</p>
              <p className="text-lg font-bold text-green-400">
                {formatCurrency(projections[projections.length - 1].profit)}
              </p>
            </div>
            <div>
              <p className={`text-xs ${textSecondary} mb-1`}>Multiple</p>
              <p className="text-lg font-bold text-blue-400">
                {projections[projections.length - 1].multiple.toFixed(1)}×
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

