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
                    height={pok.height}
                    weight={pok.weight}
                    base_experience={pok.base_experience}
                    abilities={pok.abilities}
                    types={pok.types}
                    stats={pok.stats}
                />
            ))}
        </div>
    )
}

export default MainPage;