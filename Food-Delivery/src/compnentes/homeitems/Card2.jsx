import React from 'react'
import image1 from '../../assets/image1.avif'
import { IoTrashBin } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { removeItem } from '../../redux/cardSlice';




const Card2 = () => {
    const items = useSelector(state => state.cart.items);
    const dispatch = useDispatch();
    return (
    
      <div className='flex flex-col gap-6'>
        {items.map((item,idx)=>(
              <div key={idx} className='h-40 w-full flex overflow-hidden rounded shadow-2xl text-black p-5'>
              <div className='w-[60%] h-full flex  '>
                  <div>
                      <img className='w-full object-cover object-center h-full' src={item.image} alt="pancake" />
                  </div>
  
                  <div className=' font-semibold flex flex-col gap-4 mx-5 justify-center items-center'>
                      <div>{item.name}</div>
                      <div className='flex h-8 w-[80px] border-1 outline-none border-green-600 justify-center items-center rounded overflow-hidden'>
                          <button className='w-[30%] h-full hover:bg-slate-300 cursor-pointer bg-sky-50 flex justify-center items-center'>-</button>
                          <span className='w-[40%] h-full  flex justify-center items-center bg-slate-200'>1</span>
                          <button className='w-[30%] h-full hover:bg-slate-300 cursor-pointer bg-sky-50 flex justify-center items-center'>+</button>
                      </div>
                  </div>
              </div>
              <div className='w-[40%] flex flex-col justify-start items-end gap-8'>
                 <span className='text-xl font-semibold text-green-400'>Rs {item.price}/-</span>
                 < IoTrashBin onClick={()=>dispatch(removeItem(item.id))} className='h-20 w-8 shadow-2xl active:scale-90 cursor-pointer text-red-500'/>
              </div>
          </div>
        ))}
      </div>

    )

}

export default Card2
