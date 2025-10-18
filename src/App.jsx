import { useState } from 'react'
import './App.css'
import Button from './Button/Button.jsx'
import Header from './Header/Header.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
    <Button/>
    </>
  )
}

export default App
