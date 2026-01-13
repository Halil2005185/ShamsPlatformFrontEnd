import { createContext, useContext, useState } from "react";

const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState("USD");

  const rates = {
    USD: 1,
    EUR: 0.92,
    TRY: 32.5,
    SYP: 100,
  };

  const symbols = {
    USD: "$",
    EUR: "€",
    TRY: "₺",
    SYP: "SYP",
  };

  const convertPrice = (priceUSD) => {
    const value = priceUSD * rates[currency];
    return currency === "SYP"
      ? Math.round(value).toLocaleString()
      : value.toFixed(2);
  };

  return (
    <CurrencyContext.Provider
      value={{ currency, setCurrency, convertPrice, symbols }}
    >
      {children}
    </CurrencyContext.Provider>
  );
};


export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used inside CurrencyProvider");
  }
  return context;
};
