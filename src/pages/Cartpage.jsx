import React from 'react'
import { useState } from 'react'
import Cartcontext from '../Contexts/Cartcontext'
import { useContext } from 'react'
import Card from '../Components/Card'
import { BsFillCartXFill } from "react-icons/bs";
import { Link } from 'react-router-dom'
const Cartpage = () => {
  const { Cart } = useContext(Cartcontext)
  return (
    <div className=' bg-gray-950 h-screen'>
      <div className='flex justify-center pt-7 gap-5'>

        {Cart && Cart.length === 0 ? (
          <div className='flex flex-col gap-7 text-white ' >
            <h1 className='flex justify-center text-[100px]  '><BsFillCartXFill /></h1>
            <p className='text-7xl font-[impact]'>Your cart is  <span className='text-red-600 animate-pulse '> empty!</span></p>
            <p> <span className='text-blue-500'><Link to={'/'}>Click here</Link></span> add products</p>
          </div>


        ) : (

          Cart?.map((product) => {

            return <Card className='flex  gap-2' key={product.id}
              product={product}
              showRemove={true} />

          })
        )}

      </div>
    </div>

  )
}

export default Cartpage
