import { createContext, useEffect, useState } from "react";
import axios from "axios";

export const Datacontext = createContext(null);

export const Dataprovider = ({ children }) => {
const [data, setdata] = useState([])
  const featchAllProducts = async () => {
    try {
      const res = await axios.get('https://dummyjson.com/products?limit=150');
       const productdata = res.data.products;
        setdata(productdata);
        console.log(productdata)

    } catch (error) {
      console.log("API Error:", error);
    }
  };

  const getUniqueCategory = (data,category) => {
    let newVal = data.map((curElem) => (
        curElem[category]
    ))
    newVal = ['All',...new Set(newVal)];
    return newVal
}
const categoryOnlyData = getUniqueCategory(data,'category');
const brandOnlyData = getUniqueCategory(data,'brand');

  useEffect(() => {
    featchAllProducts();

  }, []);   

  return (
    <Datacontext.Provider value={{data, setdata, categoryOnlyData, brandOnlyData}}>
      {children}
    </Datacontext.Provider>
  );
};
