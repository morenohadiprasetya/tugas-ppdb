import { Routes, Route } from 'react-router-dom'
import './App.css'
import Andre from './assets/Andre.jsx'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Andre />} />
    </Routes>
  )
}

export default App
