import { useAppDispatch } from "@/store/store"
import { useEffect } from "react"
import { fetchPokemonById } from "@/store/pokemonSlice"


export const useSelectedPokemon = (id:number) => {
    const dispatch = useAppDispatch();

    useEffect(()=> {
        dispatch(fetchPokemonById(id))
    }, [id])
}