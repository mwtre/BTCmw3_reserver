export const poolData = {
  totalBTC: 142.5,
  totalCompanies: 23,
  yourCompanyShare: 4.2,
  yourCompanyBTC: 5.985,
  yourInitialInvestment: 250000,
  custodian: "Coinbase Custody",
  lastPoRUpdate: "2025-11-27",
};

export const btcGrowthData = [
  { month: "Jan", btc: 45.2, value: 2800000 },
  { month: "Feb", btc: 58.7, value: 3650000 },
  { month: "Mar", btc: 72.3, value: 4500000 },
  { month: "Apr", btc: 89.1, value: 5550000 },
  { month: "May", btc: 105.8, value: 6580000 },
  { month: "Jun", btc: 118.4, value: 7370000 },
  { month: "Jul", btc: 128.9, value: 8020000 },
  { month: "Aug", btc: 135.2, value: 8410000 },
  { month: "Sep", btc: 139.7, value: 8690000 },
  { month: "Oct", btc: 141.3, value: 8790000 },
  { month: "Nov", btc: 142.5, value: 8870000 },
];

export const companyAllocation = [
  { name: "Your Company", value: 4.2, btc: 5.985 },
  { name: "TechCorp Inc", value: 8.5, btc: 12.11 },
  { name: "FinanceDAO LLC", value: 12.3, btc: 17.53 },
  { name: "BlockChain Ventures", value: 6.8, btc: 9.69 },
  { name: "Digital Assets Co", value: 9.2, btc: 13.11 },
  { name: "Other Companies", value: 59.0, btc: 84.08 },
];

export const acquisitionTimeline = [
  { date: "2025-01-15", btc: 15.5, price: 42000, total: 651000 },
  { date: "2025-03-22", btc: 22.3, price: 48500, total: 1081550 },
  { date: "2025-05-10", btc: 18.7, price: 52300, total: 978010 },
  { date: "2025-07-08", btc: 25.2, price: 58700, total: 1479240 },
  { date: "2025-09-14", btc: 20.8, price: 61200, total: 1272960 },
  { date: "2025-11-20", btc: 40.0, price: 67420, total: 2696800 },
];

export const governanceProposals = [
  {
    id: 1,
    title: "Approve Q4 BTC Purchase ($2.5M)",
    status: "Active",
    votes: { for: 78, against: 12 },
  },
  {
    id: 2,
    title: "Update Custody Provider Insurance",
    status: "Passed",
    votes: { for: 92, against: 3 },
  },
  {
    id: 3,
    title: "Enable Redemption Window (Jan 2026)",
    status: "Active",
    votes: { for: 65, against: 28 },
  },
];

export const COLORS = [
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#F59E0B",
  "#10B981",
  "#6B7280",
];
