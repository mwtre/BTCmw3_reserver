import {
  PieChart as RechartsPie,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export function PoolAllocationChart({
  data,
  colors,
  darkMode,
  cardBg,
  borderColor,
}) {
  return (
    <div className={`${cardBg} border ${borderColor} rounded-xl p-6`}>
      <h4 className="text-lg font-semibold mb-4">Pool Allocation by Company</h4>
      <ResponsiveContainer width="100%" height={300}>
        <RechartsPie>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, value }) => `${name}: ${value}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: darkMode ? "#1A1A1A" : "#fff",
              border: `1px solid ${darkMode ? "#333" : "#e5e7eb"}`,
              borderRadius: "8px",
            }}
          />
        </RechartsPie>
      </ResponsiveContainer>
    </div>
  );
}
