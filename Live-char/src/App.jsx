import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [count, setCount] = useState('')
  const [limit, setLimit] = useState(51)

  useEffect(function limitation(){
    setLimit(limit-1)
  },[count])
  return (
    <>
      <h1>Live character counter</h1>
      <textarea name="coutning" id="adding" value={count} maxLength={50} onChange={(e)=>setCount(e.target.value)}></textarea>
      <p>Character Count: {count.length}</p>
      <p>{limit}</p>
      {limit <=10 &&
        <p style={{color:'red'}}>only {limit} character left!</p>
      }
    </>
  )
}

export default App
