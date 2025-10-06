import React from "react";
import { useCalc } from "./context/CalcContext";

export default function App() {
  const { display, addDigit, chooseOperation, equals, clear } = useCalc();

  const container = {
    width: "220px",
    margin: "40px auto",
    fontFamily: "sans-serif",
    textAlign: "center",
  };

  const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "6px",
  };

  const button = {
    padding: "10px",
    fontSize: "18px",
    borderRadius: "50%",    
    cursor: "pointer",
  };

  return (
    <main style={container}>

      <div
        style={{
          background: "#eee",
          padding: "10px",
          marginBottom: "10px",
          borderRadius: "5px",
          textAlign: "right",
          fontSize: "24px",
          minHeight: "40px",
        }}
      >
        {display}
      </div>

      <div style={grid}>
        <button style={button} onClick={clear}>C</button>
        <button style={button} onClick={() => addDigit(".")}>.</button>
        <button style={button} onClick={() => chooseOperation("/")}>/</button>
        <button style={button} onClick={() => chooseOperation("*")}>*</button>

       
       {[7, 8, 9].map((n) => (
          <button key={n} style={button} onClick={() => addDigit(n)}>{n}</button>
        ))}
        <button style={button} onClick={() => chooseOperation("-")}>-</button>

         {[6, 5, 4].map((n) => (
          <button key={n} style={button} onClick={() => addDigit(n)}>{n}</button>
        ))}
        <button style={button} onClick={() => chooseOperation("+")}>+</button>
  
      {[1, 2, 3].map((n) => (
          <button key={n} style={button} onClick={() => addDigit(n)}>{n}</button>
        ))}

      
        <button style={button} onClick={equals}>=</button>

        <button
          style={{ ...button, gridColumn: "span 2", borderRadius: "8px",
 }}
          onClick={() => addDigit(0)}
        >
          0
        </button>
      </div>
    </main>
  );
}
