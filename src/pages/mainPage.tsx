import { usePokemon } from "@/hook/action/useAllPokemonUse";
import { useAllPokemonState } from "@/hook/state/allPokemonState";


const MainPage: React.FC = () => {
    usePokemon()

    const pokemon = useAllPokemonState()

    return(
        <div>
            {pokemon.result.results.map((p) => (
                <div key={p.name}>
                    <img src={p.url} alt="" />
                    <p>{p.name}</p>
                </div>
            ))}
        </div>
    )
}

export default MainPage;