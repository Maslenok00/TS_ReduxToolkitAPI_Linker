import type { PokemonState } from "@/types";
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";


const initialState: PokemonState = {
    pokemons: [],
    isLoading: true,
    error: null,
    selectedPokemonId: null
}

export const fetchPokemons = createAsyncThunk('pokemon/fetchAll', async () => {
    const ids = Array.from({ length: 20 }, (_, i) => i + 1)
    const response = await Promise.all(
        ids.map(id => fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((r) => r.json()))
    )
   
    return response
})

export const PokemonSlice = createSlice({
    name: "allPokemon",
    initialState,
    reducers: {
        getPokemonId(state, action: PayloadAction<number>) {
            state.selectedPokemonId = action.payload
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
        })
    },
})

export const { getPokemonId } = PokemonSlice.actions