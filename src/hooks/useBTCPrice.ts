import { useState, useEffect } from "react";

const COINGECKO_API = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true";

export function useBTCPrice(initialPrice = 67420) {
  const [btcPrice, setBtcPrice] = useState(initialPrice);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch real BTC price on mount
    const fetchBTCPrice = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(COINGECKO_API);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const price = data.bitcoin?.usd;
        
        if (price) {
          setBtcPrice(price);
          setError(null);
        } else {
          throw new Error("Invalid response format");
        }
      } catch (err) {
        console.error("Failed to fetch BTC price:", err);
        setError(err instanceof Error ? err.message : "Failed to fetch price");
        // Keep using the initial/current price on error
      } finally {
        setIsLoading(false);
      }
    };

    fetchBTCPrice();

    // Update price every 30 seconds
    const interval = setInterval(fetchBTCPrice, 30000);

    return () => clearInterval(interval);
  }, []);

  return { btcPrice, isLoading, error };
}

