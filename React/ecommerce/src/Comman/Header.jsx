import React, { useContext } from 'react'
import { FaCartArrowDown } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { CartContext } from '../Context/CommanContext'


export default function Header() {
  const {Cart} = useContext(CartContext);

  return (
   <nav className="bg-blue-200 sticky w-full z-20 top-0 start-0 border-b border-default">
  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
    <Link
      to="/"
      className="flex items-center space-x-3 rtl:space-x-reverse"
    >
      <img className='w-[150px]' src="https://deen3evddmddt.cloudfront.net/static/images/wscube-tech-logo-2.svg" alt="WsCube Tech" />
    </Link>
    </motion.div>
    <button
      data-collapse-toggle="navbar-default"
      type="button"
      className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:bg-neutral-secondary-soft hover:text-heading focus:outline-none focus:ring-2 focus:ring-neutral-tertiary"
      aria-controls="navbar-default"
      aria-expanded="false"
    >
      <span className="sr-only">Open main menu</span>
      <svg
        className="w-6 h-6"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={24}
        fill="none"
        viewBox="0 0 24 24"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth={2}
          d="M5 7h14M5 12h14M5 17h14"
        />
      </svg>
    </button>
    <div className="hidden w-full md:block md:w-auto" id="navbar-default">
      <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-default rounded-base bg-neutral-secondary-soft md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-neutral-primary">
        <li>
          <Link
            to="/"
            className="block py-2 px-3 bg-brand rounded md:bg-transparent md:text-fg-brand md:p-0"
            aria-current="page"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            to="/about-us"
            className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            to="/product"
            className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
          >
            Product
          </Link>
        </li>
        <li>
          <Link
            to="/contact-us"
            className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
          >
            Contact
          </Link>
        </li>
        <li>
          <motion.div
            animate={{ scale: Cart.length > 0 ? [1, 1.2, 1] : 1 }}
            transition={{ duration: 0.35 }}
          >
          <Link
            to="/add-to-cart"
            className="block py-2 px-3 flex text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0 md:dark:hover:bg-transparent"
          >
            <FaCartArrowDown /> {Cart.length}
          </Link>
          </motion.div>
        </li>
      </ul>
    </div>
  </div>
</nav>

  )
}
