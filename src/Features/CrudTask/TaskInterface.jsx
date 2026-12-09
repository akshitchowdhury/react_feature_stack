import React, { useEffect, useState } from 'react'
import tasksData from '../ToDoTask/data'
import { data } from 'autoprefixer'

const TaskInterface = () => {

    const[dataSet,setDataSet] = useState([...tasksData])
    
    const[taskName,setTaskName] = useState("")
    const[editTaskName,setEditTaskName] = useState("")
    const[taskPriority,setTaskPriority] = useState(null)
    const[priorityList,setPriorityList] = useState([])
    const[isEditId,setisEditId] = useState(null)
    const handleAddTask = (task,taskPriority)=>{
        console.log("Task added : ", task, taskPriority)
    
    const payload = {
        id : tasksData.length+1,
        title : task,
        completed : false,
        priority : taskPriority
    }

    setDataSet([...dataSet,payload])
    }

    // const prioritySet = new Set([...dataSet])


    const deleteTask = (task)=>{
        setDataSet([...dataSet].filter((d)=>d.id!==task?.id))
    }

    const handleEditActive = (data)=>{
        console.log("Edit clicked", isEditId, data)
        setisEditId((prev)=> prev===data.id ? null : data.id)
    setEditTaskName(data.title)
    
    }

    const handleEditSave = (editName,data)=>{
        
    const payload = {
        ...data,
        title : editName,
    }

    setDataSet((prevDataSet)=> prevDataSet.map((item)=> (item.id===data.id ? payload : item)))
    setisEditId(null)
}


useEffect(()=>{
 const prioritySet  = []

    for(let i=0;i<dataSet.length;i++){
        if(dataSet[i].priority){
            prioritySet[i] = dataSet[i].priority
        }
    }

  const pSet = new Set( [...prioritySet])

    setPriorityList([...pSet])

    console.log(pSet)
},[])


   
    

    return (

        <div className='min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 flex justify-center py-12 px-4'>
            <div className='w-full max-w-xl bg-white rounded-2xl shadow-lg p-6'>
                <h1 className='text-2xl font-semibold text-slate-800 mb-6'>Tasks</h1>

                <div className='flex gap-3 mb-6'>
                    <input onChange={(e)=>setTaskName(e.target.value)} value={taskName} className='flex-1 px-4 py-2 border border-slate-300 rounded-lg
                     text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2
                      focus:ring-indigo-400 focus:border-transparent transition' type='text'
                       placeholder='Enter task name'/>
                       <select value={taskPriority} onChange={(e)=>setTaskPriority(e.target.value)}>
                        <option >Select priority</option>
                        {
                            [...priorityList].map((data,index)=>(
                                <option key={index} value={data}>{data}</option>
                            ))
                        }
                        </select>

                    <button onClick={()=>handleAddTask(taskName,taskPriority)} className='px-5 py-2 rounded-lg
                     bg-indigo-600 text-white font-medium shadow-sm hover:bg-indigo-700 
                     active:scale-95 transition'>+ Add task</button>
                </div>

                <div className='flex flex-col gap-3'>
                {
                    dataSet.map((data,index)=>(
                        <div className='flex items-center justify-between px-4 py-3 rounded-lg border border-slate-200 bg-slate-50 hover:shadow-md hover:bg-white transition'>
                          {
                            isEditId===data.id ? (
                            <div className='flex flex-1 items-center gap-2'>
                                <input onChange={(e)=>setEditTaskName(e.target.value)}
                                    value={editTaskName}
                                    className='flex-1 px-3 py-1.5 border border-slate-300 rounded-lg
                                    text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2
                                    focus:ring-indigo-400 focus:border-transparent transition' type='text'
                                    placeholder={data?.title}/>
                                <button
                                onClick={()=>handleEditSave(editTaskName,data)} type='button' className='px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 active:scale-95 transition'>
                                    Save
                                </button>
                                <button type='button' className='px-3 py-1.5 rounded-lg border border-slate-300 text-slate-600 text-sm font-medium hover:bg-slate-100 active:scale-95 transition'>
                                    Cancel
                                </button>
                            </div>
                            ) : (
                            <>
                            <p className='text-slate-800 font-medium'>
                                {data.title}
                            </p>
                            <div className='flex items-center gap-2'>
                                <p className='text-xs font-semibold uppercase tracking-wide px-3 py-1 rounded-full bg-indigo-100 text-indigo-700'>{data.priority}</p>
                                <button onClick={()=>  handleEditActive(data)}
                                type='button' aria-label='Edit task' title='Edit' className='p-1.5 rounded-md text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition'>
                                    <svg xmlns='http://www.w3.org/2000/svg' className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                                        <path strokeLinecap='round' strokeLinejoin='round' d='M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487z' />
                                    </svg>
                                </button>
                                <button type='button'
                                onClick={()=>deleteTask(data)}
                                aria-label='Delete task' title='Delete' className='p-1.5 rounded-md text-slate-500 hover:text-red-600 hover:bg-red-50 transition'>
                                    <svg xmlns='http://www.w3.org/2000/svg' className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
                                        <path strokeLinecap='round' strokeLinejoin='round' d='M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0' />
                                    </svg>
                                </button>
                            </div>
                            </>
                            )
                          }
                        </div>
                    ))
                }
                </div>
            </div>
        </div>
    )
}

export default TaskInterface
