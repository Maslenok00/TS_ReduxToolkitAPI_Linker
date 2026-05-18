import { useSelectedPokemon } from "@/hook/action/useSelectedPokemon"
import { useAllPokemonState } from "@/hook/state/allPokemonState"
import { useParams } from "react-router-dom"

export const PokemonPage = () => {
    const { id } = useParams()
    useSelectedPokemon(Number(id));
    const pokemon = useAllPokemonState().selectedPokemon
   
    

    return(
        <div key={id}>
            <p>{pokemon?.name}</p>
            <p>{pokemon?.height}</p>
            <p>{pokemon?.weight}</p>
        </div>
    )
}