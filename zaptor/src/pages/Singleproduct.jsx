import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../assets/Loading4.webm'
import Breadcrums from '../components/Breadcrums';
import { FaShoppingCart } from "react-icons/fa";
import { usecart } from '../context/CartContext';



const Singleproduct = () => {
  const [SingleProduct, setSingleProduct] = useState('');
  const params = useParams();
  const {addItems} = usecart();

  const getSingleProduct = async () => {
    try {
      const res = await axios.get(`https://dummyjson.com/products/${params.id}`);
      setSingleProduct(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, [params.id]);

  const OriginalPrice = SingleProduct
  ? Math.round(
      SingleProduct.price +
      (SingleProduct.price * SingleProduct.discount / 100)
    )
  : 0;

  return (
    <div>
      {Singleproduct ? 
      <div className='px-4 pb-4 md:px-0'>
<Breadcrums title={SingleProduct?.title}/>
      <div className='max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10'>
         {/* product image */}
         <div className='w-full'>
             <img src={SingleProduct?.images?.[0]} 
             alt={SingleProduct.title} 
             className='rounded-2xl w-full object-cover'/>
         </div>
         {/* product details */}
         <div className='flex flex-col gap-6'>
             <h1 className='md:text-3xl text-xl font-bold text-gray-800'>{SingleProduct.title}</h1>
             <div className='text-gray-700'>{SingleProduct.brand?.toUpperCase()} /{SingleProduct.category?.toUpperCase()} /{SingleProduct.model}</div>
             <p className='text-xl text-red-500 font-bold'>${SingleProduct.price} <span className='line-through text-gray-700'>${OriginalPrice}</span> <span className='bg-red-500 text-white px-4 py-2 rounded-full'>{SingleProduct.discount}% discount</span></p>
             <p className='text-gray-600'>{SingleProduct.description}</p>

             {/* qunatity selector */}
             <div className='flex items-center gap-4'>
                 <label htmlFor="" className='text-sm font-medium text-gray-700'>Quantity:</label>
                 <input type="number" min={1} value={1} onChange={(e)=>{}} className='w-20 border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 foucs:ring-red-500'/>
             </div>

             <div className='flex gap-4 mt-4'>
                 <button onClick={()=>addItems(SingleProduct)} className='cursor-pointer active:scale-90 transition ease-in px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md'><FaShoppingCart className='w-6 h-6'/> Add to Cart</button>
             </div>
         </div>
      </div>
 </div>
      : 
      <div className='flex justify-center items-center h-screen'>
            <video muted autoPlay loop >
              <source src={Loading} />
            </video>
          </div>}
    </div>
  )
}

export default Singleproduct