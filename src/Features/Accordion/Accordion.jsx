import React, { useState } from 'react'
import accordionData from './data'

const Accordion = () => {

    const[isContentVisible,setIsContentVisible] = useState(false)
    const[accData,setAccData] = useState([...accordionData])
    const displayContent = (item)=>{
        console.log("Content clicked", item?.id)
        
        setAccData((prevData)=> prevData.map((ac)=> ac.id===item?.id 
    ? {...ac,isOpened : !ac.isOpened} : ac))
        // setIsContentVisible(!isContentVisible)
    }
  return (
    <>
    
    {
        accData.map((item,index)=>(
            <>
            <div onClick={()=>displayContent(item)} className='p-4  border-2 border-red-400'>
        <p>{item.title}</p>
        {
            item?.isOpened ? (
                <>
                <p>{item.description}</p>
                </>
        )
    : (<>
    
    </>)}
        </div>
            </>
        ))
    }
    


  </>
  )
}

export default Accordion
