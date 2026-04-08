import React, { useContext, useEffect, useState } from 'react'
import Loading from '../assets/Loading4.webm'
import { Datacontext } from '../context/DataContext'
import FilterItems from '../components/FilterItems';
import ProductsCard from '../components/ProductsCard';
import Pagenation from '../components/Pagenation';
import Lottie from 'lottie-react'
import notfound from '../assets/notfound.json'

const Product = () => {

  const { data } = useContext(Datacontext);
  const [search, setsearch] = useState('');
  const [category, setcategory] = useState('All');
  const [brand, setbrand] = useState('All');
  const [page, setpage] = useState(1);
  const [pricevalue, setpricevalue] = useState([0, 5000]);

  useEffect(() => {
    window.scrollTo(0,0);
  }, [])
  
  const Handlecategorydata = (e) => {
    setcategory(e.target.value)
    setpage(1);
  }

  const Handlebranddata = (e) => {
    setbrand(e.target.value)
    setpage(1);

  }
  const filteredData = data?.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) &&
    (category === "All" || item.category === category) &&
    (brand === "All" || item.brand === brand) &&
    item.price >= pricevalue[0] &&
    item.price <= pricevalue[1]
  );

  const pageHandler = (selectedPage) => {
    setpage(selectedPage);
  }
  const totalData = Math.ceil(filteredData?.length / 8);
  return (
    <div>
      <div className='max-w-7xl mx-auto px-4'>
        {data.length > 0 ?
          <div className='flex  gap-10'>
            <div className=''>
              <FilterItems search={search} setsearch={setsearch}
                category={category} setcategory={setcategory}
                brand={brand} setbrand={setbrand}
                pricevalue={pricevalue} setpricevalue={setpricevalue}
                Handlecategorydata={Handlecategorydata}
                Handlebranddata={Handlebranddata}
              />
            </div>
            {filteredData.length > 0 ? <div className='flex flex-col items-center' >
              <div className='grid right-4 grid-cols-4 gap-10 mt-4 '>
                {filteredData?.slice(page * 16 - 16, page * 16).map((product, idx) => (
                  <ProductsCard key={idx} product={product} />
                ))}
              </div>
              <Pagenation page={page} totalData={totalData} pageHandler={pageHandler} />
            </div> : <div className="flex items-center justify-center ml-50 mb-40">
              <Lottie animationData={notfound} className="w-160 h-160" />
            </div>
            }

          </div> :
          <div className='flex justify-center items-center '>
            <video muted autoPlay loop >
              <source src={Loading} />
            </video>
          </div>
        }
      </div>
    </div>
  )
}

export default Product