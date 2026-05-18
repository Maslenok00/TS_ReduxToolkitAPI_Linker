import { usePokemon } from "@/hook/action/useAllPokemonUse";
import { useAllPokemonState } from "@/hook/state/allPokemonState";
import { PokemonCard } from "@/component";
import { usePagination } from "@/hook/action/usePagination";

const MainPage: React.FC = () => {
    const pokemon = useAllPokemonState()
    const page = pokemon.page
    const {handleNext, handlePrev} = usePagination();
    usePokemon(page)
   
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
            <button onClick={() => {handlePrev()}} disabled={page===1}>Назад</button>
            <button onClick={() => {handleNext()}}>Вперед</button>
        </div>
    )
}

export default MainPage;