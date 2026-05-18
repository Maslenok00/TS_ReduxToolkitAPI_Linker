import { combineReducers } from '@reduxjs/toolkit'
import { PokemonSlice } from './pokemonSlice'


export const rootReducer = combineReducers({
    allPokemon: PokemonSlice.reducer
})

export const rootActions = {
    
}

export default rootReducer
