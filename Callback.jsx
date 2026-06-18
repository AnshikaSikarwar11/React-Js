import React, { useCallback, useState } from 'react'

const Callback = () => {
    const[count,setcount]=useState(0);
    const handle=useCallback(()=>{
        console.log("Button clicked");
    },[]);
  return (
    <div>
   <h2>{count}</h2>   
   <button onClick={()=>setcount(count+1)}>+</button>
   <button onClick={handle}>Click me</button>
    </div>
  )
}

export default Callback
