import {useRef, useState} from 'react';
import './App.css';

function App() {
  const inputRef = useRef(null);
  const resultRef = useRef(null);
  const [result, setResult] = useState(0);

  function plus(e) {
    e.preventDefault();
    setResult((result) => result + Number(inputRef.current.value));
  }

  function minus(e) {
    e.preventDefault();
    setResult((result) => result - Number(inputRef.current.value));
  }

  function times(e) {
    e.preventDefault();
    setResult((result) => result * Number(inputRef.current.value));
  }

  function divide(e) {
    e.preventDefault();
    setResult((result) => result / Number(inputRef.current.value));
  }

  function resetInput(e) {
    e.preventDefault();
    inputRef.current.value = '';
  }

  function resetResult(e) {
    e.preventDefault();
    setResult(0);
    inputRef.current.value = '';
  }
  return (

    <div className="App">
      <h1>Simple Working Calculator App</h1>
      <div className="calculator">
        <form>
          <p ref={resultRef}>Result: {result}</p>
        
          <input type="number" ref={inputRef} placeholder="Enter a number" pattern="[0-9]" />
          <button className="btn" onClick={plus}>Add</button>
          <button className="btn" onClick={minus}>Subtract</button>
          <button className="btn" onClick={times}>Multiply</button>
          <button className="btn" onClick={divide}>Divide</button>
          <button onClick={resetInput}>Reset Input</button>
          <button onClick={resetResult}>Reset Result</button>
        </form>
      </div>
        
    </div>
  );
}

export default App;
