import { SET_GEMSTONE } from "../types"

/*---------------------ADMIN ACTIONS------------------------------*/
export const setGemstones = (payload) => {
    return { type: SET_GEMSTONE, payload: payload }
}




