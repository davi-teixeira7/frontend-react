import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/Home"
import Loja from "./pages/Loja"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Home />} />
        <Route path="loja/:lojaId" element={<Loja />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
