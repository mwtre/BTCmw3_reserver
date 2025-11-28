import { useState, useMemo } from "react";
import { Target, DollarSign, Bitcoin, TrendingUp, Percent } from "lucide-react";
import { formatCurrency } from "@/utils/formatters";

export function ProjectionSection({
  poolData,
  cardBg,
  borderColor,
  textSecondary,
}) {
  const [projectionPrice, setProjectionPrice] = useState(1000000);

  const projectedPoolValue = useMemo(
    () => poolData.totalBTC * projectionPrice,
    [poolData.totalBTC, projectionPrice],
  );

  const projectedYourValue = useMemo(
    () => poolData.yourCompanyBTC * projectionPrice,
    [poolData.yourCompanyBTC, projectionPrice],
  );

  const projectedProfit = useMemo(
    () => projectedYourValue - poolData.yourInitialInvestment,
    [projectedYourValue, poolData.yourInitialInvestment],
  );

  const projectedMultiple = useMemo(
    () => projectedYourValue / poolData.yourInitialInvestment,
    [projectedYourValue, poolData.yourInitialInvestment],
  );

  const scenarioData = useMemo(() => {
    const prices = [50000, 100000, 250000, 500000, 750000, 1000000];
    return prices.map((price) => ({
      price: `$${(price / 1000).toFixed(0)}k`,
      poolValue: poolData.totalBTC * price,
      yourValue: poolData.yourCompanyBTC * price,
      profit: poolData.yourCompanyBTC * price - poolData.yourInitialInvestment,
      multiple: (
        (poolData.yourCompanyBTC * price) /
        poolData.yourInitialInvestment
      ).toFixed(2),
    }));
  }, [poolData]);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 opacity-5 rounded-3xl"></div>
      <div
        className={`${cardBg} border-2 border-blue-500 border-opacity-30 rounded-3xl p-8 relative`}
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-4">
            <Target className="w-4 h-4 text-white" />
            <span className="text-sm text-white font-bold">SCENARIO MODEL</span>
          </div>
          <h3 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            If Bitcoin Reaches $1,000,000
          </h3>
          <p className={`${textSecondary} max-w-2xl mx-auto`}>
            Mathematical projection showing how pooled BTC value scales with
            Bitcoin price. Not financial advice; no yields or guarantees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            {
              label: "Your BTC Value at $1M",
              value: formatCurrency(projectedYourValue),
              icon: DollarSign,
              color: "text-green-400",
              bgColor: "bg-green-500 bg-opacity-10",
            },
            {
              label: "Total Pool Value at $1M",
              value: formatCurrency(projectedPoolValue),
              icon: Bitcoin,
              color: "text-orange-400",
              bgColor: "bg-orange-500 bg-opacity-10",
            },
            {
              label: "Your Profit (USD)",
              value: formatCurrency(projectedProfit),
              icon: TrendingUp,
              color: "text-blue-400",
              bgColor: "bg-blue-500 bg-opacity-10",
            },
            {
              label: "Multiple Increase",
              value: `${projectedMultiple.toFixed(1)}×`,
              subValue: "from initial participation",
              icon: Percent,
              color: "text-purple-400",
              bgColor: "bg-purple-500 bg-opacity-10",
            },
          ].map((card, idx) => (
            <div
              key={idx}
              className={`${cardBg} border ${borderColor} rounded-xl p-6 hover:border-blue-500 transition-all duration-300`}
            >
              <div
                className={`p-3 rounded-lg ${card.bgColor} inline-flex mb-4`}
              >
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
              <p className={`text-sm ${textSecondary} mb-2`}>{card.label}</p>
              <p className="text-2xl font-bold mb-1">{card.value}</p>
              {card.subValue && (
                <p className={`text-xs ${textSecondary}`}>{card.subValue}</p>
              )}
            </div>
          ))}
        </div>

        <div className={`${cardBg} border ${borderColor} rounded-xl p-6 mb-6`}>
          <h4 className="text-lg font-semibold mb-4">
            Interactive Price Projection
          </h4>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className={`text-sm ${textSecondary}`}>
                  BTC Target Price
                </label>
                <span className="text-xl font-bold text-blue-400">
                  {formatCurrency(projectionPrice)}
                </span>
              </div>
              <input
                type="range"
                min="50000"
                max="1000000"
                step="10000"
                value={projectionPrice}
                onChange={(e) => setProjectionPrice(Number(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>$50k</span>
                <span>$1M</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <p className={`text-xs ${textSecondary} mb-1`}>Your Value</p>
                <p className="text-lg font-bold text-green-400">
                  {formatCurrency(poolData.yourCompanyBTC * projectionPrice)}
                </p>
              </div>
              <div className="text-center">
                <p className={`text-xs ${textSecondary} mb-1`}>Profit</p>
                <p className="text-lg font-bold text-blue-400">
                  {formatCurrency(
                    poolData.yourCompanyBTC * projectionPrice -
                      poolData.yourInitialInvestment,
                  )}
                </p>
              </div>
              <div className="text-center">
                <p className={`text-xs ${textSecondary} mb-1`}>Multiple</p>
                <p className="text-lg font-bold text-purple-400">
                  {(
                    (poolData.yourCompanyBTC * projectionPrice) /
                    poolData.yourInitialInvestment
                  ).toFixed(2)}
                  ×
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`${cardBg} border ${borderColor} rounded-xl p-6 overflow-x-auto`}
        >
          <h4 className="text-lg font-semibold mb-4">
            Scenario Comparison Table
          </h4>
          <table className="w-full">
            <thead>
              <tr className={`border-b ${borderColor}`}>
                <th className={`text-left py-3 px-4 text-sm ${textSecondary}`}>
                  BTC Price
                </th>
                <th className={`text-right py-3 px-4 text-sm ${textSecondary}`}>
                  Pool Value
                </th>
                <th className={`text-right py-3 px-4 text-sm ${textSecondary}`}>
                  Your Value
                </th>
                <th className={`text-right py-3 px-4 text-sm ${textSecondary}`}>
                  Profit
                </th>
                <th className={`text-right py-3 px-4 text-sm ${textSecondary}`}>
                  Multiple
                </th>
              </tr>
            </thead>
            <tbody>
              {scenarioData.map((row, idx) => (
                <tr
                  key={idx}
                  className={`border-b ${borderColor} hover:bg-blue-500 hover:bg-opacity-5 transition-colors`}
                >
                  <td className="py-3 px-4 font-semibold">{row.price}</td>
                  <td className="py-3 px-4 text-right">
                    {formatCurrency(row.poolValue)}
                  </td>
                  <td className="py-3 px-4 text-right text-blue-400">
                    {formatCurrency(row.yourValue)}
                  </td>
                  <td
                    className={`py-3 px-4 text-right ${row.profit >= 0 ? "text-green-400" : "text-red-400"}`}
                  >
                    {formatCurrency(row.profit)}
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-purple-400">
                    {row.multiple}×
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 p-4 bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-30 rounded-lg">
          <p className="text-sm text-yellow-400">
            <strong>Disclaimer:</strong> This projection is a mathematical model
            showing how pooled BTC value scales with Bitcoin price. Not
            financial advice; no yields or guarantees. Companies maintain only a
            proportional share of the pool.
          </p>
        </div>
      </div>
    </section>
  );
}
