"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Currency = "USD" | "NGN";

interface CurrencyContextType {
  currency: Currency;
  rate: number;
  setCurrency: (c: Currency) => void;
  formatPrice: (usdAmount: number) => string;
  loading: boolean;
}

const FALLBACK_RATE = 1600;

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrency] = useState<Currency>("USD");
  const [rate, setRate] = useState<number>(FALLBACK_RATE);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://open.er-api.com/v6/latest/USD")
      .then((r) => r.json())
      .then((d) => setRate(d.rates.NGN))
      .catch(() => setRate(FALLBACK_RATE))
      .finally(() => setLoading(false));
  }, []);

  const formatPrice = (usdAmount: number): string => {
    if (currency === "NGN") {
      return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0,
      }).format(usdAmount * rate);
    }
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(usdAmount);
  };

  return (
    <CurrencyContext.Provider value={{ currency, rate, setCurrency, formatPrice, loading }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const ctx = useContext(CurrencyContext);
  if (!ctx) throw new Error("useCurrency must be used within CurrencyProvider");
  return ctx;
};
