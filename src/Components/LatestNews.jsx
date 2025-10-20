import React from 'react'
import Marquee from 'react-fast-marquee'

const LatestNews = () => {
  return (
    <div className='flex w-11/12 mx-auto gap-5 bg-base-200 p-3 items-center my-3'>
 <p className='bg-secondary px-3 py-3 font-bold text-base-100 '>Latest</p>
<Marquee pauseOnHover={true} speed={60}  >

    <div className='flex gap-5 '>
           <p className='items-center font-bold'>Match Highlights:Germany vs Spain as it happened?</p>

         <p className='items-center font-bold'>Match Highlights:Germany vs Spainas it happened?</p>

          <p className='items-center font-bold'>Match Highlights:Germany vs Spain as it happened?</p>
    </div>
   
        

</Marquee>
       
    </div>
  )
}

export default LatestNews