import React from 'react'
import { FcGoogle } from "react-icons/fc";
import { BsGithub } from "react-icons/bs";
export const LoginLayout = () => {
  return (
    <div>
        <h2 className='font-bold mb-5'>Login With</h2>
        <div className=" space-y-3 ">
            <button className='btn btn-outline w-full hover:bg-secondary '>
                <FcGoogle size={24} />
                Login With Google   
            </button>
        <button className='btn btn-outline hover:bg-primary w-full '>
            <BsGithub size={24} />
            Login With Github</button>
        </div>
      
    </div>
  )
}
