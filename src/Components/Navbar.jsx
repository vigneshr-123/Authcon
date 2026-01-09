import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { Authcontext } from '../Contexts/Authcontext'
import Login from '../pages/Login'
import Register from '../pages/Register'
import { CiLogout } from 'react-icons/ci'

const Navbar = () => {
  const {User,logout}=useContext(Authcontext)
  return (
    <div>
        <div className=' tracking-widest flex bg-gradient-to-r from-gray-300 via-gray-500 to-gray-900 p-2 font-light justify-between items-center '>
      <h1 className=' font-[impact] bg-gray-950 text-gray-200 p-1 w-16 rounded-sm text-2xl hover:scale-110 transition-all'> <Link to={'/home'}>ReGt</Link></h1>
      <div className='flex gap-5 mr-5 text-amber-50'>
      {/* <Link to={'/about'}>About</Link> */}
      {!User ? <> 
       <Link className='hover:scale-110 transition-all' to={'/login'}>Login</Link> 
        <Link className='hover:scale-110 transition-all' to={'/reg'}>Register</Link>
        </>:<button className='hover:scale-110 transition-all' onClick={logout}><CiLogout size={25}/></button> }
         <Link className='hover:scale-110 transition-all' to={'/Cartpage'}>Cart</Link>
       
     
      </div>
    </div>

    <div>  
     
    </div>

      
    </div>
  )
}

export default Navbar


//  <Link className='hover:scale-110 transition-all' to={'/'}>Home</Link> 