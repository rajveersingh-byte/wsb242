import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { CartContext } from '../Context/CommanContext';

export default function ProductDetails() {

    const { slug } = useParams();
    const [Single, SetSingle] = useState([]);
    const [multi, Setmulti] = useState([]);

    const {Cart, SetCart} = useContext(CartContext);

    useEffect(() => {
        axios.get(`https://www.wscubetech.co/ecommerce-api/productdetails.php?slug=${slug}`)
            .then((res) => {
                SetSingle(res.data.product);
                Setmulti(res.data.product.multiple_images)
            })
    }, [slug])

     let AddToCart = () => {
        let Obj = {
            id : Single.id,
            name : Single.name,
            image : Single.image,
            price : Single.price,
            description : Single.description,
            qty : 1
        }

        const existingItem = Cart.find((item) => item.id === Single.id);

        if (existingItem) {
            SetCart(Cart.map((item) =>
                item.id === Single.id ? { ...item, qty: (Number(item.qty) || 1) + 1 } : item
            ));
        } else {
            SetCart([...Cart, Obj]);
        }

        alert("Product Add to Cart")
    }


    return (
        <>

            <div className='max-w-[1400px] mx-auto border border-1'>

                <div className='flex'>
                    <div className='w-1/2 p-5'>
                        <img className='w-full' src={Single.image} alt={Single.name} />

                        <ul className='flex gap-5'>
                            {multi.length > 0 ?

                                multi.map((v, i) => {
                                    return (
                                        <li className='border'>
                                            <img src={v} alt="Product1" />
                                        </li>
                                    )
                                })

                                :

                                (
                                    <p>No Images</p>
                                )
                            }

                        </ul>
                    </div>

                    <div className='w-1/2 p-5'>
                        <p className='pt-3'><span className='text-sm font-bold'>Cetagory :</span>{Single.category}</p>
                        <p className='py-3'><span className='text-sm font-bold'>Brand :</span>{Single.brand}</p>

                        <h1 className='text-2xl font-bold'>{Single.name}</h1>

                        <p className='py-3'>{Single.description}</p>

                        <p><span className='text-sm font-bold pe-2'>Price :</span> ₹ {Single.price}</p>

                        <button className='text-xl w-full bg-blue-500 text-white rounded-2xl my-5 py-2' 
                        onClick={AddToCart}>Add to Cart</button>

                    </div>
                </div>

            </div>

        </>
    )
}
