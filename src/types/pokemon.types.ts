export interface PokemonSprites {
    front_default?: string
}

export interface PokemonAbility {
    name: string
}

export interface PokemonAbilities {
    ability: PokemonAbility
}

export interface PokemonType {
    name: string
}

export interface PokemonTypes {
    type: PokemonType
}

export interface PokemonStat {
    name: string
}

export interface PokemonStats {
    base_stat: number,
    stat: PokemonStat
}

export interface Pokemon {
    id: number,
    name: string,
    sprites: PokemonSprites,
    height: number,
    weight: number,
    base_experience: number,
    abilities: PokemonAbilities[],
    types: PokemonTypes[],
    stats: PokemonStats[],
}

export interface PokemonState {
    pokemons: Pokemon[],
    isLoading: boolean,
    error: string | null,
    selectedPokemon: Pokemon | null
    page: number
}