import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import Title from './Title';
import ProductItem from './ProductItem';

const BestSaller = () => {
  const { products } = useContext(ShopContext);
  const [bestSaller, setBestSaller] = useState([]);

  useEffect(() => {
    const bestProducts = products.filter((item) => (item.bestseller));
    setBestSaller(bestProducts);
  })
  return (
    <div className='my-10'>
      <div className='text-center text-3xl py-8'>
        <Title text1={'BEST'} text2={'SELLER'} />
        <p className='w-3/4 m-auto text-xs sm:text-xs md:text-base text-gray-600'>
          Yash khatri Lorem ipsum dolor, sit amet consectetur adipisicing elit. Recusandae fugit rerum id repellat architecto possimus aspernatur necessitatibus, dolor debitis totam beatae. Aperiam fuga maxime necessitatibus sit! Nemo repellat corporis illum.
        </p>
      </div>

       <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
                {
                    bestSaller.map((item, index) => (
                        <ProductItem
                            key={index}
                            id={item._id}
                            image={item.image}
                            name={item.name}
                            price={item.price}
                        />
                    ))
                }
            </div>
    </div>
  )
}

export default BestSaller
