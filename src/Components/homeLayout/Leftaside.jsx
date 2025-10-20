
import { Suspense } from 'react'
import { CategoriesInfo } from '../CategoriesInfo'


export const Leftaside = () => {
  return (
    <div>
        
        <Suspense fallback={<span className="loading loading-ring loading-xl"></span>}>
        <CategoriesInfo></CategoriesInfo>
        </Suspense>
 
      
       
    </div>
  )
}
