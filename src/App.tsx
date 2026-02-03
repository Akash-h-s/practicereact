import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from '../Components/Navbar'
import Homepage from '../Components/Homepage'
import Facilities from '../Components/Facilities'
import Simpleform from '../Components/Simpleform'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Homepage/>
      <Facilities/>
    </>
  )
}

export default App
