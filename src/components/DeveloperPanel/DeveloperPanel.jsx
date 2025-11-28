import { Code, FileCheck, Zap, Github, Download } from "lucide-react";

export function DeveloperPanel({ cardBg, borderColor, textSecondary }) {
  const resources = [
    {
      label: "Smart Contract",
      value: "0x742d...3f8a",
      icon: FileCheck,
    },
    {
      label: "PoR API Endpoint",
      value: "api.reserve.dao/por",
      icon: Zap,
    },
    {
      label: "GitHub Repository",
      value: "github.com/dao/reserve",
      icon: Github,
    },
    { label: "ABI Download", value: "Download JSON", icon: Download },
    { label: "SDK Package", value: "@dao/reserve-sdk", icon: Code },
    { label: "Webhooks", value: "Configure", icon: Zap },
  ];

  return (
    <section className={`${cardBg} border ${borderColor} rounded-xl p-8`}>
      <h3 className="text-2xl font-bold mb-6 flex items-center">
        <Code className="w-6 h-6 mr-2 text-blue-400" />
        Integration & Developer Resources
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((item, idx) => (
          <div
            key={idx}
            className={`${cardBg} border ${borderColor} rounded-lg p-4 hover:border-blue-500 transition-all cursor-pointer group`}
          >
            <div className="flex items-center space-x-3">
              <div className="p-2 rounded-lg bg-blue-500 bg-opacity-10 group-hover:bg-opacity-20 transition-all">
                <item.icon className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className={`text-xs ${textSecondary}`}>{item.label}</p>
                <p className="text-sm font-semibold font-mono">{item.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
