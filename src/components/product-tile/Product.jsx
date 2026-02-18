import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {addToCart,removeFromCart} from '../../store/slices/cart-slice'

const Product = ({productItem}) => {
    const dispatch = useDispatch();
    const {cart} = useSelector((state)=>state);

    function handleAddToCart(){
        dispatch(addToCart(productItem));
    }

    function handleRemoveFromCart(){
        dispatch(removeFromCart(productItem.id));
    }
  return (
    <div>
      <div className='group flex flex-col items-center border-2 border-red-900 gap-3 p-4 h-[360px] mt-10 ml-5 rounded-xl'>

        <div className='h-[180px]'>
            <img className='object-cover h-full w-full' src={productItem?.image} alt={productItem.title} />
        </div>

        <div>
            <h1 className='w-40 truncate mt-3 text-gray-700 font-semibold text-lg'>
                {productItem?.title}
            </h1>
        </div>

        <div className='flex items-center justify-center w-full mt-5'>
            <button className='bg-red-950 text-white border-2 rounded-lg font-bold px-4 py-2 cursor-pointer active:scale-98' onClick={cart.some((item)=>item.id === productItem.id)? handleRemoveFromCart:handleAddToCart}>
                {cart.some((item)=>item.id === productItem.id)?"Remove From Cart":"Add To Cart"}
            </button>
        </div>

      </div>
    </div>
  )
}

export default Product
