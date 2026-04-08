import React, { useContext } from 'react'
 import { Datacontext } from '../context/DataContext' 

 const FilterItems = ({ search, setsearch,
     category, setcategory,
     brand, setbrand,
    pricevalue, setpricevalue,
    Handlecategorydata,
    Handlebranddata }) => {
    const { categoryOnlyData, brandOnlyData } = useContext(Datacontext);
  
    return (
      <div className='mt-5 p-4 bg-gray-200 h-max rounded-md'>

        {/* Search */}
        <input
          type="text"
          placeholder='search.....'
          value={search}
          onChange={(e) => setsearch(e.target.value)}
          className='bg-white px-4 py-2 rounded-md outline-none border-2 border-gray-400'
        />
  
        {/* Category */}
        <h1 className='mt-5 text-xl font-semibold'>Category</h1>
        <div className='mt-3'>
          {categoryOnlyData.slice(0).map((item, idx) => (
            <div className="flex gap-3 mb-2" key={idx}>
              <input
                value={item}
                type="checkbox"
                checked={category === item}
                onChange={Handlecategorydata}
              />
              <button className='cursor-pointer uppercase'>{item}</button>
            </div>
          ))}
        </div>
  
        {/* Brand */}
        <h1 className='mt-5 text-xl font-semibold'>Brand</h1>
  
        <select
          value={brand}
          onChange={Handlebranddata}
          className='mt-3 bg-white w-full p-2 border-gray-200 border-2 rounded-md outline-none'
        >
          <option value="All">ALL</option>
          {brandOnlyData.map((item, idx) => (
            <option key={idx} value={item}>
              {item?.toUpperCase()}
            </option>
          ))}
        </select>
  
        {/* Price */}
        <h1 className='my-5 font-semibold text-xl'>Price Range</h1>
  
        <div className='flex flex-col gap-3'>
          <label>Price Range: ₹{pricevalue[0]} - ₹{pricevalue[1]}</label>
  
          <input
            type="range"
            min="0"
            max="5000"
            value={pricevalue[1]}
            onChange={(e) =>
              setpricevalue([pricevalue[0], Number(e.target.value)])
            }
            className='w-full h-5'
          />
        </div>
             <button 
             onClick={()=>{setsearch(''); setbrand('All'); setcategory('All'); setpricevalue([0,5000])}}
             className='px-6 py-2 text-xl cursor-pointer hover:bg-red-500 active:scale-90 bg-red-400 text-white rounded-md mt-5'>Reset</button> 
      </div>
    );
  };
  
 export default FilterItems