import React, { createContext, useContext, useEffect, useState } from 'react'
import { toast } from 'react-toastify';

const CartContext = createContext();
export const CartProvider = ({ children }) => {

    const [cartItems, setaddItems] = useState([]);


    useEffect(() => {
      const savedCart = localStorage.getItem("cartItems");
      if (savedCart) {
        setaddItems(JSON.parse(savedCart));
      }
    }, []); 
    
    useEffect(() => {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);
    

    const addItems = (product) => {
        const existingItem = cartItems.find((items) => (
            items.id === product.id
        ))
        if(existingItem){
            const updatedCart = cartItems.map((items) => (
                items.id === product.id ? { ...items, quantity: items.quantity + 1 } : items
                ));
                setaddItems(updatedCart);
            toast.success("Already added to cart")

        } else {
            setaddItems([...cartItems, {...product, quantity: 1}]);
            toast.success("Product is added to cart")
        }
    }

    const updateQuantity = (productId, action) => {
        setaddItems(prevItems =>
          prevItems.map(item => {
              if (item.id === productId) {
                let newUnit = item.quantity;
      
                if (action === "increase") {
                  newUnit += 1;
                } else if (action === "decrease") {
                  newUnit -= 1;
                }
      
                return newUnit > 0
                  ? { ...item, quantity: newUnit }
                  : null;
              }
      
              return item;
            })
            .filter(item => item != null)
        );
      };
      
      const deleteItem = (productid)=>{
          setaddItems(cartItems.filter((item)=>(item.id != productid)))
      }

    return <CartContext.Provider value={{ cartItems, setaddItems, addItems, updateQuantity, deleteItem }}>
        {children}
    </CartContext.Provider>
}

export const usecart = () => useContext(CartContext)