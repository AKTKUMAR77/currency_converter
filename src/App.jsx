import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import { InputBox } from "./components/index.js";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const swap = () => {
    const prevFrom = from;
    const prevTo = to;

    const prevAmount = amount;
    const prevConverted = convertedAmount;

    setFrom(prevTo);
    setTo(prevFrom);

    setAmount(prevConverted);
    setConvertedAmount(prevAmount);
  };

  const convert = () => {
    setConvertedAmount((amount * currencyInfo[to]).toFixed(6));
  };
  // style={{
  //         backgroundImage: `url('https://images.pexels.com/photos/10653886/pexels-photo-10653886.jpeg')`,
  //         backgroundSize: "cover",
  //         backgroundPosition: "center",
  //         backgroundRepeat: "no-repeat",
  //       }}
  return (
    <div className="bg-red-100 flex flex-wrap justify-center items-center w-full min-h-screen">
      <div
        className="w-full min-h-screen flex flex-col justify-center items-center "
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/10653886/pexels-photo-10653886.jpeg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div>
          <h1
            className="text-5xl md:text-6xl font-extrabold 
               pb-10 font-['Poppins'] tracking-wide 
               bg-gradient-to-r from-blue-400 to-purple-500 
               text-transparent bg-clip-text"
          >
            Currency Converter
          </h1>
        </div>
        <div className="bg-emerald-100 p-5 rounded-2xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="py-2">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(cur) => setFrom(cur)}
                onAmountChange={(amount) => setAmount(amount)}
                selectedCurrency={from}
              ></InputBox>
            </div>
            <div className="items-center justify-center flex ">
              <button
                type="button"
                onClick={swap}
                className="text-2xl bg-blue-400 justify-center px-3 rounded-2xl"
              >
                Swap
              </button>
            </div>
            <div className="py-2">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(cur) => setTo(cur)}
                // onAmountChange={(amount) => setAmount(amount)}
                selectedCurrency={to}
              ></InputBox>
            </div>
            <button className="text-2xl bg-blue-400 w-full justify-center rounded-2xl hover:bg-blue-300 active:bg-blue-500">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
