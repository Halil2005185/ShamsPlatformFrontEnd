import { Children, createContext, useContext, useState } from "react";

const CurrencyContext = createContext();

export const CurrencyProvider = ({ Children }) => {
    const [currency, setCurrency] = useState("USD");
    const rates = {
        USD : 1,
        EUR : 0.92,
        TYR : 32.5,
        SYP: 10000,
    };
    const symbols = {
        USD: "$",
        EUR: "€",
        TRY: "₺", 
        SYP: "£S"
    };

    const convertPrice = (priceUSD) => {
        return (priceUSD * rates[currency]). toFixed(2); 
    }

    return (
        <CurrencyProvider.Provider 
            value = {{ currency, setCurrency, convertPrice, symbols}}
        >
            {Children}
        </CurrencyProvider.Provider>
    );
};

export const useCurrency  = () => useContext(CurrencyContext);