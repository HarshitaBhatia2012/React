import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {

  const messages = [
  "Learn React ⚛️",
  "Apply for jobs 💼",
  "Invest your new income 🤑",
];
// let step=3
//state variable needed for step because it will change onclick of buttons and need rerender

let[step, setStep]= useState(1);
function handlePrevious()
{
  if(step===1)    return;
  setStep((step)=>step-1);
}

function handleNext()
{
  if(step===3)    return;
  setStep((step)=>step+1);
}

  return(
 
    <div className="steps">
      <div className="numbers">
        <div className="step-1">1</div>
        <div className="step-2">2</div>
        <div className="step-3">3</div>
      </div>

      <p className="message">{messages[step-1]}</p>

      <div className="buttons">
        <button className="previous" onClick={handlePrevious}>Previous</button>
        <button className="next"  onClick={handleNext}>Next</button>
      </div>
      </div>
     
  );
}

export default App;
