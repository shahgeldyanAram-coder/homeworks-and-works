import { useState } from 'react'

import { Register } from './Register'
import './css/App.css'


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
