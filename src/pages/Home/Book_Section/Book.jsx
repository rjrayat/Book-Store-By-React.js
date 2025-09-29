import React from 'react'
import { MdStarPurple500 } from "react-icons/md";
import { Link } from 'react-router';


const Book = ({item}) => {
    const {image, bookName, category, rating, yearOfPublishing, tags, bookId, publisher } = item
  return (
    <Link to={`/book-details/${bookId}`}>
            <div className="card bg-white w-96 shadow-xl p-4">
        <figure className='bg-gray-100 p-10'>
            <img className='h-42 w-auto object-cover'
            src={image}
            alt="Shoes" />
        </figure>
        <div className="card-body p-0">
            <div className='py-4  w-full'>
                {
                    tags.map((tag , index)=> <button key={index} className='btn shadow-none border-none rounded-full mr-4 bg-gray-100 text-green-400'>{tag}</button>)
                }
                
                
            </div>
            <div >
                <h3 className='text-2xl font-medium py-1'>{bookName} <div className="badge badge-success text-white ml-2">{yearOfPublishing}</div>
                </h3>
                <p className='text-md text-gray-500 font-medium'>Publisher: {publisher} </p>
                
            </div>
           <div className='my-2'>
             <hr className=' text-gray-200' />
           </div>
            <div className='flex justify-between'>
                <button className='text-gray-700'>{category}</button>
                <button className='text-gray-700 flex gap-1 items-center'> {rating} <MdStarPurple500 /></button>
            </div>
        </div>
    </div>
    </Link>
  )
}

export default Book