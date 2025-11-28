import { useState } from "react";

export function useDarkMode(initialValue = true) {
  const [darkMode, setDarkMode] = useState(initialValue);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const getThemeClasses = () => {
    const bgClass = darkMode ? "bg-[#0A0A0A]" : "bg-gray-50";
    const cardBg = darkMode ? "bg-[#1A1A1A]" : "bg-white";
    const textPrimary = darkMode ? "text-white" : "text-gray-900";
    const textSecondary = darkMode ? "text-gray-400" : "text-gray-600";
    const borderColor = darkMode ? "border-gray-800" : "border-gray-200";

    return { bgClass, cardBg, textPrimary, textSecondary, borderColor };
  };

  return { darkMode, toggleDarkMode, ...getThemeClasses() };
}
