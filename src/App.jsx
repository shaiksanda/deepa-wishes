import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Home from "./components/Home"
import './App.css'

function App() {
  
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home name="sanni" age={21} />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App