import React, { useRef, useState } from 'react'

const StopWatchTwo = () => {

    const timerRef = useRef(null)
    const[time,setTime] = useState(0)

    const handleStart = ()=>{
        if(timerRef.current !== null){
            return
        }
        timerRef.current = setInterval(() => {
            setTime((prev)=>prev+1)
        }, 1000);
    }
    const handleStop = ()=>{
        clearInterval(timerRef.current)
        timerRef.current = null
    }
    const handleReset = ()=>{
        handleStop()
        setTime(0)
    }

  return (
    <>
    <p className='text-4xl text-red-500'>{time}</p>
    <div className='flex flex-row gap-2'>
        
      <button onClick={handleStart} className='rounded-md p-4 bg-green-400'>
        Start
        </button>
      <button onClick={handleStop} className='rounded-md p-4 bg-red-400'>
        Stop
        </button>
      <button onClick={handleReset} className='rounded-md p-4 bg-blue-400'>
        Reset
        </button>
    </div>
   
    </>
   
  )
}

export default StopWatchTwo
