import { actionTypes } from "./ActionTypes"

export interface IinitialState{
    count : number
}
const initialState : IinitialState = {
    count : 0
}

interface Iincrement{
    type : actionTypes.increment,
    payload : number
}

interface Idecrement{
    type : actionTypes.decrement,
    payload : {bb : number}
}

export const Reducer=(state = initialState, action : Iincrement | Idecrement)=>{
    switch (action.type) {
        case actionTypes.increment: return {...state, count : state.count + action.payload}
        case actionTypes.decrement : return {...state, count : state.count + action.payload.bb}
        default: return state
    }
}