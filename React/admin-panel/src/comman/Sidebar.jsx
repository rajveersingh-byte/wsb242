import React from 'react'
import { Link } from 'react-router-dom'

export default function Sidebar() {
  return (
   <>
   
   <div className='border border-1 border-black'>

        <div className='w-full p-5'>
            <img className='text-center' src="https://deen3evddmddt.cloudfront.net/static/images/wscube-tech-logo-2.svg" alt="wscubetech" />
        </div>

        <div className='px-2 py-3'>
            <nav>

               <Link to={'/'}><h2 className='font-bold'>Dashbord</h2></Link>
                
                <ul>
                    <h2 className='font-bold'>Size</h2>
                    <ul>
                       <Link to={'/add-size'}> <li>Add Size</li></Link>
                        <Link to={'/view-size'}> <li>View Size</li></Link>
                    </ul>
                </ul>
            </nav>
        </div>

   </div>
   
   </>
  )
}
