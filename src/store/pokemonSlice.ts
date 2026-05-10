import type { PokemonState } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


const initialState: PokemonState = {
    result: {
        count: 0,
        next: null,
        previous: null,
        results: []
    },
    isLoading: false,
    error: null
}

export const fetchPokemons = createAsyncThunk('pokemon/fetchAll', async () => {
    const response = await fetch('https://pokeapi.co/api/v2/pokemon')
    const pokemonList = await response.json()
    
    return pokemonList
})

export const PokemonSlice = createSlice({
    name: "allPokemon",
    initialState,
    reducers: {},
    extraReducers(builder) {
        builder.addCase(fetchPokemons.fulfilled, (state, action) => {
            state.result = action.payload
            state.isLoading = false
        }),
        builder.addCase(fetchPokemons.pending, (state) => {
            state.isLoading = true
        }),
        builder.addCase(fetchPokemons.rejected, (state) => {
            state.error = 'ОШИБКА, запрос не прошёл'
            state.isLoading = false
        })
    },
})
