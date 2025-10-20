import { useState, useEffect } from 'react'
import './App.css'
import Travelbuc from './Travelbuc'
import Home from './Home'
import VisitedList from './VisitedList'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  const [travelList, setTravelList] = useState([])

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('travelList')) || []
    setTravelList(saved)
  }, [])

  useEffect(() => {
    localStorage.setItem('travelList', JSON.stringify(travelList))
  }, [travelList])

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/travelbuc"
          element={<Travelbuc travelList={travelList} setTravelList={setTravelList} />}
        />
        <Route
          path="/visited"
          element={<VisitedList travelList={travelList} />}
        />
      </Routes>
    </Router>
  )
}

export default App
