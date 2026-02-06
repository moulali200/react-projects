import React, { useContext, useState } from 'react'
import Categories from '../catagory/Catogory'
import { DataContext } from '../../context/Usercontext'

const Listitems = ({filter}) => {
  const {input} = useContext(DataContext);
  
  return (
    !input ? (<div className='flex justify-evenly mt-10 w-300 ml-20'>
    {Categories.map((ele, index) => {
      return (
        <div
          key={index}
          className='cursor-pointer transition-all duration-100 bg-white py-5 px-7 shadow-xl rounded active:scale-90 font-semibold hover:bg-green-100'
          onClick={()=>{filter(ele.name)}}
        >
          <div>{ele.image}</div>
          <div className='flex items-center justify-center'>
            {ele.name}
          </div>
        </div>
      )
    })}
  </div>) : null 

  )
}

export default Listitems
