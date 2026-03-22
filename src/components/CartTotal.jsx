import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title'

const CartTotal = () => {
    const { getCartAmount, currency, delivery} = useContext(ShopContext);

  return (
    <div className='w-full'>
      <div className='text-2xl'>
        <Title text1={"Cart"} text2={"Total"}/>
      </div>

      <div className='flex flex-col gap-4 mt-2 text-sm'>
        <div className='flex justify-between'>
            <p>SubTotal</p>
            <p>{getCartAmount()}.00 {currency}</p>
        </div>
        <hr />
        <div className='flex justify-between'>
            <p>Shoping Fee</p>
            <p>{delivery} {currency}</p>
        </div>
        <hr />
        <div className='flex justify-between'>
            <p>Total</p>
            <p>{getCartAmount() === 0 ? 0 : getCartAmount() } {currency}</p>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
