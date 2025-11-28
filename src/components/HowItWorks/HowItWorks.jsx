import { Building2, Shield, FileCheck, BarChart3 } from "lucide-react";

export function HowItWorks({ cardBg, borderColor, textSecondary }) {
  const steps = [
    {
      step: "01",
      title: "Company Contributes Capital",
      description: "Fiat / USDC / BTC contributions accepted",
      icon: Building2,
      color: "from-blue-500 to-cyan-500",
    },
    {
      step: "02",
      title: "DAO Acquires & Custodies BTC",
      description:
        "BTC stored in regulated custodian with weekly Proof-of-Reserve",
      icon: Shield,
      color: "from-purple-500 to-pink-500",
    },
    {
      step: "03",
      title: "Receive Participation Shares",
      description: "Non-transferable tokens representing % of BTC pool",
      icon: FileCheck,
      color: "from-orange-500 to-red-500",
    },
    {
      step: "04",
      title: "Dashboard Tracks Value",
      description: "Real-time BTC price, pool value, and scenario projections",
      icon: BarChart3,
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section>
      <h3 className="text-2xl font-bold mb-8 text-center">How It Works</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((item, idx) => (
          <div
            key={idx}
            className={`${cardBg} border ${borderColor} rounded-xl p-6 hover:border-blue-500 transition-all duration-300 group relative overflow-hidden`}
          >
            <div
              className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${item.color} opacity-5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500`}
            ></div>
            <div className="relative">
              <div
                className={`text-4xl font-bold bg-gradient-to-br ${item.color} bg-clip-text text-transparent mb-4`}
              >
                {item.step}
              </div>
              <div
                className={`p-3 rounded-lg bg-gradient-to-br ${item.color} bg-opacity-10 inline-flex mb-4`}
              >
                <item.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
              <p className={`text-sm ${textSecondary}`}>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center mt-8">
        <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
          View Smart-Contract Logic
        </button>
      </div>
    </section>
  );
}
