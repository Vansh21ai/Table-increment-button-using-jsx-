import { useState } from "react"

export default function Counter(){
    const [value,setValue]=useState(0)
    function plus(){
        setValue(value+1)
    }
    function minus(){
        setValue(value-1)
    }
    return(
        <>
        {value}
        <button id="p" onClick={plus}>
            +
        </button>
        <button id="m" onClick={minus}>-</button>
        
        </>
    )
}
