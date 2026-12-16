import React, { useEffect, useState } from 'react'
import ProductCard from '../Comman/ProductCard'
import axios from 'axios';
import { motion } from 'motion/react'

export default function Home() {
    const [men, setmen] = useState([]);
    const [women, setwomen] = useState([]);

    let DataFetch = () => {

        axios.get('https://www.wscubetech.co/ecommerce-api/products.php?categories=mens-shirts')
            .then((res) => {
                setmen(res.data.data)
            })

    }

    useEffect(() => {

        axios.get('https://www.wscubetech.co/ecommerce-api/products.php?categories=tops')
            .then((res) => {
                setwomen(res.data.data)
            })
        DataFetch();
    }, [])

    return (
        <>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className='max-w-[1320px] border border-1 border-red-200 mx-auto my-5'
            >
                <motion.h2
                    initial={{ opacity: 0, y: -16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className='text-center text-3xl font-bold py-3 text-blue-400'
                >
                    Men's Category
                </motion.h2>


                <div className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5'>
                    {men.length > 0

                        ?

                        men.map((v, i) => {
                            return (
                                <ProductCard
                                    key={v.id}
                                    id={v.id}
                                    name={v.name}
                                    slug={v.slug}
                                    description={v.description}
                                    price={v.price}
                                    image={v.image}
                                    rating={v.rating}
                                />
                            )
                        })

                        :

                        (
                            <p>No Produts avilabels</p>
                        )

                    }

                </div>

            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }} className='max-w-[1320px] border border-1 border-red-200 mx-auto my-5'>
                <h2 className='text-center text-3xl font-bold py-3 text-blue-400'>Women's Category</h2>


                <div className='grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-5'>
                    {women.length > 0

                        ?

                        women.map((v, i) => {
                            return (
                                <ProductCard
                                    key={v.id}
                                    id={v.id}
                                    name={v.name}
                                    slug={v.slug}
                                    description={v.description}
                                    price={v.price}
                                    image={v.image}
                                    rating={v.rating}
                                />
                            )
                        })

                        :

                        (
                            <p>No Produts avilabels</p>
                        )

                    }
                </div>
            </motion.div>
        </>
    )
}
