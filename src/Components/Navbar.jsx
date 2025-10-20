import React from 'react'
import { NavLink } from 'react-router'
import user from '../assets/assets/user.png'
export const Navbar = () => {
  return (
    <div >
        
        <div className='flex justify-between items-center'>

            <div className=''></div>

            <div className='nav flex gap-5 text-accent'>
              
            <NavLink to='/'>Home</NavLink>
              <NavLink to='/about'>About</NavLink>
                <NavLink to='/carrer'>Carrer</NavLink>
            </div>

            <div className='flex gap-5 login-btn'>
                <img src={user} alt="" />
                <p className='btn btn-primary px-10'>Login</p>
            </div>

        </div>
        
    </div>
  )
}
