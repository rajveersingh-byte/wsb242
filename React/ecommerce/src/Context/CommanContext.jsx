import React, { createContext, useEffect, useState } from 'react'

export const CartContext = createContext();

export default function CommanContext({children}) {
    const [Cart, SetCart] = useState(() => {
        try {
            const savedCart = JSON.parse(localStorage.getItem('AddtoCart'));
            return Array.isArray(savedCart) ? savedCart : [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('AddtoCart', JSON.stringify(Cart));
    }, [Cart]);

    const Obj = {Cart, SetCart};

  return (
   <CartContext.Provider value={Obj}>
    {children}
   </CartContext.Provider>
  )
}
