import { useState } from "react";
import Header from "./components/Header";
import UserInput from "./components/UserInput";
import Results from "./components/Results";

function App() {
  const [userInput, setUserInput] = useState({
    initInvest: 10000,
    annualInvest: 1200,
    expectRet: 6,
    duration: 10,
  });

  const inputIsValid = userInput.duration >= 1;

  function handleChange(inputIdent, newVal) {
    setUserInput((old) => {
      return {
        ...old,
        [inputIdent]: +newVal,
      };
    });
  }
  return (
    <>
      <Header />
      <UserInput handleChange={handleChange} userInput={userInput} />
      {!inputIsValid && <p>change the duration</p>}
      {inputIsValid && <Results userInput={userInput} />}
    </>
  );
}

export default App;
