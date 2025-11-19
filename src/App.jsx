import React from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './pages/home.jsx';
import Real from './pages/real.jsx';
const App = () => {
  return (
<Router>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/Real" element={<Real />} />
  </Routes>
</Router>
  )
}

export default App