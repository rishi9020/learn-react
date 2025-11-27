import { useState } from 'react'
import './App.css'

function App() {
  const [counter, setCounter] = useState(0);

  const add = () => {
    setCounter(counter + 1);
  }

  const substract = () => {
    setCounter(counter - 1);
  }

  const reset = () => {
    setCounter(0);
  }

  return (
    <div className='counter-app'>
      Counter: {counter}

      <div className='buttons'>
        <button className='btn inc' onClick={add}>Increament</button>
        <button className='btn dec' onClick={substract}>Decreament</button>
        <button className='btn res' onClick={reset}>Reset</button>
      </div>
    </div>

  )
}

export default App
