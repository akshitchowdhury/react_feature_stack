import React, { useState, useRef, useEffect } from "react";

const Stopwatch = () => {

    const [seconds, setSeconds] = useState(0);
    const timerRef = useRef(null);

    const handleStart = () => {
        // Implement
        if(timerRef.current!==null){
            return;
        }
        timerRef.current = setInterval(()=>{
            setSeconds(prev=>prev+1)

        },1000)
            };

    const handleStop = () => {
        // Implement
        clearInterval(timerRef.current)
        timerRef.current = null
    };

    const handleReset = () => {
        // Implement
        
        setSeconds(0)
        clearInterval(timerRef.current)
        timerRef.current = null
    };

    return (
        <div>
            <h1>{seconds}</h1>

            <button onClick={handleStart}>Start</button>
            <button onClick={handleStop}>Stop</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    );
};

export default Stopwatch;