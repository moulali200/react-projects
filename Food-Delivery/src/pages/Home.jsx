import React, { useContext, useState } from 'react'
import Navebar from '../compnentes/homeitems/Navebar'
import Listitems from '../compnentes/homeitems/Listitems'
import Card from '../compnentes/homeitems/Card'
import food_items from '../Food'
import { DataContext } from '../context/Usercontext'
import { TbXboxX } from "react-icons/tb";
import Card2 from '../compnentes/homeitems/Card2'

const Home = () => {
  const {cate,setcate,showcart,setshowcart} = useContext(DataContext);
  const filter = (catogory) =>{
    if(catogory === "All"){
      setcate(food_items);
    }else{
      let newList = food_items.filter(
        item => (item.food_category.toLowerCase() === catogory.toLowerCase())
      );
      setcate(newList);
    }
  }

  return (
    <div className='p-8 max-h-full'>
       <Navebar /> 
       <Listitems filter={filter}/>
       <div className='flex flex-wrap justify-center items-center gap-4'>
       {cate.map((items,idx) => (
         <Card
    key={idx}
    id={items.id}
    name={items.food_name}
    category={items.food_category}
    type={items.food_type}
    image={items.food_image}
    price={items.price}
    />
))}
       </div>

       <div
  className={`fixed overflow-auto top-0 right-0 h-full w-120 bg-white shadow-2xl p-5
duration-300 ease-in-out
  ${showcart ? "translate-x-0" : "translate-x-full"}`}
>
          <div className='flex justify-between ' >
            <h1 className='text-green-400 text-2xl'>Order items</h1>
            <TbXboxX className='text-green-400 text-2xl cursor-pointer' onClick={()=>setshowcart(false)} />
          </div>
          <Card2 />
        </div>
    </div>
  )
}

export default Home
