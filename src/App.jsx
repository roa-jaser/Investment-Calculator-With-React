import Header from "./assets/Component/Header/Header";
import UserInput from "./assets/Component/UserInputs/UserInput";
import Results from "./assets/Component/Results/Results";
import { useState } from "react";
function App() {
  const [userInput,setUserInput]= useState(
        {
            initialInvestment: 10000,
            annualInvestment: 1200,
            expectedReturn: 6,
            duration: 10
        }
    );
    const inputIsValid=userInput.duration >=1;
    function handelChange(inutIdentifier,newValue){
        setUserInput(prevUserInput=>{
            return{
                ...prevUserInput,
                [inutIdentifier]:+newValue
            } 
        })
    }
  return (
    <>
    <Header/>
    <UserInput userInput={userInput} onChange={handelChange}/>
    {!inputIsValid && <p className='center'>Please enter duration greater than zero .</p>}
    { inputIsValid &&  <Results input={userInput} />}
    </>
  )
}

export default App
