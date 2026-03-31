import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import ProductPage from './pages/ProductPage'
import AboutPage from './pages/AboutPage'
import PricingPage from './pages/PricingPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/contact" element={<ProductPage />} /> {/* Placeholder to home for now */}
      </Routes>
    </Router>
  )
}

export default App
