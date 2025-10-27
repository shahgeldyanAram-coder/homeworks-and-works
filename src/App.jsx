import { useState } from 'react'
import { SingIn } from './SingIn'
import { Register } from './Register'
import './App.css'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <SingIn /> */}
      <Register />
    </>
  )
}

export default App
