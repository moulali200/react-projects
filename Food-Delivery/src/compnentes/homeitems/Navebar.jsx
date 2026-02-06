import React, { useContext, useEffect } from 'react'
import { IoFastFoodSharp } from "react-icons/io5";
import { FaSearch } from "react-icons/fa";
import { FiShoppingBag } from "react-icons/fi";
import { DataContext } from '../../context/Usercontext';
import food_items from '../../Food';
import { useSelector } from 'react-redux';

const Navebar = () => {
  const {input,setinput,cate,setcate,showcart,setshowcart} = useContext(DataContext);
  const items = useSelector(state => state.cart.items);


useEffect(() => {
  const filterItems = cate.filter((items)=>
  items.food_name.toLowerCase().includes(input.toLowerCase()))
  setcate(filterItems);
}, [input])

  return (
<div className='w-full flex justify-between items-center'>
        <div className='h-16 w-16 active:scale-90 bg-white flex items-center justify-center shadow-xl rounded cursor-pointer'>
        <IoFastFoodSharp className='text-4xl text-green-500'/>
        </div>
        <form onSubmit={(e)=>{e.preventDefault() } } className='flex items-center bg-white h-15 w-250 shadow-xl rounded'>
        <FaSearch className='h-10 w-7 m-4 text-green-500'/>
        <input type="text" onChange={(e)=>setinput(e.target.value)} value={input} placeholder='Search items .......' className='w-full m-2 h-10 pl-3 text-xl outline-none'/>
        </form>
        <div onClick={()=>setshowcart(true)} className=' h-16 w-16 relative bg-white active:scale-90 flex items-center justify-center shadow-xl rounded cursor-pointer'>
        <span className='absolute top-0 right-3 text-green-500'>{items.length}</span>
        <FiShoppingBag className='text-4xl text-green-500 ' />
        </div>
    </div>
   
  )
}

export default Navebar
