import React, { useRef, useState } from 'react'

const Otp = () => {
const [otp, setOtp] = useState(["", "", "", "", "", ""]);

const alphabet = Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i));
const optRef = useRef([])
  const handleOtpChange = (e,index,item)=>{
    const updatedOtp = [...otp]
    updatedOtp[index] = e.target.value
    
    if(!alphabet.includes(e.target.value) && updatedOtp[index].length===1 && (e.target.value.replace(/[^a-zA-Z0-9]/g, ''))){
        setOtp(updatedOtp)
        if(index<updatedOtp.length-1){
            
    optRef.current[index+1].focus()
    console.log(updatedOtp[index])
    
        }
    }   

}
return (
    <div className='flex flex-row gap-4'>
      {otp.map((item,indx)=>(<>
      <input ref={(el)=>{
        optRef.current[indx] = el
      }}
        onChange={(e)=> handleOtpChange(e,indx,item)}
        value={item} className='rounded-md p-2 h-10 w-10 border-2 border-red-400'></input>
      </>))}
    </div>
  )
}

export default Otp
