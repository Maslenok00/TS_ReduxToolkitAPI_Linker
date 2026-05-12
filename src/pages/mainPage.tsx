import { usePokemon } from "@/hook/action/useAllPokemonUse";
import { useAllPokemonState } from "@/hook/state/allPokemonState";
import { PokemonCard } from "@/component";


const MainPage: React.FC = () => {
    usePokemon()

    const pokemon = useAllPokemonState()
    
    if (pokemon.isLoading) {
        return (<>Загрузка</>)
    } else return(
        <div>
            {pokemon.pokemons.map((pok) => (
                <PokemonCard 
                    id={pok.id} 
                    name={pok.name}
                    sprites={pok.sprites}
                />
            ))}
        </div>
    )
}

export default MainPage;