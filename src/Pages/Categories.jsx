import React, { useEffect, useState } from 'react'
import { useLoaderData, useParams } from 'react-router'
import { NewsCard } from '../Components/NewsCard';

export const Categories = () => {
  const {id} = useParams(); //here id kintu string
  console.log(id)
  const categoriesNews = useLoaderData();
  console.log(categoriesNews);

 const [categoryNews, setCategoryNews] = useState([])

  useEffect(() => {
    if(id == "0"){
      setCategoryNews(categoriesNews)
      return
    }

    else if(id == "1"){
      const filterNews = categoriesNews.filter((news)=> news.others.is_today_pick == true );

      setCategoryNews(filterNews)
    }
else  {
   const filterNews = categoriesNews.filter((news)=> news.category_id == (id));
    console.log(filterNews)
    setCategoryNews(filterNews);
}
   
  }, [categoriesNews, id])
  
  return (
    <div>
      <h2 className='font-bold'>Total <span className='font-bold text-secondary'>{categoryNews.length} </span>found</h2>
      <div className='grid gril-cols-1 gap-5 mt-4'>
        {
          categoryNews.map((newss) => (
            <NewsCard key={newss.id} newss={newss}></NewsCard>
          ))
        }
      </div>
    </div>
  )
}
