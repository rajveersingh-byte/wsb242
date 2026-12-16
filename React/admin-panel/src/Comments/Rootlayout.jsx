import React from 'react'
import Sidebar from '../comman/Sidebar'
import Header from '../comman/Header'
import Footer from '../comman/Footer'
import { Outlet } from 'react-router-dom'

export default function Rootlayout() {
  return (
    <>
        <div className='w-full flex gap-5 border border-1 border-red-500'>
            <div className='w-[15%]'>
                <Sidebar />
            </div>
            <div className='w-[85%]'>
                <Header/>
                    <Outlet/>
                <Footer/>
            </div>
        </div>
    
    </>
  )
}
