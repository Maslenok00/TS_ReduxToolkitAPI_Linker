import { useAppSelector } from "@/store/store"


export const useAllPokemonState = () => {
    const { pokemons, isLoading, error, selectedPokemonId } = useAppSelector((state) => state.allPokemon)
        
    return { pokemons, isLoading, error, selectedPokemonId }
}