import { useAppDispatch } from "@/store/store"
import { useCallback, useEffect } from "react"
import { fetchPokemons, getPokemonId } from "@/store/pokemonSlice"


export const usePokemon = () => {
    const dispatch = useAppDispatch()
    useEffect(() => {
        dispatch(fetchPokemons())
    }, [])
}

export const useGetPokemonId = () => {
    const dispatch = useAppDispatch()
    const handleSelect = useCallback((id:number) => {
        dispatch(getPokemonId(id))
    }, [dispatch])

    return handleSelect
}