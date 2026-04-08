import React, { useContext } from 'react'
import { Datacontext } from '../context/DataContext';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from 'react-slick'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";


const Carousel = () => {
    const NextArrow = ({ onClick }) => (
        <div onClick={onClick} className="absolute right-6 top-1/2 
        bg-white/30 p-3 rounded-full cursor-pointer hover:bg-white/50">
          <FaChevronRight className="text-white text-xl" />
        </div>
      );
      
      const PrevArrow = ({ onClick }) => (
        <div onClick={onClick} className="absolute left-6 top-1/2 -translate-y-1/2 z-10 
        bg-white/30 p-3 rounded-full cursor-pointer hover:bg-white/50">
          <FaChevronLeft className="text-white text-xl" />
        </div>
      );
      
    const { data } = useContext(Datacontext);
    var setting = {
        dots: false,
        infinite: true,
        arrows: true,         
        autoplay: true,
        autoplaySpeed: 4500,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        pauseOnHover: false,
        cssEase: "ease-in-out",
        nextArrow: <NextArrow />,   
        prevArrow: <PrevArrow />,   
      };
      
      
    return (
        <div><Slider {...setting}>
            {
                
                data.slice(100, 107).map((item, idx) => (
                    <div key={idx} className=" bg-gradient-to-r from-[#0f0c29] via-[#302b63] to-[#24243e]">
                        <div className='flex justify-center items-center h-[616px]'>
                        <div className='space-y-6'>
                        <h2 className='text-red-500 font-semibold text-md '>Powring the world with the Best oin Electronics</h2>
                        <h3 className="text-white text-xl">{item.title}</h3>
                        <p className='line-clamp-3 text-gray-400 pr-7 w-[500px]'>{item.description}</p>
                        <button className='bg-gradient-to-r from-red-500 to-purple-500 px-3 py-2 rounded-2xl cursor-pointer active:scale-90'>shop Now</button>
                        </div>
                        <div>
                            <img src={item.images[0]} className='bg-white w-[550px] h-[550px] p-10 hover:scale-105 rounded-full shadow-2xl shadow-red-400'/>
                        </div>
                        </div>
                    </div>
                ))
                
            }


           

        </Slider></div>
    )
}

export default Carousel