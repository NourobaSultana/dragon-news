import React from 'react'
import { Outlet } from 'react-router'
import Header from '../../Components/Header'
import LatestNews from '../../Components/LatestNews'
import { Navbar } from '../../Components/Navbar'
import { Leftaside } from '../../Components/homeLayout/Leftaside'
import { RightAside } from '../../Components/homeLayout/RightAside'
// rafce = rsc , new vs old
const HomeLayout = () => {
  return (
  <>
<header>
  <Header></Header>
  <section>
    <LatestNews></LatestNews>
  </section>
  <nav className='w-11/12 mx-auto'>
    <Navbar></Navbar>
  </nav>
</header>
    <main className='w-11/12 mx-auto my-3  gap-3 grid grid-cols-12'>
     
      <aside className='col-span-3 sticky top-0 h-fit'>
        <Leftaside></Leftaside>
      </aside>
       <section className='main col-span-6'>
        <Outlet></Outlet>
       </section>
        
        <aside className='col-span-3 sticky top-0 h-fit'>
          <RightAside></RightAside>
        </aside>
    </main>
  </>
    
  )
}

export default HomeLayout
