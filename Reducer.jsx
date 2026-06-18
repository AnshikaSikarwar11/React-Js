import React, { useReducer } from 'react'

const initial={count:0};
function reducer(state,action){
    switch(action.type){
        case "INC":
            return{count:state.count+1};
        case "DEC":
            return{count:state.count-1};
        case "RESET":
            return{count:0};
        default:
            return state;            
    }
}
const Reducer = () => {
    const[state,dispatch]=useReducer(reducer,initial);
  return (
    <div>
      <h2>{state.count}</h2>
      <button onClick={()=>dispatch({type:"INC"})}>+</button>
      <button onClick={()=>dispatch({type:"DEC"})}>-</button>
      <button onClick={()=>dispatch({type:"RESET"})}>Reset</button>
    </div>
  )
}

export default Reducer
