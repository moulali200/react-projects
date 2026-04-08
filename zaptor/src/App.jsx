import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import About from './pages/About'
import Navbar from './components/Navbar'
import axios from 'axios'
import Footer from './components/Footer'
import Singleproduct from './pages/Singleproduct'
import CaregoryProduct from './pages/CaregoryProduct'
import { usecart } from './context/CartContext'


const App = () => {
  const [location, setlocation] = useState();
  const [opendropDown, setopendropDown] = useState(false);



  const getLocation = () => {
    navigator.geolocation.getCurrentPosition( async (pos) => {
        const { latitude, longitude } = pos.coords;  
        const url = `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`;
        try {
          const response = await axios.get(url);
          const location = response.data;
          setlocation(location);
          setopendropDown(false)
  
        } catch (error) {
          console.log("API Error:", error.message);
        }
      },
      (error) => {
        console.log("Location Error:", error.message);
      }
    );
  };
  

  
  return (
    <div>
      <Navbar location={location} getLocation={getLocation} opendropDown={opendropDown} setopendropDown={setopendropDown}/>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product' element={<Product />} />
        <Route path='/product/:id' element={<Singleproduct />} />
        <Route path='/category/:category' element={<CaregoryProduct />}></Route>
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/cart' element={<Cart location={location}  getLocation={getLocation} />} />
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
