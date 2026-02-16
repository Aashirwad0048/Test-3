import { useState, useEffect } from "react";
import "./App.css";

function useTemperatureSync() {
  const [value, setValue] = useState("");
  const [unit, setUnit] = useState("C"); // Track which input is active

  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  useEffect(() => {
    if (value === "") {
      setCelsius("");
      setFahrenheit("");
      return;
    }

    const num = parseFloat(value);

    if (unit === "C") {
      setCelsius(value);
      setFahrenheit(((num * 9) / 5 + 32).toString());
    } else {
      setFahrenheit(value);
      setCelsius((((num - 32) * 5) / 9).toString());
    }
  }, [value, unit]);

  return {
    celsius,
    fahrenheit,
    setValue,
    setUnit,
  };
}

function TemperatureInput({ label, value, onChange }) {
  return (
    <p>
      {label}:{" "}
      <input
        type="number"
        step="any"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </p>
  );
}

function App() {
  const { celsius, fahrenheit, setValue, setUnit } =
    useTemperatureSync();

  return (
    <>
      <h1>Temperature Converter</h1>

      <TemperatureInput
        label="Celsius"
        value={celsius}
        onChange={(val) => {
          setUnit("C");
          setValue(val);
        }}
      />

      <TemperatureInput
        label="Fahrenheit"
        value={fahrenheit}
        onChange={(val) => {
          setUnit("F");
          setValue(val);
        }}
      />
    </>
  );
}

export default App;
