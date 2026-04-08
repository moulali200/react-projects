import React from 'react'
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { usecart } from '../context/CartContext';

const ProductsCard = ({product}) => {
  const navigate = useNavigate()
  const {cartItems, setaddItems, addItems} = usecart();
  console.log(cartItems);
  return (
    <div 
     
    className=' border border-gray-200 rounded-2xl cursor-pointer hover:scale-105 p-2 h-max w-50 hover:shadow-2xl  transition-all duration-200'>
        <img onClick={()=>{navigate(`/product/${product.id}`)}} src={product.images[0]} className='aspect-square bg-gray-100 w-100' />
        <h1 className='line-clamp-1 p-1 font-semibold'>{product.title}</h1>
        <p className='font-bold text-gray-800 my-1 text-lg'> ${product.price}</p>
        <button onClick={()=>{addItems(product)}} className='bg-red-500 text-lg hover:bg-red-400 active:scale-90 transition-all duration-200
         text-white mt-5 px-3 py-1 rounded-md flex items-center
          justify-center gap-3 font-semibold
           cursor-pointer w-full '> <FaShoppingCart  className='w-5 h-5'/> Add To Cart</button>
    </div>
  )
}

export default ProductsCard