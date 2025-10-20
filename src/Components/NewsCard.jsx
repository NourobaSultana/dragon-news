import React from 'react'
import { FaEye, FaRegBookmark, FaShareAlt, FaStar } from 'react-icons/fa';

export const NewsCard = ({newss}) => {
     const { title, image_url, details, author, rating, total_view } = newss;
  return (
    <div className="card bg-base-100 shadow-md rounded-md">
      {/* Author & Buttons */}
      <div className="flex justify-between bg-base-200  items-center p-4 border-b">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold">{author.name}</h2>
            <p className="text-sm text-gray-500">
              {new Date(author.published_date).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex gap-3 text-xl text-gray-600">
          <FaRegBookmark className="cursor-pointer hover:text-primary" />
          <FaShareAlt className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold px-4 pt-4">{title}</h2>

      {/* Image */}
      <figure className="p-4">
        <img
          src={image_url}
          alt="News"
          className="rounded-md w-full h-64 object-cover"
        />
      </figure>

      {/* Details */}
      <div className="px-4 pb-4 text-gray-700">
        {details.length > 300 ? details.slice(0, 300) + "..." : details}
        <button className="text-primary font-semibold ml-2 hover:underline">
          Read More
        </button>
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 py-3 border-t text-sm">
        <div className="flex items-center gap-2 text-orange-500">
  {
    Array.from({ length: rating.number }, (_, index) => (
      <FaStar key={index} />
    ))
  }
  <span className="text-black">{rating.number}</span>
</div>

        <div className="flex items-center gap-2">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  )
};

