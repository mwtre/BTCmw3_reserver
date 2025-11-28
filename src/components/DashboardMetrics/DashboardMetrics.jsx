import {
  Bitcoin,
  TrendingUp,
  Users,
  PieChart,
  ArrowUpRight,
  CheckCircle2,
  Download,
} from "lucide-react";
import { formatCurrency, formatBTC } from "@/utils/formatters";

export function DashboardMetrics({
  poolData,
  btcPrice,
  totalPoolValue,
  yourCompanyValue,
  yourProfit,
  yourMultiple,
  cardBg,
  borderColor,
  textSecondary,
}) {
  const metrics = [
    {
      label: "Total BTC Held",
      value: formatBTC(poolData.totalBTC),
      subValue: formatCurrency(totalPoolValue),
      icon: Bitcoin,
      color: "text-orange-400",
      bgColor: "bg-orange-500 bg-opacity-10",
    },
    {
      label: "BTC Price (Live)",
      value: formatCurrency(btcPrice),
      subValue: "+2.4% (24h)",
      icon: TrendingUp,
      color: "text-green-400",
      bgColor: "bg-green-500 bg-opacity-10",
    },
    {
      label: "Participating Companies",
      value: poolData.totalCompanies,
      subValue: "Active participants",
      icon: Users,
      color: "text-blue-400",
      bgColor: "bg-blue-500 bg-opacity-10",
    },
    {
      label: "Your Pool Share",
      value: `${poolData.yourCompanyShare}%`,
      subValue: formatBTC(poolData.yourCompanyBTC),
      icon: PieChart,
      color: "text-purple-400",
      bgColor: "bg-purple-500 bg-opacity-10",
    },
  ];

  return (
    <section>
      <h3 className="text-2xl font-bold mb-6 flex items-center">
        <PieChart className="w-6 h-6 mr-2 text-blue-400" />
        Reserve Pool Overview
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, idx) => (
          <div
            key={idx}
            className={`${cardBg} border ${borderColor} rounded-xl p-6 hover:border-blue-500 transition-all duration-300 group`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${metric.bgColor}`}>
                <metric.icon className={`w-6 h-6 ${metric.color}`} />
              </div>
              <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors" />
            </div>
            <p className={`text-sm ${textSecondary} mb-1`}>{metric.label}</p>
            <p className="text-2xl font-bold mb-1">{metric.value}</p>
            <p className={`text-xs ${textSecondary}`}>{metric.subValue}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className={`${cardBg} border ${borderColor} rounded-xl p-6`}>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold">Your Company Exposure</h4>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-xs text-green-400">Live</span>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <p className={`text-sm ${textSecondary}`}>Current Value</p>
              <p className="text-3xl font-bold text-blue-400">
                {formatCurrency(yourCompanyValue)}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className={`text-xs ${textSecondary}`}>Initial Investment</p>
                <p className="text-lg font-semibold">
                  {formatCurrency(poolData.yourInitialInvestment)}
                </p>
              </div>
              <div>
                <p className={`text-xs ${textSecondary}`}>Profit/Loss</p>
                <p
                  className={`text-lg font-semibold ${yourProfit >= 0 ? "text-green-400" : "text-red-400"}`}
                >
                  {yourProfit >= 0 ? "+" : ""}
                  {formatCurrency(yourProfit)}
                </p>
              </div>
              <div>
                <p className={`text-xs ${textSecondary}`}>Multiple</p>
                <p className="text-lg font-semibold">
                  {yourMultiple.toFixed(2)}×
                </p>
              </div>
              <div>
                <p className={`text-xs ${textSecondary}`}>Share Token ID</p>
                <p className="text-lg font-semibold font-mono">
                  PS-{poolData.yourCompanyShare.toFixed(1)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className={`${cardBg} border ${borderColor} rounded-xl p-6`}>
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-lg font-semibold">Custody & Security</h4>
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={`text-sm ${textSecondary}`}>Custodian</span>
              <span className="text-sm font-semibold">
                {poolData.custodian}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-sm ${textSecondary}`}>Cold Storage</span>
              <span className="text-sm font-semibold text-blue-400">95%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-sm ${textSecondary}`}>
                Insurance Coverage
              </span>
              <span className="text-sm font-semibold text-green-400">
                $320M
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className={`text-sm ${textSecondary}`}>
                Last PoR Update
              </span>
              <span className="text-sm font-semibold">
                {poolData.lastPoRUpdate}
              </span>
            </div>
            <button className="w-full mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Download Proof-of-Reserve</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
