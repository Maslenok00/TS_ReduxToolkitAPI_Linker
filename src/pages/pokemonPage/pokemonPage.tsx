import { useSelectedPokemon } from "@/hook/action/useSelectedPokemon"
import { useAllPokemonState } from "@/hook/state/allPokemonState"
import { useParams, useNavigate } from "react-router-dom"

export const PokemonPage = () => {
    const { id } = useParams()
    useSelectedPokemon(Number(id));
    const pokemon = useAllPokemonState().selectedPokemon
    const navigate = useNavigate()
    
    return(
        
        <div key={id}>
            <button onClick={() => navigate(-1)}>Назад</button>
            <p>Имя: {pokemon?.name}</p>
            <p>Рост: {pokemon?.height}</p>
            <p>Вес: {pokemon?.weight}</p>
            <p>Умения:</p>
            {pokemon?.abilities.map((pok, index) => (
                <p key={index}>{pok.ability.name}</p>
            ))}
            <p>Характеристики:</p>
            {pokemon?.stats.map((pok) => (
                <div>
                    <span>{pok.stat.name}: </span>
                    <span>{pok.base_stat}</span>
                </div>
            ))} 
        </div>
    )
}