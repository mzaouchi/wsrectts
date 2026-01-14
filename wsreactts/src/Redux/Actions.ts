import { actionTypes } from "./ActionTypes"


export const increment=(payload : number)=>{
    return(
        {
            type : actionTypes.increment,
            payload
        }
    )
}

export const decrement=(payload : {bb : number})=>{
    return(
        {
            type : actionTypes.decrement,
            payload
        }
    )
}