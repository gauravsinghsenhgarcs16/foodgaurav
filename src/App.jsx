import { useState } from 'react'
import React from 'react'
import Meal from './Meal'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Meal />
    </>
  )
}

export default App
