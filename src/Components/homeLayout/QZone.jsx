import React from 'react'
import swimming from '/home/toma/best-website/dragon-news/public/assets/swimming.png'
import classroom from '../../assets/assets/class.png'
import play from '../../assets/assets/playground.png'
import bg from '/home/toma/best-website/dragon-news/src/assets/assets/bg.png'
export const QZone = () => {
  return (
    <div >
        <h2 className='mt-5 font-bold mb-3'>QZone</h2>
        <div className="bg-base-200 p-3">
            <img src={swimming} alt="" />
            <img src={classroom} alt="" />
            <img src={play} alt="" />
            

        </div>

        <div className="">
             <img className='mt-4' src={bg} alt="" />
        </div>
    </div>
  )
}
