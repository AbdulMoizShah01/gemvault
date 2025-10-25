import { SET_GEMSTONE } from "../types"

export const rootState = {
    /*--------------GLOBALS*---------------*/
    gemstones: []
}

export const dataReducer = (initialState = rootState, action) => {
    let type = action.type;
    console.log('Redux State:', initialState);
    console.log('Redux Action:', action);
    
    switch (type) {
        /*-------------------------ADMIN-------------*/

        /*--------------GLOBALS*---------------*/
        case SET_GEMSTONE: 
            console.log('Setting gemstones:', action.payload);
            return { ...initialState, gemstones: action.payload }

      


//create new state-handlers here

        default: return { ...initialState }


    }

}