import { Vote } from "lucide-react";

export function GovernancePanel({
  proposals,
  cardBg,
  borderColor,
  textSecondary,
}) {
  return (
    <section className={`${cardBg} border ${borderColor} rounded-xl p-8`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold flex items-center">
          <Vote className="w-6 h-6 mr-2 text-blue-400" />
          DAO Governance
        </h3>
        <div className="flex items-center space-x-2">
          <div
            className={`px-3 py-1 rounded-full text-xs font-medium ${cardBg} border ${borderColor}`}
          >
            Multisig: Gnosis Safe
          </div>
          <div
            className={`px-3 py-1 rounded-full text-xs font-medium ${cardBg} border ${borderColor}`}
          >
            On-chain: Snapshot
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {proposals.map((proposal) => (
          <div
            key={proposal.id}
            className={`${cardBg} border ${borderColor} rounded-lg p-6 hover:border-blue-500 transition-all`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h4 className="font-semibold mb-1">{proposal.title}</h4>
                <div className="flex items-center space-x-2">
                  <span
                    className={`px-2 py-1 rounded text-xs font-medium ${
                      proposal.status === "Active"
                        ? "bg-green-500 bg-opacity-20 text-green-400"
                        : "bg-blue-500 bg-opacity-20 text-blue-400"
                    }`}
                  >
                    {proposal.status}
                  </span>
                  <span className={`text-xs ${textSecondary}`}>
                    Proposal #{proposal.id}
                  </span>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className={textSecondary}>
                  For: {proposal.votes.for}%
                </span>
                <span className={textSecondary}>
                  Against: {proposal.votes.against}%
                </span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-500 to-blue-500 h-full transition-all duration-500"
                  style={{ width: `${proposal.votes.for}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
