import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './Counter'

function App() {

  function handleClick(){
    alert('button checked');
  }
  const add= (num) =>{
    alert(num+5);
  }

  return (
    <>
      <Counter></Counter>
      <h3>React core concept 2</h3>
      <button onClick={handleClick}>Click me</button>
      {/* <button onClick="handleClick()">Click me</button> */}
      <button onClick={()=>add(3)}>Add</button>
    </>
  )
}

export default App
