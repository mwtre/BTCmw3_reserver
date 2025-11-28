import { useState, useEffect } from "react";

export function useBTCPrice(initialPrice = 67420) {
  const [btcPrice, setBtcPrice] = useState(initialPrice);

  useEffect(() => {
    const interval = setInterval(() => {
      setBtcPrice((prev) => prev + (Math.random() - 0.5) * 100);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return btcPrice;
}
