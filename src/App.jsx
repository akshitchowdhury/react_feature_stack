import { useState } from 'react'
import reactLogo from './assets/react.svg'

import './App.css'

import Color from './Features/Color_CArousel/Color'
import Table from './Features/PaginationTableSet/Table'
import MasterComponent from './Features/PaginationTableSet/MasterComponent'
import Accordion from './Features/Accordion/Accordion'
import TabSwitcher from './Features/TabSet/TabSwitcher'
import TaskInterface from './Features/CrudTask/TaskInterface'
import UseRefComponent from './teaching/UseRefComponent'
import ScrollIntoView from './teaching/ScrollIntoView'
import Stopwatch from './Features/Stopwatch/StopWatch'
import StopWatchTwo from './Features/Stopwatch/StopWatchTwo'
import Otp from './Features/OTP/Otp'
import Otp2 from './Features/OTP/Otp2'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
    
    {/* <Color/> */}
    
    {/* <MasterComponent/> */}
    {/* <TaskInterface/> */}
    {/* <Otp/> */}
    <Otp2/>
    
    </>
  )
}

export default App
