import React from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Contact from './pages/Contact'
import AddtoCart from './pages/AddtoCart'
import ProductDetails from './Comman/ProductDetails'

export default function Nav() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
      >
        <Routes location={location}>
          <Route path='/' element={<Home/>} />
          <Route path='/about-us' element={<About/>} />
          <Route path='/product' element={<Product/>} />
          <Route path='/contact-us' element={<Contact/>} />
          <Route path='/add-to-cart' element={<AddtoCart/>} />
          <Route path='/products/:slug' element={<ProductDetails/>} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}
