import React, { useContext } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { CartContext } from '../Context/CommanContext'

export default function AddtoCart() {

  const { Cart, SetCart } = useContext(CartContext);

  const updateQuantity = (id, change) => {
    SetCart(Cart.map((item) => {
      if (item.id !== id) return item;

      const nextQuantity = (Number(item.qty) || 1) + change;
      return { ...item, qty: Math.max(1, nextQuantity) };
    }));
  };

  const removeItem = (id) => {
    SetCart(Cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    SetCart([]);
  };

  const subtotal = Cart.reduce(
    (total, item) => total + (Number(item.price) || 0) * (Number(item.qty) || 1),
    0
  );

  const itemCount = Cart.reduce(
    (total, item) => total + (Number(item.qty) || 1),
    0
  );

  const formatPrice = (amount) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(amount);

  return (
    <div className='max-w-[1400px] mx-auto px-4 py-8'>
      <h1 className='font-bold text-3xl mb-6'>Shopping Cart</h1>

      {Cart.length > 0 ? (
        <div className='grid lg:grid-cols-[1fr_360px] gap-6'>
          <div>
            <div className='flex justify-between items-center mb-3'>
              <h2 className='text-xl font-bold'>Cart Items ({itemCount})</h2>
              <button
                type='button'
                onClick={clearCart}
                className='text-sm text-red-600 hover:text-red-800'
              >
                Clear cart
              </button>
            </div>

            <AnimatePresence initial={false}>
            {Cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30, height: 0 }}
                transition={{ duration: 0.25 }}
                className='border border-gray-200 rounded-xl p-4 sm:p-5 mb-4 shadow-sm'
              >
                <div className='flex flex-col sm:flex-row gap-5'>
                  <img
                    src={item.image}
                    alt={item.name}
                    className='w-full sm:w-[120px] h-[120px] object-contain border border-gray-200 rounded-lg'
                  />

                  <div className='flex-1'>
                    <h4 className='text-lg font-semibold'>{item.name}</h4>
                    <p className='text-gray-600 line-clamp-2 mt-1'>{item.description}</p>

                    <div className='flex flex-wrap items-center justify-between gap-4 mt-4'>
                      <div className='flex items-center border border-gray-300 rounded-lg overflow-hidden'>
                        <button
                          type='button'
                          onClick={() => updateQuantity(item.id, -1)}
                          disabled={(Number(item.qty) || 1) <= 1}
                          className='w-10 h-10 text-xl hover:bg-gray-100 disabled:opacity-40'
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          -
                        </button>
                        <span className='w-12 text-center font-medium'>{item.qty}</span>
                        <button
                          type='button'
                          onClick={() => updateQuantity(item.id, 1)}
                          className='w-10 h-10 text-xl hover:bg-gray-100'
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <div className='text-right'>
                        <p className='font-bold text-lg'>
                          {formatPrice((Number(item.price) || 0) * (Number(item.qty) || 1))}
                        </p>
                        <button
                          type='button'
                          onClick={() => removeItem(item.id)}
                          className='text-sm text-red-600 hover:text-red-800 mt-1'
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
            </AnimatePresence>
          </div>

          <aside className='border border-gray-200 rounded-xl p-6 h-fit shadow-sm lg:sticky lg:top-24'>
            <h2 className='text-xl font-bold mb-5'>Order Summary</h2>
            <div className='flex justify-between border-b border-gray-200 pb-4'>
              <span>Subtotal</span>
              <span className='font-semibold'>{formatPrice(subtotal)}</span>
            </div>
            <div className='flex justify-between text-lg font-bold pt-4'>
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <button
              type='button'
              className='w-full mt-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700'
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      ) : (
        <div className='text-center border border-gray-200 rounded-xl py-16'>
          <p className='text-xl font-semibold mb-2'>Your cart is empty</p>
          <p className='text-gray-500'>Add products to start shopping.</p>
        </div>
      )}
      </div>
  )
}
