import { Bitcoin } from "lucide-react";

export function Footer({ cardBg, borderColor, textSecondary }) {
  return (
    <footer className={`${cardBg} border-t ${borderColor} mt-16`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex items-center space-x-2">
            <Bitcoin className="w-5 h-5 text-blue-400" />
            <span className="font-semibold">BTC Reserve Pool DAO</span>
          </div>
          <div className={`text-sm ${textSecondary}`}>
            © 2025 BTC Reserve Pool. Institutional-grade Bitcoin reserve
            management.
          </div>
          <div className="flex items-center space-x-4">
            <a
              href="#"
              className={`text-sm ${textSecondary} hover:text-blue-400 transition-colors`}
            >
              Documentation
            </a>
            <a
              href="#"
              className={`text-sm ${textSecondary} hover:text-blue-400 transition-colors`}
            >
              Terms
            </a>
            <a
              href="#"
              className={`text-sm ${textSecondary} hover:text-blue-400 transition-colors`}
            >
              Privacy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
