import React from 'react'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className='flex justify-between items-center py-4 px-8 h-20'>
      <div>
        <Link to='/'>
            <h1 className='text-2xl font-semibold'>REDUX ITEMS SHOPPING CART</h1>
        </Link>
      </div>
      <div className='flex gap-8 text-xl font-bold text-gray-600 space-x-6'>
        <Link className='hover:underline cursor-pointer' to='/'>Home</Link>
        <Link className='hover:underline cursor-pointer' to='/cart'>Cart</Link>
      </div>
    </div>
  )
}

export default Header
