import { Clock, Bitcoin } from "lucide-react";
import { formatCurrency, formatBTC } from "@/utils/formatters";

export function AcquisitionTimeline({
  data,
  cardBg,
  borderColor,
  textSecondary,
}) {
  return (
    <section className={`${cardBg} border ${borderColor} rounded-xl p-6`}>
      <h3 className="text-2xl font-bold mb-6 flex items-center">
        <Clock className="w-6 h-6 mr-2 text-blue-400" />
        BTC Acquisition Timeline
      </h3>
      <div className="space-y-4">
        {data.map((acquisition, idx) => (
          <div key={idx} className="flex items-start space-x-4 group">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-blue-500 bg-opacity-20 border-2 border-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Bitcoin className="w-5 h-5 text-blue-400" />
              </div>
              {idx < data.length - 1 && (
                <div className="w-0.5 h-12 bg-gradient-to-b from-blue-500 to-transparent"></div>
              )}
            </div>
            <div className="flex-1 pb-8">
              <div className="flex items-center justify-between mb-2">
                <p className="font-semibold">{acquisition.date}</p>
                <p className="text-sm text-blue-400 font-mono">
                  {formatBTC(acquisition.btc)}
                </p>
              </div>
              <div className="flex items-center justify-between text-sm">
                <p className={textSecondary}>
                  Purchase Price: {formatCurrency(acquisition.price)}
                </p>
                <p className={textSecondary}>
                  Total: {formatCurrency(acquisition.total)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
