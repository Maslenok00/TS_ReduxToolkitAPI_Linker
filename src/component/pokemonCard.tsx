import type { Pokemon } from "@/types"
import { useGetPokemonId } from "@/hook/action/useAllPokemonUse"


export const PokemonCard: React.FC<Pokemon> = ({ id, name, sprites }) => {
    const handleSelect = useGetPokemonId();

    return (
        <div key={id} onClick={() => handleSelect(id)}>
            <p>{name}</p>
            <img src={sprites?.front_default} alt="" />
            <p>{}</p>
        </div>
    )
}
