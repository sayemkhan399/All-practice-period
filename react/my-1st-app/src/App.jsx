import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Todo from './Todo'
import Bookslibrary from './Bookslibrary'
function App() {
  // const [count, setCount] = useState(0)
  
  const books=[
    {id: 1, name: 'Physics', price: 100},
    {id: 2, name: 'Math', price: 160},
    {id: 3, name: 'Bio', price: 100},
    {id: 4, name: 'Chemistry', price: 150},
    {id: 4, name: 'BGD', price: 140},
  ]

  return (
    <>

      <Bookslibrary books={books}></Bookslibrary>
      <h1>Vite + React</h1>
      <Todo task="Learn React" isDone="true"></Todo>
      <Todo task="Learn Vue" isDone="false"></Todo>
      <Todo task="Learn Node js" isDone="true"></Todo>
     
    </>
  )
}

export default App
