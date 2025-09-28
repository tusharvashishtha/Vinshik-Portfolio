import React, { useEffect, useRef } from 'react'
import { Routes, Route } from "react-router-dom"
import Lenis from '@studio-freight/lenis'
import Navbar from './components/Navbar'
import Home from "./pages/Home"
import Projects from "./pages/Projects"
import Footer from './components/Footer'

const App = () => {
  const lenisRef = useRef(null)

  useEffect(() => {
    lenisRef.current = new Lenis({
      duration: 0.1,
      easing: (t) => t,
      smooth: true,
      direction: "vertical",
      gestureDirection: "vertical"
    })

    function raf(time) {
      lenisRef.current.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)
  }, [])

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App
