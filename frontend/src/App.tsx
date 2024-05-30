import { useState } from 'react'
import LandingPage from './pages/LandingPage'
import AboutPage from './pages/AboutPage'
import './App.css'

function App() {

  return (
    <>
      <section id="landingPage">
        <LandingPage />
      </section>
      <section id="aboutPage">
        <AboutPage />
      </section>
    </>
  )
}

export default App
