import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import LandingPage from './Pages/LandingPage'
import GuessingPage from './Pages/GuessingPage'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/game" element={<GuessingPage />} />
      </Routes>
    </>
  )
}

export default App
