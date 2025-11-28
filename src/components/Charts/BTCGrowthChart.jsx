import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function BTCGrowthChart({ data, darkMode, cardBg, borderColor }) {
  return (
    <div className={`${cardBg} border ${borderColor} rounded-xl p-6`}>
      <h4 className="text-lg font-semibold mb-4">
        BTC Reserve Growth Over Time
      </h4>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorBTC" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={darkMode ? "#333" : "#e5e7eb"}
          />
          <XAxis dataKey="month" stroke={darkMode ? "#888" : "#666"} />
          <YAxis stroke={darkMode ? "#888" : "#666"} />
          <Tooltip
            contentStyle={{
              backgroundColor: darkMode ? "#1A1A1A" : "#fff",
              border: `1px solid ${darkMode ? "#333" : "#e5e7eb"}`,
              borderRadius: "8px",
            }}
          />
          <Area
            type="monotone"
            dataKey="btc"
            stroke="#3B82F6"
            fillOpacity={1}
            fill="url(#colorBTC)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
