import { createContext, useContext, useState } from "react";

const CalcContext = createContext();

export function CalcProvider({ children }) {
  const [display, setDisplay] = useState("0");
  const [prev, setPrev] = useState("");
  const [op, setOp] = useState("");

  const clear = () => {
    setDisplay("0");
    setPrev("");
    setOp("");
  };

  const addDigit = (d) => {
    // Si el display está en "0", reemplaza por el dígito
    if (display === "0" && d !== ".") {
      setDisplay(String(d));
    } else if (d === "." && display.includes(".")) {
      return; // Evitar doble punto decimal
    } else {
      setDisplay(display + String(d));
    }
  };

  const chooseOperation = (operator) => {
    if (prev === "") {
      setPrev(display);
      setOp(operator);
      setDisplay("0");
      return;
    }
    equals();
    setOp(operator);
  };

  const equals = () => {
    if (prev === "" || op === "") return;
    const a = parseFloat(prev);
    const b = parseFloat(display);
    let res = 0;

    if (op === "+") res = a + b;
    if (op === "-") res = a - b;
    if (op === "*") res = a * b;
    if (op === "/") res = b === 0 ? "Error" : a / b;

    setDisplay(String(res));
    setPrev("");
    setOp("");
  };

  return (
    <CalcContext.Provider
      value={{ display, addDigit, chooseOperation, equals, clear }}
    >
      {children}
    </CalcContext.Provider>
  );
}

export const useCalc = () => useContext(CalcContext);
