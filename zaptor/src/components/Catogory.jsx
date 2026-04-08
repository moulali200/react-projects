import React, { useContext } from 'react'
import { Datacontext } from '../context/DataContext'
import { useNavigate } from 'react-router-dom'

const Category = () => {
    const navigate = useNavigate()
    const { categoryOnlyData } = useContext(Datacontext);
    return (
        <div className='bg-[#101829]'>
            <div className='flex justify-around items-center py-10 px-2'>
                {categoryOnlyData.slice(5,11).map((item,idx)=>(
                    <div key={idx}> 
                        <button onClick={()=>navigate(`/category/${item}`)} className='bg-gradient-to-r from-red-500 to-purple-500 px-5 py-2 uppercase rounded-md cursor-pointer active:scale-90'>{item}</button>
                    </div>
                ))}
            </div>

        </div>
    )
}

export default Category
