import React from "react";
import { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectedCurrency = "usd",
  amountDisabled = false,
  currencyDisabled = false,
  className = "",
}) {
  const id1 = useId();

  return (
    <div className={`flex flex-row bg-violet-400 p-4 rounded-2xl ${className}`}>
      <div className="flex flex-col text-2xl">
        <label htmlFor="id1" className="text-violet-950 font-medium" id="id1">
          {label}
        </label>
        <input
          type="number"
          className="text-[20px] bg-amber-50 mr-3 py-0.5"
          placeholder="amount"
          disabled={amountDisabled}
          value={amount}
          onChange={(e) => {
            onAmountChange && onAmountChange(Number(e.target.value));
          }}
        />
      </div>
      <div className="flex flex-col text-violet-950 font-medium">
        <p className="text-2xl">Currency Type</p>
        <select
          className="text-[20px] border-2 border-black pl-12 text-black"
          id=""
          value={selectedCurrency}
          onChange={(e) => {
            onCurrencyChange && onCurrencyChange(e.target.value);
          }}
          disabled={currencyDisabled}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
