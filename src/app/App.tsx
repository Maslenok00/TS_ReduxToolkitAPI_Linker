import { MainPage, PokemonPage } from "@/pages"
import { Route, Routes } from "react-router-dom"
import { useAllPokemonState } from "@/hook/state/allPokemonState"

function App() {
  const error = useAllPokemonState().error

  if (error) {return <p>Что-то пошло не так</p>} else
  return (
    <Routes> 
      <Route path="/" element={<MainPage/>}/>
      <Route path="/pokemon/:id" element={<PokemonPage/>}/>
    </Routes>    
  )
}

export default App
