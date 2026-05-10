import { useAppSelector } from "@/store/store"


export const useAllPokemonState = () => {
    const { result, isLoading, error } = useAppSelector((state) => state.allPokemon)
        
    return { result, isLoading, error }
}