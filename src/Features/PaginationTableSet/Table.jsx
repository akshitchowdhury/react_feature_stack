import React, { useEffect, useState } from 'react'
import finalDataFeed from './data'

const Table = () => {

    const [tableData, setTableData] = useState([])
    const [paginationIndex, setPaginationIndex] = useState(1)
    const[noOfPages,setNoOfPages]= useState(0)
    let pageSize = 6
    useEffect(() => {
        console.log("Display data", finalDataFeed)

        const fetchTableData = () => {

            const slicedData = finalDataFeed.slice(0, pageSize)
            setTableData(slicedData)

            setNoOfPages(finalDataFeed.length/pageSize)
        }
        fetchTableData()
    }, [])


    const handleNextPage = () => {
        console.log("Next clicked", tableData.length)
        let startI = paginationIndex + 1
        setPaginationIndex(startI)
        let startIndex = (pageSize * startI) - pageSize
        let endIndex = startIndex + 6

        const slicedModData = finalDataFeed.slice(startIndex, endIndex)

        setTableData(slicedModData)

        console.log("SLICED data", slicedModData)
        console.log("Start/End index", startIndex, endIndex)
    }
    const handlePrevPage = () => {
        console.log("Prev clicked", tableData.length)
        let startI = paginationIndex - 1
        setPaginationIndex(startI)
        let startIndex = (pageSize * startI) - pageSize
        let endIndex = startIndex + 6

        const slicedModData = finalDataFeed.slice(startIndex, endIndex)

        setTableData(slicedModData)

        console.log("SLICED data", slicedModData)
        console.log("Start/End index", startIndex, endIndex)
    }



    const handlePageSkip = (index)=>{

        console.log("Page clicked", index)
            const slicedJumpedData = finalDataFeed.slice(((index*pageSize)-6) , (index*pageSize))
        
            setTableData(slicedJumpedData)
    }
    return (
        <div>

            <>
                <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden shadow-sm">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700">
                                S No
                            </th>
                            <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700">
                                Name
                            </th>
                            <th className="text-left px-6 py-3 text-sm font-semibold text-gray-700">
                                Status 
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-200">
                        {tableData.map((item, index) => (
                            <>
                                <tr className="hover:bg-gray-50 transition">
                                    <td className="px-6 py-4 text-sm text-gray-800">
                                        {item.id}
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-800">
                                        {item.user?.name}
                                    </td>
                                    <td className="px-6 py-4 text-sm">
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium ${item.status === "Active"
                                                ? "bg-green-100 text-green-700"
                                                : item.status === "Pending" ? "bg-red-100 text-yellow-600"
                                                    : "bg-red-700"
                                                }`}
                                        >
                                            {item.status}
                                        </span>
                                    </td>
                                </tr>
                            </>
                        ))}


                    </tbody>
                </table>

                   <div className='flex flex-row gap-2'>     
                <button
                disabled={paginationIndex<=1}
                    onClick={handlePrevPage}
                    className="px-5 py-2.5 bg-amber-600 text-white text-sm font-medium rounded-lg shadow-md hover:bg-blue-700 active:scale-95 transition duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                >
                   - Prev Page 
                </button>
                <>
                <div className='flex flex-row gap-3'>
                        {
                            Array.from({ length: noOfPages }, (v, i) => <>
                            
                            <button onClick={()=>handlePageSkip(i+1)} className='p-2 border-2 rounded-md border-indigo-500'>{i+1}</button>
                            </>)
                        }
              
              
              
              </div>
              
                </>
                <button
                disabled={paginationIndex>=tableData?.length-1}
                    onClick={handleNextPage}
                    className="px-5 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg shadow-md hover:bg-blue-700 active:scale-95 transition duration-200 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Next Page →
                </button>
                </div>
            </>

        </div>
    )
}

export default Table
