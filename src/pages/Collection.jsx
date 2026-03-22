import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import ProductItem from '../components/ProductItem';


export const Collection = () => {

  const { products , search , showSearch } = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false);
  const [filterProducts, setFilterProducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);
  const [sortType , setSortType] = useState('relevent')

  const toggleCategory = (e) => {
  const value = e.target.value; 

  if (category.includes(value)) {
    setCategory(prev => prev.filter(item => item !== value));
  } else {
    setCategory(prev => [...prev, value]); 
  }
};


   const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCategory(prev => prev.filter(item => item !== e.target.value));
    } else {
      setSubCategory(prev => [...prev, e.target.value]);
    }
  }

  const applyFilters = () => {
    let productscopy = products.slice();

    if(showSearch && search){
      productscopy = productscopy.filter(item => item.name.toLowerCase().includes(search.toLowerCase()));
    }

    if(category.length > 0){
      productscopy = productscopy.filter(item => category.includes(item.category));
    }
    if(subCategory.length > 0){
      productscopy = productscopy.filter(item => subCategory.includes(item.subCategory));
    }
    setFilterProducts(productscopy)
  }

 const sortByPrice = () => {
  let sortedProducts = filterProducts.slice();

  switch (sortType) {
    case 'low-high':
      sortedProducts.sort((a, b) => a.price - b.price);
      setFilterProducts(sortedProducts);
      break;

    case 'high-low':
      sortedProducts.sort((a, b) => b.price - a.price);
      setFilterProducts(sortedProducts);
      break;

    default:
      applyFilters();
      break;
  }
};

  useEffect(() => {
    setFilterProducts(products)
  },[])

  useEffect(() => {
    applyFilters()
  },[category, subCategory , search , showSearch])

  useEffect(() => {
    sortByPrice()
  },[sortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t'>
      {/* Filter Options */}
      <div className='min-w-60'>
        <p onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ''}`} src={assets.dropdown_icon} alt="" />
        </p>
        {/* Category Filter */}
        <div className={`border border-gray-300 p1-5 py-3 mt-6 ${showFilter ? ' ' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium p-2'>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700 p-2'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={"Men"} onChange={toggleCategory}/> Men
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={"Women"} onChange={toggleCategory} /> Women
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={"Kids"} onChange={toggleCategory} /> Kids
            </p>
          </div>
        </div>
        {/* SubCategory Filter */}
        <div className={`border border-gray-300 p1-5 py-3 my-6 ${showFilter ? ' ' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium p-2'>TYPE</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700 p-2'>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={"Topwear"} onChange={toggleSubCategory}/> Topwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={"Bottomwear"} onChange={toggleSubCategory}/> Bottomwear
            </p>
            <p className='flex gap-2'>
              <input className='w-3' type="checkbox" value={"Winterwear"} onChange={toggleSubCategory}/> Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* // Right - side // */}

      <div className='flex-1'>
        <div className='flex justify-between text-base sm:text-2xl mb-4 '>
          <Title text1={"ALL"} text2={"COLLECTION"} />
          {/* Product-sort*/}
          <select onChange={(e)=> setSortType(e.target.value)} className='border-2 border-gray-300 text-sm p-2 '>
            <option value="relevent">Sort by : Relevent</option>
            <option value="low-high">Sort by : Low-High</option>
            <option value="high-low">Sort by : High-Low</option>
          </select>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
          {
            filterProducts.map((item, index) => (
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
    </div>
  )
}

