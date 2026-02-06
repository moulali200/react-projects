import React from 'react'
import { FaLeaf } from "react-icons/fa";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import { addItem } from '../../redux/cardSlice';


const Card = ({name,image,type,price,id}) => {
  const dispatch = useDispatch();
  return (
    <div className=' mt-5 h-100 w-80 bg-white p-5 shadow-2xl rounded-2xl hover:border-2 border-green-400'>
      <div>
        <img src={image} className='h-60 w-70 object-cover shadow-2xl rounded-2xl' />
      </div>
    <div className='text-2xl font-semibold my-2'>
        {name}
    </div>
    <div className='flex justify-between text-green-500'>
        <div className='text-xl'>
        Rs {price}/- 
        </div>
        <div className='flex gap-2 text-xl'>
        {type === 'veg' ? <FaLeaf />: <GiChickenOven />} <span className='' >{type}</span>
        </div>
    </div>
    <button className='h-10 my-2 active:scale-90 transition-all duration-150 text-white w-full bg-green-500 rounded hover:bg-green-300 cursor-pointer'
    onClick={()=>dispatch(addItem({name,image,type,price,id}))}>Add To Dish</button>
    </div>
  )
}

export default Card
