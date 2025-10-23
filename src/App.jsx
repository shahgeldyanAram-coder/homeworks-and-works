import { useState } from 'react'
import { SingIn } from './SingIn'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <SingIn />
    </>
  )
}

export default App
