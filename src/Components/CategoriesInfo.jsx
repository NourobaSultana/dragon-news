import React, { use } from 'react'
import { NavLink } from 'react-router';

const promise = fetch("/categories.json")
.then((res)=> res.json())
console.log(promise)

export const CategoriesInfo = () => {
    const categories = use(promise);
    
  return (
    <div className='' >
        <h2 className='font-bold'>All Categories </h2>

        <div className='grid grid-cols-1 mt-5 gap-3'>
             {
           categories.map((cat) => (
                <NavLink to={`/categories/${cat.id}`} className={"btn bg-base-100 border-0 hover:bg-secondary font-semibold text-accent"} key={cat.id}> {cat.name} </NavLink>
            ))
        }
        </div>
        
    </div>
  )
}
