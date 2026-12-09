import React, { useEffect, useState } from 'react'
import tabsData from './data'

const TabSwitcher = () => {
  
    // const[tabData,setTabData] = useState([...tabsData])
    const[active,setActiveTab] = useState(tabsData[0]?.id)

    
    const handleTab = (item)=>{

        console.log(item)

        setActiveTab(item?.id)
        
    }
    return (
    <>  
    <div  className='flex flex-row gap-3'>

    {
        tabsData.map((item,index)=>(
            <>
            <div onClick={()=>handleTab(item)} className='p-4 rounded-md border border-red-500'>
            {
                item.label
            }
            {active===item.id && (
                <p>{item.content}</p>
            )}
            </div>
            </>
        ))
    }  
    </div>
  </>

  )
}

export default TabSwitcher
