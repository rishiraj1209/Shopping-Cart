import React, { useEffect, useState } from 'react'
import { useSelector } from 'react-redux';
import CartItem from '../components/cart-tile/CartItem';
import { Link } from 'react-router-dom';

const Cart = () => {
    const [totalAmount, setTotalAmount] = useState(0);
    const {cart} = useSelector((state)=>state);

    useEffect(()=>{
        setTotalAmount(cart.reduce((acc,curr)=>acc + curr.price, 0));
    },[cart]);

    console.log(cart, totalAmount);

  return (
    <div className='flex justify-center'>
        {cart && cart.length? (
            <>
                <div className='min-h-[80vh] grid md:grid-cols-2 max-w-6xl mx-auto'>
                    <div className='flex flex-col justify-center items-center p-3'>
                        {cart.map((cartThing)=>(
                            <CartItem cartThing = {cartThing}/>
                        ))}
                    </div>
                </div>
                <div className='w-[300px]'>
                    <div className='flex flex-col justify-center items-end p-5 space-y-5 mt-14'>
                        <h1 className='text-2xl font-bold text-red-800'>Your Cart summary</h1>
                        <p className='text-gray-700 font-bold'>
                            <span>Total Item = </span>
                            <span>{cart.length}</span>
                        </p>
                        <p className='text-gray-700 font-bold'>
                            <span>Total Amount = </span>
                            <span>{totalAmount}</span>
                        </p>
                    </div>
                </div>
            </>
        ):(
            <div className='min-h-[80vh] flex flex-col justify-center items-center'>
                <h1 className='text-gray-800 font-bold text-4xl mb-2'>
                    Your cart is empty
                </h1>
                <Link to="/">
                    <button className='px-8 py-3 border-black rounded-2xl mt-8 bg-amber-500 text-white font-semibold shadow-black shadow-sm outline-0 cursor-pointer active:scale-98'>
                        SHOP NOW
                    </button>
                </Link>
            </div>
        )}
    </div>
  )
}

export default Cart
