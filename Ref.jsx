import React, { useRef } from 'react'

const Ref = () => {
    const inputRef=useRef();
    const focus=()=>{
        inputRef.current.focus();
    };
  return (
    <div>
        <input type="text" ref={inputRef} placeholder='Type here...' />
        <button onClick={focus}>Focus Input</button>
    </div>
  )
}

export default Ref
