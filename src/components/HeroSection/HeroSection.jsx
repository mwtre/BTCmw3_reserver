import {
  Shield,
  TrendingUp,
  DollarSign,
  Bitcoin,
  FileCheck,
  BarChart3,
  CheckCircle2,
} from "lucide-react";

export function HeroSection({ cardBg, borderColor, textSecondary }) {
  return (
    <section className="space-y-12 py-12">
      <div className="text-center space-y-6">
        <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-500 bg-opacity-10 border border-blue-500 border-opacity-30 rounded-full">
          <Shield className="w-4 h-4 text-blue-400" />
          <span className="text-sm text-blue-400 font-medium">
            Corporate Treasury Solution
          </span>
        </div>

        <h2 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
          Corporate Bitcoin Allocation
        </h2>
        <h3 className="text-2xl md:text-3xl font-semibold text-gray-300">
          Without the Complexity
        </h3>

        <p className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto">
          The simplest, safest way for companies to add Bitcoin to their balance
          sheet. Institutional custody, full transparency, zero operational
          burden.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <div className={`${cardBg} border ${borderColor} rounded-xl p-8`}>
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 rounded-lg bg-orange-500 bg-opacity-10">
              <TrendingUp className="w-6 h-6 text-orange-400" />
            </div>
            <h3 className="text-2xl font-bold">Why Companies Choose Bitcoin</h3>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <p className={`${textSecondary} leading-relaxed`}>
                Traditional corporate cash loses purchasing power to inflation.
                Bitcoin offers:
              </p>

              <div className="space-y-3">
                {[
                  {
                    icon: "🔥",
                    title: "Fixed Supply Protection",
                    desc: "21 million coins maximum — no central bank printing",
                  },
                  {
                    icon: "🏢",
                    title: "Corporate Adoption",
                    desc: "MicroStrategy, Tesla, Block already allocating",
                  },
                  {
                    icon: "📈",
                    title: "Balance Sheet Strength",
                    desc: "Diversification beyond fiat currencies",
                  },
                  {
                    icon: "🛡️",
                    title: "Inflation Hedge",
                    desc: "Long-term protection against currency debasement",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <span className="text-lg">{item.icon}</span>
                    <div>
                      <p className="font-semibold text-sm">{item.title}</p>
                      <p className={`text-xs ${textSecondary}`}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-700">
              <p className="text-sm font-medium text-blue-400">
                Even 2-5% allocation can significantly strengthen treasury
                strategy
              </p>
            </div>
          </div>
        </div>

        <div className={`${cardBg} border ${borderColor} rounded-xl p-8`}>
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 rounded-lg bg-blue-500 bg-opacity-10">
              <Shield className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold">Why Use Our DAO Pool</h3>
          </div>

          <div className="space-y-6">
            <p className={`${textSecondary} leading-relaxed`}>
              Most companies lack infrastructure to safely manage Bitcoin. We
              solve this:
            </p>

            <div className="space-y-4">
              {[
                {
                  title: "Institutional Custody",
                  desc: "Regulated custodian with insurance & audit trails",
                  icon: Shield,
                  color: "text-green-400",
                },
                {
                  title: "Participation Shares",
                  desc: "Non-transferable tokens = your % of pool (no wallet risk)",
                  icon: FileCheck,
                  color: "text-blue-400",
                },
                {
                  title: "Full Transparency",
                  desc: "Weekly Proof-of-Reserve + real-time reporting",
                  icon: CheckCircle2,
                  color: "text-purple-400",
                },
                {
                  title: "Pooled Efficiency",
                  desc: "Lower costs, shared compliance, standardized accounting",
                  icon: Shield,
                  color: "text-orange-400",
                },
              ].map((feature, idx) => (
                <div key={idx} className="flex items-start space-x-3">
                  <div className="p-2 rounded-lg bg-gray-800">
                    <feature.icon className={`w-4 h-4 ${feature.color}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{feature.title}</p>
                    <p className={`text-xs ${textSecondary}`}>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className={`${cardBg} border ${borderColor} rounded-xl p-8 max-w-5xl mx-auto`}
      >
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold mb-4">
            How It Works (5 Simple Steps)
          </h3>
          <p className={`${textSecondary} max-w-2xl mx-auto`}>
            From contribution to dashboard tracking — designed for CFOs and
            treasury teams
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {[
            {
              step: "01",
              title: "Contribute Funds",
              desc: "USD, USDC, or BTC accepted",
              icon: DollarSign,
              color: "from-blue-500 to-cyan-500",
            },
            {
              step: "02",
              title: "DAO Buys Bitcoin",
              desc: "Transparent purchases via regulated partners",
              icon: Bitcoin,
              color: "from-orange-500 to-yellow-500",
            },
            {
              step: "03",
              title: "Secure Custody",
              desc: "BTC stored with licensed, insured custodian",
              icon: Shield,
              color: "from-green-500 to-emerald-500",
            },
            {
              step: "04",
              title: "Receive Shares",
              desc: "Non-transferable tokens = your pool %",
              icon: FileCheck,
              color: "from-purple-500 to-pink-500",
            },
            {
              step: "05",
              title: "Track & Report",
              desc: "Real-time dashboard + export tools",
              icon: BarChart3,
              color: "from-indigo-500 to-blue-500",
            },
          ].map((step, idx) => (
            <div key={idx} className="text-center group">
              <div
                className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br ${step.color} bg-opacity-10 border-2 border-transparent bg-clip-padding flex items-center justify-center group-hover:scale-110 transition-transform`}
              >
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <div
                className={`text-2xl font-bold bg-gradient-to-br ${step.color} bg-clip-text text-transparent mb-2`}
              >
                {step.step}
              </div>
              <h4 className="font-semibold mb-2">{step.title}</h4>
              <p className={`text-xs ${textSecondary}`}>{step.desc}</p>
              {idx < 4 && (
                <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-gray-600 to-transparent transform translate-x-4"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        className={`${cardBg} border-2 border-green-500 border-opacity-30 rounded-xl p-8 max-w-4xl mx-auto`}
      >
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-green-500 bg-opacity-10 border border-green-500 border-opacity-30 rounded-full mb-4">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <span className="text-sm text-green-400 font-medium">
              Zero Operational Burden
            </span>
          </div>
          <h3 className="text-3xl font-bold mb-4">
            What Your Company Doesn't Handle
          </h3>
          <p className={`${textSecondary}`}>
            We eliminate 90% of the complexity and risk
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            "❌ Private key management",
            "❌ Crypto treasury team hiring",
            "❌ Exchange account setup",
            "❌ Complex compliance handling",
            "❌ Wallet security risks",
            "❌ Operational error exposure",
            "❌ Custody infrastructure",
            "❌ Audit trail management",
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center space-x-3 p-3 rounded-lg bg-red-500 bg-opacity-5 border border-red-500 border-opacity-20"
            >
              <span className="text-lg">{item.split(" ")[0]}</span>
              <span className={`${textSecondary}`}>{item.substring(2)}</span>
            </div>
          ))}
        </div>

        <div className="mt-8 p-6 bg-green-500 bg-opacity-10 border border-green-500 border-opacity-30 rounded-lg text-center">
          <p className="text-green-400 font-semibold">
            ✅ Same simplicity as holding a money-market fund — but backed by
            Bitcoin
          </p>
        </div>
      </div>

      <div
        className={`${cardBg} border ${borderColor} rounded-xl p-8 max-w-5xl mx-auto`}
      >
        <h3 className="text-2xl font-bold mb-6 text-center">
          Why Companies Choose Our Model
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className={`border-b ${borderColor}`}>
                <th className={`text-left py-4 px-4 text-sm ${textSecondary}`}>
                  Method
                </th>
                <th
                  className={`text-center py-4 px-4 text-sm ${textSecondary}`}
                >
                  Custody Risk
                </th>
                <th
                  className={`text-center py-4 px-4 text-sm ${textSecondary}`}
                >
                  Transparency
                </th>
                <th
                  className={`text-center py-4 px-4 text-sm ${textSecondary}`}
                >
                  Flexibility
                </th>
                <th
                  className={`text-center py-4 px-4 text-sm ${textSecondary}`}
                >
                  Complexity
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  method: "BTC Reserve Pool (Our Model)",
                  risk: "Very Low",
                  transparency: "Very High",
                  flexibility: "High",
                  complexity: "Low",
                  highlight: true,
                },
                {
                  method: "Bitcoin ETFs",
                  risk: "Medium",
                  transparency: "Low",
                  flexibility: "Low",
                  complexity: "Low",
                  highlight: false,
                },
                {
                  method: "Direct Bitcoin Purchase",
                  risk: "High",
                  transparency: "Medium",
                  flexibility: "High",
                  complexity: "Very High",
                  highlight: false,
                },
              ].map((row, idx) => (
                <tr
                  key={idx}
                  className={`border-b ${borderColor} ${row.highlight ? "bg-blue-500 bg-opacity-5" : ""} hover:bg-blue-500 hover:bg-opacity-5 transition-colors`}
                >
                  <td
                    className={`py-4 px-4 font-semibold ${row.highlight ? "text-blue-400" : ""}`}
                  >
                    {row.method}
                    {row.highlight && (
                      <span className="ml-2 text-xs bg-blue-500 text-white px-2 py-1 rounded">
                        RECOMMENDED
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center text-sm">{row.risk}</td>
                  <td className="py-4 px-4 text-center text-sm">
                    {row.transparency}
                  </td>
                  <td className="py-4 px-4 text-center text-sm">
                    {row.flexibility}
                  </td>
                  <td className="py-4 px-4 text-center text-sm">
                    {row.complexity}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="text-center space-y-6 py-8">
        <div
          className={`${cardBg} border-2 border-blue-500 border-opacity-30 rounded-xl p-8 max-w-4xl mx-auto`}
        >
          <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Executive Summary
          </h3>
          <p className="text-lg text-gray-300 mb-6 leading-relaxed">
            Join the BTC Reserve Pool to gain{" "}
            <strong>Bitcoin balance-sheet exposure</strong> without operational
            complexity. Regulated custody, full transparency, DAO governance,
            and institutional-grade reporting.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {[
              "✅ True BTC exposure",
              "✅ Zero key management",
              "✅ Regulated custody",
              "✅ Full transparency",
              "✅ Corporate reporting",
              "✅ DAO governance",
            ].map((benefit, idx) => (
              <div
                key={idx}
                className="px-4 py-2 bg-green-500 bg-opacity-10 border border-green-500 border-opacity-30 rounded-lg"
              >
                <span className="text-sm text-green-400 font-medium">
                  {benefit}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl">
              Schedule Treasury Consultation
            </button>
            <button
              className={`px-8 py-4 ${cardBg} border-2 border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white rounded-lg font-semibold transition-all duration-300`}
            >
              Download Executive Brief
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
