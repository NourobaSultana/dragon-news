import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'

export const FindUs = () => {
  return (
    <div>
        <h2 className='font-bold mt-5'>FindUs on</h2>
        <div className="mt-3">
            <div className="join join-vertical w-full ">
  <button className="btn  join-item justify-start bg-base-100">
    <FaFacebook></FaFacebook> Facebook</button>
  <button className="btn join-item justify-start bg-base-100">
    <FaTwitter></FaTwitter> Twitter</button>
  <button className="btn join-item justify-start bg-base-100">
    <FaInstagram></FaInstagram> Instagram</button>
</div>
        </div>
    </div>
  )
}
