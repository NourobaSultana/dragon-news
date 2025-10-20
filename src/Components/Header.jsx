import React from 'react'
import logo from '../../public/assets/logo.png'
import { format } from 'date-fns'

const Header = () => {
  return (
    <div className='flex justify-center flex-col items-center gap-3 mt-4'>

        <img className='w-[400px] ' src={logo} alt="" />
        <p className='text-accent'>Journalism Without Fear or Feavour</p>
  
           <p className='text-semibold text-accent'>{format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
    </div>
    
  )
}

export default Header