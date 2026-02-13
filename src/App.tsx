import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from './routes/Home/Home'
import Api from "./routes/Api/Api"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/api" element={<Api />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
