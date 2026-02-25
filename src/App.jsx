import { useState } from "react";
import "./App.css";

export default function App() {
  const [pin, setPin] = useState("1234567890");
  const [input, setInput] = useState("");
  const [display, setDisplay] = useState("INPUT CODE");
  const [mode, setMode] = useState("NORMAL");

  const NAME = "SEAN KURTLEY GIRADO";
  const SUBJ = "CPEITEL3";

  const handleNumberClick = (num) => {
    const newInput = input + num;
    setInput(newInput);
    setDisplay(newInput);
  };

  const handleEnter = () => {
    if (mode === "NORMAL") {
      if (input === pin) {
        setDisplay("OPEN");
      } else {
        setDisplay("LOCKED");
      }
    } 
    else if (mode === "VERIFY_OLD") {
      if (input === pin) {
        setDisplay("ENTER NEW CODE");
        setMode("ENTER_NEW");
      } else {
        setDisplay("INVALID CODE");
      }
    } 
    else if (mode === "ENTER_NEW") {
      if (input.length >= 8) {
        setPin(input);
        setDisplay("CHANGE CODE SUCCESSFUL");
        setMode("NORMAL");
      } else {
        setDisplay("CODE SHOULD BE 8 DIGITS");
      }
    }
    setInput(""); 
  };

  const handlePinWorkflow = () => {
    setMode("VERIFY_OLD");
    setInput("");
    setDisplay("ENTER CURRENT CODE");
  };

  const resetSystem = () => {
    setInput("");
    setMode("NORMAL");
    setDisplay("INPUT CODE");
  };

  const handleName = () => setDisplay(NAME);
  const handleSubj = () => setDisplay(SUBJ);

  return (
    <div className="container"> 
      <div className="calculator">
        <div className="display">{display}</div>

        <div className="buttons">
          <button onClick={() => handleNumberClick("7")}>7</button>
          <button onClick={() => handleNumberClick("8")}>8</button>
          <button onClick={() => handleNumberClick("9")}>9</button>

          <button onClick={() => handleNumberClick("4")}>4</button>
          <button onClick={() => handleNumberClick("5")}>5</button>
          <button onClick={() => handleNumberClick("6")}>6</button>

          <button onClick={() => handleNumberClick("1")}>1</button>
          <button onClick={() => handleNumberClick("2")}>2</button>
          <button onClick={() => handleNumberClick("3")}>3</button>

          <button onClick={resetSystem}>RESET</button>
          <button onClick={() => handleNumberClick("0")}>0</button>
          <button onClick={handleEnter}>ENTER</button>

          <button onClick={handleName}>NAME</button>
          <button onClick={handleSubj}>SUBJ</button>
          <button onClick={handlePinWorkflow}>PIN</button>
        </div>
      </div>
    </div>
  );
}