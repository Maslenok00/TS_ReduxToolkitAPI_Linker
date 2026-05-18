import { useAppSelector } from "@/store/store"


export const useAllPokemonState = () => {
    const { pokemons, isLoading, error, selectedPokemon, page } = useAppSelector((state) => state.allPokemon)
        
    return { pokemons, isLoading, error, selectedPokemon, page }
}