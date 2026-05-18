import { useAppDispatch } from "@/store/store"
import { useEffect } from "react"
import { fetchPokemons } from "@/store/pokemonSlice"


export const usePokemon = (page: number) => {
    const dispatch = useAppDispatch()

    useEffect(() => {
        dispatch(fetchPokemons(page))
    }, [page])
}
