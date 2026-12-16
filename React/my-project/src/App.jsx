import React from 'react'
import ProductCard from './comman/ProductCard'
import { data } from './comman/data'

export default function App() {



  return (
    <>
      <div className='max-w-[1320px] mx-auto my-5'>
        <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-5 p-5'>

          {data.map((v, i) => {
            return (
              <ProductCard id={v.id} name={v.title} price={v.price} image={v.thumbnail} rating={v.rating}/>
            )
          })}

          <XYZ>
            Hello, WsCube Tech
          </XYZ>


        </div>
      </div>


    </>
  )
}


export function XYZ({children}) {
  return(
    <>
    {children}
    </>
  )
}