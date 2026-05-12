export interface PokemonSprites {
    front_default?: string
}

export interface Pokemon {
    id: number,
    name: string,
    sprites: PokemonSprites,
}

export interface PokemonState {
    pokemons: Pokemon[],
    isLoading: boolean,
    error: string | null,
    selectedPokemonId: number | null,
}