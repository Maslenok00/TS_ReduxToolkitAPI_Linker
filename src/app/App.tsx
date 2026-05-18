import { MainPage, PokemonPage } from "@/pages"
import { Route, Routes } from "react-router-dom"

function App() {

  return (
    <Routes> 
      <Route path="/" element={<MainPage/>}/>
      <Route path="/pokemon/:id" element={<PokemonPage/>}/>
    </Routes>    
  )
}

export default App
