import React, { useRef, useState } from 'react'

const Otp2 = () => {
    
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const alphabet =  Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i));
    const otpRef = useRef([])
 const handleOtpChange = (e, indx) => {

        const value = e.target.value;

        if (!/^[0-9]?$/.test(value)) return;

        const updatedOtp = [...otp];

        updatedOtp[indx] = value;

        setOtp(updatedOtp);

        if (value !== "" && indx < updatedOtp.length - 1) {
            otpRef.current[indx + 1].focus();
        }
    };

const handlePaste = (e)=>{
     console.log(e.clipboardData.getData('text/plain'))
     let pastedContent = e.clipboardData.getData('text/plain')
     const otpArr = pastedContent.split("")
     console.log(otpArr)
     setOtp(otpArr)
}
  return (
    <div className='flex fex-row gap-4 '>
        {
            otp.map((item,index)=>(<>
            <input ref={(el)=> (otpRef.current[index] = el)}
            onPaste={(e)=>handlePaste(e)}
            maxLength={1}
            onChange={(e)=>handleOtpChange(e,index)} value={item} className='w-10 h-10 rounded-md border-2 border-red-400'/>
                
            </>))
        }
    </div>
  )
}

export default Otp2
