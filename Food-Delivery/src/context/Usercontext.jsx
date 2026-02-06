import React, { createContext, useContext, useState } from 'react'
import food_items from '../Food';
export const DataContext = createContext(null);


const Usercontext = ({children}) => {
    const [input, setinput] = useState('');
    const [cate, setcate] = useState(food_items);
    const [showcart, setshowcart] = useState(false);

    const data = {
        input,
        setinput,
        cate,
        setcate,
        showcart,
        setshowcart
    }
  return (
    <div>
        <DataContext.Provider value = {data}>
            {children}
        </DataContext.Provider>
    </div>
  )
}

export default Usercontext
