import { useAppDispatch } from "@/store/store";

import { nextPage, prevPage } from "@/store/pokemonSlice";


export const usePagination = () => {
    const dispatch = useAppDispatch();

    const handleNext = () => dispatch(nextPage())
    const handlePrev = () => dispatch(prevPage())

    return { handleNext, handlePrev } 
}