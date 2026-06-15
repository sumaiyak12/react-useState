import React, { useState } from 'react'

const App = () => {

  const [num, setnum] = useState(2)

  function IncreaseNum(){
    setnum(num+1);
  }
  function DecreaseNum(){
    setnum(num-1);
  }
  function IncreaseNumBy5(){
    setnum(num+5);
  }

  return (
    <div>
      <h1>{num}</h1>
      <button onClick={IncreaseNum}>Increase</button>
      <button onClick={DecreaseNum}>Decrease</button>
      <button onClick={IncreaseNumBy5}>Increase by 5</button>
    </div>
  )
}

export default App
