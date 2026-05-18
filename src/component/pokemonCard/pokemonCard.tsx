import type { Pokemon } from "@/types"
import { useNavigate } from "react-router-dom";


export const PokemonCard: React.FC<Pokemon> = ({ id, name, sprites }) => {

    const navigate = useNavigate();

    return (
        <div key={id} onClick={() => navigate(`/pokemon/${id}`)}>
            <p>{name}</p>
            <img src={sprites?.front_default} alt="" />
        </div>
    )
}
