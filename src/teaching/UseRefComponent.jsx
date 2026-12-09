import React, { useRef, useState } from 'react'

const UseRefComponent = () => {
  
    const[text,setText] = useState("")
    const myRef = useRef(null)
    const handleFocus = ()=>{
        myRef.current.focus()
    }

    const handleClearFocus = ()=>{
        setText("")
        myRef.current.focus()
    }
    
    return (
    <div>
        <input  className='flex-1 px-3 py-1.5 border border-slate-300 rounded-lg
                                    text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2
                                    focus:ring-indigo-400 focus:border-transparent transition' type='text'
                                   
         ref={myRef} value={text} onChange={(e)=>setText(e.target.value)}>
        </input>
        <button onClick={handleFocus}>Focus</button>
        <button onClick={handleClearFocus}>Clear and Focus</button>
    </div>
  )
}

export default UseRefComponent
