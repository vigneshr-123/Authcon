import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { Authcontext } from './Authcontext'
import { Link } from 'react-router-dom'




const Cartcontext = createContext()
export const Cartprovider = ({ children }) => {
    const [Cart, SetCart] = useState(JSON.parse(localStorage.getItem('cart')) || [])

    const { User } = useContext(Authcontext)
    const Navigate = useNavigate()

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(Cart))
    }, [Cart])

    const AddtoCart = (product) => {
        if (!User) {
            toast((t) => (
                <span className=' flex items-center gap-2 '>
                    Login to continue 
                    <button className='border-1 p-1 rounded-md hover:bg-green-400 ' onClick={() => toast.dismiss(t.id)}> <Link to={'/login'}>Click Here</Link>  </button>
                </span>
            ));
            Navigate('/')
            return
        }
        const existingproduct = Cart.find((x) => x.id == product.id)
        if (existingproduct) {
            existingproduct.qty += 1
            console.log(Cart)
            return
        }
        const Newproduct = { id: Date.now(), ...product, qty: 1 }
        SetCart((prev) => ([...prev, Newproduct]))
        console.log(Cart)
        toast.success('Product added to cart')
    }

    const RemoveCart = (id) => {
        SetCart((prevCart) => prevCart.filter((item) => item.id !== id))
        toast.error('Product removed from cart')
    }


    return <Cartcontext.Provider value={{ AddtoCart, RemoveCart, Cart }}>
        {children}
    </Cartcontext.Provider>

}

export default Cartcontext
