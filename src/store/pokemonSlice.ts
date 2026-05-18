import type { PokemonState } from "@/types";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";


const initialState: PokemonState = {
    pokemons: [],
    isLoading: true,
    error: null,
    selectedPokemon: null,
    page: 1
}

export const fetchPokemons = createAsyncThunk('pokemon/fetchAll', async (page: number) => {
    const ids = Array.from({ length: 20 }, (_, i) => (page - 1) * 20 + i + 1)
    const response = await Promise.all(
        ids.map(id => fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((r) => r.json()))
    )
   
    return response
})

export const fetchPokemonById = createAsyncThunk(`pokemon/fetchPokemon`, async (id: number) => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((r) => r.json())

    return response;
})

export const PokemonSlice = createSlice({
    name: "allPokemon",
    initialState,
    reducers: {
        nextPage(state) {
            state.page += 1
        },
        prevPage(state) {
            state.page -= 1
        }  
    },
    extraReducers(builder) {
        builder.addCase(fetchPokemons.fulfilled, (state, action) => {
            state.pokemons = action.payload
            state.isLoading = false
        }),
        builder.addCase(fetchPokemons.pending, (state) => {
            state.isLoading = true
        }),
        builder.addCase(fetchPokemons.rejected, (state) => {
            state.error = 'ОШИБКА, запрос не прошёл'
            state.isLoading = false
        }),
        builder.addCase(fetchPokemonById.fulfilled, (state, action) => {
            state.selectedPokemon = action.payload
            state.isLoading = false
        })
        builder.addCase(fetchPokemonById.pending, (state) => {
            state.isLoading = true
        }),
        builder.addCase(fetchPokemonById.rejected, (state) => {
            state.error = 'ОШИБКА, запрос не прошёл'
            state.isLoading = false
        })
    },
})

export const { nextPage, prevPage } = PokemonSlice.actions;